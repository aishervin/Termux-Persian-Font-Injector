import bitmapHeaderRaw from '../../repo/src/bitmap_font_8x16.h?raw';

export interface GlyphForm {
  base: number;
  name: string;
  iso: number;
  fin: number;
  ini: number;
  med: number;
  joinsRight: boolean;
  joinsLeft: boolean;
}

export const PERSIAN_FORMS: GlyphForm[] = [
  {base: 0x0621, name: 'Hamza (ء)', iso: 0xfe80, fin: 0xfe80, ini: 0xfe80, med: 0xfe80, joinsRight: false, joinsLeft: false},
  {base: 0x0622, name: 'Alef Madda (آ)', iso: 0xfe81, fin: 0xfe82, ini: 0xfe81, med: 0xfe82, joinsRight: true, joinsLeft: false},
  {base: 0x0623, name: 'Alef Hamza Above (أ)', iso: 0xfe83, fin: 0xfe84, ini: 0xfe83, med: 0xfe84, joinsRight: true, joinsLeft: false},
  {base: 0x0624, name: 'Waw Hamza (ؤ)', iso: 0xfe85, fin: 0xfe86, ini: 0xfe85, med: 0xfe86, joinsRight: true, joinsLeft: false},
  {base: 0x0625, name: 'Alef Hamza Below (إ)', iso: 0xfe87, fin: 0xfe88, ini: 0xfe87, med: 0xfe88, joinsRight: true, joinsLeft: false},
  {base: 0x0626, name: 'Yeh Hamza (ئ)', iso: 0xfe89, fin: 0xfe8a, ini: 0xfe8b, med: 0xfe8c, joinsRight: true, joinsLeft: true},
  {base: 0x0627, name: 'Alef (ا)', iso: 0xfe8d, fin: 0xfe8e, ini: 0xfe8d, med: 0xfe8e, joinsRight: true, joinsLeft: false},
  {base: 0x0628, name: 'Beh (ب)', iso: 0xfe8f, fin: 0xfe90, ini: 0xfe91, med: 0xfe92, joinsRight: true, joinsLeft: true},
  {base: 0x067e, name: 'Peh (پ)', iso: 0xfb56, fin: 0xfb57, ini: 0xfb58, med: 0xfb59, joinsRight: true, joinsLeft: true},
  {base: 0x062a, name: 'Teh (ت)', iso: 0xfe95, fin: 0xfe96, ini: 0xfe97, med: 0xfe98, joinsRight: true, joinsLeft: true},
  {base: 0x062b, name: 'Theh (ث)', iso: 0xfe99, fin: 0xfe9a, ini: 0xfe9b, med: 0xfe9c, joinsRight: true, joinsLeft: true},
  {base: 0x062c, name: 'Jeem (ج)', iso: 0xfe9d, fin: 0xfe9e, ini: 0xfe9f, med: 0xfea0, joinsRight: true, joinsLeft: true},
  {base: 0x0686, name: 'Tcheh (چ)', iso: 0xfb7a, fin: 0xfb7b, ini: 0xfb7c, med: 0xfb7d, joinsRight: true, joinsLeft: true},
  {base: 0x062d, name: 'Hah (ح)', iso: 0xfea1, fin: 0xfea2, ini: 0xfea3, med: 0xfea4, joinsRight: true, joinsLeft: true},
  {base: 0x062e, name: 'Khah (خ)', iso: 0xfea5, fin: 0xfea6, ini: 0xfea7, med: 0xfea8, joinsRight: true, joinsLeft: true},
  {base: 0x062f, name: 'Dal (د)', iso: 0xfea9, fin: 0xfeaa, ini: 0xfea9, med: 0xfeaa, joinsRight: true, joinsLeft: false},
  {base: 0x0630, name: 'Thal (ذ)', iso: 0xfeab, fin: 0xfeac, ini: 0xfeab, med: 0xfeac, joinsRight: true, joinsLeft: false},
  {base: 0x0631, name: 'Reh (ر)', iso: 0xfead, fin: 0xfeae, ini: 0xfead, med: 0xfeae, joinsRight: true, joinsLeft: false},
  {base: 0x0632, name: 'Zain (ز)', iso: 0xfeaf, fin: 0xfeb0, ini: 0xfeaf, med: 0xfeb0, joinsRight: true, joinsLeft: false},
  {base: 0x0698, name: 'Jeh (ژ)', iso: 0xfb8a, fin: 0xfb8b, ini: 0xfb8a, med: 0xfb8b, joinsRight: true, joinsLeft: false},
  {base: 0x0633, name: 'Seen (س)', iso: 0xfeb1, fin: 0xfeb2, ini: 0xfeb3, med: 0xfeb4, joinsRight: true, joinsLeft: true},
  {base: 0x0634, name: 'Sheen (ش)', iso: 0xfeb5, fin: 0xfeb6, ini: 0xfeb7, med: 0xfeb8, joinsRight: true, joinsLeft: true},
  {base: 0x0635, name: 'Sad (ص)', iso: 0xfeb9, fin: 0xfeba, ini: 0xfebb, med: 0xfebc, joinsRight: true, joinsLeft: true},
  {base: 0x0636, name: 'Dad (ض)', iso: 0xfebd, fin: 0xfebe, ini: 0xfebf, med: 0xfec0, joinsRight: true, joinsLeft: true},
  {base: 0x0637, name: 'Tah (ط)', iso: 0xfec1, fin: 0xfec2, ini: 0xfec3, med: 0xfec4, joinsRight: true, joinsLeft: true},
  {base: 0x0638, name: 'Zah (ظ)', iso: 0xfec5, fin: 0xfec6, ini: 0xfec7, med: 0xfec8, joinsRight: true, joinsLeft: true},
  {base: 0x0639, name: 'Ain (ع)', iso: 0xfec9, fin: 0xfeca, ini: 0xfecb, med: 0xfecc, joinsRight: true, joinsLeft: true},
  {base: 0x063a, name: 'Ghain (غ)', iso: 0xfecd, fin: 0xfece, ini: 0xfecf, med: 0xfed0, joinsRight: true, joinsLeft: true},
  {base: 0x0641, name: 'Feh (ف)', iso: 0xfed1, fin: 0xfed2, ini: 0xfed3, med: 0xfed4, joinsRight: true, joinsLeft: true},
  {base: 0x0642, name: 'Qaf (ق)', iso: 0xfed5, fin: 0xfed6, ini: 0xfed7, med: 0xfed8, joinsRight: true, joinsLeft: true},
  {base: 0x06a9, name: 'Keheh (ک)', iso: 0xfb8e, fin: 0xfb8f, ini: 0xfb90, med: 0xfb91, joinsRight: true, joinsLeft: true},
  {base: 0x0643, name: 'Arabic Kaf (ك)', iso: 0xfed9, fin: 0xfeda, ini: 0xfedb, med: 0xfedc, joinsRight: true, joinsLeft: true},
  {base: 0x06af, name: 'Gaf (گ)', iso: 0xfb92, fin: 0xfb93, ini: 0xfb94, med: 0xfb95, joinsRight: true, joinsLeft: true},
  {base: 0x0644, name: 'Lam (ل)', iso: 0xfedd, fin: 0xfede, ini: 0xfedf, med: 0xfee0, joinsRight: true, joinsLeft: true},
  {base: 0x0645, name: 'Meem (م)', iso: 0xfee1, fin: 0xfee2, ini: 0xfee3, med: 0xfee4, joinsRight: true, joinsLeft: true},
  {base: 0x0646, name: 'Noon (ن)', iso: 0xfee5, fin: 0xfee6, ini: 0xfee7, med: 0xfee8, joinsRight: true, joinsLeft: true},
  {base: 0x0648, name: 'Waw (و)', iso: 0xfeed, fin: 0xfeee, ini: 0xfeed, med: 0xfeee, joinsRight: true, joinsLeft: false},
  {base: 0x0647, name: 'Heh (ه)', iso: 0xfee9, fin: 0xfeea, ini: 0xfeeb, med: 0xfeec, joinsRight: true, joinsLeft: true},
  {base: 0x06cc, name: 'Farsi Yeh (ی)', iso: 0xfbfc, fin: 0xfbfd, ini: 0xfbfe, med: 0xfbff, joinsRight: true, joinsLeft: true},
  {base: 0x064a, name: 'Arabic Yeh (ي)', iso: 0xfef1, fin: 0xfef2, ini: 0xfef3, med: 0xfef4, joinsRight: true, joinsLeft: true},
  {base: 0x0649, name: 'Alef Maksura (ى)', iso: 0xfeef, fin: 0xfef0, ini: 0xfeef, med: 0xfef0, joinsRight: true, joinsLeft: false},
  {base: 0x0629, name: 'Teh Marbuta (ة)', iso: 0xfe93, fin: 0xfe94, ini: 0xfe93, med: 0xfe94, joinsRight: true, joinsLeft: false},
  {base: 0x0640, name: 'Tatweel (ـ)', iso: 0x0640, fin: 0x0640, ini: 0x0640, med: 0x0640, joinsRight: true, joinsLeft: true},
];

