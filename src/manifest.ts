import fs from 'node:fs';
import path from 'node:path';
import {
  LANGUAGES,
  ORDERED_LANGUAGES,
  SITE_CONFIG,
  isValidLang,
  type LangCode,
} from './config.js';
import { loadSiteContent, type PostItem, type SiteContent } from './content.js';
import {
  loadAllCatalogItems,
  loadCatalogSettings,
  computeEffectiveShowPrice,
  formatCatalogPrice,
  type CatalogItem,
  type CatalogType,
  type DocType,
} from './catalog.js';
import { toAbsoluteSiteUrl } from './schema.js';

const ROOT_DIR = process.cwd();
const STATIC_DIR = path.resolve(ROOT_DIR, 'static');
const UPLOADS_CATALOG_DIR = path.resolve(STATIC_DIR, 'uploads', 'catalog');

const FAQ_HEADING_RE =
  /(?:^|[^\p{L}\p{N}])(faq|частые\s+вопросы|часто\s+задаваемые\s+вопросы|питання\s+та\s+відповіді|поширені\s+питання|часті\s+питання|frequently\s+asked\s+questions|häufige\s+fragen|questions\s+fréquentes|preguntas\s+frecuentes|domande\s+frequenti|veelgestelde\s+vragen|perguntas\s+frequentes|najczęściej\s+zadawane\s+pytania|ofte\s+stillede\s+spørgsmål|vanliga\s+frågor|ofte\s+stilte\s+spørsmål|usein\s+kysytyt\s+kysymykset|často\s+kladené\s+otázky|časté\s+otázky|întrebări\s+frecvente|често\s+задавани\s+въпроси|korduma\s+kippuvad\s+küsimused|dažniausiai\s+užduodami\s+klausimai)(?:[^\p{L}\p{N}]|$)/iu;

export type ManifestKind = 'product' | 'article';
export type ManifestEntityType =
  | CatalogType
  | 'guide'
  | 'comparison'
  | 'review'
  | 'case'
  | 'article';

export interface ManifestMediaInfo {
  hasImage: boolean;
  imageUrl?: string;
  existsOnDisk: boolean;
  format?: string;
  dimensions?: string;
  sizeBytes?: number;
  galleryCount: number;
  inlineImagesCount: number;
  caption?: string;
}

export interface ManifestDocPreview {
  title: string;
  docType: DocType;
  file: string;
  url: string;
  lang?: string;
  version?: string;
  size?: string;
  pages?: number;
  existsOnDisk: boolean;
}

export interface ManifestLinkRef {
  id: string;
  kind: ManifestKind;
  entityType: ManifestEntityType;
  lang: LangCode;
  url: string;
  title: string;
  via: 'explicit' | 'body_link';
}

export interface ManifestEntity {
  id: string;
  kind: ManifestKind;
  entityType: ManifestEntityType;
  lang: LangCode;
  translationKey: string;
  availableLangs: LangCode[];
  slug: string;
  url: string;
  canonicalUrl: string;
  relPath: string;
  date: string;
  title: string;
  summary: string;
  tags: string[];
  categories?: string[];
  manufacturer?: string;
  sku?: string;
  availability?: string;
  price?: string;
  specsSummary?: string[];
  highlightsCount?: number;
  readingTime?: number;
  wordCount: number;
  draft?: boolean;
  media: ManifestMediaInfo;
  documents: ManifestDocPreview[];
  outboundLinks: ManifestLinkRef[];
  inboundLinks: ManifestLinkRef[];
  inboundCount: number;
  isOrphan: boolean;
  signals: {
    hasFaqSchema: boolean;
    missingMedia: boolean;
    brokenDocFiles: string[];
    missingCoreLangs: LangCode[];
  };
}

export interface ManifestAuditReport {
  robotsDisallowAll: boolean;
  coreLangs: LangCode[];
  orphans: Array<{ id: string; kind: ManifestKind; lang: LangCode; title: string; url: string; translationKey: string }>;
  missingImages: Array<{ id: string; kind: ManifestKind; lang: LangCode; title: string; image?: string; url: string }>;
  brokenDocs: Array<{ id: string; lang: LangCode; title: string; file: string; docTitle: string; translationKey: string }>;
  missingFaq: Array<{ id: string; kind: ManifestKind; lang: LangCode; title: string; url: string; translationKey: string }>;
  translationGaps: Array<{
    kind: ManifestKind;
    translationKey: string;
    presentLangs: LangCode[];
    missingLangs: LangCode[];
    sampleTitle: string;
  }>;
  potentialDuplicates: Array<{
    reason: 'duplicate_sku' | 'similar_title';
    lang: LangCode;
    score: number;
    items: Array<{ id: string; title: string; sku?: string; url: string; translationKey: string }>;
  }>;
}

export interface SiteManifest {
  version: '1.0';
  generatedAt: string;
  origin: string;
  endpoints: {
    jsonl: string;
    json: string;
    markdown: string;
    llmsTxt: string;
    llmsFullTxt: string;
    wellKnownLlmsTxt: string;
    sitemapXml: string;
  };
  stats: {
    totalEntities: number;
    products: number;
    articles: number;
    byLang: Record<string, number>;
    byEntityType: Record<string, number>;
    withImages: number;
    withDocs: number;
    withFaqSchema: number;
    orphansCount: number;
    brokenDocsCount: number;
    missingImagesCount: number;
    translationGapsCount: number;
    potentialDuplicatesCount: number;
  };
  audit: ManifestAuditReport;
  entities: ManifestEntity[];
}

