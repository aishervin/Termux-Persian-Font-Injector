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
  MODE_FILTER = 0,   /* shaped text, no colour codes */
  MODE_BLOCK = 1,    /* negative keycap tiles (SHEN-Persian-Blocks.ttf) */
  MODE_STROKE = 2    /* positive letter strokes only (SHEN-Persian-Mono.ttf) */
} ShenRenderMode;

static volatile sig_atomic_t g_winch = 0;
static int g_master_fd = -1;
static struct termios g_orig_termios;
static int g_termios_saved = 0;

/* Look selected by `shen-style`.  In block form fg paints the tile and bg
 * shines through the carved letter; in stroke form fg paints the letter and
 * no background code is emitted at all. */
static char g_fg[16] = "92";
static char g_bg[16] = "40";
static ShenRenderMode g_form_mode = MODE_BLOCK;

static void on_sigwinch(int sig) {
  (void)sig;
  g_winch = 1;
}

static void restore_terminal(void) {
  if (g_termios_saved) tcsetattr(STDIN_FILENO, TCSAFLUSH, &g_orig_termios);
}

static int valid_sgr(const char *s) {
  size_t n = strlen(s);
  if (n == 0 || n > 3) return 0;
  for (size_t i = 0; i < n; i++) if (s[i] < '0' || s[i] > '9') return 0;
  return 1;
}

static int color_sgr(const char *name, char *fg, size_t fcap,
                     char *bg, size_t bcap) {
  static const struct { const char *name, *fg, *bg; } pal[] = {
      {"white", "97", "40"},   {"green", "92", "40"},
      {"lime", "92", "40"},    {"cyan", "96", "40"},
      {"magenta", "95", "40"}, {"yellow", "93", "40"},
      {"red", "91", "40"},     {"blue", "94", "40"},
      {"inverse", "30", "102"}};
  for (size_t i = 0; i < sizeof(pal) / sizeof(pal[0]); i++) {
    if (!strcmp(name, pal[i].name)) {
      snprintf(fg, fcap, "%s", pal[i].fg);
      snprintf(bg, bcap, "%s", pal[i].bg);
      return 1;
    }
  }
  return 0;
}

static void load_style(void) {
  const char *home = getenv("HOME");
  if (!home) return;
  char path[512];
  snprintf(path, sizeof(path), "%s/.config/shen/style", home);
  FILE *f = fopen(path, "r");
  if (!f) return;
  char line[256];
  while (fgets(line, sizeof(line), f)) {
    char key[32], val[64];
    if (sscanf(line, "%31[^=\n]=%63[^ \t\r\n]", key, val) != 2) continue;
    if (!strcmp(key, "FG") && valid_sgr(val)) snprintf(g_fg, sizeof(g_fg), "%s", val);
    else if (!strcmp(key, "BG") && valid_sgr(val)) snprintf(g_bg, sizeof(g_bg), "%s", val);
    else if (!strcmp(key, "FORM")) {
      if (!strcmp(val, "stroke")) g_form_mode = MODE_STROKE;
      else if (!strcmp(val, "block")) g_form_mode = MODE_BLOCK;
    }
  }
  fclose(f);
}

static void print_usage(const char *prog) {
  fprintf(stderr,
          "SHΞN Termux Persian Font Injector (shen-tty)\n"
          "Usage:\n"
          "  %s [--filter|-f] [--block|-b] [--stroke|-s] [--color NAME] "
          "[--form block|stroke] [--] [command [args...]]\n"
          "  %s --help\n\n"
          "Two writing forms only:\n"
          "  --filter   Presentation Forms + RTL, no colour codes\n"
          "  --block    Negative keycap tiles (use shen-font blocks)\n"
          "  --stroke   Coloured letter strokes, no tile or border (use shen-font mono)\n\n"
          "Colours: white green lime cyan magenta yellow red blue inverse\n"
          "Persistent form/colour: run `shen-style` after install.\n",
          prog, prog);
}

static inline size_t shen_shape_line(const char *line, size_t len, char *out,
                                     size_t cap) {
  return shen_process_line(line, len, out, cap);
}

