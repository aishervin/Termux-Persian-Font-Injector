# SHΞN™ Termux Persian Font Injector

> حل همیشگی مشکل نمایش و تایپ فارسی در ترمینال Termux (اندروید) و ترمینال‌های لینوکسی — ترکیبی از **فونت کاشی مربعی (`Block Tiles`)**، **فونت مونو بدون شکاف (`Clean Mono`)**، **موتور PTY BiDi/Shaping** و **حالت بلوک تک‌خطی ANSI (`--ansi-block`)**.

---

## Why Font Alone Isn't Enough / چرا فونت به‌تنهایی کافی نیست؟

Standard terminal emulators (including stock Termux) render characters cell-by-cell from left to right on a strict monospace grid without running Unicode Bidirectional (BiDi) reordering or Arabic/Persian contextual shaping (`Initial / Medial / Final / Isolated`). As a result, `"سلام"` prints reversed and disconnected (`م ا ل س`).

**SHΞN™ Termux Persian Font Injector** solves all three layers in one installable package:

1. **Negative-Squared Block-Tile Font (`SHEN-Persian-Blocks.ttf`)**: Inspired by `🅷🅴🅻🅻🅾 🆆🅾🆁🅻🅳`, every Persian letter form (`U+FB50–U+FDFF`, `U+FE70–U+FEFF`) is carved inside a 1-cell chamfered square keycap tile in **one single terminal row**.
2. **Zero-Gap Clean Mono Font (`SHEN-Persian-Mono.ttf`)**: `1024 UPEM` edge-to-edge (`pad_x = 0, pixel_w = 64`) positive-stroke monospace font so connected Initial/Medial/Final strokes weld seamlessly across adjacent cells.
3. **Real-Time PTY Wrapper (`shen-tty`) + Stock Fallbacks**: Preserves ANSI escape codes and alternate buffers (`vim`, `htop`, `nano`), handles Lam-Alef ligatures and BiDi reordering, and includes `--tile-white` (white keycap / black letter), `--tile-green` (black tile / green letter), `--tile-lime` (green tile / black letter), `--tile-cyan` (cyan tile), `--stroke-green`/`--text-color` (green strokes only, no tile/background — use with `shen-font mono`), `--logical` (keep typed order with mirrored initial/final forms), `--ansi-block`, `--braille`, and `--halfblock` modes.

---

## Quick Install in Termux / نصب سریع در ترموکس

```bash
curl -fsSL https://raw.githubusercontent.com/aishervin/Termux-Persian-Font-Injector/main/install.sh | bash
```

Or build a `.deb` package:

```bash
make deb
pkg install ./build/shen-persian-injector_*.deb
```

---

## Usage / نحوه استفاده

```bash
# Start interactive shell with live Persian RTL
shen-tty

# Switch Termux font between Block Tiles and Zero-Gap Clean Mono
shen-font blocks
shen-font mono
shen-font restore

# Filter any command output
echo "سلام دنیا! Test 123" | shen-tty --filter

# Single-line inverted block tiles on stock terminal fonts
echo "سلام ترموکس" | shen-tty --ansi-block

# Two keycap presets for SHEN-Persian-Blocks.ttf
echo "سلام ترموکس" | shen-tty --tile-white   # white tile, black letter
echo "سلام ترموکس" | shen-tty --tile-green   # black tile, neon-green letter
echo "سلام ترموکس" | shen-tty --logical --tile-white  # keep typed order
echo "سلام ترموکس" | shen-tty --tile-lime    # green tile, black letter
echo "سلام ترموکس" | shen-tty --tile-cyan    # cyan tile
echo "سلام ترموکس" | shen-tty --stroke-green  # green strokes only (needs shen-font mono)
```

---

## Live Workbench

[https://aishervin.github.io/Termux-Persian-Font-Injector/](https://aishervin.github.io/Termux-Persian-Font-Injector/)

## License

MIT License — SHΞN™