function normalizeCompactText(raw: string, maxLen = 220): string {
  const cleaned = String(raw || '')
    .replace(/\r\n?/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (cleaned.length <= maxLen) return cleaned;
  const sliced = cleaned.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const cut = lastSpace > Math.floor(maxLen * 0.65) ? sliced.slice(0, lastSpace) : sliced;
  return `${cut.replace(/[.,;:!?-]+$/u, '')}…`;
}

function formatBytesHuman(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function resolveLocalAssetPath(rawUrlOrFile: string | null | undefined, bundleDir: string): string | null {
  if (!rawUrlOrFile) return null;
  const trimmed = rawUrlOrFile.trim();
  if (!trimmed || /^https?:\/\//i.test(trimmed)) return null;

  if (trimmed.startsWith('/')) {
    const cleanRel = trimmed.replace(/^\/+/, '');
    const staticCandidate = path.resolve(STATIC_DIR, cleanRel);
    if (staticCandidate.startsWith(STATIC_DIR + path.sep) && fs.existsSync(staticCandidate)) {
      return staticCandidate;
    }
    const assetsCandidate = path.resolve(ROOT_DIR, cleanRel);
    if (assetsCandidate.startsWith(path.resolve(ROOT_DIR, 'assets') + path.sep) && fs.existsSync(assetsCandidate)) {
      return assetsCandidate;
    }
    // Check bundle-mapped URL like /ru/catalog/slug/file.webp or /p/slug/Image01.webp
    const fileName = path.basename(decodeURIComponent(cleanRel.split('?')[0]));
    const bundleCandidate = path.resolve(bundleDir, fileName);
    if (bundleCandidate.startsWith(bundleDir + path.sep) && fs.existsSync(bundleCandidate)) {
      return bundleCandidate;
    }
    return staticCandidate;
  }

  const cleanRel = trimmed.replace(/^\.\//, '');
  const bundleCandidate = path.resolve(bundleDir, cleanRel);
  if (bundleCandidate.startsWith(bundleDir + path.sep)) {
    return bundleCandidate;
  }
  return null;
}

function inspectImageDimensions(filePath: string): { format?: string; dimensions?: string; sizeBytes?: number } {
  try {
    const stat = fs.statSync(filePath);
    if (!stat.isFile()) return {};
    const ext = path.extname(filePath).toLowerCase().replace(/^\./, '');
    const fd = fs.openSync(filePath, 'r');
    const buf = Buffer.alloc(Math.min(stat.size, 65536));
    fs.readSync(fd, buf, 0, buf.length, 0);
    fs.closeSync(fd);

    let dimensions: string | undefined;
    // PNG
    if (buf.length >= 24 && buf.readUInt32BE(0) === 0x89504e47) {
      const w = buf.readUInt32BE(16);
      const h = buf.readUInt32BE(20);
      if (w > 0 && h > 0) dimensions = `${w}x${h}`;
    }
    // WEBP (RIFF....WEBP)
    else if (buf.length >= 30 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
      const chunk = buf.toString('ascii', 12, 16);
      if (chunk === 'VP8X' && buf.length >= 30) {
        const w = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
        const h = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
        dimensions = `${w}x${h}`;
      } else if (chunk === 'VP8 ' && buf.length >= 30) {
        const w = buf.readUInt16LE(26) & 0x3fff;
        const h = buf.readUInt16LE(28) & 0x3fff;
        if (w > 0 && h > 0) dimensions = `${w}x${h}`;
      } else if (chunk === 'VP8L' && buf.length >= 25) {
        const b1 = buf.readUInt32LE(21);
        const w = (b1 & 0x3fff) + 1;
        const h = ((b1 >> 14) & 0x3fff) + 1;
        dimensions = `${w}x${h}`;
      }
    }
    // JPEG (SOF0..SOF3)
    else if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
      let offset = 2;
      while (offset + 9 < buf.length) {
        if (buf[offset] !== 0xff) {
          offset++;
          continue;
        }
        const marker = buf[offset + 1];
        if (marker === 0xd8 || marker === 0xd9 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
          offset += 2;
          continue;
        }
        const segLen = buf.readUInt16BE(offset + 2);
        if (segLen < 2) break;
        if (
          (marker >= 0xc0 && marker <= 0xc3) ||
          (marker >= 0xc5 && marker <= 0xc7) ||
          (marker >= 0xc9 && marker <= 0xcb) ||
          (marker >= 0xcd && marker <= 0xcf)
        ) {
          const h = buf.readUInt16BE(offset + 5);
          const w = buf.readUInt16BE(offset + 7);
          if (w > 0 && h > 0) dimensions = `${w}x${h}`;
          break;
        }
        offset += 2 + segLen;
      }
    }
    // SVG viewBox
    else if (ext === 'svg') {
      const text = buf.toString('utf-8');
      const vb = text.match(/viewBox\s*=\s*["']\s*[\d.-]+\s+[\d.-]+\s+([\d.]+)\s+([\d.]+)/i);
      if (vb) {
        dimensions = `${Math.round(Number(vb[1]))}x${Math.round(Number(vb[2]))}`;
      }
    }

    return {
      format: ext || undefined,
      dimensions,
      sizeBytes: stat.size,
    };
  } catch {
    return {};
  }
}

function inspectPdfPages(filePath: string): number | undefined {
  try {
    if (!filePath.toLowerCase().endsWith('.pdf')) return undefined;
    const stat = fs.statSync(filePath);
    if (!stat.isFile() || stat.size > 25 * 1024 * 1024) return undefined;
    const fd = fs.openSync(filePath, 'r');
    const chunkLen = Math.min(stat.size, 262144);
    const headBuf = Buffer.alloc(chunkLen);
    fs.readSync(fd, headBuf, 0, chunkLen, 0);
    let text = headBuf.toString('latin1');
    if (stat.size > chunkLen) {
      const tailOffset = Math.max(0, stat.size - 131072);
      const tailLen = stat.size - tailOffset;
      const tailBuf = Buffer.alloc(tailLen);
      fs.readSync(fd, tailBuf, 0, tailLen, tailOffset);
      text += '\n' + tailBuf.toString('latin1');
    }
    fs.closeSync(fd);

    const counts: number[] = [];
    const re = /\/Type\s*\/Pages\b[\s\S]{0,300}?\/Count\s+(\d+)/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text)) !== null) {
      const n = Number(m[1]);
      if (Number.isFinite(n) && n > 0 && n < 5000) counts.push(n);
    }
    if (counts.length > 0) return Math.max(...counts);

    const fallback = text.match(/\/Count\s+(\d+)/g);
    if (fallback && fallback.length > 0) {
      const nums = fallback
        .map((s) => Number(s.replace(/[^0-9]/g, '')))
        .filter((n) => Number.isFinite(n) && n > 0 && n < 5000);
      if (nums.length > 0) return Math.max(...nums);
    }
  } catch {
    return undefined;
  }
  return undefined;
}

function countInlineMarkdownImages(rawBody: string): { count: number; firstAlt?: string } {
  const re = /!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g;
  let count = 0;
  let firstAlt: string | undefined;
  let m: RegExpExecArray | null;
  while ((m = re.exec(rawBody)) !== null) {
    count++;
    if (!firstAlt && m[1] && m[1].trim()) {
      firstAlt = m[1].trim().slice(0, 120);
    }
  }
  return { count, firstAlt };
}

function hasFaqSectionInHtml(html: string): boolean {
  const h2Chunks = html.split(/<h2\b/i);
  for (let i = 1; i < h2Chunks.length; i++) {
    const chunk = h2Chunks[i];
    const closeIdx = chunk.search(/<\/h2>/i);
    if (closeIdx === -1) continue;
    const h2OpenEnd = chunk.indexOf('>');
    if (h2OpenEnd === -1 || h2OpenEnd > closeIdx) continue;
    const h2Text = chunk.slice(h2OpenEnd + 1, closeIdx).replace(/<[^>]+>/g, '').trim();
    if (!FAQ_HEADING_RE.test(h2Text)) continue;
    if (/<h3\b/i.test(chunk.slice(closeIdx + 5))) {
      return true;
    }
  }
  return false;
}

function inferArticleEntityType(post: PostItem): ManifestEntityType {
  const haystack = `${post.slug} ${post.title} ${post.categories.join(' ')} ${post.tags.join(' ')}`.toLowerCase();
  if (/(comparison|compare|versus|\bvs\b|сравнен|порівнян|sammenlign|vergleich)/i.test(haystack)) {
    return 'comparison';
  }
  if (/(case[\s-]?study|кейс|впроваджен|внедрен|experience|досвід|опыт|elevator|zara|mining|laundry|hospital|railway|retail)/i.test(haystack)) {
    return 'case';
  }
  if (/(review|огляд|обзор|тест|benchmark)/i.test(haystack)) {
    return 'review';
  }
  if (/(guide|how[\s-]?to|выбор|вибір|handbook|архитектур|архітектур|classification|класифікац|классификац|vorgehen|vejledning)/i.test(haystack)) {
    return 'guide';
  }
  return 'article';
}

function extractInternalLinksFromBody(rawText: string, html: string): string[] {
  const urls = new Set<string>();
  const hrefRe = /href=["']([^"']+)["']/gi;
  let m: RegExpExecArray | null;
  while ((m = hrefRe.exec(html)) !== null) {
    const u = m[1].trim();
    if (u.startsWith('/') || u.startsWith(SITE_CONFIG.baseUrl)) {
      urls.add(u);
    }
  }
  const mdRe = /\[[^\]]+\]\(([^)\s]+)\)/g;
  while ((m = mdRe.exec(rawText)) !== null) {
    const u = m[1].trim();
    if (u.startsWith('/') || u.startsWith(SITE_CONFIG.baseUrl)) {
      urls.add(u);
    }
  }
  return Array.from(urls);
}

