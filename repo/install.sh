#!/usr/bin/env bash
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PREFIX_DIR="${PREFIX:-/usr/local}"
IS_TERMUX=0

if [ -n "${TERMUX_VERSION:-}" ] || [ -d "/data/data/com.termux/files/usr" ]; then
  IS_TERMUX=1
  PREFIX_DIR="${PREFIX:-/data/data/com.termux/files/usr}"
fi

echo "==> SHΞN™ Termux Persian Font Injector — Installer"
echo "    Target prefix: $PREFIX_DIR"

if [ "$IS_TERMUX" -eq 1 ]; then
  if ! command -v clang >/dev/null 2>&1 && ! command -v cc >/dev/null 2>&1; then
    echo "==> Installing clang and make via pkg..."
    pkg update -y && pkg install -y clang make python
  fi
fi

CC_BIN="${CC:-}"
if [ -z "$CC_BIN" ]; then
  if command -v clang >/dev/null 2>&1; then
    CC_BIN="clang"
  elif command -v gcc >/dev/null 2>&1; then
    CC_BIN="gcc"
  else
    echo "Error: No C compiler (clang/gcc) found." >&2
    exit 1
  fi
fi

echo "==> Compiling shen-tty with $CC_BIN..."
mkdir -p "$REPO_DIR/build"
"$CC_BIN" -O2 -Wall -Wextra -std=c99 -D_POSIX_C_SOURCE=200809L \
  "$REPO_DIR/src/shen_tty.c" -o "$REPO_DIR/build/shen-tty" -lutil

echo "==> Installing binary to $PREFIX_DIR/bin/shen-tty..."
mkdir -p "$PREFIX_DIR/bin"
install -m 755 "$REPO_DIR/build/shen-tty" "$PREFIX_DIR/bin/shen-tty"

if [ ! -f "$REPO_DIR/assets/SHEN-Persian-Blocks.ttf" ] && command -v python3 >/dev/null 2>&1; then
  echo "==> Generating SHEN-Persian-Blocks.ttf..."
  mkdir -p "$REPO_DIR/assets"
  python3 "$REPO_DIR/scripts/generate_font.py" "$REPO_DIR/assets/SHEN-Persian-Blocks.ttf"
fi

if [ "$IS_TERMUX" -eq 1 ] && [ -f "$REPO_DIR/assets/SHEN-Persian-Blocks.ttf" ]; then
  mkdir -p "$HOME/.termux"
  if [ -f "$HOME/.termux/font.ttf" ] && [ ! -f "$HOME/.termux/font.ttf.shen-backup" ]; then
    cp "$HOME/.termux/font.ttf" "$HOME/.termux/font.ttf.shen-backup"
    echo "==> Backed up previous font to ~/.termux/font.ttf.shen-backup"
  fi
  cp "$REPO_DIR/assets/SHEN-Persian-Blocks.ttf" "$HOME/.termux/font.ttf"
  echo "==> Injected SHEN-Persian-Blocks.ttf (negative squared Persian tiles) into ~/.termux/font.ttf"
  if command -v termux-reload-settings >/dev/null 2>&1; then
    termux-reload-settings || true
  fi
fi

append_rc_helpers() {
  local rc_file="$1"
  [ -f "$rc_file" ] || touch "$rc_file"
  if ! grep -q "# >>> SHEN Persian Font Injector >>>" "$rc_file"; then
    cat >> "$rc_file" <<'EOF'

# >>> SHEN Persian Font Injector >>>
alias shen-on='exec shen-tty'
alias pecho='shen-tty --filter <<<'
alias pblock='shen-tty --block <<<'
pcat() { shen-tty --filter < "$1"; }
# <<< SHEN Persian Font Injector <<<
EOF
    echo "==> Added shell helpers (shen-on, pecho, pblock, pcat) to $rc_file"
  fi
}

if [ -f "$HOME/.zshrc" ]; then
  append_rc_helpers "$HOME/.zshrc"
else
  append_rc_helpers "$HOME/.bashrc"
fi

echo ""
echo "Installation complete!"
echo "  Run 'shen-tty'        -> Launch interactive RTL Persian shell"
echo "  Run 'pecho \"سلام\"'    -> Print shaped Persian text"
echo "  Run 'pblock \"سلام\"'   -> Print Typewriter Braille block Persian (zero font needed)"
