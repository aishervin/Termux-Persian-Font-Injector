#!/bin/sh
# Re-exec under bash: /usr/bin/env does not exist on Termux/Android.
if [ -z "${BASH_VERSION:-}" ]; then exec bash "$0" "$@"; fi
set -euo pipefail

REPO_URL="https://github.com/aishervin/Termux-Persian-Font-Injector.git"
INSTALL_HOME="${SHEN_PERSIAN_HOME:-$HOME/.local/share/shen-termux-persian}"
SCRIPT_DIR=""

if [ -n "${BASH_SOURCE[0]:-}" ] && [ -f "${BASH_SOURCE[0]}" ]; then
  SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
fi

if [ -n "$SCRIPT_DIR" ] && [ -f "$SCRIPT_DIR/repo/install.sh" ]; then
  exec bash "$SCRIPT_DIR/repo/install.sh" "$@"
fi

echo "==> SHΞN™ Termux Persian Font Injector — Bootstrap"

if ! command -v git >/dev/null 2>&1; then
  if [ -n "${TERMUX_VERSION:-}" ] || [ -d "/data/data/com.termux/files/usr" ]; then
    echo "==> Installing git via pkg..."
    pkg update -y && pkg install -y git
  else
    echo "Error: git is required to bootstrap installation." >&2
    exit 1
  fi
fi

if [ -d "$INSTALL_HOME/.git" ]; then
  echo "==> Updating existing checkout in $INSTALL_HOME..."
  git -C "$INSTALL_HOME" pull --ff-only origin main || true
else
  echo "==> Cloning $REPO_URL into $INSTALL_HOME..."
  mkdir -p "$(dirname "$INSTALL_HOME")"
  git clone --depth 1 "$REPO_URL" "$INSTALL_HOME"
fi

exec bash "$INSTALL_HOME/repo/install.sh" "$@"