function normalizeUrlToPath(rawUrl: string): string {
  try {
    let p = rawUrl.trim();
    if (/^https?:\/\//i.test(p)) {
      p = new URL(p).pathname;
    }
    p = p.split('#')[0].split('?')[0];
    if (!p.startsWith('/')) p = `/${p}`;
    if (!p.endsWith('/')) p = `${p}/`;
    return decodeURIComponent(p).toLowerCase();
  } catch {
    return rawUrl.toLowerCase();
  }
}

function tokenizeForSimilarity(text: string): Set<string> {
  const tokens = String(text || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s+-]/gu, ' ')
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2);
  return new Set(tokens);
}

function jaccardSimilarity(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const x of a) {
    if (b.has(x)) inter++;
  }
  return inter / (a.size + b.size - inter);
}

function getCoreLanguagesFromContent(
  catalogItems: CatalogItem[],
  posts: PostItem[]
): LangCode[] {
  const counts = new Map<LangCode, number>();
  for (const it of catalogItems) counts.set(it.lang, (counts.get(it.lang) || 0) + 1);
  for (const p of posts) counts.set(p.lang, (counts.get(p.lang) || 0) + 1);

  return ORDERED_LANGUAGES.map((l) => l.code).filter((code) => (counts.get(code) || 0) > 0);
}

