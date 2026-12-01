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
  MODE_HALF_BLOCK = 3,
  MODE_TILE_WHITE = 4,
  MODE_TILE_GREEN = 5,
  MODE_TILE_CYAN = 6,
  MODE_TEXT_COLOR = 7,
  MODE_TILE_LIME = 8
} ShenRenderMode;

static volatile sig_atomic_t g_winch = 0;
static int g_logical_order = 0;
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
          "  %s [--filter|-f] [--logical] [--tile-white|-w] [--tile-green|-g] [--tile-lime] [--tile-cyan] "
          "[--text-color|--stroke-green] [--ansi-block|-a] [--braille] [--halfblock] "
          "[--] [command [args...]]\n"
          "  %s --help\n\n"
          "Modes:\n"
          "  (default)      Launch interactive PTY shell with live Persian RTL shaping\n"
          "  --filter       Filter stdin -> stdout into Presentation Forms + RTL (pair with SHEN-Persian-Blocks.ttf)\n"
          "  --logical      Keep the typed letter order (no RTL reversal; long lines never wrap backwards)\n"
          "  --tile-white   White keycap tile, black letter (SHEN-Persian-Blocks.ttf)\n"
          "  --tile-green   Black keycap tile, neon-green letter (SHEN-Persian-Blocks.ttf)\n"
          "  --tile-cyan    Cyan keycap tile, black letter (SHEN-Persian-Blocks.ttf)\n"
          "  --tile-lime    Green keycap tile, black letter (SHEN-Persian-Blocks.ttf)\n"
          "  --text-color   Alias: --stroke-green. Green letter strokes only, no tile, no border, no background fill.\n"
          "                 Requires the positive-stroke font: shen-font mono.\n"
          "  --ansi-block   Single-line inverted keycap tiles via ANSI reverse-video (works on stock fonts)\n"
          "  --braille      Multi-line Braille dot-matrix fallback\n"
          "  --halfblock    Multi-line Unicode half-block fallback\n",
          prog, prog);
}

static void emit_ansi_tiles(const char *visual_utf8, size_t len, int has_nl,
                            FILE *out) {
  size_t cap = len + 1; /* a codepoint is never shorter than one byte */
  uint32_t *cps = (uint32_t *)malloc(cap * sizeof(uint32_t));
  if (!cps) {
    fwrite(visual_utf8, 1, len, out);
    if (has_nl) fputc('\n', out);
    return;
  }
  size_t n = shen_utf8_decode(visual_utf8, len, cps, cap);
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
  free(cps);
  if (has_nl) fputc('\n', out);
}

static void emit_tile_theme(const char *visual_utf8, size_t len, int has_nl,
                            FILE *out, int green) {
  /* Two keycap presets for SHEN-Persian-Blocks.ttf.  The Blocks face paints
   * the square tile with the *foreground* colour and leaves the letter itself
   * transparent, so the letter shows the cell background:
   *   white: white tile  + black letter
   *   green: black tile  + green letter (card background, brand neon)
   */
  size_t cap = len + 1;
  uint32_t *cps = (uint32_t *)malloc(cap * sizeof(uint32_t));
  if (!cps) {
    fwrite(visual_utf8, 1, len, out);
    if (has_nl) fputc('\n', out);
    return;
  }
  size_t n = shen_utf8_decode(visual_utf8, len, cps, cap);
  const char *normal = green ? "\x1b[92;40m" : "\x1b[97;40m";
  const char *tile = "\x1b[30;102m";
  fputs(normal, out);
  if (green) {
    int in_tile = 0;
    for (size_t i = 0; i < n; i++) {
      char buf[5];
      size_t blen = shen_utf8_encode_cp(cps[i], buf);
      int want_tile =
          cps[i] != ' ' && cps[i] != '\t' && shen_is_rtl_cp(cps[i]);
      if (want_tile != in_tile) {
        fputs(want_tile ? tile : normal, out);
        in_tile = want_tile;
      }
      fwrite(buf, 1, blen, out);
    }
  } else {
    for (size_t i = 0; i < n; i++) {
      char buf[5];
      size_t blen = shen_utf8_encode_cp(cps[i], buf);
      fwrite(buf, 1, blen, out);
    }
  }
  fputs("\x1b[0m", out);
  free(cps);
  if (has_nl) fputc('\n', out);
}