static void emit_colored(const char *text, size_t len, int has_nl, FILE *out,
                         ShenRenderMode mode) {
  if (mode == MODE_BLOCK) fprintf(out, "\x1b[%s;%sm", g_fg, g_bg);
  else if (mode == MODE_STROKE) fprintf(out, "\x1b[%sm", g_fg);
  fwrite(text, 1, len, out);
  if (mode != MODE_FILTER) fputs("\x1b[0m", out);
  if (has_nl) fputc('\n', out);
}

static void emit_line(const char *line, size_t len, ShenRenderMode mode,
                      int has_nl, FILE *out) {
  /* RTL shaping can inflate 2-byte Persian letters into 3-byte forms. */
  size_t cap = len * 4 + 64;
  char *shaped_buf = (char *)malloc(cap);
  if (!shaped_buf) return;
  size_t shaped_len = shen_shape_line(line, len, shaped_buf, cap);
  emit_colored(shaped_buf, shaped_len, has_nl, out, mode);
  free(shaped_buf);
}

static int grow_buffer(char **buf, size_t *cap, size_t need) {
  if (need <= *cap) return 1;
  size_t next = *cap ? *cap : 8192;
  while (next < need) next *= 2;
  char *nb = (char *)realloc(*buf, next);
  if (!nb) return 0;
  *buf = nb;
  *cap = next;
  return 1;
}

static int run_filter_mode(ShenRenderMode mode) {
  size_t cap = 8192;
  size_t len = 0;
  char *buf = (char *)malloc(cap);
  if (!buf) return 1;
  int ch;
  while ((ch = fgetc(stdin)) != EOF) {
    if (ch == '\n') {
      emit_line(buf, len, mode, 1, stdout);
      fflush(stdout);
      len = 0;
    } else {
      if (!grow_buffer(&buf, &cap, len + 2)) break;
      buf[len++] = (char)ch;
    }
  }
  if (len > 0) {
    emit_line(buf, len, mode, 0, stdout);
    fflush(stdout);
  }
  free(buf);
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
  int stdin_open = 1;
  size_t acc_cap = 8192;
  size_t acc_len = 0;
  char *line_acc = (char *)malloc(acc_cap);
  size_t shaped_cap = 8192;
  char *shaped_buf = (char *)malloc(shaped_cap);
  char scan_tail[8];
  size_t scan_tail_len = 0;
  if (!line_acc || !shaped_buf) {
    free(line_acc);
    free(shaped_buf);
    return 1;
  }

  while (1) {
    if (g_winch) {
      g_winch = 0;
      if (ioctl(STDIN_FILENO, TIOCGWINSZ, &ws) == 0) {
        ioctl(g_master_fd, TIOCSWINSZ, &ws);
      }
    }

    fd_set rfds;
    FD_ZERO(&rfds);
    if (stdin_open) FD_SET(STDIN_FILENO, &rfds);
    FD_SET(g_master_fd, &rfds);
    int maxfd =
        (stdin_open && STDIN_FILENO > g_master_fd ? STDIN_FILENO : g_master_fd) + 1;

    int rc = select(maxfd, &rfds, NULL, NULL, NULL);
    if (rc < 0) {
      if (errno == EINTR) continue;
      break;
    }

    if (stdin_open && FD_ISSET(STDIN_FILENO, &rfds)) {
      char inbuf[1024];
      ssize_t n = read(STDIN_FILENO, inbuf, sizeof(inbuf));
      if (n <= 0) {
        /* /dev/null, a closed pipe or a background job: stop polling stdin
         * but keep draining the pty so `shen-tty <cmd> < /dev/null` still
         * prints the child's output instead of exiting silently. */
        stdin_open = 0;
      } else {
        ssize_t off = 0;
        while (off < n) {
          ssize_t w = write(g_master_fd, inbuf + off, (size_t)(n - off));
          if (w <= 0) break;
          off += w;
        }
      }
    }

    if (FD_ISSET(g_master_fd, &rfds)) {
      char outbuf[4096];
      ssize_t n = read(g_master_fd, outbuf, sizeof(outbuf));
      if (n <= 0) break;

      /* Detect alternate buffer switches used by vim / htop / nano. The
       * escape sequence can straddle two read() chunks, so scan the seam. */
      {
        char bridge[16];
        size_t blen = scan_tail_len;
        size_t take = (size_t)n < 8 ? (size_t)n : 8;
        memcpy(bridge, scan_tail, scan_tail_len);
        memcpy(bridge + blen, outbuf, take);
        if (shen_contains(bridge, blen + take, "\x1b[?1049h", 8)) alt_screen = 1;
        if (shen_contains(bridge, blen + take, "\x1b[?1049l", 8)) alt_screen = 0;
        scan_tail_len = (size_t)n < 7 ? (size_t)n : 7;
        memcpy(scan_tail, outbuf + (size_t)n - scan_tail_len, scan_tail_len);
      }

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
              size_t need = acc_len * 4 + 64;
              if (need > shaped_cap && !grow_buffer(&shaped_buf, &shaped_cap, need)) {
                fwrite(line_acc, 1, acc_len, stdout);
              } else {
                size_t slen = shen_shape_line(line_acc, acc_len, shaped_buf,
                                              shaped_cap);
                emit_colored(shaped_buf, slen, 0, stdout, g_form_mode);
              }
            } else {
              fwrite(line_acc, 1, acc_len, stdout);
            }
            acc_len = 0;
          }
          fputc(c, stdout);
        } else {
          if (!grow_buffer(&line_acc, &acc_cap, acc_len + 2)) continue;
          line_acc[acc_len++] = c;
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
  free(line_acc);
  free(shaped_buf);

  int status = 0;
  waitpid(pid, &status, 0);
  return WIFEXITED(status) ? WEXITSTATUS(status) : 0;
}