export function buildSiteManifest(options?: {
  includeDrafts?: boolean;
  siteContent?: SiteContent;
}): SiteManifest {
  const includeDrafts = Boolean(options?.includeDrafts);
  const siteContent = options?.siteContent || loadSiteContent();
  const { allItems: catalogItems } = loadAllCatalogItems({ includeDrafts });
  const settings = loadCatalogSettings().settings;
  const origin = SITE_CONFIG.baseUrl.replace(/\/+$/, '');

  const coreLangs = getCoreLanguagesFromContent(catalogItems, siteContent.allPosts);

  // Translation coverage maps
  const catalogLangsByTk = new Map<string, Set<LangCode>>();
  for (const it of catalogItems) {
    const tk = it.translationKey || it.slug;
    if (!catalogLangsByTk.has(tk)) catalogLangsByTk.set(tk, new Set());
    catalogLangsByTk.get(tk)!.add(it.lang);
  }

  const postLangsByTk = new Map<string, Set<LangCode>>();
  for (const p of siteContent.allPosts) {
    const tk = p.translationKey || p.slug;
    if (!postLangsByTk.has(tk)) postLangsByTk.set(tk, new Set());
    postLangsByTk.get(tk)!.add(p.lang);
  }

  const entities: ManifestEntity[] = [];
  const entityById = new Map<string, ManifestEntity>();
  const entityByUrlPath = new Map<string, ManifestEntity>();
  const rawBodyMap = new Map<string, { raw: string; html: string }>();
  const catalogRefMap = new Map<string, CatalogItem>();

  // 1. Build catalog product entities
  for (const item of catalogItems) {
    const id = `product:${item.lang}:${item.slug}`;
    const availableLangs = ORDERED_LANGUAGES.map((l) => l.code).filter((c) =>
      catalogLangsByTk.get(item.translationKey)?.has(c)
    );
    const missingCoreLangs = coreLangs.filter((c) => !availableLangs.includes(c));

    const localImgPath = item.imageUrl ? resolveLocalAssetPath(item.imageUrl, item.bundleDir) : null;
    const imgExists = Boolean(item.imageUrl && (item.imageUrl.startsWith('http') || (localImgPath && fs.existsSync(localImgPath))));
    const imgMeta = localImgPath && imgExists ? inspectImageDimensions(localImgPath) : {};
    const inlineInfo = countInlineMarkdownImages(item.rawBody || '');

    const docs: ManifestDocPreview[] = item.documents.map((doc) => {
      const localDocPath = resolveLocalAssetPath(doc.file, item.bundleDir);
      const existsOnDisk = Boolean(
        doc.file.startsWith('http') || (localDocPath && fs.existsSync(localDocPath))
      );
      let diskSize = doc.size;
      let pages: number | undefined;
      if (localDocPath && existsOnDisk) {
        try {
          if (!diskSize) diskSize = formatBytesHuman(fs.statSync(localDocPath).size) || undefined;
          pages = inspectPdfPages(localDocPath);
        } catch {
          // ignore
        }
      }
      return {
        title: doc.title,
        docType: doc.docType,
        file: doc.file,
        url: toAbsoluteSiteUrl(doc.file),
        lang: doc.lang,
        version: doc.version,
        size: diskSize,
        pages,
        existsOnDisk,
      };
    });

    const brokenDocFiles = docs.filter((d) => !d.existsOnDisk).map((d) => d.file);
    const showPrice = computeEffectiveShowPrice(item, settings);
    const priceStr =
      showPrice && item.price !== null
        ? formatCatalogPrice(item.price, item.currency || settings.defaultCurrency, item.priceUnit)
        : undefined;

    const specsSummary = item.specs.slice(0, 6).map((s) => `${s.label}: ${s.value}${s.unit ? ` ${s.unit}` : ''}`);
    const hasFaqSchema = hasFaqSectionInHtml(item.html);

    const entity: ManifestEntity = {
      id,
      kind: 'product',
      entityType: item.catalogType,
      lang: item.lang,
      translationKey: item.translationKey,
      availableLangs: availableLangs.length ? availableLangs : [item.lang],
      slug: item.slug,
      url: item.permalink,
      canonicalUrl: toAbsoluteSiteUrl(item.permalink),
      relPath: item.relPath,
      date: item.date.toISOString(),
      title: item.title,
      summary: normalizeCompactText(item.description || item.summary, 220),
      tags: item.tags,
      manufacturer: item.manufacturer || undefined,
      sku: item.sku || undefined,
      availability: item.availability,
      price: priceStr,
      specsSummary: specsSummary.length ? specsSummary : undefined,
      highlightsCount: item.highlights.length,
      wordCount: item.plainText ? item.plainText.split(/\s+/).length : 0,
      draft: item.draft || undefined,
      media: {
        hasImage: Boolean(item.imageUrl),
        imageUrl: item.imageUrl || undefined,
        existsOnDisk: imgExists,
        format: imgMeta.format,
        dimensions: imgMeta.dimensions,
        sizeBytes: imgMeta.sizeBytes,
        galleryCount: item.galleryUrls.length,
        inlineImagesCount: inlineInfo.count,
        caption:
          inlineInfo.firstAlt ||
          (item.imageUrl
            ? item.manufacturer &&
              !item.title.toLowerCase().includes(item.manufacturer.toLowerCase()) &&
              !item.title.toLowerCase().startsWith(item.manufacturer.toLowerCase().split(/\s+/)[0] || '')
              ? `${item.manufacturer} ${item.title}`
              : item.title
            : undefined),
      },
      documents: docs,
      outboundLinks: [],
      inboundLinks: [],
      inboundCount: 0,
      isOrphan: true,
      signals: {
        hasFaqSchema,
        missingMedia: !item.imageUrl || !imgExists,
        brokenDocFiles,
        missingCoreLangs,
      },
    };

    entities.push(entity);
    entityById.set(entity.id, entity);
    entityByUrlPath.set(normalizeUrlToPath(item.permalink), entity);
    rawBodyMap.set(entity.id, { raw: item.rawBody || '', html: item.html });
    catalogRefMap.set(entity.id, item);
  }

  // 2. Build blog article entities
  for (const post of siteContent.allPosts) {
    const tk = post.translationKey || post.slug;
    const id = `article:${post.lang}:${post.slug}`;
    const availableLangs = ORDERED_LANGUAGES.map((l) => l.code).filter((c) =>
      postLangsByTk.get(tk)?.has(c)
    );
    const missingCoreLangs = coreLangs.filter((c) => !availableLangs.includes(c));

    const localImgPath = post.imageUrl ? resolveLocalAssetPath(post.imageUrl, post.bundleDir) : null;
    const imgExists = Boolean(post.imageUrl && (post.imageUrl.startsWith('http') || (localImgPath && fs.existsSync(localImgPath))));
    const imgMeta = localImgPath && imgExists ? inspectImageDimensions(localImgPath) : {};

    let rawMd = '';
    try {
      rawMd = fs.readFileSync(path.join(post.bundleDir, 'index.md'), 'utf-8');
    } catch {
      rawMd = post.plainText;
    }
    const inlineInfo = countInlineMarkdownImages(rawMd);
    const hasFaqSchema = hasFaqSectionInHtml(post.html);
    const langPrefix = LANGUAGES[post.lang].urlPrefix.replace(/^\//, '');
    const bundleFolder = path.basename(post.bundleDir);
    const relPath = `content/${post.lang}/post/${bundleFolder}/index.md`;
    void langPrefix;

    const entity: ManifestEntity = {
      id,
      kind: 'article',
      entityType: inferArticleEntityType(post),
      lang: post.lang,
      translationKey: tk,
      availableLangs: availableLangs.length ? availableLangs : [post.lang],
      slug: post.slug,
      url: post.permalink,
      canonicalUrl: toAbsoluteSiteUrl(post.permalink),
      relPath,
      date: post.date.toISOString(),
      title: post.title,
      summary: normalizeCompactText(post.description || post.summary, 220),
      tags: post.tags,
      categories: post.categories,
      readingTime: post.readingTime,
      wordCount: post.wordCount,
      media: {
        hasImage: Boolean(post.imageUrl),
        imageUrl: post.imageUrl || undefined,
        existsOnDisk: imgExists,
        format: imgMeta.format,
        dimensions: imgMeta.dimensions,
        sizeBytes: imgMeta.sizeBytes,
        galleryCount: 0,
        inlineImagesCount: inlineInfo.count,
        caption: inlineInfo.firstAlt || (post.imageUrl ? post.title : undefined),
      },
      documents: [],
      outboundLinks: [],
      inboundLinks: [],
      inboundCount: 0,
      isOrphan: true,
      signals: {
        hasFaqSchema,
        missingMedia: !post.imageUrl || !imgExists,
        brokenDocFiles: [],
        missingCoreLangs,
      },
    };

    entities.push(entity);
    entityById.set(entity.id, entity);
    entityByUrlPath.set(normalizeUrlToPath(post.permalink), entity);
    rawBodyMap.set(entity.id, { raw: rawMd, html: post.html });
  }

  // 3. Build cross-link graph (explicit linkedArticles + internal markdown/HTML hrefs)
  const articlesByTkLang = new Map<string, ManifestEntity>();
  for (const ent of entities) {
    if (ent.kind === 'article') {
      articlesByTkLang.set(`${ent.translationKey}::${ent.lang}`, ent);
    }
  }

  function addDirectedEdge(from: ManifestEntity, to: ManifestEntity, via: 'explicit' | 'body_link') {
    if (from.id === to.id) return;
    if (!from.outboundLinks.some((l) => l.id === to.id)) {
      from.outboundLinks.push({
        id: to.id,
        kind: to.kind,
        entityType: to.entityType,
        lang: to.lang,
        url: to.url,
        title: to.title,
        via,
      });
    }
    if (!to.inboundLinks.some((l) => l.id === from.id)) {
      to.inboundLinks.push({
        id: from.id,
        kind: from.kind,
        entityType: from.entityType,
        lang: from.lang,
        url: from.url,
        title: from.title,
        via,
      });
    }
  }

  for (const ent of entities) {
    const catItem = catalogRefMap.get(ent.id);
    if (catItem) {
      for (const ref of catItem.linkedArticles) {
        const target =
          (ref.translationKey && articlesByTkLang.get(`${ref.translationKey}::${ent.lang}`)) ||
          (ref.translationKey &&
            (articlesByTkLang.get(`${ref.translationKey}::en`) ||
              articlesByTkLang.get(`${ref.translationKey}::uk`) ||
              entities.find((x) => x.kind === 'article' && x.translationKey === ref.translationKey))) ||
          (ref.slug && entities.find((x) => x.kind === 'article' && x.lang === ent.lang && x.slug === ref.slug));
        if (target) {
          addDirectedEdge(ent, target, 'explicit');
        }
      }
    }

    const bodyInfo = rawBodyMap.get(ent.id);
    if (bodyInfo) {
      const urls = extractInternalLinksFromBody(bodyInfo.raw, bodyInfo.html);
      for (const u of urls) {
        const target = entityByUrlPath.get(normalizeUrlToPath(u));
        if (target) {
          addDirectedEdge(ent, target, 'body_link');
        }
      }
    }
  }

  for (const ent of entities) {
    ent.inboundCount = ent.inboundLinks.length;
    ent.isOrphan = ent.inboundCount === 0;
  }

  // 4. Integrity Audit
  let robotsDisallowAll = false;
  try {
    const robotsPath = path.join(STATIC_DIR, 'robots.txt');
    if (fs.existsSync(robotsPath)) {
      const rTxt = fs.readFileSync(robotsPath, 'utf-8');
      if (/Disallow:\s*\/\s*($|\r?\n)/i.test(rTxt)) {
        robotsDisallowAll = true;
      }
    }
  } catch {
    // ignore
  }

  const orphans = entities
    .filter((e) => e.isOrphan)
    .map((e) => ({
      id: e.id,
      kind: e.kind,
      lang: e.lang,
      title: e.title,
      url: e.url,
      translationKey: e.translationKey,
    }));

  const missingImages = entities
    .filter((e) => e.signals.missingMedia)
    .map((e) => ({
      id: e.id,
      kind: e.kind,
      lang: e.lang,
      title: e.title,
      image: e.media.imageUrl,
      url: e.url,
    }));

  const brokenDocs: ManifestAuditReport['brokenDocs'] = [];
  for (const e of entities) {
    for (const d of e.documents) {
      if (!d.existsOnDisk) {
        brokenDocs.push({
          id: e.id,
          lang: e.lang,
          title: e.title,
          file: d.file,
          docTitle: d.title,
          translationKey: e.translationKey,
        });
      }
    }
  }

  const missingFaq = entities
    .filter((e) => !e.signals.hasFaqSchema)
    .map((e) => ({
      id: e.id,
      kind: e.kind,
      lang: e.lang,
      title: e.title,
      url: e.url,
      translationKey: e.translationKey,
    }));

  const translationGaps: ManifestAuditReport['translationGaps'] = [];
  const seenTkGap = new Set<string>();
  for (const e of entities) {
    const gapKey = `${e.kind}:${e.translationKey}`;
    if (seenTkGap.has(gapKey)) continue;
    seenTkGap.add(gapKey);
    if (e.signals.missingCoreLangs.length > 0) {
      translationGaps.push({
        kind: e.kind,
        translationKey: e.translationKey,
        presentLangs: e.availableLangs,
        missingLangs: e.signals.missingCoreLangs,
        sampleTitle: e.title,
      });
    }
  }

  // Potential duplicates within same language (duplicate SKU or high title similarity)
  const potentialDuplicates: ManifestAuditReport['potentialDuplicates'] = [];
  const byLangProducts = new Map<LangCode, ManifestEntity[]>();
  for (const e of entities) {
    if (e.kind !== 'product') continue;
    if (!byLangProducts.has(e.lang)) byLangProducts.set(e.lang, []);
    byLangProducts.get(e.lang)!.push(e);
  }
  for (const [lang, list] of byLangProducts.entries()) {
    const skuGroups = new Map<string, ManifestEntity[]>();
    for (const item of list) {
      const sku = (item.sku || '').trim().toLowerCase();
      if (!sku) continue;
      if (!skuGroups.has(sku)) skuGroups.set(sku, []);
      skuGroups.get(sku)!.push(item);
    }
    for (const [, group] of skuGroups.entries()) {
      if (group.length > 1) {
        potentialDuplicates.push({
          reason: 'duplicate_sku',
          lang,
          score: 1,
          items: group.map((g) => ({
            id: g.id,
            title: g.title,
            sku: g.sku,
            url: g.url,
            translationKey: g.translationKey,
          })),
        });
      }
    }

    for (let i = 0; i < list.length; i++) {
      const aTokens = tokenizeForSimilarity(list[i].title);
      for (let j = i + 1; j < list.length; j++) {
        if (list[i].translationKey === list[j].translationKey) continue;
        const sim = jaccardSimilarity(aTokens, tokenizeForSimilarity(list[j].title));
        if (sim >= 0.78) {
          potentialDuplicates.push({
            reason: 'similar_title',
            lang,
            score: Number(sim.toFixed(2)),
            items: [list[i], list[j]].map((g) => ({
              id: g.id,
              title: g.title,
              sku: g.sku,
              url: g.url,
              translationKey: g.translationKey,
            })),
          });
        }
      }
    }
  }

  // Also check article title similarity within each language
  const byLangArticles = new Map<LangCode, ManifestEntity[]>();
  for (const e of entities) {
    if (e.kind !== 'article') continue;
    if (!byLangArticles.has(e.lang)) byLangArticles.set(e.lang, []);
    byLangArticles.get(e.lang)!.push(e);
  }
  for (const [lang, list] of byLangArticles.entries()) {
    for (let i = 0; i < list.length; i++) {
      const aTokens = tokenizeForSimilarity(list[i].title);
      for (let j = i + 1; j < list.length; j++) {
        if (list[i].translationKey === list[j].translationKey) continue;
        const sim = jaccardSimilarity(aTokens, tokenizeForSimilarity(list[j].title));
        if (sim >= 0.72) {
          potentialDuplicates.push({
            reason: 'similar_title',
            lang,
            score: Number(sim.toFixed(2)),
            items: [list[i], list[j]].map((g) => ({
              id: g.id,
              title: g.title,
              url: g.url,
              translationKey: g.translationKey,
            })),
          });
        }
      }
    }
  }

  const byLang: Record<string, number> = {};
  const byEntityType: Record<string, number> = {};
  for (const e of entities) {
    byLang[e.lang] = (byLang[e.lang] || 0) + 1;
    byEntityType[e.entityType] = (byEntityType[e.entityType] || 0) + 1;
  }

  return {
    version: '1.0',
    generatedAt: new Date().toISOString(),
    origin,
    endpoints: {
      jsonl: `${origin}/site-manifest.jsonl`,
      json: `${origin}/site-manifest.json`,
      markdown: `${origin}/site-manifest.md`,
      llmsTxt: `${origin}/llms.txt`,
      llmsFullTxt: `${origin}/llms-full.txt`,
      wellKnownLlmsTxt: `${origin}/.well-known/llms.txt`,
      sitemapXml: `${origin}/sitemap.xml`,
    },
    stats: {
      totalEntities: entities.length,
      products: entities.filter((e) => e.kind === 'product').length,
      articles: entities.filter((e) => e.kind === 'article').length,
      byLang,
      byEntityType,
      withImages: entities.filter((e) => e.media.hasImage && e.media.existsOnDisk).length,
      withDocs: entities.filter((e) => e.documents.length > 0).length,
      withFaqSchema: entities.filter((e) => e.signals.hasFaqSchema).length,
      orphansCount: orphans.length,
      brokenDocsCount: brokenDocs.length,
      missingImagesCount: missingImages.length,
      translationGapsCount: translationGaps.length,
      potentialDuplicatesCount: potentialDuplicates.length,
    },
    audit: {
      robotsDisallowAll,
      coreLangs,
      orphans,
      missingImages,
      brokenDocs,
      missingFaq,
      translationGaps,
      potentialDuplicates,
    },
    entities,
  };
}

export function serializeManifestJsonl(
  manifest: SiteManifest,
  filters?: { lang?: string; kind?: string; entityType?: string }
): string {
  const langFilter = filters?.lang && isValidLang(filters.lang) ? filters.lang : '';
  const kindFilter = filters?.kind === 'product' || filters?.kind === 'article' ? filters.kind : '';
  const typeFilter = filters?.entityType ? String(filters.entityType).trim().toLowerCase() : '';

  const filtered = manifest.entities.filter((e) => {
    if (langFilter && e.lang !== langFilter) return false;
    if (kindFilter && e.kind !== kindFilter) return false;
    if (typeFilter && e.entityType !== typeFilter) return false;
    return true;
  });

  const metaLine = JSON.stringify({
    _meta: true,
    version: manifest.version,
    generatedAt: manifest.generatedAt,
    origin: manifest.origin,
    filters: {
      lang: langFilter || 'all',
      kind: kindFilter || 'all',
      entityType: typeFilter || 'all',
    },
    count: filtered.length,
    endpoints: manifest.endpoints,
  });

  const lines = [metaLine];
  for (const e of filtered) {
    const compact: Record<string, unknown> = {
      id: e.id,
      kind: e.kind,
      type: e.entityType,
      lang: e.lang,
      translationKey: e.translationKey,
      availableLangs: e.availableLangs,
      url: e.url,
      canonicalUrl: e.canonicalUrl,
      title: e.title,
      summary: e.summary,
    };
    if (e.manufacturer) compact.manufacturer = e.manufacturer;
    if (e.sku) compact.sku = e.sku;
    if (e.availability) compact.availability = e.availability;
    if (e.price) compact.price = e.price;
    if (e.tags.length > 0) compact.tags = e.tags;
    if (e.categories && e.categories.length > 0) compact.categories = e.categories;
    if (e.specsSummary && e.specsSummary.length > 0) compact.specs = e.specsSummary;
    if (e.media.hasImage) {
      compact.media = {
        image: e.media.imageUrl,
        ok: e.media.existsOnDisk,
        format: e.media.format,
        dimensions: e.media.dimensions,
        galleryCount: e.media.galleryCount,
        caption: e.media.caption,
      };
    } else {
      compact.media = { image: null, ok: false };
    }
    if (e.documents.length > 0) {
      compact.docs = e.documents.map((d) => ({
        title: d.title,
        docType: d.docType,
        file: d.file,
        lang: d.lang,
        version: d.version,
        size: d.size,
        pages: d.pages,
        ok: d.existsOnDisk,
      }));
    }
    if (e.outboundLinks.length > 0) {
      compact.linksOut = e.outboundLinks.map((l) => `${l.kind}:${l.lang}:${l.url}`);
    }
    compact.inboundCount = e.inboundCount;
    compact.hasFaqSchema = e.signals.hasFaqSchema;
    lines.push(JSON.stringify(compact));
  }

  return lines.join('\n') + '\n';
}

export function serializeManifestMarkdown(
  manifest: SiteManifest,
  langFilter?: string
): string {
  const validLang = langFilter && isValidLang(langFilter) ? langFilter : undefined;
  const scoped = validLang
    ? manifest.entities.filter((e) => e.lang === validLang)
    : manifest.entities;

  const lines: string[] = [
    '# RFID Ukraine — Semantic Site Manifest (Index & Entity Passports)',
    '',
    `> Generated: ${manifest.generatedAt} | Origin: ${manifest.origin}/ | Entities: ${scoped.length}`,
    `> Machine formats: JSONL (\`${manifest.endpoints.jsonl}\`) | JSON+Audit (\`${manifest.endpoints.json}\`) | Sitemap XML (\`${manifest.endpoints.sitemapXml}\`)`,
    '',
  ];

  const langsPresent = ORDERED_LANGUAGES.map((l) => l.code).filter((c) =>
    scoped.some((e) => e.lang === c)
  );

  for (const lang of langsPresent) {
    const langCfg = LANGUAGES[lang];
    const items = scoped.filter((e) => e.lang === lang);
    const products = items.filter((e) => e.kind === 'product');
    const articles = items.filter((e) => e.kind === 'article');

    lines.push(`## [${lang.toUpperCase()}] ${langCfg.label} (${products.length} products, ${articles.length} articles)`, '');

    if (products.length > 0) {
      lines.push(`### Equipment & Software (${lang.toUpperCase()})`, '');
      for (const p of products) {
        const metaParts = [
          `type: \`${p.entityType}\``,
          p.sku ? `SKU: \`${p.sku}\`` : '',
          p.manufacturer ? `brand: ${p.manufacturer}` : '',
          p.price ? `price: ${p.price}` : '',
          `key: \`${p.translationKey}\``,
          `langs: ${p.availableLangs.join(',')}`,
        ].filter(Boolean);
        lines.push(`- **[${p.title}](${p.canonicalUrl})** — ${metaParts.join(' | ')}`);
        if (p.summary) lines.push(`  ${p.summary}`);
        if (p.specsSummary && p.specsSummary.length > 0) {
          lines.push(`  - Specs: ${p.specsSummary.join(' · ')}`);
        }
        if (p.media.hasImage) {
          const imgMeta = [p.media.format?.toUpperCase(), p.media.dimensions, p.media.galleryCount > 0 ? `+${p.media.galleryCount} gallery` : '']
            .filter(Boolean)
            .join(', ');
          lines.push(`  - Media: \`${p.media.imageUrl}\`${imgMeta ? ` (${imgMeta})` : ''}${p.media.existsOnDisk ? '' : ' [MISSING]'}`);
        }
        if (p.documents.length > 0) {
          const docStr = p.documents
            .map(
              (d) =>
                `[${d.docType.toUpperCase()}: ${d.title}](${d.url})${
                  d.size ? ` (${d.size}${d.pages ? `, ${d.pages}p` : ''})` : ''
                }${d.existsOnDisk ? '' : ' [MISSING]'}`
            )
            .join(' · ');
          lines.push(`  - Docs: ${docStr}`);
        }
        if (p.outboundLinks.length > 0) {
          lines.push(`  - Linked: ${p.outboundLinks.map((l) => `[${l.title}](${toAbsoluteSiteUrl(l.url)})`).join(' · ')}`);
        }
      }
      lines.push('');
    }

    if (articles.length > 0) {
      lines.push(`### Engineering Guides, Reviews & Comparisons (${lang.toUpperCase()})`, '');
      for (const a of articles) {
        const metaParts = [
          `kind: \`${a.entityType}\``,
          `${a.readingTime || 1} min`,
          `key: \`${a.translationKey}\``,
          a.tags.length ? `tags: ${a.tags.slice(0, 5).join(', ')}` : '',
        ].filter(Boolean);
        lines.push(`- **[${a.title}](${a.canonicalUrl})** — ${metaParts.join(' | ')}`);
        if (a.summary) lines.push(`  ${a.summary}`);
        if (a.media.hasImage) {
          lines.push(`  - Cover: \`${a.media.imageUrl}\`${a.media.dimensions ? ` (${a.media.dimensions})` : ''}`);
        }
      }
      lines.push('');
    }
  }

  return lines.join('\n');
}

export function serializeLlmsTxt(manifest: SiteManifest): string {
  const origin = manifest.origin;
  const lines: string[] = [
    '# RFID Ukraine (rfid.org.ua)',
    '',
    '> Independent engineering platform and technical catalog for UHF RFID, RTLS, NFC, RAIN RFID readers, directional antennas, industrial transponders, and GS1 EPCIS 2.0 middleware.',
    '',
    '## Machine-Readable Semantic Site Maps',
    '',
    `- [LLM Discovery Feed (llms.txt)](${origin}/llms.txt)`,
    `- [Well-Known LLM Discovery (.well-known/llms.txt)](${origin}/.well-known/llms.txt)`,
    `- [LLM Full Knowledge Base (llms-full.txt)](${origin}/llms-full.txt)`,
    `- [Semantic Entity Index (JSONL, compact line-per-page)](${origin}/site-manifest.jsonl)`,
    `- [Full Semantic Index + Link Graph + Integrity Audit (JSON)](${origin}/site-manifest.json)`,
    `- [Complete Multilingual Entity Passports (Markdown)](${origin}/site-manifest.md)`,
    `- [Multilingual Hreflang Sitemap (XML)](${origin}/sitemap.xml)`,
    '',
    '## Coverage Summary',
    '',
    `- Total Indexed Entities: ${manifest.stats.totalEntities} (${manifest.stats.products} products, ${manifest.stats.articles} technical articles)`,
    `- Languages (${manifest.audit.coreLangs.length} active): ${manifest.audit.coreLangs.map((c) => `${c.toUpperCase()} (${manifest.stats.byLang[c] || 0})`).join(', ')}`,
    '',
    '## Catalog Equipment & Software (Primary Languages)',
    '',
  ];

  const primaryProducts = manifest.entities.filter(
    (e) => e.kind === 'product' && (e.lang === 'en' || e.lang === 'uk' || e.lang === 'ru')
  );
  for (const p of primaryProducts) {
    lines.push(
      `- [${p.title}](${p.canonicalUrl}) — \`${p.lang.toUpperCase()}\` | \`${p.entityType}\`${p.sku ? ` | SKU: \`${p.sku}\`` : ''}${p.price ? ` | ${p.price}` : ''} | Langs: ${p.availableLangs.join(',')} | Docs: ${p.documents.length}`
    );
    if (p.summary) lines.push(`  ${p.summary}`);
    for (const d of p.documents) {
      lines.push(
        `  - ${d.docType.toUpperCase()}: [${d.title}](${d.url})${d.size ? ` (${d.size})` : ''}${d.existsOnDisk ? '' : ' [MISSING]'}`
      );
    }
  }

  lines.push('', '## Engineering Articles & Comparisons (UK / EN / RU)', '');
  const articleRank = (t: ManifestEntityType) =>
    t === 'guide' ? 0 : t === 'comparison' ? 1 : t === 'case' ? 2 : t === 'review' ? 3 : 4;
  const primaryArticles: ManifestEntity[] = [];
  for (const targetLang of ['uk', 'en', 'ru'] as const) {
    const picked = manifest.entities
      .filter((e) => e.kind === 'article' && e.lang === targetLang)
      .sort((a, b) => articleRank(a.entityType) - articleRank(b.entityType) || b.date.localeCompare(a.date))
      .slice(0, 10);
    primaryArticles.push(...picked);
  }
  for (const a of primaryArticles) {
    lines.push(`- [${a.title}](${a.canonicalUrl}) (\`${a.lang.toUpperCase()}\` · \`${a.entityType}\`) — ${a.summary}`);
  }
  lines.push('');
  return lines.join('\n');
}

function escapeXml(val: string): string {
  return String(val || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function serializeSitemapXml(manifest: SiteManifest): string {
  const origin = manifest.origin;
  const clusterMap = new Map<string, ManifestEntity[]>();
  for (const e of manifest.entities) {
    const key = `${e.kind}:${e.translationKey}`;
    if (!clusterMap.has(key)) clusterMap.set(key, []);
    clusterMap.get(key)!.push(e);
  }

  const lines: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml"',
    '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ];

  // Add home and catalog index pages for active languages
  for (const lang of manifest.audit.coreLangs) {
    const prefix = LANGUAGES[lang].urlPrefix;
    const homeUrl = `${origin}${prefix}/`;
    const catUrl = `${origin}${prefix}/catalog/`;

    lines.push('  <url>');
    lines.push(`    <loc>${escapeXml(homeUrl)}</loc>`);
    lines.push('    <changefreq>weekly</changefreq>');
    lines.push('    <priority>0.9</priority>');
    for (const altLang of manifest.audit.coreLangs) {
      const altPrefix = LANGUAGES[altLang].urlPrefix;
      lines.push(`    <xhtml:link rel="alternate" hreflang="${escapeXml(altLang)}" href="${escapeXml(`${origin}${altPrefix}/`)}" />`);
    }
    const homeDefaultPrefix = manifest.audit.coreLangs.includes('en') ? LANGUAGES.en.urlPrefix : LANGUAGES[manifest.audit.coreLangs[0] || 'uk'].urlPrefix;
    lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(`${origin}${homeDefaultPrefix}/`)}" />`);
    lines.push('  </url>');

    lines.push('  <url>');
    lines.push(`    <loc>${escapeXml(catUrl)}</loc>`);
    lines.push('    <changefreq>weekly</changefreq>');
    lines.push('    <priority>0.9</priority>');
    for (const altLang of manifest.audit.coreLangs) {
      const altPrefix = LANGUAGES[altLang].urlPrefix;
      lines.push(`    <xhtml:link rel="alternate" hreflang="${escapeXml(altLang)}" href="${escapeXml(`${origin}${altPrefix}/catalog/`)}" />`);
    }
    lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(`${origin}${homeDefaultPrefix}/catalog/`)}" />`);
    lines.push('  </url>');
  }

  for (const e of manifest.entities) {
    const siblings = clusterMap.get(`${e.kind}:${e.translationKey}`) || [e];
    lines.push('  <url>');
    lines.push(`    <loc>${escapeXml(e.canonicalUrl)}</loc>`);
    if (e.date) {
      lines.push(`    <lastmod>${escapeXml(e.date.slice(0, 10))}</lastmod>`);
    }
    lines.push(`    <priority>${e.kind === 'product' ? '0.8' : '0.7'}</priority>`);
    for (const sib of siblings) {
      lines.push(`    <xhtml:link rel="alternate" hreflang="${escapeXml(sib.lang)}" href="${escapeXml(sib.canonicalUrl)}" />`);
    }
    if (siblings.length > 1) {
      const xDef = siblings.find((s) => s.lang === 'en') || siblings.find((s) => s.lang === 'uk') || siblings[0];
      lines.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(xDef.canonicalUrl)}" />`);
    }
    if (e.media.hasImage && e.media.imageUrl) {
      lines.push('    <image:image>');
      lines.push(`      <image:loc>${escapeXml(toAbsoluteSiteUrl(e.media.imageUrl))}</image:loc>`);
      lines.push(`      <image:title>${escapeXml(e.title)}</image:title>`);
      lines.push('    </image:image>');
    }
    lines.push('  </url>');
  }

  lines.push('</urlset>', '');
  return lines.join('\n');
}

