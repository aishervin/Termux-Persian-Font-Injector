#ifndef SHEN_PERSIAN_SHAPER_H
#define SHEN_PERSIAN_SHAPER_H

#include <stddef.h>
#include <stdint.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
  uint32_t base;
  uint32_t iso;
  uint32_t fin;
  uint32_t ini;
  uint32_t med;
  uint8_t joins_right; /* accepts connection from previous char */
  uint8_t joins_left;  /* connects to next char */
} ShenGlyphForm;

static const ShenGlyphForm SHEN_FORMS[] = {
    {0x0621, 0xFE80, 0xFE80, 0xFE80, 0xFE80, 0, 0}, /* HAMZA ء */
    {0x0622, 0xFE81, 0xFE82, 0xFE81, 0xFE82, 1, 0}, /* ALEF MADDA آ */
    {0x0623, 0xFE83, 0xFE84, 0xFE83, 0xFE84, 1, 0}, /* ALEF HAMZA ABOVE أ */
    {0x0624, 0xFE85, 0xFE86, 0xFE85, 0xFE86, 1, 0}, /* WAW HAMZA ؤ */
    {0x0625, 0xFE87, 0xFE88, 0xFE87, 0xFE88, 1, 0}, /* ALEF HAMZA BELOW إ */
    {0x0626, 0xFE89, 0xFE8A, 0xFE8B, 0xFE8C, 1, 1}, /* YEH HAMZA ئ */
    {0x0627, 0xFE8D, 0xFE8E, 0xFE8D, 0xFE8E, 1, 0}, /* ALEF ا */
    {0x0628, 0xFE8F, 0xFE90, 0xFE91, 0xFE92, 1, 1}, /* BEH ب */
    {0x0629, 0xFE93, 0xFE94, 0xFE93, 0xFE94, 1, 0}, /* TEH MARBUTA ة */
    {0x062A, 0xFE95, 0xFE96, 0xFE97, 0xFE98, 1, 1}, /* TEH ت */
    {0x062B, 0xFE99, 0xFE9A, 0xFE9B, 0xFE9C, 1, 1}, /* THEH ث */
    {0x062C, 0xFE9D, 0xFE9E, 0xFE9F, 0xFEA0, 1, 1}, /* JEEM ج */
    {0x062D, 0xFEA1, 0xFEA2, 0xFEA3, 0xFEA4, 1, 1}, /* HAH ح */
    {0x062E, 0xFEA5, 0xFEA6, 0xFEA7, 0xFEA8, 1, 1}, /* KHAH خ */
    {0x062F, 0xFEA9, 0xFEAA, 0xFEA9, 0xFEAA, 1, 0}, /* DAL د */
    {0x0630, 0xFEAB, 0xFEAC, 0xFEAB, 0xFEAC, 1, 0}, /* THAL ذ */
    {0x0631, 0xFEAD, 0xFEAE, 0xFEAD, 0xFEAE, 1, 0}, /* REH ر */
    {0x0632, 0xFEAF, 0xFEB0, 0xFEAF, 0xFEB0, 1, 0}, /* ZAIN ز */
    {0x0633, 0xFEB1, 0xFEB2, 0xFEB3, 0xFEB4, 1, 1}, /* SEEN س */
    {0x0634, 0xFEB5, 0xFEB6, 0xFEB7, 0xFEB8, 1, 1}, /* SHEEN ش */
    {0x0635, 0xFEB9, 0xFEBA, 0xFEBB, 0xFEBC, 1, 1}, /* SAD ص */
    {0x0636, 0xFEBD, 0xFEBE, 0xFEBF, 0xFEC0, 1, 1}, /* DAD ض */
    {0x0637, 0xFEC1, 0xFEC2, 0xFEC3, 0xFEC4, 1, 1}, /* TAH ط */
    {0x0638, 0xFEC5, 0xFEC6, 0xFEC7, 0xFEC8, 1, 1}, /* ZAH ظ */
    {0x0639, 0xFEC9, 0xFECA, 0xFECB, 0xFECC, 1, 1}, /* AIN ع */
    {0x063A, 0xFECD, 0xFECE, 0xFECF, 0xFED0, 1, 1}, /* GHAIN غ */
    {0x0640, 0x0640, 0x0640, 0x0640, 0x0640, 1, 1}, /* TATWEEL ـ */
    {0x0641, 0xFED1, 0xFED2, 0xFED3, 0xFED4, 1, 1}, /* FEH ف */
    {0x0642, 0xFED5, 0xFED6, 0xFED7, 0xFED8, 1, 1}, /* QAF ق */
    {0x0643, 0xFED9, 0xFEDA, 0xFEDB, 0xFEDC, 1, 1}, /* ARABIC KAF ك */
    {0x0644, 0xFEDD, 0xFEDE, 0xFEDF, 0xFEE0, 1, 1}, /* LAM ل */
    {0x0645, 0xFEE1, 0xFEE2, 0xFEE3, 0xFEE4, 1, 1}, /* MEEM م */
    {0x0646, 0xFEE5, 0xFEE6, 0xFEE7, 0xFEE8, 1, 1}, /* NOON ن */
    {0x0647, 0xFEE9, 0xFEEA, 0xFEEB, 0xFEEC, 1, 1}, /* HEH ه */
    {0x0648, 0xFEED, 0xFEEE, 0xFEED, 0xFEEE, 1, 0}, /* WAW و */
    {0x0649, 0xFEEF, 0xFEF0, 0xFEEF, 0xFEF0, 1, 0}, /* ALEF MAKSURA ى */
    {0x064A, 0xFEF1, 0xFEF2, 0xFEF3, 0xFEF4, 1, 1}, /* ARABIC YEH ي */
    {0x067E, 0xFB56, 0xFB57, 0xFB58, 0xFB59, 1, 1}, /* PEH پ */
    {0x0686, 0xFB7A, 0xFB7B, 0xFB7C, 0xFB7D, 1, 1}, /* TCHEH چ */
    {0x0698, 0xFB8A, 0xFB8B, 0xFB8A, 0xFB8B, 1, 0}, /* JEH ژ */
    {0x06A9, 0xFB8E, 0xFB8F, 0xFB90, 0xFB91, 1, 1}, /* KEHEH ک */
    {0x06AF, 0xFB92, 0xFB93, 0xFB94, 0xFB95, 1, 1}, /* GAF گ */
    {0x06CC, 0xFBFC, 0xFBFD, 0xFBFE, 0xFBFF, 1, 1}  /* FARSI YEH ی */
};

