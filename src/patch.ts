import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const ROOT_DIR = process.cwd();
export const EXPORTS_DIR = path.join(ROOT_DIR, 'patch-zip');
export const LATEST_PATCH_FILENAME = 'rfid-patch-latest.zip';
export const LATEST_PATCH_PATH = path.join(EXPORTS_DIR, LATEST_PATCH_FILENAME);

const IGNORED_TOP_DIRS = new Set([
  '.git',
  '.aistudio',
  '.next',
  'node_modules',
  'dist',
  'public',
  'exports',
  'patch-zip',
  'resources',
]);

const IGNORED_FILES = new Set([
  '.DS_Store',
  '.hugo_build.lock',
  'bun.lock',
  '.env',
  '.env.local',
]);

export interface PatchFileEntry {
  path: string;
  status: 'added' | 'modified' | 'unchanged';
  size: number;
  mtimeMs: number;
  localSha: string;
  remoteSha?: string;
}

export interface PatchDiffResult {
  ok: boolean;
  repo: string;
  branch: string;
  githubConnected: boolean;
  githubError?: string;
  checkedAt: string;
  counts: {
    added: number;
    modified: number;
    recent2h: number;
    recent24h: number;
  };
  files: PatchFileEntry[];
}

function toPosix(rel: string): string {
  return rel.split(path.sep).join('/');
}

function gitBlobSha(buf: Buffer): string {
  return crypto
    .createHash('sha1')
    .update(`blob ${buf.length}\0`)
    .update(buf)
    .digest('hex');
}

function isSafeRelativeWorkspacePath(rawRel: string): string | null {
  const cleaned = String(rawRel || '')
    .replace(/\\/g, '/')
    .replace(/^\/+/, '')
    .trim();
  if (!cleaned || cleaned.includes('\0')) return null;
  const parts = cleaned.split('/').filter(Boolean);
  if (parts.length === 0) return null;
  if (parts.some((p) => p === '.' || p === '..')) return null;
  if (IGNORED_TOP_DIRS.has(parts[0])) return null;
  if (IGNORED_FILES.has(parts[parts.length - 1])) return null;
  const resolved = path.resolve(ROOT_DIR, ...parts);
  if (!resolved.startsWith(ROOT_DIR + path.sep) && resolved !== ROOT_DIR) return null;
  return parts.join('/');
}

function walkWorkspaceFiles(dir = ROOT_DIR, baseRel = ''): string[] {
  const out: string[] = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const ent of entries) {
    const rel = baseRel ? `${baseRel}/${ent.name}` : ent.name;
    if (!baseRel && IGNORED_TOP_DIRS.has(ent.name)) continue;
    if (IGNORED_FILES.has(ent.name)) continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      out.push(...walkWorkspaceFiles(full, rel));
    } else if (ent.isFile()) {
      out.push(toPosix(rel));
    }
  }
  return out;
}

async function fetchGithubTreeMap(
  repo = 'yurakas-netizen/rfid-blog',
  branch = 'master'
): Promise<{ map: Map<string, string>; connected: boolean; error?: string }> {
  const map = new Map<string, string>();
  const url = `https://api.github.com/repos/${repo}/git/trees/${encodeURIComponent(branch)}?recursive=1`;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    const res = await fetch(url, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'rfid-blog-patch-exporter',
      },
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) {
      return { map, connected: false, error: `GitHub HTTP ${res.status}` };
    }
    const json = (await res.json()) as {
      tree?: Array<{ path?: string; type?: string; sha?: string }>;
    };
    if (Array.isArray(json.tree)) {
      for (const item of json.tree) {
        if (item.type === 'blob' && item.path && item.sha) {
          map.set(item.path, item.sha);
        }
      }
    }
    return { map, connected: true };
  } catch (err) {
    return {
      map,
      connected: false,
      error: err instanceof Error ? err.message : 'GitHub request failed',
    };
  }
}

export async function scanWorkspaceDiff(
  repo = 'yurakas-netizen/rfid-blog',
  branch = 'master'
): Promise<PatchDiffResult> {
  const [{ map: remoteMap, connected, error }, localPaths] = await Promise.all([
    fetchGithubTreeMap(repo, branch),
    Promise.resolve(walkWorkspaceFiles()),
  ]);

  const now = Date.now();
  const h2 = 2 * 60 * 60 * 1000;
  const h24 = 24 * 60 * 60 * 1000;

  const files: PatchFileEntry[] = [];
  let added = 0;
  let modified = 0;
  let recent2h = 0;
  let recent24h = 0;

  for (const rel of localPaths) {
    const full = path.join(ROOT_DIR, rel);
    let stat: fs.Stats;
    let buf: Buffer;
    try {
      stat = fs.statSync(full);
      buf = fs.readFileSync(full);
    } catch {
      continue;
    }

    const localSha = gitBlobSha(buf);
    const remoteSha = remoteMap.get(rel);
    let status: PatchFileEntry['status'] = 'unchanged';
    if (connected) {
      if (!remoteSha) {
        status = 'added';
        added += 1;
      } else if (remoteSha !== localSha) {
        status = 'modified';
        modified += 1;
      }
    } else {
      // Fallback when offline: include files modified in last 7 days as modified
      if (now - stat.mtimeMs <= 7 * h24) {
        status = 'modified';
        modified += 1;
      }
    }

    if (status === 'unchanged') continue;
    if (now - stat.mtimeMs <= h2) recent2h += 1;
    if (now - stat.mtimeMs <= h24) recent24h += 1;

    files.push({
      path: rel,
      status,
      size: stat.size,
      mtimeMs: stat.mtimeMs,
      localSha,
      ...(remoteSha ? { remoteSha } : {}),
    });
  }

  files.sort((a, b) => b.mtimeMs - a.mtimeMs || a.path.localeCompare(b.path));

  return {
    ok: true,
    repo,
    branch,
    githubConnected: connected,
    ...(error ? { githubError: error } : {}),
    checkedAt: new Date().toISOString(),
    counts: { added, modified, recent2h, recent24h },
    files,
  };
}

