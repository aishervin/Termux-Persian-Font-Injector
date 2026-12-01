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

.PHONY: all font install uninstall deb test clean

all: $(TARGET) font

$(TARGET): src/shen_tty.c src/persian_shaper.h src/bitmap_font_8x16.h
	@mkdir -p build
	$(CC) $(CFLAGS) src/shen_tty.c -o $(TARGET) $(LDFLAGS)

font: $(FONT)

$(FONT): scripts/generate_font.py
	@mkdir -p assets
	python3 scripts/generate_font.py $(FONT)

install: all
	install -d $(DESTDIR)$(PREFIX)/bin
	install -m 755 $(TARGET) $(DESTDIR)$(PREFIX)/bin/shen-tty
	@if [ -d "$$HOME/.termux" ] || [ -n "$$TERMUX_VERSION" ]; then \
		mkdir -p "$$HOME/.termux"; \
		[ -f "$$HOME/.termux/font.ttf" ] && cp "$$HOME/.termux/font.ttf" "$$HOME/.termux/font.ttf.bak" || true; \
		cp $(FONT) "$$HOME/.termux/font.ttf"; \
		command -v termux-reload-settings >/dev/null 2>&1 && termux-reload-settings || true; \
	fi

uninstall:
	rm -f $(DESTDIR)$(PREFIX)/bin/shen-tty

deb: all
	bash termux-pkg/build-deb.sh

test: $(TARGET)
	bash tests/test_shaper.sh

clean:
	rm -rf build
