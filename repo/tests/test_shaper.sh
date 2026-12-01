#!/usr/bin/env bash
set -euo pipefail

BIN="${1:-./build/shen-tty}"

echo "==> Testing pure ASCII passthrough..."
OUT_ASCII=$(printf 'hello termux 123\n' | "$BIN" --filter)
[ "$OUT_ASCII" = "hello termux 123" ]

echo "==> Testing shell punctuation passthrough (no fallback glyphs)..."
OUT_PUNCT=$(printf '%s\n' '?"#%&()*+,-;<=>@[\]^_`{|}~$' | "$BIN" --filter)
[ "$OUT_PUNCT" = '?"#%&()*+,-;<=>@[\]^_`{|}~$' ]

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

echo "==> Testing ZWNJ breaks joining (می‌خواهم)..."
OUT_ZWNJ=$(python3 -c "import sys; sys.stdout.write('می\u200cخواهم\n')" | "$BIN" --filter)
EXPECTED_ZWNJ=$(python3 -c "print('\uFEE2\uFEEB\uFE8D\uFEEE\uFEA7\uFBFD\uFEE3', end='')")
[ "$OUT_ZWNJ" = "$EXPECTED_ZWNJ" ]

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

echo "==> Testing long-line handling (no 8 KiB truncation)..."
python3 - "$BIN" <<'PY'
import subprocess
import sys

binp = sys.argv[1]
line = ("سلام دنیا " * 500).rstrip()
out = subprocess.run([binp, "--filter"], input=(line + "\n").encode(),
                     stdout=subprocess.PIPE, check=True).stdout
assert b"\xef\xbf\xbd" not in out, "output contains U+FFFD (partial UTF-8 cut)"
assert len(out) > 10000, "output truncated at %d bytes" % len(out)
assert out.count(b"\n") == 1, "unexpected line count"
print("    long line ok: %d bytes" % len(out))
PY

echo "==> Testing UTF-8 boundary safety (byte-at-a-time stdin)..."
python3 - "$BIN" <<'PY'
import subprocess
import sys

binp = sys.argv[1]
payload = "سلام دنیا".encode()
p = subprocess.Popen([binp, "--filter"], stdin=subprocess.PIPE,
                     stdout=subprocess.PIPE)
for byte in payload:
    p.stdin.write(bytes([byte]))
    p.stdin.flush()
p.stdin.close()
chunked = p.stdout.read()
p.wait()
plain = subprocess.run([binp, "--filter"], input=payload,
                       stdout=subprocess.PIPE, check=True).stdout
assert chunked == plain, "byte-split input changed the shaped output"
print("    byte-split ok: %d bytes" % len(chunked))
PY

echo "==> Testing non-TTY command mode (shen-tty CMD < /dev/null)..."
OUT_CMD=$("$BIN" echo hello </dev/null | tr -d '\r')
[ "$OUT_CMD" = "hello" ]

echo "==> Testing '--' option terminator..."
OUT_DASH=$("$BIN" -- echo hi </dev/null | tr -d '\r')
[ "$OUT_DASH" = "hi" ]

echo "==> Testing keycap theme presets (--tile-white / --tile-green)..."
WHITE_OUT=$(printf 'سلام\n' | "$BIN" --tile-white | cat -v)
GREEN_OUT=$(printf 'سلام\n' | "$BIN" --tile-green | cat -v)
echo "$WHITE_OUT" | grep -q '\^\[\[97;40m'
echo "$GREEN_OUT" | grep -q '\^\[\[92;40m'
echo "$GREEN_OUT" | grep -q '\^\[\[30;102m'
printf 'سلام\n' | "$BIN" --tile-white | grep -q $'\x1b\[0m'

echo "==> Testing cyan tile and text-only color modes..."
CYAN_OUT=$(printf 'سلام\n' | "$BIN" --tile-cyan | cat -v)
TEXT_OUT=$(printf 'سلام\n' | "$BIN" --text-color | cat -v)
echo "$CYAN_OUT" | grep -Fq '^[[96;40m'
echo "$TEXT_OUT" | grep -Fq '^[[92m'
echo "$TEXT_OUT" | grep -Fq '^[[0m'
LIME_OUT=$(printf 'سلام\n' | "$BIN" --tile-lime | cat -v)
echo "$LIME_OUT" | grep -Fq '^[[92;40m'
STROKE_OUT=$(printf 'سلام\n' | "$BIN" --stroke-green)
[ "$STROKE_OUT" = "$(printf 'سلام\n' | "$BIN" --text-color)" ]
case "$STROKE_OUT" in *$'\x1b[48;'*) echo "stroke mode must not set a background" >&2; exit 1;; esac

echo "==> Testing --logical (typed order, no RTL reversal)..."
python3 - "$BIN" <<'PY'
import subprocess
import sys

binp = sys.argv[1]
out = subprocess.run([binp, "--logical"], input="سلام من\n".encode(),
                     stdout=subprocess.PIPE, check=True).stdout.decode().rstrip("\n")
assert out.startswith("\ufeb2\ufefc\ufee1"), "logical order should start with mirrored س + لا + م"
assert out[4:6] == "\ufee2\ufee7", "من should use mirrored final/initial forms"
plain = subprocess.run([binp, "--filter"], input="سلام\n".encode(),
                       stdout=subprocess.PIPE, check=True).stdout.decode().rstrip("\n")
assert out != plain, "logical and visual output must differ"
print("    logical order ok: %r" % out)
PY

echo "==> Testing unknown option reporting..."
set +e
ERR_MSG=$("$BIN" --definitely-not-an-option 2>&1 >/dev/null)
RC=$?
set -e
[ "$RC" -eq 2 ]
echo "$ERR_MSG" | grep -q "unknown option"

echo "All SHEN shaper & block-tile tests passed!"
