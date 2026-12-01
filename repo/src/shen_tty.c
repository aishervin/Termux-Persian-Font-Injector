#define _XOPEN_SOURCE 600
#include "bitmap_font_8x16.h"
#include "persian_shaper.h"

#include <errno.h>
#include <fcntl.h>
#include <pty.h>
#include <signal.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/ioctl.h>
#include <sys/select.h>
#include <sys/wait.h>
#include <termios.h>
#include <unistd.h>

typedef enum {
  MODE_FONT_SHAPED = 0,
  MODE_ANSI_TILE = 1,
  MODE_BRAILLE_BLOCK = 2,
  MODE_HALF_BLOCK = 3
} ShenRenderMode;

static volatile sig_atomic_t g_winch = 0;
static int g_master_fd = -1;
static struct termios g_orig_termios;
static int g_termios_saved = 0;

static void on_sigwinch(int sig) {
  (void)sig;
  g_winch = 1;
}

static void restore_terminal(void) {
  if (g_termios_saved) {
    tcsetattr(STDIN_FILENO, TCSAFLUSH, &g_orig_termios);
  }
}

static void print_usage(const char *prog) {
  fprintf(stderr,
          "SHEN Termux Persian Font Injector (shen-tty)\n"
          "Usage:\n"
          "  %s [--filter|-f] [--ansi-block|-a] [--braille] [--halfblock] [command [args...]]\n\n"
          "Modes:\n"
          "  (default)      Launch interactive PTY shell with live Persian RTL shaping\n"
          "  --filter       Filter stdin -> stdout into Presentation Forms + RTL (pair with SHEN-Persian-Blocks.ttf)\n"
          "  --ansi-block   Single-line inverted keycap tiles via ANSI reverse-video (works on stock fonts)\n"
          "  --braille      Multi-line Braille dot-matrix fallback\n"
          "  --halfblock    Multi-line Unicode half-block fallback\n",
          prog);
}

static void emit_ansi_tiles(const char *visual_utf8, size_t len, int has_nl,
                            FILE *out) {
  uint32_t cps[1024];
  size_t n = shen_utf8_decode(visual_utf8, len, cps, 1024);
  for (size_t i = 0; i < n; i++) {
    char buf[5];
    size_t blen = shen_utf8_encode_cp(cps[i], buf);
    if (cps[i] == ' ' || cps[i] == '\t') {
      fwrite(buf, 1, blen, out);
    } else if (shen_is_rtl_cp(cps[i])) {
      fputs("\x1b[7m", out);
      fwrite(buf, 1, blen, out);
      fputs("\x1b[0m", out);
    } else {
      fwrite(buf, 1, blen, out);
    }
  }
  if (has_nl) fputc('\n', out);
}

static void emit_line(const char *line, size_t len, ShenRenderMode mode,
                      int has_nl, FILE *out) {
  char shaped_buf[8192];
  size_t shaped_len = shen_process_line(line, len, shaped_buf, sizeof(shaped_buf));

  if (mode == MODE_ANSI_TILE) {
    emit_ansi_tiles(shaped_buf, shaped_len, has_nl, out);
  } else if (mode == MODE_BRAILLE_BLOCK) {
    shen_render_braille_line(shaped_buf, shaped_len, out);
  } else if (mode == MODE_HALF_BLOCK) {
    shen_render_halfblock_line(shaped_buf, shaped_len, out);
  } else {
    fwrite(shaped_buf, 1, shaped_len, out);
    if (has_nl) fputc('\n', out);
  }
}

static int run_filter_mode(ShenRenderMode mode) {
  char buf[8192];
  size_t len = 0;
  int ch;
  while ((ch = fgetc(stdin)) != EOF) {
    if (ch == '\n') {
      emit_line(buf, len, mode, 1, stdout);
      fflush(stdout);
      len = 0;
    } else {
      if (len < sizeof(buf) - 1) {
        buf[len++] = (char)ch;
      }
    }
  }
  if (len > 0) {
    emit_line(buf, len, mode, 0, stdout);
    fflush(stdout);
  }
  return 0;
}

static int has_high_utf8(const char *s, size_t len) {
  for (size_t i = 0; i < len; i++) {
    if ((unsigned char)s[i] >= 0x80) return 1;
  }
  return 0;
}

static int shen_contains(const char *haystack, size_t hlen, const char *needle,
                         size_t nlen) {
  if (nlen == 0 || hlen < nlen) return 0;
  for (size_t i = 0; i <= hlen - nlen; i++) {
    if (memcmp(haystack + i, needle, nlen) == 0) return 1;
  }
  return 0;
}