const FORM_MAP = new Map<number, GlyphForm>(PERSIAN_FORMS.map((f) => [f.base, f]));

function parseBitmapGlyphs(headerSrc: string): Map<number, number[]> {
  const map = new Map<number, number[]>();
  const regex = /\{\s*(0x[0-9A-Fa-f]+|'[^']')\s*,\s*\{([^}]+)\}\s*\}/g;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(headerSrc)) !== null) {
    const cpRaw = m[1];
    const cp = cpRaw.startsWith("'") ? cpRaw.charCodeAt(1) : parseInt(cpRaw, 16);
    const rows = m[2].split(',').map((s) => parseInt(s.trim(), 16));
    map.set(cp, rows);
  }
  return map;
}

export const BITMAP_GLYPHS = parseBitmapGlyphs(bitmapHeaderRaw);

function lookupBitmap(cp: number): number[] | undefined {
  let mapped = cp;
  if (mapped === 0xfef1) mapped = 0xfbfc;
  else if (mapped === 0xfef2) mapped = 0xfbfd;
  else if (mapped === 0xfef3) mapped = 0xfbfe;
  else if (mapped === 0xfef4) mapped = 0xfbff;
  else if (mapped === 0xfed9) mapped = 0xfb8e;
  else if (mapped === 0xfeda) mapped = 0xfb8f;
  else if (mapped === 0xfedb) mapped = 0xfb90;
  else if (mapped === 0xfedc) mapped = 0xfb91;
  else if (mapped >= 97 && mapped <= 122) mapped = mapped - 32;
  return BITMAP_GLYPHS.get(mapped);
}