int main(int argc, char **argv) {
  int filter_mode = 0;
  ShenRenderMode render_mode = MODE_FILTER;
  int cmd_idx = argc;
  load_style();

  for (int i = 1; i < argc; i++) {
    if (strcmp(argv[i], "--filter") == 0 || strcmp(argv[i], "-f") == 0) {
      filter_mode = 1;
      render_mode = MODE_FILTER;
    } else if (strcmp(argv[i], "--block") == 0 || strcmp(argv[i], "-b") == 0) {
      filter_mode = 1;
      render_mode = MODE_BLOCK;
    } else if (strcmp(argv[i], "--stroke") == 0 || strcmp(argv[i], "-s") == 0) {
      filter_mode = 1;
      render_mode = MODE_STROKE;
    } else if (strcmp(argv[i], "--color") == 0 || strcmp(argv[i], "-c") == 0) {
      if (i + 1 >= argc || !color_sgr(argv[i + 1], g_fg, sizeof(g_fg),
                                      g_bg, sizeof(g_bg))) {
        fprintf(stderr, "%s: unknown colour '%s'\n", argv[0],
                i + 1 < argc ? argv[i + 1] : "(missing)");
        return 2;
      }
      i++;
    } else if (strcmp(argv[i], "--form") == 0) {
      if (i + 1 >= argc ||
          (!strcmp(argv[i + 1], "block") || !strcmp(argv[i + 1], "stroke")) == 0) {
        fprintf(stderr, "%s: --form needs block or stroke\n", argv[0]);
        return 2;
      }
      g_form_mode = !strcmp(argv[i + 1], "stroke") ? MODE_STROKE : MODE_BLOCK;
      render_mode = g_form_mode;
      filter_mode = 1;
      i++;
    } else if (strcmp(argv[i], "--help") == 0 || strcmp(argv[i], "-h") == 0) {
      print_usage(argv[0]);
      return 0;
    } else if (strcmp(argv[i], "--") == 0) {
      if (i + 1 < argc) cmd_idx = i + 1;
      break;
    } else if (argv[i][0] == '-') {
      fprintf(stderr, "%s: unknown option '%s'\n\n", argv[0], argv[i]);
      print_usage(argv[0]);
      return 2;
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
