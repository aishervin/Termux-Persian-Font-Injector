# SHΞN™ Termux Persian Font Injector

> حل همیشگی مشکل نمایش و تایپ فارسی در ترمینال Termux (اندروید) و ترمینال‌های لینوکسی — ترکیبی از **فونت مونو متصل‌شونده**، **موتور PTY BiDi/Shaping** و **حالت بلوک تصویری ماشین چاپ (Braille Bitmap Mode)** برای محیط‌های کاملاً بدون فونت فارسی.

---

## Why Font Alone Isn't Enough / چرا فونت به‌تنهایی کافی نیست؟

Standard terminal emulators (including stock Termux) render characters cell-by-cell from left to right on a strict monospace grid without running Unicode Bidirectional (BiDi) reordering or Arabic/Persian contextual shaping (`Initial / Medial / Final / Isolated`). As a result, `"سلام"` prints reversed and disconnected (`م ا ل س`).

**SHΞN™ Termux Persian Font Injector** solves all three layers in one installable package:

1. **Negative-Squared Block-Tile Font (`SHEN-Persian-Blocks.ttf`)**: Inspired by `🅷🅴🅻🅻🅾 🆆🅾🆁🅻🅳`, every Persian letter form (`U+FB50–U+FDFF`, `U+FE70–U+FEFF`) is carved inside a 1-cell chamfered square keycap tile with aligned connecting notches so adjacent terminal cells form a solid Persian line in **one single terminal row** (`SHEN-Persian-Mono.ttf` is also generated as a clean positive variant).
2. **Real-Time PTY Wrapper (`shen-tty`)**: Sits transparently between your shell (`bash`/`zsh`) and Termux, preserves ANSI color codes and TUI alternate buffers (`vim`, `htop`, `nano`), applies BiDi visual reordering, and shapes Persian letters into Presentation Forms on the fly.
3. **Single-Line ANSI Inverted Tile Mode (`--ansi-block`)**: Even on stock terminals without custom `.ttf` support, `--ansi-block` renders shaped RTL Persian letters inside single-line inverted blocks (`\x1b[7m...\x1b[0m`).

---

## Quick Install in Termux / نصب سریع در ترموکس

```bash
git clone https://github.com/YOUR_USERNAME/shen-termux-persian-font-injector.git
cd shen-termux-persian-font-injector
chmod +x install.sh
./install.sh
```

Or build a `.deb` package:

```bash
make deb
pkg install ./build/shen-persian-injector_*.deb
```

---

## Usage / نحوه استفاده

```bash
# Start interactive shell with live Persian RTL + SHEN-Persian-Blocks.ttf
shen-tty

# Filter any command output (1-cell square block tiles)
echo "سلام دنیا! Test 123" | shen-tty --filter

# Single-line inverted block tiles on stock terminal fonts
echo "سلام ترموکس" | shen-tty --ansi-block
```

---

## Repository Structure

```text
├── assets/                   # Generated SHEN-Persian-Blocks.ttf & SHEN-Persian-Mono.ttf
├── scripts/
│   └── generate_font.py      # Zero-dependency TrueType (.ttf) block-tile builder
├── src/
│   ├── shen_tty.c            # POSIX PTY wrapper & CLI filter
│   ├── persian_shaper.h      # Persian/Arabic contextual shaper + BiDi engine
│   └── bitmap_font_8x16.h    # 8x16 pixel glyphs + Braille/Block renderer
├── termux-pkg/
│   └── build-deb.sh          # Termux .deb package builder
├── tests/
│   └── test_shaper.sh        # Automated shaper & block-mode test suite
├── .github/workflows/
│   └── release.yml           # GitHub Actions CI/CD build & release
├── install.sh                # One-step Termux injector & shell setup
└── Makefile                  # Build, font generation, test, and .deb targets
```

---

## License

MIT License — SHΞN™
