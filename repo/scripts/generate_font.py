#!/usr/bin/env python3
"""
SHEN Termux Persian Font Injector — TrueType (.ttf) Block-Tile & Mono Builder
Generates:
  1. SHEN-Persian-Blocks.ttf : Negative-squared enclosed tiles (style of 🅷🅴🅻🅻🅾)
     for every Persian Presentation Form (U+FB50..FDFF, U+FE70..FEFF) + ASCII.
  2. SHEN-Persian-Mono.ttf   : Clean positive monospace variant.
Zero third-party dependencies required.
"""

import os
import struct
import sys

UPEM = 1024
CELL_W = 1024
TILE_GRID = 16
PIXEL_W = 56    # 16 * 56 = 896 (64px side padding -> crisp 1px gap between tiles)
PIXEL_H = 56    # 16 * 56 = 896
PAD_X = 64
ASCENT = 860
DESCENT = -164

# 16x16 positive stroke art ('.' = empty, '#' = letter stroke)
# Baseline is row 10. Connections extend to col 0 (left) and/or col 15 (right).
GLYPH_ART_16 = {
    0x0020: ["................"] * 16,
    # Persian Digits ۰-۹
    0x06F0: [
        "................",
        "................",
        "................",
        "................",
        ".......##.......",
        "......####......",
        ".....######.....",
        ".....######.....",
        "......####......",
        ".......##.......",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    0x06F1: [
        "................",
        "................",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
        "................",
        "................",
    ],
    0x06F2: [
        "................",
        "................",
        ".....##..##.....",
        ".....##..##.....",
        ".....######.....",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
        "................",
        "................",
    ],
    0x06F3: [
        "................",
        "................",
        "....##.##.##....",
        "....##.##.##....",
        "....########....",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
        "................",
        "................",
    ],
    0x06F4: [
        "................",
        "................",
        "......####......",
        ".....##.........",
        "......####......",
        ".........##.....",
        ".....######.....",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
        "................",
        "................",
    ],
    0x06F5: [
        "................",
        "................",
        "................",
        ".......##.......",
        "......####......",
        ".....##..##.....",
        "....##....##....",
        "....##....##....",
        ".....######.....",
        "......####......",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    0x06F6: [
        "................",
        "................",
        ".....#####......",
        "....##..........",
        ".....#####......",
        ".........##.....",
        "........##......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
        "................",
        "................",
    ],
    0x06F7: [
        "................",
        "................",
        "....##....##....",
        "....##....##....",
        "....##....##....",
        ".....##..##.....",
        ".....##..##.....",
        "......####......",
        "......####......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
        "................",
        "................",
    ],
    0x06F8: [
        "................",
        "................",
        ".......##.......",
        ".......##.......",
        "......####......",
        "......####......",
        ".....##..##.....",
        ".....##..##.....",
        "....##....##....",
        "....##....##....",
        "....##....##....",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    0x06F9: [
        "................",
        "................",
        ".....#####......",
        "....##...##.....",
        "....##...##.....",
        ".....######.....",
        ".........##.....",
        ".........##.....",
        ".........##.....",
        ".........##.....",
        ".........##.....",
        ".........##.....",
        "................",
        "................",
        "................",
        "................",
    ],

    # === Persian Presentation Forms ===
    # آ (Alef Madda)
    0xFE81: [
        "................",
        "....###..###....",
        "...##..###.##...",
        "................",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
        "................",
        "................",
    ],
    0xFE82: [
        "................",
        "....###..###....",
        "...##..###.##...",
        "................",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......#########",
        ".......#########",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    # ا (Alef)
    0xFE8D: [
        "................",
        "................",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
        "................",
        "................",
    ],
    0xFE8E: [
        "................",
        "................",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......##.......",
        ".......#########",
        ".......#########",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    # ب (Beh)
    0xFE8F: [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "...##......##...",
        "...##......##...",
        "...##......##...",
        "....########....",
        "................",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
    ],
    0xFE90: [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "...##......##...",
        "...##......##...",
        "...##......##...",
        "....############",
        "................",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
    ],
    0xFE91: [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "...........##...",
        "...........##...",
        "###########.....",
        "###########.....",
        "................",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
    ],
    0xFE92: [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        ".......##.......",
        ".......##.......",
        "################",
        "################",
        "................",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
    ],
    # پ (Peh)
    0xFB56: [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "...##......##...",
        "...##......##...",
        "...##......##...",
        "....########....",
        "................",
        ".....##..##.....",
        ".......##.......",
        "................",
        "................",
    ],
    0xFB57: [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "...##......##...",
        "...##......##...",
        "...##......##...",
        "....############",
        "................",
        ".....##..##.....",
        ".......##.......",
        "................",
        "................",
    ],
    0xFB58: [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "...........##...",
        "...........##...",
        "###########.....",
        "###########.....",
        "................",
        ".....##..##.....",
        ".......##.......",
        "................",
        "................",
    ],
    0xFB59: [
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        "................",
        ".......##.......",
        ".......##.......",
        "################",
        "################",
        "................",
        ".....##..##.....",
        ".......##.......",
        "................",
        "................",
    ],
    # ت (Teh)
    0xFE95: [
        "................",
        "................",
        "................",
        "................",
        ".....##..##.....",
        ".....##..##.....",
        "................",
        "...##......##...",
        "...##......##...",
        "...##......##...",
        "....########....",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    0xFE96: [
        "................",
        "................",
        "................",
        "................",
        ".....##..##.....",
        ".....##..##.....",
        "................",
        "...##......##...",
        "...##......##...",
        "...##......##...",
        "....############",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    0xFE97: [
        "................",
        "................",
        "................",
        "................",
        ".....##..##.....",
        ".....##..##.....",
        "................",
        "...........##...",
        "...........##...",
        "###########.....",
        "###########.....",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    0xFE98: [
        "................",
        "................",
        "................",
        "................",
        ".....##..##.....",
        ".....##..##.....",
        "................",
        ".......##.......",
        ".......##.......",
        "################",
        "################",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    # ث (Theh)
    0xFE99: [
        "................",
        "................",
        ".......##.......",
        ".......##.......",
        ".....##..##.....",
        "................",
        "................",
        "...##......##...",
        "...##......##...",
        "...##......##...",
        "....########....",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    0xFE9A: [
        "................",
        "................",
        ".......##.......",
        ".......##.......",
        ".....##..##.....",
        "................",
        "................",
        "...##......##...",
        "...##......##...",
        "...##......##...",
        "....############",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    0xFE9B: [
        "................",
        "................",
        ".......##.......",
        ".......##.......",
        ".....##..##.....",
        "................",
        "................",
        "...........##...",
        "...........##...",
        "###########.....",
        "###########.....",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    0xFE9C: [
        "................",
        "................",
        ".......##.......",
        ".......##.......",
        ".....##..##.....",
        "................",
        "................",
        ".......##.......",
        ".......##.......",
        "################",
        "################",
        "................",
        "................",
        "................",
        "................",
        "................",
    ],
    # ج (Jeem)
    0xFE9D: [
        "................",
        "................",
        "................",
        ".....######.....",
        "....##....##....",
        ".........##.....",
        "........##......",
        "......##........",
        "....##..........",
        "...##........... ",
        "...##...........".strip(),
        "....##..........",
        ".....########...",
        ".......##.......",
        "................",
        "................",
    ],
    0xFE9E: [
        "................",
        "................",
        "................",
        ".....######.....",
        "....##....##....",
        ".........##.....",
        "........########",
        "......##........",
        "....##..........",
        "...##...........",
        "...##...........",
        "....##..........",
        ".....########...",
        ".......##.......",
        "................",
        "................",
    ],
    0xFE9F: [
        "................",
        "................",
        "................",
        "................",
        "................",
        ".....#####......",
        "....##...##.....",
        ".........##.....",
        "........##......",
        "################",
        "################",
        "................",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
    ],
    0xFEA0: [
        "................",
        "................",
        "................",
        "................",
        "................",
        ".....#####......",
        "....##...##.....",
        ".........##.....",
        "........##......",
        "################",
        "################",
        "................",
        ".......##.......",
        ".......##.......",
        "................",
        "................",
    ],
}

# Build remaining forms cleanly from shared stroke builders
def make_bowl(dots=0, dot_pos="below", conn_left=False, conn_right=False, tall_tooth=False):
    grid = [list("................") for _ in range(16)]
    if conn_left and conn_right:
        for x in range(16):
            grid[9][x] = "#"
            grid[10][x] = "#"
        grid[7][7] = grid[7][8] = "#"
        grid[8][7] = grid[8][8] = "#"
    elif conn_left:
        for x in range(12):
            grid[9][x] = "#"
            grid[10][x] = "#"
        grid[7][11] = grid[7][12] = "#"
        grid[8][11] = grid[8][12] = "#"
    else:
        for x in range(3, 13):
            grid[9][x] = "#"
            grid[10][x] = "#"
        for y in (7, 8):
            grid[y][3] = grid[y][4] = "#"
            grid[y][11] = grid[y][12] = "#"
        if conn_right:
            for x in range(12, 16):
                grid[9][x] = "#"
                grid[10][x] = "#"
    if dots == 1:
        r = 13 if dot_pos == "below" else 4
        grid[r][7] = grid[r][8] = "#"
        grid[r + 1][7] = grid[r + 1][8] = "#"
    elif dots == 2:
        r = 13 if dot_pos == "below" else 4
        grid[r][5] = grid[r][6] = "#"
        grid[r][9] = grid[r][10] = "#"
    elif dots == 3:
        r = 13 if dot_pos == "below" else 4
        grid[r][5] = grid[r][6] = "#"
        grid[r][9] = grid[r][10] = "#"
        r2 = r + 1 if dot_pos == "below" else r - 2
        grid[r2][7] = grid[r2][8] = "#"
    return ["".join(r) for r in grid]


def make_hah_family(dots=0, dot_pos="below", conn_left=False, conn_right=False):
    grid = [list("................") for _ in range(16)]
    if conn_left:
        # Initial / Medial
        for x in range(4, 10):
            grid[5][x] = "#"
        grid[6][4] = grid[6][9] = grid[6][10] = "#"
        grid[7][9] = grid[7][10] = "#"
        grid[8][8] = grid[8][9] = "#"
        start_x = 0
        end_x = 16 if conn_right else 12
        for x in range(start_x, end_x):
            grid[9][x] = "#"
            grid[10][x] = "#"
    else:
        # Isolated / Final
        for x in range(5, 11):
            grid[3][x] = "#"
        grid[4][4] = grid[4][10] = grid[4][11] = "#"
        grid[5][9] = grid[5][10] = "#"
        grid[6][7] = grid[6][8] = "#"
        grid[7][5] = grid[7][6] = "#"
        grid[8][4] = grid[8][5] = "#"
        grid[9][3] = grid[9][4] = "#"
        grid[10][3] = grid[10][4] = "#"
        grid[11][4] = grid[11][5] = "#"
        for x in range(5, 12):
            grid[12][x] = "#"
        if conn_right:
            grid[6][9] = grid[6][10] = grid[6][11] = "#"
            grid[7][11] = grid[7][12] = "#"
            grid[8][12] = grid[8][13] = "#"
            for x in range(13, 16):
                grid[9][x] = "#"
                grid[10][x] = "#"
    if dots == 1:
        r = 13 if dot_pos == "below" else 1
        grid[r][7] = grid[r][8] = "#"
        grid[r + 1][7] = grid[r + 1][8] = "#"
    elif dots == 3:
        grid[13][5] = grid[13][6] = "#"
        grid[13][9] = grid[13][10] = "#"
        grid[14][7] = grid[14][8] = "#"
    return ["".join(r) for r in grid]


def make_dal_family(dots=0, conn_right=False):
    grid = [list("................") for _ in range(16)]
    grid[5][6] = grid[5][7] = grid[5][8] = "#"
    grid[6][8] = grid[6][9] = "#"
    grid[7][9] = grid[7][10] = "#"
    grid[8][9] = grid[8][10] = "#"
    for x in range(4, 11):
        grid[9][x] = "#"
        grid[10][x] = "#"
    if conn_right:
        for x in range(9, 16):
            grid[9][x] = "#"
            grid[10][x] = "#"
    if dots == 1:
        grid[2][7] = grid[2][8] = "#"
        grid[3][7] = grid[3][8] = "#"
    return ["".join(r) for r in grid]


def make_reh_family(dots=0, conn_right=False):
    grid = [list("................") for _ in range(16)]
    grid[6][9] = grid[6][10] = "#"
    grid[7][9] = grid[7][10] = "#"
    grid[8][9] = grid[8][10] = "#"
    grid[9][8] = grid[9][9] = "#"
    grid[10][7] = grid[10][8] = "#"
    grid[11][5] = grid[11][6] = grid[11][7] = "#"
    grid[12][3] = grid[12][4] = grid[12][5] = "#"
    if conn_right:
        for x in range(9, 16):
            grid[9][x] = "#"
            grid[10][x] = "#"
    if dots == 1:
        grid[3][7] = grid[3][8] = "#"
        grid[4][7] = grid[4][8] = "#"
    elif dots == 3:
        grid[4][5] = grid[4][6] = "#"
        grid[4][9] = grid[4][10] = "#"
        grid[2][7] = grid[2][8] = "#"
    return ["".join(r) for r in grid]


def make_seen_family(dots=0, conn_left=False, conn_right=False):
    grid = [list("................") for _ in range(16)]
    if conn_left:
        # 3 teeth on right + baseline bar
        for tx in (6, 9, 12):
            grid[7][tx] = "#"
            grid[8][tx] = "#"
        start_x = 0
        end_x = 16 if conn_right else 13
        for x in range(start_x, end_x):
            grid[9][x] = "#"
            grid[10][x] = "#"
    else:
        for tx in (7, 10, 13):
            grid[7][tx] = "#"
            grid[8][tx] = "#"
        for x in range(7, 14):
            grid[9][x] = "#"
        for y in (9, 10, 11, 12):
            grid[y][3] = grid[y][4] = "#"
            grid[y][7] = grid[y][8] = "#"
        for x in range(3, 9):
            grid[12][x] = "#"
        if conn_right:
            for x in range(13, 16):
                grid[9][x] = "#"
                grid[10][x] = "#"
    if dots == 3:
        grid[4][6] = grid[4][7] = "#"
        grid[4][10] = grid[4][11] = "#"
        grid[2][8] = grid[2][9] = "#"
    return ["".join(r) for r in grid]


def make_sad_family(dots=0, conn_left=False, conn_right=False):
    grid = [list("................") for _ in range(16)]
    if conn_left:
        for x in range(6, 12):
            grid[6][x] = "#"
        grid[7][5] = grid[7][12] = "#"
        grid[8][4] = grid[8][12] = "#"
        for x in range(0, 16 if conn_right else 13):
            grid[9][x] = "#"
            grid[10][x] = "#"
    else:
        for x in range(8, 13):
            grid[6][x] = "#"
        grid[7][7] = grid[7][13] = "#"
        grid[8][7] = grid[8][13] = "#"
        for x in range(7, 14):
            grid[9][x] = "#"
        for y in (9, 10, 11, 12):
            grid[y][3] = grid[y][4] = "#"
            grid[y][7] = grid[y][8] = "#"
        for x in range(3, 9):
            grid[12][x] = "#"
        if conn_right:
            for x in range(13, 16):
                grid[9][x] = "#"
                grid[10][x] = "#"
    if dots == 1:
        grid[3][8] = grid[3][9] = "#"
        grid[4][8] = grid[4][9] = "#"
    return ["".join(r) for r in grid]


def make_tah_family(dots=0, conn_left=False, conn_right=False):
    grid = [list("................") for _ in range(16)]
    for y in range(2, 10):
        grid[y][6] = grid[y][7] = "#"
    for x in range(7, 12):
        grid[6][x] = "#"
    grid[7][12] = "#"
    grid[8][12] = "#"
    sx = 0 if conn_left else 4
    ex = 16 if conn_right else 13
    for x in range(sx, ex):
        grid[9][x] = "#"
        grid[10][x] = "#"
    if dots == 1:
        grid[3][10] = grid[3][11] = "#"
        grid[4][10] = grid[4][11] = "#"
    return ["".join(r) for r in grid]


def make_ain_family(dots=0, conn_left=False, conn_right=False):
    grid = [list("................") for _ in range(16)]
    if conn_left and conn_right:
        for x in range(6, 11):
            grid[6][x] = "#"
        grid[7][6] = grid[7][10] = "#"
        grid[8][7] = grid[8][9] = "#"
        for x in range(16):
            grid[9][x] = "#"
            grid[10][x] = "#"
    elif conn_left:
        for x in range(7, 12):
            grid[5][x] = "#"
        grid[6][6] = grid[6][7] = "#"
        grid[7][6] = grid[7][7] = "#"
        grid[8][7] = grid[8][8] = "#"
        for x in range(0, 12):
            grid[9][x] = "#"
            grid[10][x] = "#"
    else:
        for x in range(6, 11):
            grid[4][x] = "#"
        grid[5][5] = grid[5][6] = "#"
        grid[6][6] = grid[6][7] = grid[6][8] = grid[6][9] = "#"
        grid[7][5] = grid[7][6] = "#"
        grid[8][4] = grid[8][5] = "#"
        grid[9][3] = grid[9][4] = "#"
        grid[10][3] = grid[10][4] = "#"
        grid[11][4] = grid[11][5] = "#"
        for x in range(5, 11):
            grid[12][x] = "#"
        if conn_right:
            for x in range(8, 16):
                grid[9][x] = "#"
                grid[10][x] = "#"
    if dots == 1:
        grid[2][7] = grid[2][8] = "#"
        grid[3][7] = grid[3][8] = "#"
    return ["".join(r) for r in grid]


def make_feh_qaf(is_qaf=False, conn_left=False, conn_right=False):
    grid = [list("................") for _ in range(16)]
    if is_qaf:
        grid[3][5] = grid[3][6] = grid[3][9] = grid[3][10] = "#"
    else:
        grid[3][7] = grid[3][8] = "#"
        grid[4][7] = grid[4][8] = "#"
    if conn_left:
        for x in range(6, 10):
            grid[5][x] = "#"
        grid[6][5] = grid[6][10] = "#"
        grid[7][5] = grid[7][10] = "#"
        grid[8][6] = grid[8][9] = "#"
        sx = 0
        ex = 16 if conn_right else 11
        for x in range(sx, ex):
            grid[9][x] = "#"
            grid[10][x] = "#"
    else:
        for x in range(8, 12):
            grid[6][x] = "#"
        grid[7][7] = grid[7][12] = "#"
        grid[8][8] = grid[8][12] = "#"
        if is_qaf:
            for y in (9, 10, 11, 12):
                grid[y][3] = grid[y][4] = "#"
                grid[y][11] = grid[y][12] = "#"
            for x in range(4, 12):
                grid[12][x] = "#"
        else:
            for y in (9, 10):
                grid[y][3] = grid[y][4] = "#"
                grid[y][11] = grid[y][12] = "#"
            for x in range(3, 13):
                grid[10][x] = "#"
                grid[11][x] = "#"
        if conn_right:
            for x in range(12, 16):
                grid[9][x] = "#"
                grid[10][x] = "#"
    return ["".join(r) for r in grid]


def make_kaf_gaf(is_gaf=False, conn_left=False, conn_right=False):
    grid = [list("................") for _ in range(16)]
    # Diagonal top bar
    for k in range(5):
        grid[4 + k][11 - k] = "#"
        grid[4 + k][12 - k] = "#"
    if is_gaf:
        for k in range(4):
            grid[2 + k][11 - k] = "#"
            grid[2 + k][12 - k] = "#"
    if conn_left:
        grid[8][7] = grid[8][8] = "#"
        sx = 0
        ex = 16 if conn_right else 11
        for x in range(sx, ex):
            grid[9][x] = "#"
            grid[10][x] = "#"
    else:
        grid[8][8] = grid[8][9] = "#"
        for y in (9, 10):
            grid[y][3] = grid[y][4] = "#"
            grid[y][11] = grid[y][12] = "#"
        for x in range(3, 13):
            grid[9][x] = "#"
            grid[10][x] = "#"
        if conn_right:
            for x in range(12, 16):
                grid[9][x] = "#"
                grid[10][x] = "#"
    return ["".join(r) for r in grid]


def make_lam(conn_left=False, conn_right=False):
    grid = [list("................") for _ in range(16)]
    if conn_left:
        for y in range(2, 10):
            grid[y][8] = grid[y][9] = "#"
        sx = 0
        ex = 16 if conn_right else 10
        for x in range(sx, ex):
            grid[9][x] = "#"
            grid[10][x] = "#"
    else:
        for y in range(2, 12):
            grid[y][10] = grid[y][11] = "#"
        for y in (9, 10, 11):
            grid[y][3] = grid[y][4] = "#"
        for x in range(4, 11):
            grid[11][x] = "#"
            grid[12][x] = "#"
        if conn_right:
            for x in range(11, 16):
                grid[9][x] = "#"
                grid[10][x] = "#"
    return ["".join(r) for r in grid]


def make_lam_alef(conn_right=False):
    grid = [list("................") for _ in range(16)]
    for i in range(8):
        grid[2 + i][4 + i] = grid[2 + i][5 + i] = "#"
        grid[2 + i][11 - i] = grid[2 + i][12 - i] = "#"
    for x in range(5, 11):
        grid[9][x] = "#"
        grid[10][x] = "#"
    if conn_right:
        for x in range(10, 16):
            grid[9][x] = "#"
            grid[10][x] = "#"
    return ["".join(r) for r in grid]


def make_meem(conn_left=False, conn_right=False):
    grid = [list("................") for _ in range(16)]
    for x in range(6, 10):
        grid[6][x] = "#"
        grid[9][x] = "#"
    grid[7][5] = grid[7][10] = "#"
    grid[8][5] = grid[8][10] = "#"
    if conn_left:
        sx = 0
        ex = 16 if conn_right else 11
        for x in range(sx, ex):
            grid[9][x] = "#"
            grid[10][x] = "#"
    else:
        for y in range(9, 14):
            grid[y][4] = grid[y][5] = "#"
        if conn_right:
            for x in range(10, 16):
                grid[9][x] = "#"
                grid[10][x] = "#"
    return ["".join(r) for r in grid]


def make_noon(conn_left=False, conn_right=False):
    if conn_left:
        return make_bowl(dots=1, dot_pos="above", conn_left=True, conn_right=conn_right)
    grid = [list("................") for _ in range(16)]
    grid[4][7] = grid[4][8] = "#"
    grid[5][7] = grid[5][8] = "#"
    for y in (7, 8, 9, 10, 11):
        grid[y][4] = grid[y][5] = "#"
        grid[y][11] = grid[y][12] = "#"
    for x in range(5, 12):
        grid[11][x] = "#"
        grid[12][x] = "#"
    if conn_right:
        for x in range(12, 16):
            grid[9][x] = "#"
            grid[10][x] = "#"
    return ["".join(r) for r in grid]


def make_waw(conn_right=False):
    grid = [list("................") for _ in range(16)]
    for x in range(7, 11):
        grid[5][x] = "#"
        grid[8][x] = "#"
    grid[6][6] = grid[6][11] = "#"
    grid[7][6] = grid[7][11] = "#"
    grid[9][10] = grid[9][11] = "#"
    grid[10][9] = grid[10][10] = "#"
    grid[11][7] = grid[11][8] = "#"
    grid[12][4] = grid[12][5] = grid[12][6] = "#"
    if conn_right:
        for x in range(11, 16):
            grid[9][x] = "#"
            grid[10][x] = "#"
    return ["".join(r) for r in grid]


def make_heh(conn_left=False, conn_right=False):
    grid = [list("................") for _ in range(16)]
    if conn_left and conn_right:
        for x in range(6, 10):
            grid[5][x] = "#"
            grid[12][x] = "#"
        grid[6][5] = grid[6][10] = "#"
        grid[7][6] = grid[7][9] = "#"
        grid[11][5] = grid[11][10] = "#"
        for x in range(16):
            grid[9][x] = "#"
            grid[10][x] = "#"
    elif conn_left:
        for x in range(6, 10):
            grid[4][x] = "#"
        grid[5][5] = grid[5][10] = "#"
        grid[6][5] = grid[6][10] = "#"
        grid[7][6] = grid[7][11] = "#"
        grid[8][7] = grid[8][11] = "#"
        for x in range(0, 12):
            grid[9][x] = "#"
            grid[10][x] = "#"
    elif conn_right:
        for x in range(6, 10):
            grid[5][x] = "#"
            grid[8][x] = "#"
        grid[6][5] = grid[6][10] = "#"
        grid[7][5] = grid[7][10] = "#"
        for x in range(10, 16):
            grid[9][x] = "#"
            grid[10][x] = "#"
    else:
        for x in range(6, 10):
            grid[5][x] = "#"
            grid[10][x] = "#"
        for y in range(6, 10):
            grid[y][5] = grid[y][10] = "#"
    return ["".join(r) for r in grid]


def make_yeh(conn_left=False, conn_right=False):
    if conn_left:
        return make_bowl(dots=2, dot_pos="below", conn_left=True, conn_right=conn_right)
    grid = [list("................") for _ in range(16)]
    for x in range(7, 11):
        grid[5][x] = "#"
    grid[6][6] = "#"
    grid[7][6] = grid[7][7] = "#"
    grid[8][8] = grid[8][9] = grid[8][10] = "#"
    grid[9][11] = "#"
    grid[10][11] = "#"
    grid[11][3] = grid[11][4] = grid[11][10] = "#"
    for x in range(4, 10):
        grid[12][x] = "#"
    if conn_right:
        grid[7][11] = grid[7][12] = "#"
        grid[8][12] = grid[8][13] = "#"
        for x in range(13, 16):
            grid[9][x] = "#"
            grid[10][x] = "#"
    return ["".join(r) for r in grid]


def populate_persian_art():
    # Override ج/چ/ح/خ cleanly with unified builder
    for (iso, fin, ini, med, dots, pos) in [
        (0xFE9D, 0xFE9E, 0xFE9F, 0xFEA0, 1, "below"),  # ج
        (0xFB7A, 0xFB7B, 0xFB7C, 0xFB7D, 3, "below"),  # چ
        (0xFEA1, 0xFEA2, 0xFEA3, 0xFEA4, 0, "below"),  # ح
        (0xFEA5, 0xFEA6, 0xFEA7, 0xFEA8, 1, "above"),  # خ
    ]:
        GLYPH_ART_16[iso] = make_hah_family(dots, pos, False, False)
        GLYPH_ART_16[fin] = make_hah_family(dots, pos, False, True)
        GLYPH_ART_16[ini] = make_hah_family(dots, pos, True, False)
        GLYPH_ART_16[med] = make_hah_family(dots, pos, True, True)

    for (iso, fin, ini, med, dots, pos) in [
        (0xFE8F, 0xFE90, 0xFE91, 0xFE92, 1, "below"),  # ب
        (0xFB56, 0xFB57, 0xFB58, 0xFB59, 3, "below"),  # پ
        (0xFE95, 0xFE96, 0xFE97, 0xFE98, 2, "above"),  # ت
        (0xFE99, 0xFE9A, 0xFE9B, 0xFE9C, 3, "above"),  # ث
    ]:
        GLYPH_ART_16[iso] = make_bowl(dots, pos, False, False)
        GLYPH_ART_16[fin] = make_bowl(dots, pos, False, True)
        GLYPH_ART_16[ini] = make_bowl(dots, pos, True, False)
        GLYPH_ART_16[med] = make_bowl(dots, pos, True, True)

    for (iso, fin, dots) in [
        (0xFEA9, 0xFEAA, 0),  # د
        (0xFEAB, 0xFEAC, 1),  # ذ
    ]:
        GLYPH_ART_16[iso] = make_dal_family(dots, False)
        GLYPH_ART_16[fin] = make_dal_family(dots, True)

    for (iso, fin, dots) in [
        (0xFEAD, 0xFEAE, 0),  # ر
        (0xFEAF, 0xFEB0, 1),  # ز
        (0xFB8A, 0xFB8B, 3),  # ژ
    ]:
        GLYPH_ART_16[iso] = make_reh_family(dots, False)
        GLYPH_ART_16[fin] = make_reh_family(dots, True)

    for (iso, fin, ini, med, dots) in [
        (0xFEB1, 0xFEB2, 0xFEB3, 0xFEB4, 0),  # س
        (0xFEB5, 0xFEB6, 0xFEB7, 0xFEB8, 3),  # ش
    ]:
        GLYPH_ART_16[iso] = make_seen_family(dots, False, False)
        GLYPH_ART_16[fin] = make_seen_family(dots, False, True)
        GLYPH_ART_16[ini] = make_seen_family(dots, True, False)
        GLYPH_ART_16[med] = make_seen_family(dots, True, True)

    for (iso, fin, ini, med, dots) in [
        (0xFEB9, 0xFEBA, 0xFEBB, 0xFEBC, 0),  # ص
        (0xFEBD, 0xFEBE, 0xFEBF, 0xFEC0, 1),  # ض
    ]:
        GLYPH_ART_16[iso] = make_sad_family(dots, False, False)
        GLYPH_ART_16[fin] = make_sad_family(dots, False, True)
        GLYPH_ART_16[ini] = make_sad_family(dots, True, False)
        GLYPH_ART_16[med] = make_sad_family(dots, True, True)

    for (iso, fin, ini, med, dots) in [
        (0xFEC1, 0xFEC2, 0xFEC3, 0xFEC4, 0),  # ط
        (0xFEC5, 0xFEC6, 0xFEC7, 0xFEC8, 1),  # ظ
    ]:
        GLYPH_ART_16[iso] = make_tah_family(dots, False, False)
        GLYPH_ART_16[fin] = make_tah_family(dots, False, True)
        GLYPH_ART_16[ini] = make_tah_family(dots, True, False)
        GLYPH_ART_16[med] = make_tah_family(dots, True, True)

    for (iso, fin, ini, med, dots) in [
        (0xFEC9, 0xFECA, 0xFECB, 0xFECC, 0),  # ع
        (0xFECD, 0xFECE, 0xFECF, 0xFED0, 1),  # غ
    ]:
        GLYPH_ART_16[iso] = make_ain_family(dots, False, False)
        GLYPH_ART_16[fin] = make_ain_family(dots, False, True)
        GLYPH_ART_16[ini] = make_ain_family(dots, True, False)
        GLYPH_ART_16[med] = make_ain_family(dots, True, True)

    for (iso, fin, ini, med, is_qaf) in [
        (0xFED1, 0xFED2, 0xFED3, 0xFED4, False),  # ف
        (0xFED5, 0xFED6, 0xFED7, 0xFED8, True),   # ق
    ]:
        GLYPH_ART_16[iso] = make_feh_qaf(is_qaf, False, False)
        GLYPH_ART_16[fin] = make_feh_qaf(is_qaf, False, True)
        GLYPH_ART_16[ini] = make_feh_qaf(is_qaf, True, False)
        GLYPH_ART_16[med] = make_feh_qaf(is_qaf, True, True)

    for (iso, fin, ini, med, is_gaf) in [
        (0xFB8E, 0xFB8F, 0xFB90, 0xFB91, False),  # ک
        (0xFB92, 0xFB93, 0xFB94, 0xFB95, True),   # گ
    ]:
        GLYPH_ART_16[iso] = make_kaf_gaf(is_gaf, False, False)
        GLYPH_ART_16[fin] = make_kaf_gaf(is_gaf, False, True)
        GLYPH_ART_16[ini] = make_kaf_gaf(is_gaf, True, False)
        GLYPH_ART_16[med] = make_kaf_gaf(is_gaf, True, True)

    GLYPH_ART_16[0xFEDD] = make_lam(False, False)
    GLYPH_ART_16[0xFEDE] = make_lam(False, True)
    GLYPH_ART_16[0xFEDF] = make_lam(True, False)
    GLYPH_ART_16[0xFEE0] = make_lam(True, True)

    GLYPH_ART_16[0xFEFB] = make_lam_alef(False)
    GLYPH_ART_16[0xFEFC] = make_lam_alef(True)

    GLYPH_ART_16[0xFEE1] = make_meem(False, False)
    GLYPH_ART_16[0xFEE2] = make_meem(False, True)
    GLYPH_ART_16[0xFEE3] = make_meem(True, False)
    GLYPH_ART_16[0xFEE4] = make_meem(True, True)

    GLYPH_ART_16[0xFEE5] = make_noon(False, False)
    GLYPH_ART_16[0xFEE6] = make_noon(False, True)
    GLYPH_ART_16[0xFEE7] = make_noon(True, False)
    GLYPH_ART_16[0xFEE8] = make_noon(True, True)

    GLYPH_ART_16[0xFEED] = make_waw(False)
    GLYPH_ART_16[0xFEEE] = make_waw(True)

    GLYPH_ART_16[0xFEE9] = make_heh(False, False)
    GLYPH_ART_16[0xFEEA] = make_heh(False, True)
    GLYPH_ART_16[0xFEEB] = make_heh(True, False)
    GLYPH_ART_16[0xFEEC] = make_heh(True, True)

    GLYPH_ART_16[0xFBFC] = make_yeh(False, False)
    GLYPH_ART_16[0xFBFD] = make_yeh(False, True)
    GLYPH_ART_16[0xFBFE] = make_yeh(True, False)
    GLYPH_ART_16[0xFBFF] = make_yeh(True, True)

    # Arabic kaf/yeh + alef variants
    for dst, src in [
        (0xFEF1, 0xFBFC), (0xFEF2, 0xFBFD), (0xFEF3, 0xFBFE), (0xFEF4, 0xFBFF),
        (0xFED9, 0xFB8E), (0xFEDA, 0xFB8F), (0xFEDB, 0xFB90), (0xFEDC, 0xFB91),
        (0xFE83, 0xFE81), (0xFE84, 0xFE82), (0xFE87, 0xFE8D), (0xFE88, 0xFE8E),
        (0xFEF5, 0xFEFB), (0xFEF6, 0xFEFC), (0xFEF7, 0xFEFB), (0xFEF8, 0xFEFC),
        (0xFEF9, 0xFEFB), (0xFEFA, 0xFEFC),
    ]:
        GLYPH_ART_16[dst] = GLYPH_ART_16[src]


# Minimal crisp 16x16 ASCII glyphs (positive, clean) so English commands stay clean
ASCII_5X7 = {
    '0': ["01110","10001","10011","10101","11001","10001","01110"],
    '1': ["00100","01100","00100","00100","00100","00100","01110"],
    '2': ["01110","10001","00001","00110","01000","10000","11111"],
    '3': ["11110","00001","00001","01110","00001","00001","11110"],
    '4': ["00010","00110","01010","10010","11111","00010","00010"],
    '5': ["11111","10000","11110","00001","00001","10001","01110"],
    '6': ["01110","10000","11110","10001","10001","10001","01110"],
    '7': ["11111","00001","00010","00100","01000","01000","01000"],
    '8': ["01110","10001","10001","01110","10001","10001","01110"],
    '9': ["01110","10001","10001","01111","00001","00001","01110"],
    'A': ["01110","10001","10001","11111","10001","10001","10001"],
    'B': ["11110","10001","10001","11110","10001","10001","11110"],
    'C': ["01110","10001","10000","10000","10000","10001","01110"],
    'D': ["11110","10001","10001","10001","10001","10001","11110"],
    'E': ["11111","10000","10000","11110","10000","10000","11111"],
    'F': ["11111","10000","10000","11110","10000","10000","10000"],
    'G': ["01110","10001","10000","10111","10001","10001","01110"],
    'H': ["10001","10001","10001","11111","10001","10001","10001"],
    'I': ["01110","00100","00100","00100","00100","00100","01110"],
    'J': ["00111","00010","00010","00010","10010","10010","01100"],
    'K': ["10001","10010","10100","11000","10100","10010","10001"],
    'L': ["10000","10000","10000","10000","10000","10000","11111"],
    'M': ["10001","11011","10101","10101","10001","10001","10001"],
    'N': ["10001","11001","10101","10011","10001","10001","10001"],
    'O': ["01110","10001","10001","10001","10001","10001","01110"],
    'P': ["11110","10001","10001","11110","10000","10000","10000"],
    'Q': ["01110","10001","10001","10001","10101","10010","01101"],
    'R': ["11110","10001","10001","11110","10100","10010","10001"],
    'S': ["01111","10000","10000","01110","00001","00001","11110"],
    'T': ["11111","00100","00100","00100","00100","00100","00100"],
    'U': ["10001","10001","10001","10001","10001","10001","01110"],
    'V': ["10001","10001","10001","10001","10001","01010","00100"],
    'W': ["10001","10001","10001","10101","10101","11011","10001"],
    'X': ["10001","10001","01010","00100","01010","10001","10001"],
    'Y': ["10001","10001","01010","00100","00100","00100","00100"],
    'Z': ["11111","00001","00010","00100","01000","10000","11111"],
    '-': ["00000","00000","00000","11111","00000","00000","00000"],
    '_': ["00000","00000","00000","00000","00000","00000","11111"],
    '/': ["00001","00010","00010","00100","01000","01000","10000"],
    ':': ["00000","00100","00100","00000","00100","00100","00000"],
    '.': ["00000","00000","00000","00000","00000","00100","00100"],
    '!': ["00100","00100","00100","00100","00100","00000","00100"],
    '$': ["00100","01111","10100","01110","00101","11110","00100"],
    '"': ["01010","01010","00000","00000","00000","00000","00000"],
    '#': ["01010","01010","11111","01010","11111","01010","01010"],
    '%': ["11001","11011","00100","01000","11011","10011","00000"],
    '&': ["01100","10010","10100","01000","10101","10010","01101"],
    "'": ["00100","00100","00000","00000","00000","00000","00000"],
    '(': ["00010","00100","01000","01000","01000","00100","00010"],
    ')': ["01000","00100","00010","00010","00010","00100","01000"],
    '*': ["00000","10101","01110","11111","01110","10101","00000"],
    '+': ["00000","00100","00100","11111","00100","00100","00000"],
    ',': ["00000","00000","00000","00000","00110","00100","01000"],
    ';': ["00000","00110","00110","00000","00110","00100","01000"],
    '<': ["00010","00100","01000","10000","01000","00100","00010"],
    '=': ["00000","00000","11111","00000","11111","00000","00000"],
    '>': ["01000","00100","00010","00001","00010","00100","01000"],
    '?': ["01110","10001","00001","00110","00100","00000","00100"],
    '@': ["01110","10001","10111","10101","10111","10000","01110"],
    '[': ["01110","01000","01000","01000","01000","01000","01110"],
    '\\': ["10000","01000","00100","00010","00001","00000","00000"],
    ']': ["01110","00010","00010","00010","00010","00010","01110"],
    '^': ["00100","01010","10001","00000","00000","00000","00000"],
    '`': ["01000","00100","00000","00000","00000","00000","00000"],
    '{': ["00010","00100","00100","01000","00100","00100","00010"],
    '|': ["00100","00100","00100","00100","00100","00100","00100"],
    '}': ["01000","00100","00100","00010","00100","00100","01000"],
    '~': ["00000","00000","01001","10110","00000","00000","00000"],
}

# --- Box-drawing + block-element glyphs (16x16, full-bleed) -----------------
# A terminal font must ship these itself: Android font fallback renders them
# from a proportional font, which shreds TUI frames and progress bars.
BOX_SINGLE = (7, 8)     # 2-cell-thick single line, exactly centred in the cell
BOX_DOUBLE = (6, 9)     # two 1-cell-thick strokes, centred


def _blank_grid():
    return [["." for _ in range(16)] for _ in range(16)]


def _fill(grid, x0, y0, x1, y1):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            grid[y][x] = "#"


def _as_art(grid):
    return ["".join(row) for row in grid]


def _box_glyph(hlines=(), vlines=()):
    """hlines: (x0, x1, y) segments, vlines: (y0, y1, x) segments."""
    g = _blank_grid()
    for x0, x1, y in hlines:
        _fill(g, x0, y, x1, y)
    for y0, y1, x in vlines:
        _fill(g, x, y0, x, y1)
    return _as_art(g)


def _shade_glyph(kind):
    g = _blank_grid()
    for y in range(16):
        for x in range(16):
            if kind == "light":
                on = (x + y) % 4 == 0
            elif kind == "medium":
                on = (x + y) % 2 == 0
            else:
                on = (x + y) % 4 != 3
            if on:
                g[y][x] = "#"
    return _as_art(g)


def build_box_drawing_art():
    t0, t1 = BOX_SINGLE
    d0, d1 = BOX_DOUBLE
    h_full = [(0, 15, y) for y in range(t0, t1 + 1)]
    v_full = [(0, 15, x) for x in range(t0, t1 + 1)]
    dh_full = [(0, 15, y) for y in (d0, d1)]
    dv_full = [(0, 15, x) for x in (d0, d1)]

    art = {
        # single-line junctions
        0x2500: _box_glyph(h_full),                                   # ─
        0x2502: _box_glyph(vlines=v_full),                            # │
        0x250C: _box_glyph([(7, 15, 7), (7, 15, 8)],
                           [(7, 15, 7), (7, 15, 8)]),                 # ┌
        0x2510: _box_glyph([(0, 8, 7), (0, 8, 8)],
                           [(7, 15, 7), (7, 15, 8)]),                 # ┐
        0x2514: _box_glyph([(7, 15, 7), (7, 15, 8)],
                           [(0, 8, 7), (0, 8, 8)]),                   # └
        0x2518: _box_glyph([(0, 8, 7), (0, 8, 8)],
                           [(0, 8, 7), (0, 8, 8)]),                   # ┘
        0x251C: _box_glyph([(7, 15, 7), (7, 15, 8)], v_full),         # ├
        0x2524: _box_glyph([(0, 8, 7), (0, 8, 8)], v_full),           # ┤
        0x252C: _box_glyph(h_full, [(7, 15, 7), (7, 15, 8)]),         # ┬
        0x2534: _box_glyph(h_full, [(0, 8, 7), (0, 8, 8)]),           # ┴
        0x253C: _box_glyph(h_full, v_full),                           # ┼
        # double-line junctions
        0x2550: _box_glyph(dh_full),                                  # ═
        0x2551: _box_glyph(vlines=dv_full),                           # ║
        0x2554: _box_glyph([(6, 15, 6), (9, 15, 9)],
                           [(6, 15, 6), (9, 15, 9)]),                 # ╔
        0x2557: _box_glyph([(0, 9, 6), (0, 6, 9)],
                           [(6, 15, 9), (9, 15, 6)]),                 # ╗
        0x255A: _box_glyph([(6, 15, 9), (9, 15, 6)],
                           [(0, 9, 6), (0, 6, 9)]),                   # ╚
        0x255D: _box_glyph([(0, 9, 9), (0, 6, 6)],
                           [(0, 9, 9), (0, 6, 6)]),                   # ╝
        0x2560: _box_glyph([(6, 15, 6), (9, 15, 9)], dv_full),        # ╠
        0x2563: _box_glyph([(0, 9, 6), (0, 6, 9)], dv_full),          # ╣
        0x2566: _box_glyph(dh_full, [(9, 15, 7), (9, 15, 8)]),        # ╦
        0x2569: _box_glyph(dh_full, [(0, 6, 7), (0, 6, 8)]),          # ╩
        0x256C: _box_glyph(dh_full, dv_full),                         # ╬
        # block elements
        0x2580: _box_glyph([(0, 15, y) for y in range(0, 8)]),        # ▀
        0x2584: _box_glyph([(0, 15, y) for y in range(8, 16)]),       # ▄
        0x2588: _box_glyph([(0, 15, y) for y in range(0, 16)]),       # █
        0x258C: _box_glyph([(0, 7, y) for y in range(0, 16)]),        # ▌
        0x2590: _box_glyph([(8, 15, y) for y in range(0, 16)]),       # ▐
        0x2594: _box_glyph([(0, 15, y) for y in range(0, 2)]),        # ▔
        0x2595: _box_glyph([(14, 15, y) for y in range(0, 16)]),      # ▕
        0x2591: _shade_glyph("light"),                                # ░
        0x2592: _shade_glyph("medium"),                               # ▒
        0x2593: _shade_glyph("dark"),                                 # ▓
    }
    # Lower/left fractional blocks (progress bars, gauge widgets).
    for cp, top in ((0x2581, 15), (0x2582, 14), (0x2583, 13),
                    (0x2585, 11), (0x2586, 10), (0x2587, 9)):
        art[cp] = _box_glyph([(0, 15, y) for y in range(top, 16)])
    for cp, right in ((0x2589, 13), (0x258A, 11), (0x258B, 9),
                      (0x258D, 5), (0x258E, 3), (0x258F, 1)):
        art[cp] = _box_glyph([(0, right, y) for y in range(0, 16)])
    return art



def embed_5x7(pattern):
    """Scale a 5x7 ASCII pattern to a full 16x16 cell.

    The old version kept the glyph in ~10 of 16 columns with huge side
    bearings, so Latin text looked thin and widely spaced next to the Persian
    tiles.  Stretch each bit to 3 columns (15/16 of the cell) and each row to
    2 rows, giving normal terminal proportions while keeping 1 cell advance.
    """
    rows = ["................"]
    for r in pattern:
        line = "".join("###" if c == "1" else "..." for c in r) + "."
        rows.extend([line, line])
    while len(rows) < 16:
        rows.append("................")
    return rows


def to_negative_block_tile(art):
    """Turn positive 16x16 letter art into a 🅷-style negative squared tile."""
    out = []
    for y in range(16):
        row = []
        for x in range(16):
            # Chamfered rounded square corners
            is_corner = (y in (0, 15) and x in (0, 15))
            if is_corner:
                row.append(".")
            else:
                # Carve out letter pixels inside the solid square tile
                row.append("." if art[y][x] == "#" else "#")
        out.append("".join(row))
    return out


def encode_simple_glyph(art_rows, pad_x=PAD_X, pixel_w=PIXEL_W, pixel_h=PIXEL_H):
    rects = []
    for y_idx, row in enumerate(art_rows):
        x = 0
        while x < 16:
            if row[x] == "#":
                x_end = x + 1
                while x_end < 16 and row[x_end] == "#":
                    x_end += 1
                x0 = pad_x + x * pixel_w
                x1 = pad_x + x_end * pixel_w
                y1 = ASCENT - y_idx * pixel_h
                y0 = y1 - pixel_h
                rects.append((x0, y0, x1, y1))
                x = x_end
            else:
                x += 1

    if not rects:
        return b""

    x_min = min(r[0] for r in rects)
    y_min = min(r[1] for r in rects)
    x_max = max(r[2] for r in rects)
    y_max = max(r[3] for r in rects)

    num_contours = len(rects)
    header = struct.pack(">hhhhh", num_contours, x_min, y_min, x_max, y_max)
    end_pts = b"".join(struct.pack(">H", (i + 1) * 4 - 1) for i in range(num_contours))
    inst_len = struct.pack(">H", 0)

    pts = []
    for (x0, y0, x1, y1) in rects:
        pts.extend([(x0, y0), (x0, y1), (x1, y1), (x1, y0)])

    flags = bytes([0x01] * len(pts))
    xs = bytearray()
    ys = bytearray()
    prev_x = 0
    prev_y = 0
    for (px, py) in pts:
        xs.extend(struct.pack(">h", px - prev_x))
        ys.extend(struct.pack(">h", py - prev_y))
        prev_x = px
        prev_y = py

    raw = header + end_pts + inst_len + flags + bytes(xs) + bytes(ys)
    while len(raw) % 4 != 0:
        raw += b"\x00"
    return raw


def sfnt_checksum(data):
    padded = data + b"\x00" * ((4 - len(data) % 4) % 4)
    total = 0
    for i in range(0, len(padded), 4):
        total = (total + struct.unpack(">I", padded[i:i + 4])[0]) & 0xFFFFFFFF
    return total


def build_cmap_format4(cp_to_gid):
    # cmap format 4 only supports BMP <= 0xFFFF
    codes = sorted(c for c in cp_to_gid.keys() if c <= 0xFFFF)
    segs = []
    start = codes[0]
    prev = codes[0]
    prev_gid = cp_to_gid[start]
    for c in codes[1:]:
        gid = cp_to_gid[c]
        if c == prev + 1 and gid == prev_gid + 1:
            prev = c
            prev_gid = gid
        else:
            segs.append((start, prev, (cp_to_gid[start] - start) & 0xFFFF))
            start = c
            prev = c
            prev_gid = gid
    segs.append((start, prev, (cp_to_gid[start] - start) & 0xFFFF))
    segs.append((0xFFFF, 0xFFFF, 1))

    seg_count = len(segs)
    search_range = 2 * (1 << (seg_count.bit_length() - 1))
    entry_selector = (search_range // 2).bit_length() - 1
    range_shift = 2 * seg_count - search_range

    end_codes = b"".join(struct.pack(">H", s[1]) for s in segs)
    start_codes = b"".join(struct.pack(">H", s[0]) for s in segs)
    id_deltas = b"".join(struct.pack(">H", s[2]) for s in segs)
    id_range_off = b"\x00\x00" * seg_count

    subtable_body = (
        struct.pack(">HHHH", seg_count * 2, search_range, entry_selector, range_shift)
        + end_codes
        + b"\x00\x00"
        + start_codes
        + id_deltas
        + id_range_off
    )
    subtable_len = 6 + len(subtable_body)
    subtable = struct.pack(">HHH", 4, subtable_len, 0) + subtable_body
    return struct.pack(">HH", 0, 1) + struct.pack(">HHI", 3, 1, 12) + subtable


def build_name_table(family_name):
    ps_name = family_name.replace(" ", "") + "-Regular"
    records = [
        (1, family_name),
        (2, "Regular"),
        (3, f"{ps_name}-2.0"),
        (4, f"{family_name} Regular"),
        (5, "Version 2.0"),
        (6, ps_name),
    ]
    storage = bytearray()
    entries = bytearray()
    for name_id, text in records:
        encoded = text.encode("utf-16-be")
        offset = len(storage)
        storage.extend(encoded)
        entries.extend(struct.pack(">HHHHHH", 3, 1, 0x0409, name_id, len(encoded), offset))
    header = struct.pack(">HHH", 0, len(records), 6 + len(entries))
    return header + bytes(entries) + bytes(storage)


def build_ttf(glyph_map, out_path, family_name, pad_x=PAD_X, pixel_w=PIXEL_W,
              bleed=None):
    """Build a monospace TrueType font.

    ``bleed`` is a set of codepoints (box-drawing / block elements) that must
    touch all four cell edges so grid lines join seamlessly even in the padded
    Block-Tiles profile.
    """
    bleed = bleed or set()
    sorted_cps = sorted(glyph_map.keys())
    cp_to_gid = {cp: idx + 1 for idx, cp in enumerate(sorted_cps)}

    glyf_chunks = [b""]
    loca_offsets = [0, 0]
    hmtx_entries = [(CELL_W, 0)]

    cur_off = 0
    for cp in sorted_cps:
        if cp in bleed:
            gbytes = encode_simple_glyph(glyph_map[cp], pad_x=0, pixel_w=64,
                                         pixel_h=64)
        else:
            gbytes = encode_simple_glyph(glyph_map[cp], pad_x=pad_x,
                                         pixel_w=pixel_w)
        glyf_chunks.append(gbytes)
        cur_off += len(gbytes)
        loca_offsets.append(cur_off)
        hmtx_entries.append((CELL_W, 0))

    glyf = b"".join(glyf_chunks) or b"\x00\x00\x00\x00"
    loca = b"".join(struct.pack(">I", off) for off in loca_offsets)
    hmtx = b"".join(struct.pack(">Hh", adv, lsb) for adv, lsb in hmtx_entries)
    num_glyphs = len(hmtx_entries)

    head = (
        struct.pack(">IIIIHH", 0x00010000, 0x00020000, 0, 0x5F0F3CF5, 0x000B, UPEM)
        + b"\x00" * 16
        + struct.pack(">hhhhHHhhh", 0, DESCENT, CELL_W, ASCENT, 0, 8, 2, 1, 0)
    )
    hhea = struct.pack(
        ">IhhhHhhhhhhhhhhhh",
        0x00010000, ASCENT, DESCENT, 0, CELL_W, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, num_glyphs,
    )
    maxp = struct.pack(">IH", 0x00010000, num_glyphs) + b"\x00" * 26
    os2 = (
        struct.pack(">HhHH", 4, CELL_W, 400, 5)
        + b"\x00" * 54
        + struct.pack(">HHHhhhHH", 0x0040, 0x0020, 0xFEFF, ASCENT, DESCENT, 0, ASCENT, -DESCENT)
        + b"\x00" * 18
    )
    post = struct.pack(">IIhhIIIII", 0x00030000, 0, -50, 50, 1, 0, 0, 0, 0)
    cmap = build_cmap_format4(cp_to_gid)
    name = build_name_table(family_name)

    tables = {
        b"OS/2": os2,
        b"cmap": cmap,
        b"glyf": glyf,
        b"head": head,
        b"hhea": hhea,
        b"hmtx": hmtx,
        b"loca": loca,
        b"maxp": maxp,
        b"name": name,
        b"post": post,
    }

    num_tables = len(tables)
    sr = 16 * (1 << (num_tables.bit_length() - 1))
    es = (sr // 16).bit_length() - 1
    rs = num_tables * 16 - sr
    sfnt_header = struct.pack(">IHHHH", 0x00010000, num_tables, sr, es, rs)

    offset = 12 + num_tables * 16
    directory = bytearray()
    body = bytearray()
    head_offset = 0

    for tag in sorted(tables.keys()):
        raw = tables[tag]
        chk = sfnt_checksum(raw)
        if tag == b"head":
            head_offset = offset
        directory.extend(struct.pack(">4sIII", tag, chk, offset, len(raw)))
        padded = raw + b"\x00" * ((4 - len(raw) % 4) % 4)
        body.extend(padded)
        offset += len(padded)

    full_font = bytearray(sfnt_header + bytes(directory) + bytes(body))
    whole_chk = (0xB1B0AFBA - sfnt_checksum(bytes(full_font))) & 0xFFFFFFFF
    struct.pack_into(">I", full_font, head_offset + 8, whole_chk)

    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    with open(out_path, "wb") as f:
        f.write(full_font)
    print(f"Generated {out_path} ({len(full_font)} bytes, {num_glyphs} glyphs)")


def is_persian_tile_cp(cp):
    """Only Persian/Arabic presentation forms and Persian digits become tiles."""
    return (0xFB50 <= cp <= 0xFDFF) or (0xFE70 <= cp <= 0xFEFF) or \
        (0x06F0 <= cp <= 0x06F9)


if __name__ == "__main__":
    populate_persian_art()

    # Include ASCII letters + digits cleanly
    for ch, pat in ASCII_5X7.items():
        art = embed_5x7(pat)
        GLYPH_ART_16[ord(ch)] = art
        if "A" <= ch <= "Z":
            GLYPH_ART_16[ord(ch.lower())] = art

    # Box-drawing / block elements are drawn edge-to-edge so TUIs keep their grid.
    box_art = build_box_drawing_art()
    GLYPH_ART_16.update(box_art)
    full_bleed = set(box_art)

    # Build 1) Negative Squared Block-Tile Font (style of 🅷🅴🅻🅻🅾)
    block_glyphs = {}
    for cp, art in GLYPH_ART_16.items():
        if is_persian_tile_cp(cp):
            block_glyphs[cp] = to_negative_block_tile(art)
        else:
            block_glyphs[cp] = art

    script_dir = os.path.dirname(os.path.abspath(__file__))
    out_blocks = sys.argv[1] if len(sys.argv) > 1 else os.path.join(
        script_dir, "..", "assets", "SHEN-Persian-Blocks.ttf"
    )
    out_mono = os.path.join(os.path.dirname(out_blocks), "SHEN-Persian-Mono.ttf")

    build_ttf(block_glyphs, out_blocks, "SHEN Persian Blocks", pad_x=32,
              pixel_w=60, bleed=full_bleed)
    build_ttf(GLYPH_ART_16, out_mono, "SHEN Persian Mono", pad_x=0,
              pixel_w=64, bleed=full_bleed)
