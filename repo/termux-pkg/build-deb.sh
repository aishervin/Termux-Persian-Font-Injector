#!/bin/sh
# Re-exec under bash: /usr/bin/env does not exist on Termux/Android.
if [ -z "${BASH_VERSION:-}" ]; then exec bash "$0" "$@"; fi
set -euo pipefail

# Termux's login shell runs with umask 077, which makes dpkg-deb reject the
# staged control directory ("bad permissions 700"). Force sane permissions.
umask 022

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO_DIR"

PKG_NAME="shen-persian-injector"
VERSION="2.0.1"
ARCH="${TERMUX_ARCH:-$(dpkg --print-architecture 2>/dev/null || uname -m)}"
case "$ARCH" in
  x86_64) ARCH="amd64" ;;
  arm64|aarch64) ARCH="aarch64" ;;
  i?86) ARCH="i686" ;;
esac

PREFIX_SUB="data/data/com.termux/files/usr"
STAGE="build/deb-stage"
OUT_DEB="build/${PKG_NAME}_${VERSION}_${ARCH}.deb"

rm -rf "$STAGE"
mkdir -p "$STAGE/DEBIAN" "$STAGE/$PREFIX_SUB/bin" \
         "$STAGE/$PREFIX_SUB/share/shen-persian"
chmod 755 "$STAGE" "$STAGE/DEBIAN" "$STAGE/$PREFIX_SUB" \
          "$STAGE/$PREFIX_SUB/bin" "$STAGE/$PREFIX_SUB/share" \
          "$STAGE/$PREFIX_SUB/share/shen-persian"

[ -x build/shen-tty ] || { echo "build/shen-tty missing; run 'make' first" >&2; exit 1; }

install -m 755 build/shen-tty "$STAGE/$PREFIX_SUB/bin/shen-tty"
install -m 755 termux-pkg/shen-font "$STAGE/$PREFIX_SUB/bin/shen-font"
install -m 755 termux-pkg/shen-style "$STAGE/$PREFIX_SUB/bin/shen-style"
install -m 644 assets/SHEN-Persian-Blocks.ttf \
  "$STAGE/$PREFIX_SUB/share/shen-persian/SHEN-Persian-Blocks.ttf"
install -m 644 assets/SHEN-Persian-Mono.ttf \
  "$STAGE/$PREFIX_SUB/share/shen-persian/SHEN-Persian-Mono.ttf"

cat > "$STAGE/DEBIAN/control" <<EOF
Package: $PKG_NAME
Version: $VERSION
Architecture: $ARCH
Maintainer: SHEN <noreply@github.com>
Depends: bash
Section: utils
Priority: optional
Installed-Size: $(du -sk "$STAGE" | cut -f1)
Description: SHEN Termux Persian Font Injector and RTL PTY Shaper
 Injects a negative-squared Persian block-tile font (style of 🅷🅴🅻🅻🅾)
 and a zero-gap monospace variant, and provides the shen-tty PTY wrapper
 with BiDi shaping, the two writing forms (block tiles / coloured strokes),
 the shen-font switcher, and the shen-style form-colour menu.
EOF

cat > "$STAGE/DEBIAN/postinst" <<'EOF'
#!/data/data/com.termux/files/usr/bin/sh
set -e
FONT_TTF=/data/data/com.termux/files/usr/share/shen-persian/SHEN-Persian-Blocks.ttf
if [ -d "$HOME/.termux" ] || [ -n "${TERMUX_VERSION:-}" ]; then
  mkdir -p "$HOME/.termux"
  if [ -f "$HOME/.termux/font.ttf" ] && [ ! -f "$HOME/.termux/font.ttf.shen-backup" ]; then
    cp "$HOME/.termux/font.ttf" "$HOME/.termux/font.ttf.shen-backup"
  fi
  cp "$FONT_TTF" "$HOME/.termux/font.ttf"
  command -v termux-reload-settings >/dev/null 2>&1 && termux-reload-settings || true
fi
exit 0
EOF

cat > "$STAGE/DEBIAN/prerm" <<'EOF'
#!/data/data/com.termux/files/usr/bin/sh
set -e
# Only restore on real removal, not during an upgrade.
if [ "${1:-remove}" = "remove" ] && [ -f "$HOME/.termux/font.ttf.shen-backup" ]; then
  cp "$HOME/.termux/font.ttf.shen-backup" "$HOME/.termux/font.ttf"
  command -v termux-reload-settings >/dev/null 2>&1 && termux-reload-settings || true
fi
exit 0
EOF

chmod 755 "$STAGE/DEBIAN/postinst" "$STAGE/DEBIAN/prerm"

if command -v dpkg-deb >/dev/null 2>&1; then
  dpkg-deb --build "$STAGE" "$OUT_DEB"
  echo "Built package: $OUT_DEB"
else
  echo "dpkg-deb not found; staged package tree at $STAGE"
fi