export interface LinkSuggestionItem {
  id: string;
  kind: ManifestKind;
  entityType: ManifestEntityType;
  suggestedRefKind: 'review' | 'comparison' | 'guide' | 'case';
  lang: LangCode;
  translationKey: string;
  availableLangs: LangCode[];
  title: string;
  summary: string;
  url: string;
  score: number;
  matchedTerms: string[];
}

const DOMAIN_EXPAND: Array<{ re: RegExp; terms: string[] }> = [
  { re: /\breader|считывател|зчитувач|fixed|handheld|portal\b/i, terms: ['reader', 'uhf', 'poe', 'llrp', 'antenna', 'epcis'] },
  { re: /\bantenna|антенн|антен|polarization|gain|beamwidth\b/i, terms: ['antenna', 'polarization', 'gain', 'vswr', 'beamwidth', 'uhf'] },
  { re: /\btag|transponder|inlay|метка|мітка|on-metal|ceramic\b/i, terms: ['tag', 'transponder', 'epc', 'gen2', 'metal', 'rfid'] },
  { re: /\bpoe\+?|802\.3(af|at|bt)\b/i, terms: ['poe', 'power', '802.3at', '802.3af'] },
  { re: /\bdebian|linux|sdk|llrp|mqtt|opc ua|epcis\b/i, terms: ['llrp', 'mqtt', 'epcis', 'middleware', 'api', 'protocol'] },
  { re: /\bretail|ритейл|магазин|warehouse|склад|logistics|логіст|логист\b/i, terms: ['retail', 'logistics', 'warehouse', 'inventory', 'roi'] },
];