static int run_pty_mode(int argc, char **argv, int cmd_idx) {
  struct winsize ws;
  if (ioctl(STDIN_FILENO, TIOCGWINSZ, &ws) < 0) {
    ws.ws_row = 24;
    ws.ws_col = 80;
    ws.ws_xpixel = 0;
    ws.ws_ypixel = 0;
  }

  if (isatty(STDIN_FILENO)) {
    if (tcgetattr(STDIN_FILENO, &g_orig_termios) == 0) {
      g_termios_saved = 1;
      atexit(restore_terminal);
      struct termios raw = g_orig_termios;
      raw.c_iflag &= (tcflag_t) ~(ICRNL | IXON);
      raw.c_lflag &= (tcflag_t) ~(ICANON | ECHO | IEXTEN | ISIG);
      raw.c_cc[VMIN] = 1;
      raw.c_cc[VTIME] = 0;
      tcsetattr(STDIN_FILENO, TCSAFLUSH, &raw);
    }
  }

  pid_t pid = forkpty(&g_master_fd, NULL, NULL, &ws);
  if (pid < 0) {
    perror("forkpty");
    return 1;
  }

  if (pid == 0) {
    setenv("SHEN_PERSIAN_ACTIVE", "1", 1);
    if (cmd_idx < argc) {
      execvp(argv[cmd_idx], &argv[cmd_idx]);
      perror("execvp");
    } else {
      const char *shell = getenv("SHELL");
      if (!shell || !*shell) shell = "/bin/sh";
      execl(shell, shell, (char *)NULL);
      perror("execl");
    }
    _exit(127);
  }

  struct sigaction sa;
  memset(&sa, 0, sizeof(sa));
  sa.sa_handler = on_sigwinch;
  sigaction(SIGWINCH, &sa, NULL);

  int alt_screen = 0;
  char line_acc[8192];
  size_t acc_len = 0;

  while (1) {
    if (g_winch) {
      g_winch = 0;
      if (ioctl(STDIN_FILENO, TIOCGWINSZ, &ws) == 0) {
        ioctl(g_master_fd, TIOCSWINSZ, &ws);
      }
    }

    fd_set rfds;
    FD_ZERO(&rfds);
    FD_SET(STDIN_FILENO, &rfds);
    FD_SET(g_master_fd, &rfds);
    int maxfd = (STDIN_FILENO > g_master_fd ? STDIN_FILENO : g_master_fd) + 1;

    int rc = select(maxfd, &rfds, NULL, NULL, NULL);
    if (rc < 0) {
      if (errno == EINTR) continue;
      break;
    }

    if (FD_ISSET(STDIN_FILENO, &rfds)) {
      char inbuf[1024];
      ssize_t n = read(STDIN_FILENO, inbuf, sizeof(inbuf));
      if (n <= 0) break;
      ssize_t off = 0;
      while (off < n) {
        ssize_t w = write(g_master_fd, inbuf + off, (size_t)(n - off));
        if (w <= 0) break;
        off += w;
      }
    }

    if (FD_ISSET(g_master_fd, &rfds)) {
      char outbuf[4096];
      ssize_t n = read(g_master_fd, outbuf, sizeof(outbuf));
      if (n <= 0) break;

      /* Detect alternate buffer switches used by vim / htop / nano */
      if (shen_contains(outbuf, (size_t)n, "\x1b[?1049h", 8)) alt_screen = 1;
      if (shen_contains(outbuf, (size_t)n, "\x1b[?1049l", 8)) alt_screen = 0;

      if (alt_screen) {
        if (acc_len > 0) {
          fwrite(line_acc, 1, acc_len, stdout);
          acc_len = 0;
        }
        fwrite(outbuf, 1, (size_t)n, stdout);
        fflush(stdout);
        continue;
      }

      for (ssize_t i = 0; i < n; i++) {
        char c = outbuf[i];
        if (c == '\n' || c == '\r') {
          if (acc_len > 0) {
            if (has_high_utf8(line_acc, acc_len)) {
              char shaped[8192];
              size_t slen =
                  shen_process_line(line_acc, acc_len, shaped, sizeof(shaped));
              fwrite(shaped, 1, slen, stdout);
            } else {
              fwrite(line_acc, 1, acc_len, stdout);
            }
            acc_len = 0;
          }
          fputc(c, stdout);
        } else {
          if (acc_len < sizeof(line_acc) - 1) {
            line_acc[acc_len++] = c;
          }
          /* Flush interactive prompts immediately when no UTF-8 RTL pending */
          if (i == n - 1 && !has_high_utf8(line_acc, acc_len)) {
            fwrite(line_acc, 1, acc_len, stdout);
            acc_len = 0;
          }
        }
      }
      fflush(stdout);
    }
  }

  if (acc_len > 0) {
    fwrite(line_acc, 1, acc_len, stdout);
    fflush(stdout);
  }

  int status = 0;
  waitpid(pid, &status, 0);
  return WIFEXITED(status) ? WEXITSTATUS(status) : 0;
}

int main(int argc, char **argv) {
  int filter_mode = 0;
  ShenRenderMode render_mode = MODE_FONT_SHAPED;
  int cmd_idx = argc;

  for (int i = 1; i < argc; i++) {
    if (strcmp(argv[i], "--filter") == 0 || strcmp(argv[i], "-f") == 0) {
      filter_mode = 1;
    } else if (strcmp(argv[i], "--ansi-block") == 0 || strcmp(argv[i], "-a") == 0) {
      filter_mode = 1;
      render_mode = MODE_ANSI_TILE;
    } else if (strcmp(argv[i], "--block") == 0 || strcmp(argv[i], "-b") == 0 ||
               strcmp(argv[i], "--braille") == 0) {
      filter_mode = 1;
      render_mode = MODE_BRAILLE_BLOCK;
    } else if (strcmp(argv[i], "--halfblock") == 0) {
      filter_mode = 1;
      render_mode = MODE_HALF_BLOCK;
    } else if (strcmp(argv[i], "--help") == 0 || strcmp(argv[i], "-h") == 0) {
      print_usage(argv[0]);
      return 0;
    } else {
      cmd_idx = i;
      break;
    }
  }

  if (filter_mode) {
    return run_filter_mode(render_mode);
  }
  return run_pty_mode(argc, argv, cmd_idx);
}