static inline const ShenGlyphForm *shen_find_form(uint32_t cp) {
  size_t count = sizeof(SHEN_FORMS) / sizeof(SHEN_FORMS[0]);
  for (size_t i = 0; i < count; i++) {
    if (SHEN_FORMS[i].base == cp) {
      return &SHEN_FORMS[i];
    }
  }
  return NULL;
}

static inline int shen_is_rtl_cp(uint32_t cp) {
  if ((cp >= 0x0600 && cp <= 0x06FF) || (cp >= 0x0750 && cp <= 0x077F) ||
      (cp >= 0x08A0 && cp <= 0x08FF) || (cp >= 0xFB50 && cp <= 0xFDFF) ||
      (cp >= 0xFE70 && cp <= 0xFEFF)) {
    /* Persian/Arabic digits are weak LTR inside RTL runs */
    if ((cp >= 0x0660 && cp <= 0x0669) || (cp >= 0x06F0 && cp <= 0x06F9)) {
      return 0;
    }
    return 1;
  }
  return 0;
}

static inline int shen_is_harakat(uint32_t cp) {
  return (cp >= 0x064B && cp <= 0x065F) || cp == 0x0670;
}

static inline size_t shen_utf8_decode(const char *src, size_t len, uint32_t *out,
                                      size_t max_out) {
  size_t i = 0, n = 0;
  while (i < len && n < max_out) {
    unsigned char c = (unsigned char)src[i];
    uint32_t cp = 0;
    size_t adv = 1;
    if (c < 0x80) {
      cp = c;
    } else if ((c & 0xE0) == 0xC0 && i + 1 < len) {
      cp = ((uint32_t)(c & 0x1F) << 6) | ((unsigned char)src[i + 1] & 0x3F);
      adv = 2;
    } else if ((c & 0xF0) == 0xE0 && i + 2 < len) {
      cp = ((uint32_t)(c & 0x0F) << 12) |
           (((uint32_t)(unsigned char)src[i + 1] & 0x3F) << 6) |
           ((unsigned char)src[i + 2] & 0x3F);
      adv = 3;
    } else if ((c & 0xF8) == 0xF0 && i + 3 < len) {
      cp = ((uint32_t)(c & 0x07) << 18) |
           (((uint32_t)(unsigned char)src[i + 1] & 0x3F) << 12) |
           (((uint32_t)(unsigned char)src[i + 2] & 0x3F) << 6) |
           ((unsigned char)src[i + 3] & 0x3F);
      adv = 4;
    } else {
      cp = 0xFFFD;
    }
    out[n++] = cp;
    i += adv;
  }
  return n;
}