function isRtlCp(cp: number): boolean {
  if (
    (cp >= 0x0600 && cp <= 0x06ff) ||
    (cp >= 0x0750 && cp <= 0x077f) ||
    (cp >= 0x08a0 && cp <= 0x08ff) ||
    (cp >= 0xfb50 && cp <= 0xfdff) ||
    (cp >= 0xfe70 && cp <= 0xfeff)
  ) {
    if ((cp >= 0x0660 && cp <= 0x0669) || (cp >= 0x06f0 && cp <= 0x06f9)) {
      return false;
    }
    return true;
  }
  return false;
}

function isHarakat(cp: number): boolean {
  return (cp >= 0x064b && cp <= 0x065f) || cp === 0x0670;
}

function isNeutral(cp: number): boolean {
  return (
    cp === 0x20 ||
    cp === 0x09 ||
    cp === 0x2c ||
    cp === 0x2e ||
    cp === 0x21 ||
    cp === 0x3f ||
    cp === 0x3a ||
    cp === 0x3b ||
    cp === 0x2d ||
    cp === 0x28 ||
    cp === 0x29 ||
    cp === 0x5b ||
    cp === 0x5d ||
    cp === 0x7b ||
    cp === 0x7d ||
    cp === 0x060c ||
    cp === 0x061b ||
    cp === 0x061f ||
    cp === 0x00ab ||
    cp === 0x00bb
  );
}

