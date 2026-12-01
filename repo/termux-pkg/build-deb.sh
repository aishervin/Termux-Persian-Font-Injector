#!/usr/bin/env bash
set -euo pipefail

PKG_NAME="shen-persian-injector"
VERSION="1.0.0"
ARCH="${TERMUX_ARCH:-$(dpkg --print-architecture 2>/dev/null || uname -m)}"
case "$ARCH" in
  x86_64) ARCH="amd64" ;;
  arm64)  ARCH="aarch64" ;;
esac

PREFIX_SUB="data/data/com.termux/files/usr"
STAGE="build/deb-stage"

rm -rf "$STAGE"
mkdir -p "$STAGE/DEBIAN" "$STAGE/$PREFIX_SUB/bin" "$STAGE/$PREFIX_SUB/share/shen-persian"

install -m 755 build/shen-tty "$STAGE/$PREFIX_SUB/bin/shen-tty"
install -m 644 assets/SHEN-Persian-Blocks.ttf "$STAGE/$PREFIX_SUB/share/shen-persian/SHEN-Persian-Blocks.ttf"

cat > "$STAGE/DEBIAN/control" <<EOF
Package: $PKG_NAME
Version: $VERSION
Architecture: $ARCH
Maintainer: SHEN <noreply@github.com>
Depends: bash
Section: utils
Priority: optional
Description: SHEN Termux Persian Font Injector and RTL PTY Shaper
 Injects a negative-squared Persian block-tile font (style of 🅷🅴🅻🅻🅾)
 and provides shen-tty PTY wrapper with BiDi shaping.
EOF

cat > "$STAGE/DEBIAN/postinst" <<'EOF'
#!/data/data/com.termux/files/usr/bin/sh
set -e
if [ -d "$HOME/.termux" ] || [ -n "${TERMUX_VERSION:-}" ]; then
  mkdir -p "$HOME/.termux"
  if [ -f "$HOME/.termux/font.ttf" ] && [ ! -f "$HOME/.termux/font.ttf.shen-backup" ]; then
    cp "$HOME/.termux/font.ttf" "$HOME/.termux/font.ttf.shen-backup"
  fi
  cp /data/data/com.termux/files/usr/share/shen-persian/SHEN-Persian-Blocks.ttf "$HOME/.termux/font.ttf"
  command -v termux-reload-settings >/dev/null 2>&1 && termux-reload-settings || true
fi
EOF
chmod 755 "$STAGE/DEBIAN/postinst"

OUT_DEB="build/${PKG_NAME}_${VERSION}_${ARCH}.deb"
if command -v dpkg-deb >/dev/null 2>&1; then
  dpkg-deb --build "$STAGE" "$OUT_DEB"
  echo "Built package: $OUT_DEB"
else
  echo "dpkg-deb not found; staged package tree at $STAGE"
fi