// Pure Node CRC32 + standard Deflate ZIP builder (UTF-8 filenames supported)
const CRC_TABLE = (() => {
  const tbl = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let j = 0; j < 8; j++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    tbl[i] = c >>> 0;
  }
  return tbl;
})();

function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function dosDateTime(mtimeMs: number): { dosTime: number; dosDate: number } {
  const d = new Date(mtimeMs || Date.now());
  const year = Math.max(1980, d.getUTCFullYear());
  const dosTime =
    ((d.getUTCHours() & 0x1f) << 11) |
    ((d.getUTCMinutes() & 0x3f) << 5) |
    ((d.getUTCSeconds() >> 1) & 0x1f);
  const dosDate =
    (((year - 1980) & 0x7f) << 9) |
    (((d.getUTCMonth() + 1) & 0x0f) << 5) |
    (d.getUTCDate() & 0x1f);
  return { dosTime, dosDate };
}

export function buildZipArchive(items: Array<{ relPath: string; data: Buffer; mtimeMs: number }>): Buffer {
  const localChunks: Buffer[] = [];
  const centralChunks: Buffer[] = [];
  let offset = 0;

  for (const item of items) {
    const nameBuf = Buffer.from(item.relPath, 'utf8');
    const crc = crc32(item.data);
    const compressed = zlib.deflateRawSync(item.data, { level: 6 });
    const useStore = compressed.length >= item.data.length;
    const method = useStore ? 0 : 8;
    const payload = useStore ? item.data : compressed;
    const { dosTime, dosDate } = dosDateTime(item.mtimeMs);
    const flags = 0x0800; // UTF-8 filename flag

    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(flags, 6);
    localHeader.writeUInt16LE(method, 8);
    localHeader.writeUInt16LE(dosTime, 10);
    localHeader.writeUInt16LE(dosDate, 12);
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(payload.length, 18);
    localHeader.writeUInt32LE(item.data.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);

    localChunks.push(localHeader, nameBuf, payload);

    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(flags, 8);
    centralHeader.writeUInt16LE(method, 10);
    centralHeader.writeUInt16LE(dosTime, 12);
    centralHeader.writeUInt16LE(dosDate, 14);
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(payload.length, 20);
    centralHeader.writeUInt32LE(item.data.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(offset, 42);

    centralChunks.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length + payload.length;
  }

  const centralDir = Buffer.concat(centralChunks);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(items.length, 8);
  eocd.writeUInt16LE(items.length, 10);
  eocd.writeUInt32LE(centralDir.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localChunks, centralDir, eocd]);
}

export function buildAndSavePatchZip(requestedPaths: string[]): {
  zipBuffer: Buffer;
  includedPaths: string[];
  bytes: number;
  outPath: string;
} {
  const uniquePaths: string[] = [];
  const seen = new Set<string>();

  for (const raw of requestedPaths) {
    const safeRel = isSafeRelativeWorkspacePath(raw);
    if (!safeRel || seen.has(safeRel)) continue;
    const full = path.join(ROOT_DIR, safeRel);
    if (!fs.existsSync(full)) continue;
    const stat = fs.statSync(full);
    if (!stat.isFile()) continue;
    seen.add(safeRel);
    uniquePaths.push(safeRel);
  }

  uniquePaths.sort();

  const items = uniquePaths.map((relPath) => {
    const full = path.join(ROOT_DIR, relPath);
    const stat = fs.statSync(full);
    return {
      relPath,
      data: fs.readFileSync(full),
      mtimeMs: stat.mtimeMs,
    };
  });

  const zipBuffer = buildZipArchive(items);
  fs.mkdirSync(EXPORTS_DIR, { recursive: true });
  fs.writeFileSync(LATEST_PATCH_PATH, zipBuffer);

  return {
    zipBuffer,
    includedPaths: uniquePaths,
    bytes: zipBuffer.length,
    outPath: `patch-zip/${LATEST_PATCH_FILENAME}`,
  };
}