function mirrorBracket(cp: number): number {
  switch (cp) {
    case 0x28: return 0x29;
    case 0x29: return 0x28;
    case 0x5b: return 0x5d;
    case 0x5d: return 0x5b;
    case 0x7b: return 0x7d;
    case 0x7d: return 0x7b;
    case 0x3c: return 0x3e;
    case 0x3e: return 0x3c;
    default: return cp;
  }
}

export interface ShapedCell {
  codePoint: number;
  char: string;
  hex: string;
  formKind: 'Isolated' | 'Final' | 'Initial' | 'Medial' | 'Ligature' | 'LTR';
}

export interface ProcessedLine {
  visualString: string;
  cells: ShapedCell[];
  brailleLines: string[];
  halfBlockLines: string[];
  brokenTermuxCells: string[];
}

function classifyForm(cp: number): ShapedCell['formKind'] {
  if (cp >= 0xfef5 && cp <= 0xfefc) return 'Ligature';
  for (const f of PERSIAN_FORMS) {
    if (f.med === cp && f.med !== f.iso) return 'Medial';
    if (f.ini === cp && f.ini !== f.iso) return 'Initial';
    if (f.fin === cp && f.fin !== f.iso) return 'Final';
    if (f.iso === cp) return 'Isolated';
  }
  return 'LTR';
}

