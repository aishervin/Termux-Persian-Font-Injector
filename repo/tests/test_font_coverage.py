#!/usr/bin/env python3
"""Verify the generated SHEN TrueType fonts keep a complete terminal grid.

Runs with the Python standard library only (no fontTools needed):

  * every printable ASCII codepoint exists (shell punctuation used to be missing,
    which forced Android font fallback and broke monospace alignment);
  * box-drawing and block-element glyphs exist and are full-bleed, so TUI frames
    and progress bars tile seamlessly;
  * every advance width equals the 1024-unit cell (true monospace);
  * every glyph stays inside the em box;
  * Block-Tiles Persian forms are inset (chamfered tile) while Mono forms weld
    edge-to-edge (zero-gap joining).
"""

import os
import struct
import sys

UPEM = 1024
ASCENT, DESCENT = 860, -164

BOX_CODEPOINTS = [
    0x2500, 0x2502, 0x250C, 0x2510, 0x2514, 0x2518, 0x251C, 0x2524,
    0x252C, 0x2534, 0x253C, 0x2550, 0x2551, 0x2554, 0x2557, 0x255A,
    0x255D, 0x2560, 0x2563, 0x2566, 0x2569, 0x256C, 0x2580, 0x2581,
    0x2582, 0x2583, 0x2584, 0x2585, 0x2586, 0x2587, 0x2588, 0x2589,
    0x258A, 0x258B, 0x258C, 0x258D, 0x258E, 0x258F, 0x2590, 0x2591,
    0x2592, 0x2593, 0x2594, 0x2595,
]


def fail(msg):
    print("FONT TEST FAILED: " + msg, file=sys.stderr)
    sys.exit(1)


def load_tables(path):
    with open(path, "rb") as fh:
        data = fh.read()
    if len(data) < 12:
        fail(f"{path}: truncated sfnt header")
    version, num = struct.unpack(">IH", data[:6])
    if version not in (0x00010000, 0x4F54544F):
        fail(f"{path}: not a TrueType/OpenType font (sfnt 0x{version:08X})")
    tables = {}
    for i in range(num):
        tag, _cs, off, ln = struct.unpack(">4sIII", data[12 + 16 * i:28 + 16 * i])
        tables[tag.decode("latin-1")] = (off, ln)
    for required in ("head", "hhea", "hmtx", "maxp", "loca", "glyf", "cmap"):
        if required not in tables:
            fail(f"{path}: missing required table '{required}'")
    return data, tables


def parse_cmap(data, tables):
    cmap_off = tables["cmap"][0]
    count = struct.unpack(">H", data[cmap_off + 2:cmap_off + 4])[0]
    sub = None
    for i in range(count):
        pid, eid, off = struct.unpack(
            ">HHI", data[cmap_off + 4 + 8 * i:cmap_off + 12 + 8 * i])
        fmt = struct.unpack(">H", data[cmap_off + off:cmap_off + off + 2])[0]
        if fmt == 4:
            sub = cmap_off + off
    if sub is None:
        fail("font has no format-4 Unicode cmap")
    seg_x2 = struct.unpack(">H", data[sub + 6:sub + 8])[0]
    seg = seg_x2 // 2
    ends = struct.unpack(">%dH" % seg, data[sub + 14:sub + 14 + seg_x2])
    starts = struct.unpack(">%dH" % seg, data[sub + 16 + seg_x2:sub + 16 + 2 * seg_x2])
    delta = struct.unpack(">%dh" % seg, data[sub + 16 + 2 * seg_x2:sub + 16 + 3 * seg_x2])
    range_off = sub + 16 + 3 * seg_x2
    ranges = struct.unpack(">%dH" % seg, data[range_off:range_off + 2 * seg])
    mapping = {}
    for i, (start, end) in enumerate(zip(starts, ends)):
        for cp in range(start, end + 1):
            if cp == 0xFFFF:
                continue
            if ranges[i] == 0:
                gid = (cp + delta[i]) & 0xFFFF
            else:
                addr = range_off + 2 * i + ranges[i] + 2 * (cp - start)
                gid = struct.unpack(">H", data[addr:addr + 2])[0]
                if gid:
                    gid = (gid + delta[i]) & 0xFFFF
            if gid == 0:
                fail("U+%04X maps to .notdef" % cp)
            mapping[cp] = gid
    return mapping