static inline size_t shen_utf8_encode_cp(uint32_t cp, char *dst) {
  if (cp < 0x80) {
    dst[0] = (char)cp;
    return 1;
  } else if (cp < 0x800) {
    dst[0] = (char)(0xC0 | (cp >> 6));
    dst[1] = (char)(0x80 | (cp & 0x3F));
    return 2;
  } else if (cp < 0x10000) {
    dst[0] = (char)(0xE0 | (cp >> 12));
    dst[1] = (char)(0x80 | ((cp >> 6) & 0x3F));
    dst[2] = (char)(0x80 | (cp & 0x3F));
    return 3;
  } else {
    dst[0] = (char)(0xF0 | (cp >> 18));
    dst[1] = (char)(0x80 | ((cp >> 12) & 0x3F));
    dst[2] = (char)(0x80 | ((cp >> 6) & 0x3F));
    dst[3] = (char)(0x80 | (cp & 0x3F));
    return 4;
  }
}

/* Shape logical Persian/Arabic codepoints into Presentation Forms (still logical order) */
static inline size_t shen_shape_logical(const uint32_t *in, size_t len,
                                        uint32_t *out, size_t max_out) {
  size_t n = 0;
  for (size_t i = 0; i < len && n < max_out; i++) {
    uint32_t cur = in[i];
    if (cur == 0x200C || cur == 0x200D || shen_is_harakat(cur)) {
      /* ZWNJ breaks joining; skip emitting zero-width codepoint into fixed cell grid */
      continue;
    }

    const ShenGlyphForm *cur_form = shen_find_form(cur);
    if (!cur_form) {
      out[n++] = cur;
      continue;
    }

    /* Check previous non-harakat character */
    int prev_joins_left = 0;
    for (size_t p = i; p > 0; p--) {
      uint32_t prev = in[p - 1];
      if (shen_is_harakat(prev)) continue;
      if (prev == 0x200C) {
        prev_joins_left = 0;
        break;
      }
      if (prev == 0x200D) {
        prev_joins_left = 1;
        break;
      }
      const ShenGlyphForm *pf = shen_find_form(prev);
      prev_joins_left = (pf && pf->joins_left) ? 1 : 0;
      break;
    }

    /* Handle LAM + ALEF family ligatures */
    if (cur == 0x0644 && i + 1 < len) {
      size_t nxt = i + 1;
      while (nxt < len && shen_is_harakat(in[nxt])) nxt++;
      if (nxt < len) {
        uint32_t a = in[nxt];
        uint32_t lig_iso = 0, lig_fin = 0;
        if (a == 0x0622) { lig_iso = 0xFEF5; lig_fin = 0xFEF6; }
        else if (a == 0x0623) { lig_iso = 0xFEF7; lig_fin = 0xFEF8; }
        else if (a == 0x0625) { lig_iso = 0xFEF9; lig_fin = 0xFEFA; }
        else if (a == 0x0627) { lig_iso = 0xFEFB; lig_fin = 0xFEFC; }
        if (lig_iso != 0) {
          out[n++] = (prev_joins_left && cur_form->joins_right) ? lig_fin : lig_iso;
          i = nxt;
          continue;
        }
      }
    }

    /* Check next non-harakat character */
    int next_joins_right = 0;
    for (size_t q = i + 1; q < len; q++) {
      uint32_t nxt = in[q];
      if (shen_is_harakat(nxt)) continue;
      if (nxt == 0x200C) {
        next_joins_right = 0;
        break;
      }
      if (nxt == 0x200D) {
        next_joins_right = 1;
        break;
      }
      const ShenGlyphForm *nf = shen_find_form(nxt);
      next_joins_right = (nf && nf->joins_right) ? 1 : 0;
      break;
    }

    int conn_prev = (prev_joins_left && cur_form->joins_right);
    int conn_next = (next_joins_right && cur_form->joins_left);

    if (conn_prev && conn_next) out[n++] = cur_form->med;
    else if (conn_prev) out[n++] = cur_form->fin;
    else if (conn_next) out[n++] = cur_form->ini;
    else out[n++] = cur_form->iso;
  }
  return n;
}

