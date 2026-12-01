#!/usr/bin/env bash
set -euo pipefail

BIN="${1:-./build/shen-tty}"

echo "==> Testing pure ASCII passthrough..."
OUT_ASCII=$(printf 'hello termux 123\n' | "$BIN" --filter)
[ "$OUT_ASCII" = "hello termux 123" ]

echo "==> Testing Persian shaping + Lam-Alef ligature + RTL (سلام)..."
OUT_FA=$(printf 'سلام\n' | "$BIN" --filter)
# Logical: س(FEB3) + لا(FEFC) + م(FEE1) -> Visual RTL: م(FEE1) لا(FEFC) س(FEB3)
EXPECTED=$(python3 -c "print('\uFEE1\uFEFC\uFEB3', end='')")
[ "$OUT_FA" = "$EXPECTED" ]

echo "==> Testing Persian multi-letter joining (تست)..."
OUT_TEST=$(printf 'تست\n' | "$BIN" --filter)
EXPECTED_TEST=$(python3 -c "print('\uFE96\uFEB4\uFE97', end='')")
[ "$OUT_TEST" = "$EXPECTED_TEST" ]

echo "==> Testing mixed Persian + LTR number preservation..."
OUT_MIX=$(printf 'تست 123\n' | "$BIN" --filter)
echo "$OUT_MIX" | grep -q "123"

echo "==> Testing single-line ANSI block tiles (--ansi-block)..."
OUT_ANSI=$(printf 'سلام\n' | "$BIN" --ansi-block)
ANSI_LINES=$(printf '%s\n' "$OUT_ANSI" | wc -l)
[ "$ANSI_LINES" -eq 1 ]

echo "==> Testing Typewriter Braille Block mode (--braille)..."
OUT_BLK=$(printf 'سلام\n' | "$BIN" --braille)
LINES=$(printf '%s\n' "$OUT_BLK" | wc -l)
[ "$LINES" -eq 3 ]

echo "==> Testing Half-Block pixel mode (--halfblock)..."
OUT_HALF=$(printf 'سلام\n' | "$BIN" --halfblock)
HALF_LINES=$(printf '%s\n' "$OUT_HALF" | wc -l)
[ "$HALF_LINES" -eq 6 ]

echo "All SHEN shaper & block-tile tests passed!"