export function processTerminalLine(input: string): ProcessedLine {
  /* A plain space would occupy a full cell and show up as an empty keycap
   * tile.  Replace it with ZWNJ: zero width (no empty block) while still
   * breaking the join, so the last/first letter forms stay correct. */
  const normalizedInput = input.replace(/ /g, '\u200c');
  const cps = Array.from(normalizedInput).map((ch) => ch.codePointAt(0) ?? 0x20);
  const brokenTermuxCells = Array.from(input);

  // 1. Contextual Shaping
  const shaped: number[] = [];
  for (let i = 0; i < cps.length; i++) {
    const cur = cps[i];
    if (cur === 0x200c || cur === 0x200d || isHarakat(cur)) continue;

    const curForm = FORM_MAP.get(cur);
    if (!curForm) {
      shaped.push(cur);
      continue;
    }

    let prevJoinsLeft = false;
    for (let p = i; p > 0; p--) {
      const prev = cps[p - 1];
      if (isHarakat(prev)) continue;
      if (prev === 0x200c) { prevJoinsLeft = false; break; }
      if (prev === 0x200d) { prevJoinsLeft = true; break; }
      const pf = FORM_MAP.get(prev);
      prevJoinsLeft = Boolean(pf?.joinsLeft);
      break;
    }

    if (cur === 0x0644 && i + 1 < cps.length) {
      let nxt = i + 1;
      while (nxt < cps.length && isHarakat(cps[nxt])) nxt++;
      if (nxt < cps.length) {
        const a = cps[nxt];
        let ligIso = 0;
        let ligFin = 0;
        if (a === 0x0622) { ligIso = 0xfef5; ligFin = 0xfef6; }
        else if (a === 0x0623) { ligIso = 0xfef7; ligFin = 0xfef8; }
        else if (a === 0x0625) { ligIso = 0xfef9; ligFin = 0xfefa; }
        else if (a === 0x0627) { ligIso = 0xfefb; ligFin = 0xfefc; }
        if (ligIso !== 0) {
          shaped.push(prevJoinsLeft && curForm.joinsRight ? ligFin : ligIso);
          i = nxt;
          continue;
        }
      }
    }

    let nextJoinsRight = false;
    for (let q = i + 1; q < cps.length; q++) {
      const nxt = cps[q];
      if (isHarakat(nxt)) continue;
      if (nxt === 0x200c) { nextJoinsRight = false; break; }
      if (nxt === 0x200d) { nextJoinsRight = true; break; }
      const nf = FORM_MAP.get(nxt);
      nextJoinsRight = Boolean(nf?.joinsRight);
      break;
    }

    const connPrev = prevJoinsLeft && curForm.joinsRight;
    const connNext = nextJoinsRight && curForm.joinsLeft;
    if (connPrev && connNext) shaped.push(curForm.med);
    else if (connPrev) shaped.push(curForm.fin);
    else if (connNext) shaped.push(curForm.ini);
    else shaped.push(curForm.iso);
  }

  // 2. BiDi visual reordering for LTR terminal grid
  const hasRtl = shaped.some(isRtlCp);
  let visual: number[];
  if (!hasRtl) {
    visual = shaped;
  } else {
    visual = [...shaped].reverse().map(mirrorBracket);
    let i = 0;
    while (i < visual.length) {
      const cp = visual[i];
      const isLtrStrong =
        (!isRtlCp(cp) && !isNeutral(cp)) ||
        (cp >= 0x30 && cp <= 0x39) ||
        (cp >= 0x06f0 && cp <= 0x06f9) ||
        (cp >= 0x0660 && cp <= 0x0669);
      if (!isLtrStrong) {
        i++;
        continue;
      }
      const start = i;
      let end = i + 1;
      while (end < visual.length) {
        const c = visual[end];
        if (isRtlCp(c)) break;
        if (isNeutral(c)) {
          let look = end + 1;
          while (look < visual.length && isNeutral(visual[look])) look++;
          if (look >= visual.length || isRtlCp(visual[look])) break;
        }
        end++;
      }
      for (let l = start, r = end - 1; l < r; l++, r--) {
        const tmp = visual[l];
        visual[l] = mirrorBracket(visual[r]);
        visual[r] = mirrorBracket(tmp);
      }
      if (start === end - 1) {
        visual[start] = mirrorBracket(visual[start]);
      }
      i = end;
    }
  }

  const cells: ShapedCell[] = visual.map((cp) => ({
    codePoint: cp,
    char: String.fromCodePoint(cp),
    hex: `U+${cp.toString(16).toUpperCase().padStart(4, '0')}`,
    formKind: classifyForm(cp),
  }));

  const visualString = cells.map((c) => c.char).join('');

  // 3. Braille dot-matrix renderer (3 rows x 4 cols per 8x12 glyph)
  const bitMap = [
    [0x01, 0x08],
    [0x02, 0x10],
    [0x04, 0x20],
    [0x40, 0x80],
  ];
  const brailleLines: string[] = [];
  for (let brow = 0; brow < 3; brow++) {
    const y0 = brow * 4;
    let rowOut = '';
    for (const cp of visual) {
      const bmp = lookupBitmap(cp);
      for (let bcol = 0; bcol < 4; bcol++) {
        const x0 = bcol * 2;
        let mask = 0;
        if (bmp) {
          for (let dy = 0; dy < 4; dy++) {
            const rowbits = bmp[y0 + dy] ?? 0;
            for (let dx = 0; dx < 2; dx++) {
              if (rowbits & (1 << (7 - (x0 + dx)))) {
                mask |= bitMap[dy][dx];
              }
            }
          }
        }
        rowOut += String.fromCodePoint(0x2800 + mask);
      }
    }
    brailleLines.push(rowOut);
  }

  // 4. Half-Block pixel renderer (6 rows x 8 cols per 8x12 glyph)
  const halfBlockLines: string[] = [];
  for (let y = 0; y < 12; y += 2) {
    let rowOut = '';
    for (const cp of visual) {
      const bmp = lookupBitmap(cp);
      for (let x = 0; x < 8; x++) {
        const top = bmp ? ((bmp[y] ?? 0) >> (7 - x)) & 1 : 0;
        const bot = bmp ? ((bmp[y + 1] ?? 0) >> (7 - x)) & 1 : 0;
        if (top && bot) rowOut += '█';
        else if (top) rowOut += '▀';
        else if (bot) rowOut += '▄';
        else rowOut += ' ';
      }
    }
    halfBlockLines.push(rowOut);
  }

  return {
    visualString,
    cells,
    brailleLines,
    halfBlockLines,
    brokenTermuxCells,
  };
}
