import blocksFontUrl from '../../repo/assets/SHEN-Persian-Blocks.ttf?url';
import monoFontUrl from '../../repo/assets/SHEN-Persian-Mono.ttf?url';
import gitignoreRaw from '../../repo/.gitignore?raw';
import workflowRaw from '../../repo/.github/workflows/release.yml?raw';

const rawRepoModules = import.meta.glob(
  [
    '../../repo/**/*',
    '!../../repo/build/**',
    '!../../repo/assets/**',
  ],
  {query: '?raw', import: 'default', eager: true},
) as Record<string, string>;

export interface RepoFileEntry {
  path: string;
  content: string;
  executable: boolean;
}

export function getRepoFiles(): RepoFileEntry[] {
  const entries = new Map<string, RepoFileEntry>();
  for (const [fullPath, content] of Object.entries(rawRepoModules)) {
    const cleanPath = fullPath.replace(/^.*\/repo\//, '');
    const executable = cleanPath.endsWith('.sh') || cleanPath.endsWith('.py');
    entries.set(cleanPath, {path: cleanPath, content, executable});
  }
  entries.set('.gitignore', {path: '.gitignore', content: gitignoreRaw, executable: false});
  entries.set('.github/workflows/release.yml', {
    path: '.github/workflows/release.yml',
    content: workflowRaw,
    executable: false,
  });
  return Array.from(entries.values()).sort((a, b) => a.path.localeCompare(b.path));
}

function writeString(buf: Uint8Array, offset: number, str: string, len: number) {
  const bytes = new TextEncoder().encode(str);
  buf.set(bytes.slice(0, len), offset);
}

function writeOctal(buf: Uint8Array, offset: number, val: number, len: number) {
  const oct = val.toString(8).padStart(len - 1, '0') + '\0';
  writeString(buf, offset, oct, len);
}

function createTarHeader(name: string, size: number, mode: number): Uint8Array {
  const header = new Uint8Array(512);
  const fullName = `shen-termux-persian-font-injector/${name}`;
  writeString(header, 0, fullName, 100);
  writeOctal(header, 100, mode, 8);
  writeOctal(header, 108, 0, 8);
  writeOctal(header, 116, 0, 8);
  writeOctal(header, 124, size, 12);
  writeOctal(header, 136, Math.floor(Date.now() / 1000), 12);
  header.fill(0x20, 148, 156); // checksum field spaces
  header[156] = '0'.charCodeAt(0);
  writeString(header, 257, 'ustar\0', 6);
  writeString(header, 263, '00', 2);

  let sum = 0;
  for (let i = 0; i < 512; i++) sum += header[i];
  const chk = sum.toString(8).padStart(6, '0') + '\0 ';
  writeString(header, 148, chk, 8);
  return header;
}

export async function downloadRepoTar(): Promise<void> {
  const files = getRepoFiles();
  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];

  for (const file of files) {
    const data = encoder.encode(file.content);
    const mode = file.executable ? 0o755 : 0o644;
    chunks.push(createTarHeader(file.path, data.length, mode));
    chunks.push(data);
    const pad = (512 - (data.length % 512)) % 512;
    if (pad > 0) chunks.push(new Uint8Array(pad));
  }

  for (const [assetPath, assetUrl] of [
    ['assets/SHEN-Persian-Blocks.ttf', blocksFontUrl],
    ['assets/SHEN-Persian-Mono.ttf', monoFontUrl],
  ] as const) {
    try {
      const res = await fetch(assetUrl);
      if (res.ok) {
        const ttfBytes = new Uint8Array(await res.arrayBuffer());
        chunks.push(createTarHeader(assetPath, ttfBytes.length, 0o644));
        chunks.push(ttfBytes);
        const pad = (512 - (ttfBytes.length % 512)) % 512;
        if (pad > 0) chunks.push(new Uint8Array(pad));
      }
    } catch {
      // Fonts can always be rebuilt via scripts/generate_font.py
    }
  }

  chunks.push(new Uint8Array(1024)); // EOF blocks
  const totalLen = chunks.reduce((acc, c) => acc + c.length, 0);
  const archive = new Uint8Array(totalLen);
  let pos = 0;
  for (const c of chunks) {
    archive.set(c, pos);
    pos += c.length;
  }

  const blob = new Blob([archive], {type: 'application/x-tar'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'shen-termux-persian-font-injector.tar';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