static inline uint32_t shen_mirror_bracket(uint32_t cp) {
  switch (cp) {
  case '(': return ')';
  case ')': return '(';
  case '[': return ']';
  case ']': return '[';
  case '{': return '}';
  case '}': return '{';
  case '<': return '>';
  case '>': return '<';
  default: return cp;
  }
}

static inline int shen_is_neutral(uint32_t cp) {
  return cp == ' ' || cp == '\t' || cp == ',' || cp == '.' || cp == '!' ||
         cp == '?' || cp == ':' || cp == ';' || cp == '-' || cp == '(' ||
         cp == ')' || cp == '[' || cp == ']' || cp == '{' || cp == '}' ||
         cp == 0x060C || cp == 0x061B || cp == 0x061F || cp == 0x00AB ||
         cp == 0x00BB;
}

/* Reorder shaped codepoints to visual LTR grid order for terminal output */
static inline size_t shen_bidi_visual_order(const uint32_t *shaped, size_t len,
                                            uint32_t *visual, size_t max_out) {
  int has_rtl = 0;
  for (size_t i = 0; i < len; i++) {
    if (shen_is_rtl_cp(shaped[i])) {
      has_rtl = 1;
      break;
    }
  }
  if (!has_rtl) {
    size_t n = len < max_out ? len : max_out;
    memcpy(visual, shaped, n * sizeof(uint32_t));
    return n;
  }

  /* Reverse entire line into RTL visual base, then un-reverse embedded LTR runs */
  size_t n = len < max_out ? len : max_out;
  for (size_t i = 0; i < n; i++) {
    visual[i] = shen_mirror_bracket(shaped[n - 1 - i]);
  }

  size_t i = 0;
  while (i < n) {
    uint32_t cp = visual[i];
    int is_ltr_strong =
        (!shen_is_rtl_cp(cp) && !shen_is_neutral(cp)) ||
        (cp >= '0' && cp <= '9') || (cp >= 0x06F0 && cp <= 0x06F9) ||
        (cp >= 0x0660 && cp <= 0x0669);
    if (!is_ltr_strong) {
      i++;
      continue;
    }
    size_t start = i;
    size_t end = i + 1;
    while (end < n) {
      uint32_t c = visual[end];
      if (shen_is_rtl_cp(c)) break;
      if (shen_is_neutral(c)) {
        /* Include neutral only if followed by another LTR strong char */
        size_t look = end + 1;
        int more_ltr = 0;
        while (look < n && shen_is_neutral(visual[look])) look++;
        if (look < n && !shen_is_rtl_cp(visual[look])) more_ltr = 1;
        if (!more_ltr) break;
      }
      end++;
    }
    /* Reverse [start, end) back to LTR order */
    for (size_t l = start, r = end - 1; l < r; l++, r--) {
      uint32_t tmp = visual[l];
      visual[l] = shen_mirror_bracket(visual[r]);
      visual[r] = shen_mirror_bracket(tmp);
    }
    if (start == end - 1) {
      visual[start] = shen_mirror_bracket(visual[start]);
    }
    i = end;
  }

  return n;
}

/* Initial/final forms are horizontal mirror images.  In --logical mode the
 * glyphs are displayed left-to-right, so swap them to keep the pen strokes on
 * the correct side of each letter.  Both members exist in the shipped TTFs. */
static const uint16_t shen_ltr_form_pairs[][2] = {
    {0xFB57, 0xFB58}, {0xFB7B, 0xFB7C}, {0xFB8F, 0xFB90}, {0xFB93, 0xFB94},
    {0xFBFD, 0xFBFE}, {0xFE90, 0xFE91}, {0xFE96, 0xFE97}, {0xFE9A, 0xFE9B},
    {0xFE9E, 0xFE9F}, {0xFEA2, 0xFEA3}, {0xFEA6, 0xFEA7}, {0xFEB2, 0xFEB3},
    {0xFEB6, 0xFEB7}, {0xFEBA, 0xFEBB}, {0xFEBE, 0xFEBF}, {0xFEC2, 0xFEC3},
    {0xFEC6, 0xFEC7}, {0xFECA, 0xFECB}, {0xFECE, 0xFECF}, {0xFED2, 0xFED3},
    {0xFED6, 0xFED7}, {0xFEDA, 0xFEDB}, {0xFEDE, 0xFEDF}, {0xFEE2, 0xFEE3},
    {0xFEE6, 0xFEE7}, {0xFEEA, 0xFEEB}, {0xFEF2, 0xFEF3}};

