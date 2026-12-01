import {useEffect, useMemo, useState} from 'react';
import {
  Check,
  Copy,
  Download,
  FileCode2,
  FolderGit2,
  Grid3X3,
  Search,
  Terminal,
} from 'lucide-react';
import blocksFontUrl from '../repo/assets/SHEN-Persian-Blocks.ttf?url';
import monoFontUrl from '../repo/assets/SHEN-Persian-Mono.ttf?url';
import {
  BITMAP_GLYPHS,
  PERSIAN_FORMS,
  processTerminalLine,
  type GlyphForm,
} from './lib/persianEngine';
import {downloadRepoTar, getRepoFiles} from './lib/tarBuilder';

type ActiveTab = 'simulator' | 'glyphs' | 'repo' | 'guide';
type RenderMode = 'block_ttf' | 'ansi_tile' | 'mono_ttf' | 'tile_cyan' | 'tile_lime' | 'text_color';

const PRESETS = [
  'سلام دنیا',
  'تست ترموکس فارسی 2026',
  'پژوهش و توسعه گیت‌هاب',
  'پکیج نصب شد: /usr/bin/shen-tty',
];

function CopyButton({text, label = 'Copy'}: {text: string; label?: string}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-emerald-400" />
      ) : (
        <Copy className="h-3.5 w-3.5 text-zinc-400" />
      )}
      <span>{copied ? 'Copied' : label}</span>
    </button>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('simulator');
  const [inputText, setInputText] = useState('سلام دنیا');
  const [renderMode, setRenderMode] = useState<RenderMode>('block_ttf');
  const [glyphQuery, setGlyphQuery] = useState('');
  const [selectedForm, setSelectedForm] = useState<GlyphForm>(PERSIAN_FORMS[7]);
  const [downloading, setDownloading] = useState(false);
  const [fontsLoaded, setFontsLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadCustomFonts() {
      try {
        const blocksFace = new FontFace('SHENPersianBlocks', `url(${blocksFontUrl})`);
        const monoFace = new FontFace('SHENPersianMono', `url(${monoFontUrl})`);
        const [loadedBlocks, loadedMono] = await Promise.all([
          blocksFace.load(),
          monoFace.load(),
        ]);
        if (!active) return;
        document.fonts.add(loadedBlocks);
        document.fonts.add(loadedMono);
        setFontsLoaded(true);
      } catch {
        if (active) setFontsLoaded(false);
      }
    }
    loadCustomFonts();
    return () => {
      active = false;
    };
  }, []);

  const repoFiles = useMemo(() => getRepoFiles(), []);
  const [selectedFilePath, setSelectedFilePath] = useState<string>(
    () =>
      repoFiles.find((f) => f.path === 'scripts/generate_font.py')?.path ??
      repoFiles[0]?.path ??
      'README.md',
  );

  const processed = useMemo(() => processTerminalLine(inputText), [inputText]);

  const filteredForms = useMemo(() => {
    const q = glyphQuery.trim().toLowerCase();
    if (!q) return PERSIAN_FORMS;
    return PERSIAN_FORMS.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.base.toString(16).toLowerCase().includes(q) ||
        String.fromCodePoint(f.base).includes(q),
    );
  }, [glyphQuery]);

  const selectedRepoFile = useMemo(
    () => repoFiles.find((f) => f.path === selectedFilePath) ?? repoFiles[0],
    [repoFiles, selectedFilePath],
  );

  const handleDownloadTar = async () => {
    setDownloading(true);
    try {
      await downloadRepoTar();
    } finally {
      setDownloading(false);
    }
  };

  /* The preview replaces spaces with ZWNJ, so show the exact same text in the
   * copyable command — otherwise pasting it would reintroduce empty tiles. */
  const cliText = inputText.replace(/ /g, '\u200c');
  const cliCommand = `printf '%s\\n' '${cliText}' | shen-tty ${renderMode === 'ansi_tile' ? '--ansi-block' : renderMode === 'tile_cyan' ? '--tile-cyan' : renderMode === 'tile_lime' ? '--tile-lime' : renderMode === 'text_color' ? '--stroke-green' : '--filter'}`;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col overflow-x-hidden">
      {/* Top Bar: Responsive 2-row on mobile, single row on desktop */}
      <header className="border-b border-zinc-800 bg-zinc-950/95 sticky top-0 z-20 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2.5 px-4 py-3 sm:px-6 md:flex-nowrap md:py-3.5">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('simulator');
            }}
            className="text-sm sm:text-base font-semibold tracking-tight text-zinc-100 whitespace-nowrap shrink-0"
          >
            SHΞN™ Termux Persian
          </a>

          <button
            type="button"
            onClick={handleDownloadTar}
            disabled={downloading}
            className="order-2 md:order-3 inline-flex items-center gap-1.5 sm:gap-2 rounded-lg bg-emerald-600 px-3 py-1.5 sm:px-4 sm:py-2 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-500 disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <Download className="h-3.5 w-3.5" />
            <span className="sm:hidden">{downloading ? 'Packing...' : 'Repo (.tar)'}</span>
            <span className="hidden sm:inline">
              {downloading ? 'Packing...' : 'Download Repo (.tar)'}
            </span>
          </button>

          <nav className="order-3 md:order-2 w-full md:w-auto flex items-center gap-4 sm:gap-6 overflow-x-auto border-t border-zinc-900 pt-2 md:border-t-0 md:pt-0 text-xs sm:text-sm font-medium text-zinc-400">
            {(
              [
                ['simulator', 'Simulator'],
                ['glyphs', 'Block Font Matrix'],
                ['repo', 'Repository'],
                ['guide', 'Install Guide'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  activeTab === id
                    ? 'border-emerald-500 text-zinc-100'
                    : 'border-transparent text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-5 sm:px-6 sm:py-8">
        {activeTab === 'simulator' && (
          <div className="space-y-6 sm:space-y-8">
            <section className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="space-y-1.5 min-w-0">
                <p className="text-xs font-medium text-zinc-400">
                  1-Cell Negative Squared Block Tiles (🅷 Style) · C99 PTY BiDi Shaper · TrueType Generator
                </p>
                <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-zinc-100 text-balance">
                  SHΞN™ Termux Persian Font Injector Workbench
                </h1>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setInputText(preset)}
                    dir="rtl"
                    className={`max-w-full truncate rounded-md border px-2.5 py-1.5 sm:px-3 text-xs transition-colors ${
                      inputText === preset
                        ? 'border-emerald-500/60 bg-emerald-950/40 text-emerald-300'
                        : 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </section>

            {/* Input Bar */}
            <section className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-3.5 sm:p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="persian-input" className="text-xs font-medium text-zinc-400">
                  Terminal String Input (Persian, Mixed Latin, or Paths)
                </label>
                <span className="font-mono text-xs text-zinc-500 tabular-nums">
                  {Array.from(inputText).length} chars · {processed.cells.length} single-line cells
                </span>
              </div>
              <input
                id="persian-input"
                type="text"
                dir="auto"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="متن فارسی یا ترکیبی با کد را اینجا وارد کنید..."
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 sm:px-4 sm:py-3 text-sm sm:text-base text-zinc-100 placeholder:text-zinc-600 focus:border-emerald-500 focus:outline-none"
              />
            </section>

            {/* Comparison Panels */}
            <section className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-12 items-stretch">
              {/* Stock Termux Broken Output */}
              <div className="min-w-0 lg:col-span-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 sm:p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-sm font-semibold text-zinc-200">
                      Stock Termux (Default)
                    </h2>
                    <span className="text-xs font-medium text-red-400">Broken LTR Grid</span>
                  </div>
                  <p className="text-xs text-zinc-400">
                    Raw isolated glyphs printed left-to-right without BiDi or contextual joining.
                  </p>
                </div>

                <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 sm:p-4 font-mono text-sm overflow-hidden">
                  <div className="text-xs text-zinc-500 mb-2 truncate">$ echo &quot;{inputText}&quot;</div>
                  <div className="flex flex-wrap gap-1.5" dir="ltr">
                    {processed.brokenTermuxCells.length === 0 ? (
                      <span className="text-zinc-600">Empty input</span>
                    ) : (
                      processed.brokenTermuxCells.map((ch, idx) => (
                        <span
                          key={`${idx}-${ch}`}
                          className="inline-flex h-8 min-w-7 items-center justify-center rounded border border-zinc-800 bg-zinc-900 px-1.5 text-zinc-300"
                        >
                          {ch === ' ' ? '␣' : ch}
                        </span>
                      ))
                    )}
                  </div>
                </div>

                <p className="text-xs text-zinc-500">
                  Reference Latin style: <span className="text-zinc-300">🅷🅴🅻🅻🅾 🆆🅾🆁🅻🅳</span>
                </p>
              </div>

              {/* SHEN Fixed Output */}
              <div className="min-w-0 lg:col-span-8 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 sm:p-5 space-y-4 flex flex-col">
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <h2 className="text-sm font-semibold text-zinc-100">
                      SHΞN™ Live Terminal Font Output
                    </h2>
                    <p className="text-xs text-zinc-400 truncate">
                      {fontsLoaded
                        ? 'Rendering with live SHEN-Persian-Blocks.ttf & SHEN-Persian-Mono.ttf'
                        : 'Loading compiled TrueType fonts...'}
                    </p>
                  </div>

                  <div className="w-full sm:w-auto grid grid-cols-2 sm:grid-cols-6 sm:inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-950 p-1">
                    {(
                      [
                        ['block_ttf', 'White Tile'],
                        ['ansi_tile', 'ANSI Block'],
                        ['mono_ttf', 'Clean Mono'],
                        ['tile_lime', 'Green Tile'],
                        ['tile_cyan', 'Cyan Tile'],
                        ['text_color', 'Green Stroke'],
                      ] as const
                    ).map(([m, label]) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setRenderMode(m)}
                        className={`rounded-md px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap truncate ${
                          renderMode === m
                            ? 'bg-emerald-600 text-zinc-950'
                            : 'text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1 rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 sm:p-4 font-mono space-y-4">
                  <div className="flex items-center justify-between gap-2 border-b border-zinc-900 pb-2 text-xs text-zinc-500">
                    <span className="min-w-0 flex-1 truncate">$ {cliCommand}</span>
                    <CopyButton text={processed.visualString} label="Copy" />
                  </div>

                  {renderMode === 'block_ttf' && (
                    <div className="space-y-4">
                      <div className="text-xs text-emerald-400">
                        Live preview rendered directly from assets/SHEN-Persian-Blocks.ttf (1 cell = 1 square tile, zero double-BiDi):
                      </div>
                      <div
                        dir="ltr"
                        className="terminal-ltr-grid font-shen-blocks overflow-x-auto rounded border border-zinc-800 bg-zinc-900/50 px-3 py-4 sm:px-5 sm:py-6 text-2xl sm:text-4xl leading-none tracking-normal text-zinc-100 select-all whitespace-nowrap"
                      >
                        {processed.cells.length > 0 ? (
                          processed.cells.map((cell, idx) => (
                            <span key={`${idx}-${cell.hex}`} className="inline-block">
                              {cell.char === ' ' ? '\u00A0' : cell.char}
                            </span>
                          ))
                        ) : (
                          <span className="text-sm text-zinc-600">Empty</span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-1.5" dir="ltr">
                        {processed.cells.map((cell, idx) => (
                          <div
                            key={`${idx}-${cell.hex}`}
                            className="flex flex-col items-center rounded border border-zinc-800 bg-zinc-900/60 px-2 py-1.5 sm:px-2.5 sm:py-2"
                          >
                            <span className="font-shen-blocks text-xl sm:text-2xl leading-none text-emerald-300">
                              {cell.char === ' ' ? ' ' : cell.char}
                            </span>
                            <span className="mt-1 text-[10px] text-zinc-500">{cell.hex}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {renderMode === 'ansi_tile' && (
                    <div className="space-y-4">
                      <div className="text-xs text-emerald-400">
                        Single-line ANSI Reverse-Video (\x1b[7m...\x1b[0m) — zero-gap continuous blocks with edge-to-edge strokes:
                      </div>
                      <div
                        dir="ltr"
                        className="terminal-ltr-grid overflow-x-auto rounded border border-zinc-800 bg-zinc-900/50 px-3 py-4 sm:px-5 sm:py-6 text-2xl sm:text-4xl leading-none tracking-normal select-all whitespace-nowrap"
                      >
                        {processed.cells.map((cell, idx) =>
                          cell.char === ' ' ? (
                            <span key={idx} className="inline-block w-[0.55em]">
                              {'\u00A0'}
                            </span>
                          ) : (
                            <span
                              key={`${idx}-${cell.hex}`}
                              className="font-shen-mono inline-block bg-zinc-100 text-zinc-950 py-1 sm:py-1.5 px-0 leading-none"
                            >
                              {cell.char}
                            </span>
                          ),
                        )}
                      </div>
                    </div>
                  )}

                  {renderMode === 'tile_lime' && (
                    <div className="space-y-4">
                      <div className="text-xs text-emerald-400">Green keycap tile with black letter — the white preset with only the tile colour changed.</div>
                      <div dir="ltr" className="terminal-ltr-grid font-shen-blocks overflow-x-auto px-3 py-4 sm:px-5 sm:py-6 text-2xl sm:text-4xl leading-none text-emerald-300 select-all whitespace-nowrap">
                        {processed.cells.map((cell, idx) => <span key={`${idx}-${cell.hex}`} className="inline-block">{cell.char}</span>)}
                      </div>
                    </div>
                  )}

                  {renderMode === 'tile_cyan' && (
                    <div className="space-y-4">
                      <div className="text-xs text-cyan-400">Cyan tile glyphs, with the terminal background untouched.</div>
                      <div dir="ltr" className="terminal-ltr-grid font-shen-blocks overflow-x-auto px-3 py-4 sm:px-5 sm:py-6 text-2xl sm:text-4xl leading-none text-cyan-400 select-all whitespace-nowrap">
                        {processed.cells.map((cell, idx) => <span key={`${idx}-${cell.hex}`} className="inline-block">{cell.char}</span>)}
                      </div>
                    </div>
                  )}

                  {renderMode === 'text_color' && (
                    <div className="space-y-4">
                      <div className="text-xs text-emerald-400">Green letter strokes only — no keycap, no border, no background fill (SHEN-Persian-Mono.ttf).</div>
                      <div dir="ltr" className="terminal-ltr-grid font-shen-mono overflow-x-auto px-3 py-4 sm:px-5 sm:py-6 text-2xl sm:text-4xl leading-none text-emerald-400 select-all whitespace-nowrap">
                        {processed.cells.map((cell, idx) => <span key={`${idx}-${cell.hex}`} className="inline-block">{cell.char}</span>)}
                      </div>
                    </div>
                  )}

                  {renderMode === 'mono_ttf' && (
                    <div className="space-y-4">
                      <div className="text-xs text-zinc-400">
                        Live preview rendered directly from assets/SHEN-Persian-Mono.ttf (positive stroke variant, zero double-BiDi):
                      </div>
                      <div
                        dir="ltr"
                        className="terminal-ltr-grid font-shen-mono overflow-x-auto rounded border border-zinc-800 bg-zinc-900/50 px-3 py-4 sm:px-5 sm:py-6 text-2xl sm:text-4xl leading-none text-emerald-300 select-all whitespace-nowrap"
                      >
                        {processed.cells.length > 0 ? (
                          processed.cells.map((cell, idx) => (
                            <span key={`${idx}-${cell.hex}`} className="inline-block">
                              {cell.char === ' ' ? '\u00A0' : cell.char}
                            </span>
                          ))
                        ) : (
                          <span className="text-sm text-zinc-600">Empty</span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Cell Inspector Table */}
            <section className="rounded-xl border border-zinc-800 bg-zinc-900/30 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 px-4 sm:px-5 py-3.5">
                <h2 className="text-sm font-semibold text-zinc-200">
                  Visual Grid Cell &amp; Presentation Form Breakdown
                </h2>
                <span className="text-xs text-zinc-500">Left-to-right terminal emission order</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-zinc-800 bg-zinc-900/60 text-zinc-400">
                    <tr>
                      <th className="px-4 py-2.5 font-medium">Cell</th>
                      <th className="px-4 py-2.5 font-medium">Block Tile</th>
                      <th className="px-4 py-2.5 font-medium">Glyph</th>
                      <th className="px-4 py-2.5 font-medium">Codepoint</th>
                      <th className="px-4 py-2.5 font-medium text-right">Contextual Form</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800/70">
                    {processed.cells.map((cell, idx) => (
                      <tr key={`${idx}-${cell.hex}`} className="hover:bg-zinc-900/40">
                        <td className="px-4 py-2.5 font-mono text-zinc-500 tabular-nums">
                          {idx + 1}
                        </td>
                        <td className="font-shen-blocks px-4 py-2 text-2xl leading-none text-zinc-100">
                          {cell.char === ' ' ? ' ' : cell.char}
                        </td>
                        <td className="px-4 py-2.5 text-base text-zinc-300">
                          {cell.char === ' ' ? 'Space' : cell.char}
                        </td>
                        <td className="px-4 py-2.5 font-mono text-emerald-400">{cell.hex}</td>
                        <td className="px-4 py-2.5 text-right text-zinc-300">
                          {cell.formKind}
                          {BITMAP_GLYPHS.has(cell.codePoint) ? '' : ''}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'glyphs' && (
          <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-xl font-semibold text-zinc-100">
                  Block-Tile Font Glyph Matrix (SHEN-Persian-Blocks.ttf)
                </h1>
                <p className="text-xs text-zinc-400 mt-1">
                  Every Persian Presentation Form renders inside a 1024×1024 chamfered square block tile with aligned row 9–10 connectors.
                </p>
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-zinc-500" />
                <input
                  type="text"
                  value={glyphQuery}
                  onChange={(e) => setGlyphQuery(e.target.value)}
                  placeholder="Filter letter or hex (e.g. گ, fe8f)..."
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-900 py-2 pl-9 pr-3 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-5 rounded-xl border border-zinc-800 bg-zinc-900/30 p-3 max-h-[340px] lg:max-h-[540px] overflow-y-auto">
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {filteredForms.map((form) => {
                    const active = selectedForm.base === form.base;
                    return (
                      <button
                        key={form.base}
                        type="button"
                        onClick={() => setSelectedForm(form)}
                        className={`flex items-center justify-between rounded-lg border px-3 py-2.5 text-left transition-colors ${
                          active
                            ? 'border-emerald-500 bg-emerald-950/30 text-zinc-100'
                            : 'border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-700'
                        }`}
                      >
                        <span className="text-lg">{String.fromCodePoint(form.base)}</span>
                        <span className="font-mono text-[11px] text-zinc-500">
                          {form.base.toString(16).toUpperCase()}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="min-w-0 lg:col-span-7 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 sm:p-6 space-y-6">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
                  <div>
                    <h2 className="text-lg font-semibold text-zinc-100">{selectedForm.name}</h2>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      Base U+{selectedForm.base.toString(16).toUpperCase()} · Joins Right:{' '}
                      {selectedForm.joinsRight ? 'Yes' : 'No'} · Joins Left:{' '}
                      {selectedForm.joinsLeft ? 'Yes' : 'No'}
                    </p>
                  </div>
                  <Grid3X3 className="h-5 w-5 text-zinc-500" />
                </div>

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {(
                    [
                      ['Isolated', selectedForm.iso],
                      ['Initial', selectedForm.ini],
                      ['Medial', selectedForm.med],
                      ['Final', selectedForm.fin],
                    ] as const
                  ).map(([title, cp]) => (
                    <div
                      key={title}
                      className="flex flex-col items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-950 p-4"
                    >
                      <span className="text-xs font-medium text-zinc-400">{title}</span>
                      <div className="font-shen-blocks flex h-20 w-20 items-center justify-center rounded border border-zinc-800 bg-zinc-900/50 text-6xl leading-none text-zinc-100">
                        {String.fromCodePoint(cp)}
                      </div>
                      <div className="text-center">
                        <div className="text-base text-zinc-300">{String.fromCodePoint(cp)}</div>
                        <div className="font-mono text-[11px] text-emerald-400">
                          U+{cp.toString(16).toUpperCase()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'repo' && (
          <div className="space-y-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-xl font-semibold text-zinc-100">
                  GitHub Repository Source Tree
                </h1>
                <p className="text-xs text-zinc-400 mt-1">
                  {repoFiles.length} source files + pre-compiled{' '}
                  <code className="text-zinc-300">SHEN-Persian-Blocks.ttf</code> &amp;{' '}
                  <code className="text-zinc-300">SHEN-Persian-Mono.ttf</code>.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadTar}
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-100 hover:bg-zinc-800 whitespace-nowrap shrink-0"
              >
                <Download className="h-3.5 w-3.5 text-emerald-400" />
                <span>Download Complete Repo (.tar)</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <aside className="min-w-0 lg:col-span-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-3 space-y-1 max-h-[320px] lg:max-h-none overflow-y-auto">
                <div className="flex items-center gap-2 px-2 py-1.5 text-xs font-medium text-zinc-400">
                  <FolderGit2 className="h-4 w-4 text-emerald-400" />
                  <span className="truncate">shen-termux-persian-font-injector</span>
                </div>
                {repoFiles.map((file) => {
                  const active = file.path === selectedRepoFile?.path;
                  return (
                    <button
                      key={file.path}
                      type="button"
                      onClick={() => setSelectedFilePath(file.path)}
                      className={`flex w-full items-center justify-between rounded-md px-2.5 py-2 text-left font-mono text-xs transition-colors ${
                        active
                          ? 'bg-emerald-950/50 text-emerald-300'
                          : 'text-zinc-300 hover:bg-zinc-800/70'
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <FileCode2 className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                        <span className="truncate">{file.path}</span>
                      </span>
                      {file.executable && (
                        <span className="text-[10px] text-zinc-500 shrink-0">+x</span>
                      )}
                    </button>
                  );
                })}
              </aside>

              <div className="min-w-0 lg:col-span-8 rounded-xl border border-zinc-800 bg-zinc-950 overflow-hidden flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-900/60 px-4 py-3">
                  <span className="min-w-0 flex-1 truncate font-mono text-xs text-zinc-200">
                    {selectedRepoFile?.path}
                  </span>
                  {selectedRepoFile && (
                    <CopyButton text={selectedRepoFile.content} label="Copy File" />
                  )}
                </div>
                <pre className="max-h-[600px] overflow-auto p-4 font-mono text-xs leading-relaxed text-zinc-300">
                  {selectedRepoFile?.content}
                </pre>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'guide' && (
          <div className="mx-auto max-w-4xl space-y-5 sm:space-y-6">
            <div>
              <h1 className="text-lg sm:text-xl font-semibold text-zinc-100">
                Termux One-Step Installation &amp; Font Switcher
              </h1>
              <p className="text-xs text-zinc-400 mt-1">
                Install directly from GitHub inside Termux or Linux, or download the standalone source tarball.
              </p>
            </div>

            <div className="space-y-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-zinc-100 flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>01. One-Liner Install in Termux (Recommended)</span>
                </h2>
                <CopyButton
                  text={`curl -fsSL https://raw.githubusercontent.com/aishervin/Termux-Persian-Font-Injector/main/install.sh | bash`}
                />
              </div>
              <pre className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 sm:p-4 font-mono text-xs leading-relaxed text-zinc-300">
{`curl -fsSL https://raw.githubusercontent.com/aishervin/Termux-Persian-Font-Injector/main/install.sh | bash`}
              </pre>
            </div>

            <div className="space-y-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-zinc-100">
                  02. Clone &amp; Install Locally
                </h2>
                <CopyButton
                  text={`git clone https://github.com/aishervin/Termux-Persian-Font-Injector.git\ncd Termux-Persian-Font-Injector\nbash install.sh\nshen-font mono   # or: shen-font blocks`}
                />
              </div>
              <pre className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 sm:p-4 font-mono text-xs leading-relaxed text-zinc-300">
{`git clone https://github.com/aishervin/Termux-Persian-Font-Injector.git
cd Termux-Persian-Font-Injector
bash install.sh
shen-font mono   # or: shen-font blocks`}
              </pre>
            </div>

            <div className="space-y-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-zinc-100">
                  03. Build Installable Termux .deb Package
                </h2>
                <CopyButton text={`make -C repo deb\npkg install ./repo/build/shen-persian-injector_*.deb`} />
              </div>
              <pre className="overflow-x-auto rounded-lg border border-zinc-800 bg-zinc-950 p-3.5 sm:p-4 font-mono text-xs leading-relaxed text-zinc-300">
{`make -C repo deb
pkg install ./repo/build/shen-persian-injector_*.deb`}
              </pre>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