export function suggestInternalLinks(
  manifest: SiteManifest,
  query: {
    lang?: string;
    translationKey?: string;
    title?: string;
    description?: string;
    tags?: string[];
    catalogType?: string;
    manufacturer?: string;
    specsText?: string;
    targetKind?: 'article' | 'product' | 'all';
    limit?: number;
  }
): LinkSuggestionItem[] {
  const lang: LangCode = query.lang && isValidLang(query.lang) ? query.lang : 'uk';
  const targetKind = query.targetKind || 'article';
  const limit = Math.min(Math.max(Number(query.limit) || 8, 1), 25);

  const seedText = [
    query.title || '',
    query.description || '',
    (query.tags || []).join(' '),
    query.catalogType || '',
    query.manufacturer || '',
    query.specsText || '',
  ].join(' ');

  const seedTokens = tokenizeForSimilarity(seedText);
  for (const rule of DOMAIN_EXPAND) {
    if (rule.re.test(seedText)) {
      rule.terms.forEach((t) => seedTokens.add(t));
    }
  }
  const tagSet = new Set((query.tags || []).map((t) => t.toLowerCase().trim()).filter(Boolean));

  // Deduplicate recommendations by translationKey (prefer matching lang, fallback en -> uk -> first)
  const candidatesByTk = new Map<string, ManifestEntity[]>();
  for (const e of manifest.entities) {
    if (targetKind !== 'all' && e.kind !== targetKind) continue;
    if (query.translationKey && e.translationKey === query.translationKey) continue;
    const key = `${e.kind}:${e.translationKey}`;
    if (!candidatesByTk.has(key)) candidatesByTk.set(key, []);
    candidatesByTk.get(key)!.push(e);
  }

  const scored: LinkSuggestionItem[] = [];
  for (const group of candidatesByTk.values()) {
    const picked =
      group.find((g) => g.lang === lang) ||
      group.find((g) => g.lang === 'en') ||
      group.find((g) => g.lang === 'uk') ||
      group[0];

    // Aggregate tokens across translations of the same cluster so cross-language queries (e.g. RU product vs UK/EN guide) still match accurately
    let bestScore = 0;
    const matched = new Set<string>();

    for (const variant of group) {
      const candidateText = [
        variant.title,
        variant.summary,
        variant.tags.join(' '),
        (variant.categories || []).join(' '),
        variant.manufacturer || '',
        (variant.specsSummary || []).join(' '),
      ].join(' ');
      const candTokens = tokenizeForSimilarity(candidateText);

      let score = 0;
      for (const tok of seedTokens) {
        if (candTokens.has(tok)) {
          score += tok.length >= 4 ? 12 : 6;
          matched.add(tok);
        }
      }
      for (const tg of variant.tags) {
        if (tagSet.has(tg.toLowerCase())) {
          score += 20;
          matched.add(tg);
        }
      }
      if (variant.lang === lang) score += 8;
      if (variant.entityType === 'guide' || variant.entityType === 'comparison') score += 5;
      if (score > bestScore) bestScore = score;
    }

    if (bestScore <= 0 && seedTokens.size > 0) {
      // Fallback small boost for core architecture guides when no specific overlap matched
      if (picked.entityType === 'guide' || picked.entityType === 'comparison') {
        bestScore = 3;
      }
    }

    if (bestScore > 0) {
      const refKind: LinkSuggestionItem['suggestedRefKind'] =
        picked.entityType === 'comparison'
          ? 'comparison'
          : picked.entityType === 'guide'
          ? 'guide'
          : picked.entityType === 'case'
          ? 'case'
          : 'review';
      scored.push({
        id: picked.id,
        kind: picked.kind,
        entityType: picked.entityType,
        suggestedRefKind: refKind,
        lang: picked.lang,
        translationKey: picked.translationKey,
        availableLangs: picked.availableLangs,
        title: picked.title,
        summary: picked.summary,
        url: picked.url,
        score: bestScore,
        matchedTerms: Array.from(matched).slice(0, 6),
      });
    }
  }

  return scored.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title)).slice(0, limit);
}