def glyph_bounds(data, tables, mapping):
    head = tables["head"][0]
    index_to_loc = struct.unpack(">h", data[head + 50:head + 52])[0]
    loca = tables["loca"][0]
    glyf = tables["glyf"][0]
    num_glyphs = struct.unpack(
        ">H", data[tables["maxp"][0] + 4:tables["maxp"][0] + 6])[0]
    if index_to_loc == 0:
        offsets = [struct.unpack(">H", data[loca + 2 * i:loca + 2 * i + 2])[0] * 2
                   for i in range(num_glyphs + 1)]
    else:
        offsets = [struct.unpack(">I", data[loca + 4 * i:loca + 4 * i + 4])[0]
                   for i in range(num_glyphs + 1)]
    bounds = {}
    for cp, gid in mapping.items():
        start, end = offsets[gid], offsets[gid + 1]
        if end <= start:
            continue
        bounds[cp] = struct.unpack(">hhhh", data[glyf + start + 2:glyf + start + 10])
    return bounds


def advance_widths(data, tables):
    hhea = tables["hhea"][0]
    num = struct.unpack(">H", data[hhea + 34:hhea + 36])[0]
    hmtx = tables["hmtx"][0]
    return [struct.unpack(">H", data[hmtx + 4 * i:hmtx + 4 * i + 2])[0]
            for i in range(num)]


def check_font(path, tag):
    data, tables = load_tables(path)
    mapping = parse_cmap(data, tables)
    bounds = glyph_bounds(data, tables, mapping)
    advances = advance_widths(data, tables)

    missing_ascii = [cp for cp in range(0x20, 0x7F) if cp not in mapping]
    if missing_ascii:
        fail("%s: missing printable ASCII %s" % (tag, "".join(map(chr, missing_ascii))))

    missing_box = [cp for cp in BOX_CODEPOINTS if cp not in mapping]
    if missing_box:
        fail("%s: missing box/block glyphs %s" % (tag, [hex(c) for c in missing_box]))

    odd_advances = sorted({a for a in advances if a != UPEM})
    if odd_advances:
        fail("%s: non-monospace advances %s" % (tag, odd_advances))

    for cp, (xmin, ymin, xmax, ymax) in bounds.items():
        if xmin < 0 or xmax > UPEM or ymin < DESCENT or ymax > ASCENT:
            fail("%s: U+%04X escapes em box %s" % (tag, cp, (xmin, ymin, xmax, ymax)))

    # Full-bleed glyphs must touch the cell edges exactly.
    for cp in (0x2500, 0x2588):
        b = bounds.get(cp)
        if not b or b[0] != 0 or b[2] != UPEM:
            fail("%s: U+%04X is not horizontally full-bleed (%s)" % (tag, cp, b))
    if 0x2588 in bounds:
        b = bounds[0x2588]
        if b[1] != DESCENT or b[3] != ASCENT:
            fail("%s: U+2588 is not vertically full-bleed (%s)" % (tag, b))
    b = bounds.get(0x2502)
    if not b or b[1] != DESCENT or b[3] != ASCENT:
        fail("%s: U+2502 does not span the full cell height (%s)" % (tag, b))

    # Persian presentation forms.
    forms = [cp for cp in mapping if 0xFE70 <= cp <= 0xFEFF]
    if len(forms) < 100:
        fail("%s: only %d Persian presentation forms" % (tag, len(forms)))
    xs = {(bounds[cp][0], bounds[cp][2]) for cp in forms if cp in bounds}

    if tag == "blocks":
        if xs != {(32, 992)}:
            fail("blocks: Persian tiles must be inset at x=32..992, got %s" % sorted(xs))
    else:
        welded = [cp for cp in forms
                  if cp in bounds and bounds[cp][0] == 0 and bounds[cp][2] == UPEM]
        if not welded:
            fail("mono: no edge-to-edge joining forms (zero-gap broken)")

    print("  %-6s %-34s %3d glyphs, %d Persian forms, %d advanced checks"
          % (tag, os.path.basename(path), len(mapping), len(forms), len(bounds)))


def main():
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    assets = os.path.join(root, "assets")
    targets = [
        ("blocks", os.path.join(assets, "SHEN-Persian-Blocks.ttf")),
        ("mono", os.path.join(assets, "SHEN-Persian-Mono.ttf")),
    ]
    if len(sys.argv) > 1:
        targets = [(os.path.basename(p).split("-")[-1].split(".")[0], p)
                   for p in sys.argv[1:]]
    print("==> Verifying TrueType coverage / monospace grid...")
    for tag, path in targets:
        if not os.path.isfile(path):
            fail("missing font asset: " + path)
        check_font(path, "blocks" if "Blocks" in path else "mono")
    print("All font coverage & grid tests passed!")


if __name__ == "__main__":
    main()