static void emit_solid_tiles(const char *visual_utf8, size_t len, int has_nl,
                             FILE *out, const char *sgr) {
  fputs(sgr, out);
  fwrite(visual_utf8, 1, len, out);
  fputs("\x1b[0m", out);
  if (has_nl) fputc('\n', out);
}

static void emit_text_color(const char *visual_utf8, size_t len, int has_nl, FILE *out) {
  /* Foreground-only ANSI color; terminal background remains untouched. */
  fputs("\x1b[92m", out);
  fwrite(visual_utf8, 1, len, out);
  fputs("\x1b[0m", out);
  if (has_nl) fputc('\n', out);
}

static inline size_t shen_shape_line(const char *line, size_t len, char *out,
                                     size_t cap) {
  return g_logical_order ? shen_process_line_logical(line, len, out, cap)
                         : shen_process_line(line, len, out, cap);
}

static void emit_line(const char *line, size_t len, ShenRenderMode mode,
                      int has_nl, FILE *out) {
  /* Bidirectional reordering can inflate UTF-8 output (e.g. 2-byte Persian
   * letters become 3-byte presentation forms), so never cap at 8 KiB. */
  size_t cap = len * 4 + 64;
  char *shaped_buf = (char *)malloc(cap);
  if (!shaped_buf) return;
  size_t shaped_len = shen_shape_line(line, len, shaped_buf, cap);

  if (mode == MODE_TILE_CYAN || mode == MODE_TILE_LIME) {
    emit_solid_tiles(shaped_buf, shaped_len, has_nl, out,
                     mode == MODE_TILE_CYAN ? "\x1b[96;40m" : "\x1b[92;40m");
  } else if (mode == MODE_TEXT_COLOR) {
    emit_text_color(shaped_buf, shaped_len, has_nl, out);
  } else if (mode == MODE_ANSI_TILE) {
    emit_ansi_tiles(shaped_buf, shaped_len, has_nl, out);
  } else if (mode == MODE_TILE_WHITE || mode == MODE_TILE_GREEN) {
    emit_tile_theme(shaped_buf, shaped_len, has_nl, out,
                    mode == MODE_TILE_GREEN);
  } else if (mode == MODE_BRAILLE_BLOCK) {
    shen_render_braille_line(shaped_buf, shaped_len, out);
  } else if (mode == MODE_HALF_BLOCK) {
    shen_render_halfblock_line(shaped_buf, shaped_len, out);
  } else {
    fwrite(shaped_buf, 1, shaped_len, out);
    if (has_nl) fputc('\n', out);
  }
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
                fwrite(shaped_buf, 1, slen, stdout);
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
  ShenRenderMode render_mode = MODE_FONT_SHAPED;
  int cmd_idx = argc;

  for (int i = 1; i < argc; i++) {
    if (strcmp(argv[i], "--filter") == 0 || strcmp(argv[i], "-f") == 0) {
      filter_mode = 1;
    } else if (strcmp(argv[i], "--logical") == 0 ||
               strcmp(argv[i], "--no-reverse") == 0) {
      g_logical_order = 1;
      filter_mode = 1;
    } else if (strcmp(argv[i], "--tile-white") == 0 || strcmp(argv[i], "-w") == 0) {
      filter_mode = 1;
      render_mode = MODE_TILE_WHITE;
    } else if (strcmp(argv[i], "--tile-green") == 0 || strcmp(argv[i], "-g") == 0) {
      filter_mode = 1;
      render_mode = MODE_TILE_GREEN;
    } else if (strcmp(argv[i], "--tile-lime") == 0) {
      filter_mode = 1;
      render_mode = MODE_TILE_LIME;
    } else if (strcmp(argv[i], "--tile-cyan") == 0) {
      filter_mode = 1;
      render_mode = MODE_TILE_CYAN;
    } else if (strcmp(argv[i], "--text-color") == 0 ||
               strcmp(argv[i], "--stroke-green") == 0) {
      filter_mode = 1;
      render_mode = MODE_TEXT_COLOR;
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