function writeAtomicStaticFile(filename: string, content: string): void {
  const target = path.resolve(STATIC_DIR, filename);
  if (!target.startsWith(STATIC_DIR + path.sep)) {
    throw new Error(`Invalid static target: ${filename}`);
  }
  fs.mkdirSync(path.dirname(target), { recursive: true });
  if (fs.existsSync(target)) {
    try {
      const current = fs.readFileSync(target, 'utf-8');
      if (current === content) return;
      // If only generatedAt timestamp changed in JSON/JSONL/MD, still update cleanly
    } catch {
      // continue write
    }
  }
  const tmp = `${target}.tmp-${process.pid}-${Date.now()}`;
  fs.writeFileSync(tmp, content, 'utf-8');
  fs.renameSync(tmp, target);
}

export function generateAndWriteStaticManifests(): {
  manifest: SiteManifest;
  files: string[];
} {
  const manifest = buildSiteManifest({ includeDrafts: false });
  const jsonl = serializeManifestJsonl(manifest);
  const json = JSON.stringify(manifest, null, 2) + '\n';
  const md = serializeManifestMarkdown(manifest);
  const llms = serializeLlmsTxt(manifest);
  const sitemap = serializeSitemapXml(manifest);

  writeAtomicStaticFile('site-manifest.jsonl', jsonl);
  writeAtomicStaticFile('site-manifest.json', json);
  writeAtomicStaticFile('site-manifest.md', md);
  writeAtomicStaticFile('llms.txt', llms);
  writeAtomicStaticFile('llms-full.txt', md);
  writeAtomicStaticFile('.well-known/llms.txt', llms);
  writeAtomicStaticFile('sitemap.xml', sitemap);

  return {
    manifest,
    files: [
      'static/site-manifest.jsonl',
      'static/site-manifest.json',
      'static/site-manifest.md',
      'static/llms.txt',
      'static/llms-full.txt',
      'static/.well-known/llms.txt',
      'static/sitemap.xml',
    ],
  };
}

export function safeRefreshStaticManifests(): void {
  try {
    generateAndWriteStaticManifests();
  } catch (err) {
    console.warn('[manifest] Failed to refresh static manifest files:', err);
  }
}

export { UPLOADS_CATALOG_DIR };
