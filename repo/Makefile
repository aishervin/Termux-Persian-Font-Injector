CC ?= cc
CFLAGS ?= -O2 -Wall -Wextra -std=c99 -D_POSIX_C_SOURCE=200809L
LDFLAGS ?=
PREFIX ?= /data/data/com.termux/files/usr

UNAME_S := $(shell uname -s)
ifeq ($(UNAME_S),Linux)
	LDFLAGS += -lutil
endif

TARGET := build/shen-tty
FONT := assets/SHEN-Persian-Blocks.ttf

.PHONY: all font fonts install uninstall deb test verify-fonts clean

all: $(TARGET) font

$(TARGET): src/shen_tty.c src/persian_shaper.h src/bitmap_font_8x16.h
	@mkdir -p build
	$(CC) $(CFLAGS) src/shen_tty.c -o $(TARGET) $(LDFLAGS)

font: $(FONT)

fonts:
	python3 scripts/generate_font.py $(FONT)

$(FONT): scripts/generate_font.py
	@mkdir -p assets
	python3 scripts/generate_font.py $(FONT)

install: all
	install -d $(DESTDIR)$(PREFIX)/bin $(DESTDIR)$(PREFIX)/share/shen-persian
	install -m 755 $(TARGET) $(DESTDIR)$(PREFIX)/bin/shen-tty
	install -m 755 termux-pkg/shen-font $(DESTDIR)$(PREFIX)/bin/shen-font
	install -m 755 termux-pkg/shen-style $(DESTDIR)$(PREFIX)/bin/shen-style
	install -m 644 assets/SHEN-Persian-Blocks.ttf $(DESTDIR)$(PREFIX)/share/shen-persian/
	install -m 644 assets/SHEN-Persian-Mono.ttf $(DESTDIR)$(PREFIX)/share/shen-persian/
	@if [ -d "$$HOME/.termux" ] || [ -n "$$TERMUX_VERSION" ]; then \
		mkdir -p "$$HOME/.termux"; \
		[ -f "$$HOME/.termux/font.ttf" ] && cp "$$HOME/.termux/font.ttf" "$$HOME/.termux/font.ttf.bak" || true; \
		cp $(FONT) "$$HOME/.termux/font.ttf"; \
		command -v termux-reload-settings >/dev/null 2>&1 && termux-reload-settings || true; \
	fi

uninstall:
	rm -f $(DESTDIR)$(PREFIX)/bin/shen-tty $(DESTDIR)$(PREFIX)/bin/shen-font $(DESTDIR)$(PREFIX)/bin/shen-style

deb: all
	bash termux-pkg/build-deb.sh

test: $(TARGET)
	bash tests/test_shaper.sh
	python3 tests/test_font_coverage.py
	$(MAKE) --no-print-directory verify-fonts

verify-fonts:
	@mkdir -p build/font-check
	@python3 scripts/generate_font.py build/font-check/SHEN-Persian-Blocks.ttf >/dev/null
	@python3 -c "import sys; \
pairs=[('build/font-check/SHEN-Persian-Blocks.ttf','assets/SHEN-Persian-Blocks.ttf'), \
       ('build/font-check/SHEN-Persian-Mono.ttf','assets/SHEN-Persian-Mono.ttf')]; \
stale=[b for a,b in pairs if open(a,'rb').read()!=open(b,'rb').read()]; \
print('Font assets are stale: run make fonts -> '+', '.join(stale)) if stale else print('Font assets match generate_font.py'); \
sys.exit(1 if stale else 0)"

clean:
	rm -rf build