static inline uint32_t shen_ltr_form(uint32_t cp) {
  for (size_t i = 0; i < sizeof(shen_ltr_form_pairs) / sizeof(shen_ltr_form_pairs[0]); i++) {
    if (cp == shen_ltr_form_pairs[i][0]) return shen_ltr_form_pairs[i][1];
    if (cp == shen_ltr_form_pairs[i][1]) return shen_ltr_form_pairs[i][0];
  }
  return cp;
}

/* Process a single line (without trailing \n), preserving ANSI CSI sequences */
static inline size_t shen_process_line_ex(const char *line, size_t len,
                                          char *out_utf8, size_t out_cap,
                                          int visual_order) {
  /* Fast path: pure ASCII with no high-bit UTF-8 bytes */
  int has_utf8 = 0;
  for (size_t i = 0; i < len; i++) {
    if ((unsigned char)line[i] >= 0x80) {
      has_utf8 = 1;
      break;
    }
  }
  if (!has_utf8) {
    size_t n = len < out_cap ? len : out_cap;
    memcpy(out_utf8, line, n);
    return n;
  }

  /* Strip/track ANSI sequences or process plain segment */
  uint32_t *raw_cp = (uint32_t *)malloc((len + 4) * sizeof(uint32_t));
  uint32_t *shaped_cp = (uint32_t *)malloc((len + 4) * sizeof(uint32_t));
  uint32_t *visual_cp = (uint32_t *)malloc((len + 4) * sizeof(uint32_t));
  if (!raw_cp || !shaped_cp || !visual_cp) {
    free(raw_cp);
    free(shaped_cp);
    free(visual_cp);
    return 0;
  }

  /* Extract printable text while preserving ANSI SGR codes at segment boundaries */
  size_t written = 0;
  size_t pos = 0;
  while (pos < len) {
    if (line[pos] == '\x1b' && pos + 1 < len && line[pos + 1] == '[') {
      size_t seq_start = pos;
      pos += 2;
      while (pos < len && (unsigned char)line[pos] >= 0x20 &&
             (unsigned char)line[pos] <= 0x3F) {
        pos++;
      }
      if (pos < len) pos++;
      size_t seq_len = pos - seq_start;
      if (written + seq_len < out_cap) {
        memcpy(out_utf8 + written, line + seq_start, seq_len);
        written += seq_len;
      }
      continue;
    }

    size_t seg_start = pos;
    while (pos < len && !(line[pos] == '\x1b' && pos + 1 < len && line[pos + 1] == '[')) {
      pos++;
    }
    size_t seg_len = pos - seg_start;
    size_t cp_len = shen_utf8_decode(line + seg_start, seg_len, raw_cp, len + 4);
    size_t sh_len = shen_shape_logical(raw_cp, cp_len, shaped_cp, len + 4);
    /* visual_order = 1: LTR-grid visual order (default RTL terminal layout).
     * visual_order = 0: keep the logical (typed) order, so a long sentence is
     * never read back-to-front and never wraps clause-by-clause in reverse. */
    size_t vis_len;
    if (visual_order) {
      vis_len = shen_bidi_visual_order(shaped_cp, sh_len, visual_cp, len + 4);
    } else {
      vis_len = sh_len < len + 4 ? sh_len : len + 4;
      for (size_t k = 0; k < vis_len; k++)
        visual_cp[k] = shen_ltr_form(shaped_cp[k]);
    }
    for (size_t k = 0; k < vis_len; k++) {
      if (written + 4 >= out_cap) break;
      written += shen_utf8_encode_cp(visual_cp[k], out_utf8 + written);
    }
  }

  free(raw_cp);
  free(shaped_cp);
  free(visual_cp);
  return written;
}

/* Default: full RTL visual reordering (correct on a classic terminal grid). */
static inline size_t shen_process_line(const char *line, size_t len,
                                       char *out_utf8, size_t out_cap) {
  return shen_process_line_ex(line, len, out_utf8, out_cap, 1);
}

/* Logical order: letters keep the order they were typed in.  Handy when the
 * sentence is longer than the terminal width — wrapping then stays in order. */
static inline size_t shen_process_line_logical(const char *line, size_t len,
                                               char *out_utf8, size_t out_cap) {
  return shen_process_line_ex(line, len, out_utf8, out_cap, 0);
}

#endif
