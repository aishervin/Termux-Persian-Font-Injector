# SHΞN™ Termux Persian Font Injector

> حل همیشگی مشکل نمایش و تایپ فارسی در ترمینال Termux — دو فرم نوشتار (بلوک / استروک) با منوی رنگ.

---

## Why Font Alone Isn't Enough / چرا فونت به‌تنهایی کافی نیست؟

Standard terminal emulators (including stock Termux) render characters cell-by-cell from left to right on a strict monospace grid without running Unicode Bidirectional (BiDi) reordering or Arabic/Persian contextual shaping (`Initial / Medial / Final / Isolated`). As a result, `"سلام"` prints reversed and disconnected (`م ا ل س`).

**SHΞN™ Termux Persian Font Injector** solves all three layers in one installable package:

1. **Negative-Squared Block-Tile Font (`SHEN-Persian-Blocks.ttf`)**: Inspired by `🅷🅴🅻🅻🅾 🆆🅾🆁🅻🅳`, every Persian letter form (`U+FB50–U+FDFF`, `U+FE70–U+FEFF`) is carved inside a 1-cell chamfered square keycap tile in **one single terminal row**.
2. **Zero-Gap Clean Mono Font (`SHEN-Persian-Mono.ttf`)**: `1024 UPEM` edge-to-edge (`pad_x = 0, pixel_w = 64`) positive-stroke monospace font so connected Initial/Medial/Final strokes weld seamlessly across adjacent cells.
3. **Real-Time PTY Wrapper (`shen-tty`)**: Preserves ANSI codes and alternate buffers, handles Lam-Alef and BiDi, and exposes exactly two forms — `--block` (coloured tile, transparent letter) and `--stroke` (coloured letters only, no tile/border/background) — with eight colours via `--color NAME`. All legacy modes were removed; `shen-style` is the post-install form/colour menu.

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

# The only two writing forms
echo "سلام ترموکس" | shen-tty --block --color green   # coloured tile, transparent letter
echo "سلام ترموکس" | shen-tty --stroke --color cyan   # coloured letters only

# Post-install form/colour menu
shen-style
```

---

## Live Workbench

[https://aishervin.github.io/Termux-Persian-Font-Injector/](https://aishervin.github.io/Termux-Persian-Font-Injector/)

## License

MIT License — SHΞN™
