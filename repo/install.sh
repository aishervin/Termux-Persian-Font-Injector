#!/bin/sh
# Re-exec under bash: /usr/bin/env does not exist on Termux/Android.
if [ -z "${BASH_VERSION:-}" ]; then exec bash "$0" "$@"; fi
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PREFIX_DIR="${PREFIX:-/usr/local}"
IS_TERMUX=0
FONT_MODE="blocks"

for arg in "$@"; do
  case "$arg" in
    --mono) FONT_MODE="mono" ;;
    --blocks) FONT_MODE="blocks" ;;
  esac
done

if [ -n "${TERMUX_VERSION:-}" ] || [ -d "/data/data/com.termux/files/usr" ]; then
  IS_TERMUX=1
  PREFIX_DIR="${PREFIX:-/data/data/com.termux/files/usr}"
fi

echo "==> SHΞN™ Termux Persian Font Injector — Installer"
echo "    Target prefix: $PREFIX_DIR"
echo "    Active font profile: $FONT_MODE"

if [ "$IS_TERMUX" -eq 1 ]; then
  if ! command -v clang >/dev/null 2>&1 && ! command -v cc >/dev/null 2>&1; then
    echo "==> Installing clang, make, and python via pkg..."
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
mkdir -p "$PREFIX_DIR/bin" "$PREFIX_DIR/share/shen-persian"
install -m 755 "$REPO_DIR/build/shen-tty" "$PREFIX_DIR/bin/shen-tty"

if { [ ! -f "$REPO_DIR/assets/SHEN-Persian-Blocks.ttf" ] || [ ! -f "$REPO_DIR/assets/SHEN-Persian-Mono.ttf" ]; } && command -v python3 >/dev/null 2>&1; then
  echo "==> Generating TrueType fonts..."
  mkdir -p "$REPO_DIR/assets"
  python3 "$REPO_DIR/scripts/generate_font.py" "$REPO_DIR/assets/SHEN-Persian-Blocks.ttf"
fi

[ -f "$REPO_DIR/assets/SHEN-Persian-Blocks.ttf" ] && install -m 644 "$REPO_DIR/assets/SHEN-Persian-Blocks.ttf" "$PREFIX_DIR/share/shen-persian/SHEN-Persian-Blocks.ttf"
[ -f "$REPO_DIR/assets/SHEN-Persian-Mono.ttf" ] && install -m 644 "$REPO_DIR/assets/SHEN-Persian-Mono.ttf" "$PREFIX_DIR/share/shen-persian/SHEN-Persian-Mono.ttf"

install -m 755 "$REPO_DIR/termux-pkg/shen-font" "$PREFIX_DIR/bin/shen-font"
chmod 644 "$PREFIX_DIR/share/shen-persian/SHEN-Persian-Blocks.ttf" 2>/dev/null || true
chmod 644 "$PREFIX_DIR/share/shen-persian/SHEN-Persian-Mono.ttf" 2>/dev/null || true

if [ "$IS_TERMUX" -eq 1 ]; then
  mkdir -p "$HOME/.termux"
  if [ -f "$HOME/.termux/font.ttf" ] && [ ! -f "$HOME/.termux/font.ttf.shen-backup" ]; then
    cp "$HOME/.termux/font.ttf" "$HOME/.termux/font.ttf.shen-backup"
    echo "==> Backed up previous font to ~/.termux/font.ttf.shen-backup"
  fi
  if [ "$FONT_MODE" = "mono" ] && [ -f "$PREFIX_DIR/share/shen-persian/SHEN-Persian-Mono.ttf" ]; then
    cp "$PREFIX_DIR/share/shen-persian/SHEN-Persian-Mono.ttf" "$HOME/.termux/font.ttf"
    echo "==> Injected SHEN-Persian-Mono.ttf (zero-gap monospace) into ~/.termux/font.ttf"
  elif [ -f "$PREFIX_DIR/share/shen-persian/SHEN-Persian-Blocks.ttf" ]; then
    cp "$PREFIX_DIR/share/shen-persian/SHEN-Persian-Blocks.ttf" "$HOME/.termux/font.ttf"
    echo "==> Injected SHEN-Persian-Blocks.ttf (negative squared Persian tiles) into ~/.termux/font.ttf"
  fi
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
alias pansi='shen-tty --ansi-block <<<'
alias pblock='shen-tty --braille <<<'
pcat() { shen-tty --filter < "$1"; }
# <<< SHEN Persian Font Injector <<<
EOF
    echo "==> Added shell helpers (shen-on, pecho, pansi, pblock, pcat) to $rc_file"
  fi
}

if [ -f "$HOME/.zshrc" ]; then
  append_rc_helpers "$HOME/.zshrc"
else
  append_rc_helpers "$HOME/.bashrc"
fi

echo ""
echo "Installation complete!"
echo "  shen-tty              -> Launch interactive RTL Persian shell"
echo "  shen-font mono        -> Switch Termux font to Zero-Gap Clean Mono"
echo "  shen-font blocks      -> Switch Termux font to Negative Block Tiles"
echo "  pecho \"سلام دنیا\"     -> Print shaped Persian line"
echo "  pansi \"سلام دنیا\"     -> Print single-line ANSI inverted tiles"
