import fs from 'node:fs';
import path from 'node:path';
import express, { type NextFunction, type Request, type Response } from 'express';
import ejs from 'ejs';
import {
  SITE_CONFIG,
  LANGUAGES,
  ORDERED_LANGUAGES,
  I18N,
  isValidLang,
  formatDate,
  formatArticleCount,
  getContactCtaLabel,
  getLangHubCaption,
  type LangCode,
} from './src/config.js';
import {
  loadSiteContent,
  getPostsForLanguageView,
  computeTaxonomies,
  getRelatedPosts,
  getTranslatedPosts,
  slugify,
  type PostItem,
  type SiteContent,
} from './src/content.js';
import { buildStylesheet } from './src/styles.js';
import { buildSchemaJsonLd, toAbsoluteSiteUrl } from './src/schema.js';
import {
  loadRegistryEntries,
  previewRegistryChanges,
  applyRegistryChanges,
  type RegistryChangeInput,
} from './src/registry.js';
import {
  resolveShowcaseForLang,
  getShowcaseEmptyCopy,
  loadShowcaseFileForLang,
  generateStarterShowcaseForLang,
  applyShowcaseUpdates,
  type ShowcaseSaveInput,
} from './src/showcase.js';
import { selectArticleSources, getSourcesUiStrings } from './src/sources.js';
import {
  loadSidebarState,
  resolveSidebarForLang,
  buildDefaultSidebarConfig,
  applySidebarUpdate,
} from './src/sidebar.js';
import {
  loadMultilangState,
  loadMultilangPostDetail,
  publishMultilangBundle,
} from './src/multilang.js';
import {
  loadTaxonomyDictionary,
  saveTaxonomyDictionary,
} from './src/taxonomy.js';
import {
  loadAllCatalogItems,
  loadCatalogSettings,
  saveCatalogSettings,
  resolveCatalogItemForRender,
  computeEffectiveShowPrice,
  formatCatalogPrice,
  getCatalogUiStrings,
  loadCatalogAdminState,
  loadCatalogDetail,
  saveMultilangCatalogBundle,
  batchSaveCatalog,
  deleteCatalogItem,
  saveCatalogUpload,
  getCommentsForPublic,
  addCatalogComment,
  deleteCatalogComment,
  verifyTeamCode,
  issueMemberToken,
  verifyMemberAuthHeader,
  setTeamAccessCode,
  isTeamAuthConfigured,
  type CatalogItem,
  type ResolvedCatalogRenderData,
} from './src/catalog.js';
import {
  buildSiteManifest,
  serializeManifestJsonl,
  serializeManifestMarkdown,
  serializeLlmsTxt,
  serializeSitemapXml,
  suggestInternalLinks,
  generateAndWriteStaticManifests,
  safeRefreshStaticManifests,
} from './src/manifest.js';
import {
  getRfidUPageData,
  getSupportedRfidULangs,
  isSupportedRfidULang,
  loadRfidUDataset,
} from './src/rfid-u-data.js';
import {
  loadRfidUBuilderState,
  applyRfidUUpdate,
} from './src/rfid-u-builder.js';
import {
  loadAnalyticsState,
  applyAnalyticsUpdate,
  buildDefaultAnalyticsConfig,
} from './src/analytics.js';
import {
  scanWorkspaceDiff,
  buildAndSavePatchZip,
  LATEST_PATCH_FILENAME,
  LATEST_PATCH_PATH,
} from './src/patch.js';

const ROOT_DIR = process.cwd();
const PORT = 3000;
const HOST = '0.0.0.0';

const compiledCss = buildStylesheet(ROOT_DIR);

const app = express();
const viewsDir = path.join(ROOT_DIR, 'views');

const CLIENT_JS = `
(function () {
  var html = document.documentElement;
  var saved = localStorage.getItem('StackColorScheme');
  var scheme = saved || html.dataset.scheme || 'dark';
  html.dataset.scheme = scheme;

  function updateToggleUI(current) {
    var btn = document.getElementById('dark-mode-toggle');
    if (!btn) return;
    var sun = btn.querySelector('.icon-sun');
    var moon = btn.querySelector('.icon-moon');
    var label = btn.querySelector('.toggle-label');
    if (current === 'dark') {
      if (sun) sun.style.display = 'block';
      if (moon) moon.style.display = 'none';
      if (label) label.textContent = btn.dataset.lightLabel || 'Light Mode';
    } else {
      if (sun) sun.style.display = 'none';
      if (moon) moon.style.display = 'block';
      if (label) label.textContent = btn.dataset.darkLabel || 'Dark Mode';
    }
  }

  updateToggleUI(scheme);

  var toggleBtn = document.getElementById('dark-mode-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      var next = html.dataset.scheme === 'dark' ? 'light' : 'dark';
      html.dataset.scheme = next;
      localStorage.setItem('StackColorScheme', next);
      updateToggleUI(next);
    });
  }

  var langSelect = document.getElementById('language-select');
  if (langSelect) {
    langSelect.addEventListener('change', function () {
      if (this.value) {
        window.location.href = this.value;
      }
    });
  }

  var hamburger = document.getElementById('toggle-menu');
  var menu = document.getElementById('main-menu');
  if (hamburger && menu) {
    hamburger.addEventListener('click', function () {
      var isOpen = menu.classList.toggle('show');
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  var lightbox = document.getElementById('image-lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxClose = document.getElementById('lightbox-close');
  if (lightbox && lightboxImg) {
    document.querySelectorAll('.article-content img.gallery-image').forEach(function (img) {
      img.addEventListener('click', function () {
        lightboxImg.src = img.getAttribute('src') || '';
        lightboxImg.alt = img.getAttribute('alt') || '';
        lightbox.classList.add('open');
      });
    });
    function closeLightbox() {
      lightbox.classList.remove('open');
    }
    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeLightbox();
    });
  }
})();
`;

function getLangPostCounts(siteContent: SiteContent): Record<LangCode, number> {
  const counts = {} as Record<LangCode, number>;
  for (const l of ORDERED_LANGUAGES) {
    counts[l.code] = siteContent.postsByLang[l.code]?.length || 0;
  }
  return counts;
}

function buildViewContext(
  siteContent: SiteContent,
  lang: LangCode,
  overrides: Record<string, unknown> = {}
) {
  const langConfig = LANGUAGES[lang];
  const t = I18N[lang];
  const { posts: langPosts } = getPostsForLanguageView(siteContent, lang);
  const taxonomies = computeTaxonomies(langPosts, siteContent.categoryStyles);

  const sidebar = resolveSidebarForLang(lang);

  return {
    site: SITE_CONFIG,
    lang,
    langConfig,
    langPrefix: langConfig.urlPrefix,
    t,
    orderedLanguages: ORDERED_LANGUAGES,
    langPostCounts: getLangPostCounts(siteContent),
    sidebar,
    formatDate,
    formatArticleCount,
    contactCtaLabel: getContactCtaLabel(lang),
    langHubCaption: getLangHubCaption(lang),
    slugify,
    archivesByYear: taxonomies.archivesByYear,
    categories: taxonomies.categories,
    tags: taxonomies.tags,
    activeNav: '',
    pageTitle: langConfig.title,
    pageDescription: t.subtitle,
    isArticle: false,
    toc: undefined,
    ...overrides,
  };
}

async function renderView(
  res: Response,
  siteContent: SiteContent,
  viewName: string,
  lang: LangCode,
  data: Record<string, unknown> = {},
  status = 200
): Promise<void> {
  const ctx = buildViewContext(siteContent, lang, data);
  const catalogResolved = (ctx as { resolved?: ResolvedCatalogRenderData }).resolved;
  const catalogList = (data as {
    catalogList?: {
      sectionTitle: string;
      sectionUrlPath: string;
      items: CatalogItem[];
    };
  }).catalogList;
  const reqUrlPath =
    typeof res.req?.originalUrl === 'string'
      ? res.req.originalUrl.split('?')[0]
      : LANGUAGES[lang].urlPrefix
      ? `${LANGUAGES[lang].urlPrefix}/`
      : '/';
  const pageUrlPath =
    (ctx as { post?: PostItem }).post?.permalink ||
    catalogResolved?.item.permalink ||
    reqUrlPath;
  const ogImageRel =
    (ctx as { post?: PostItem }).post?.imageUrl ||
    catalogResolved?.item.imageUrl ||
    '/assets/img/avatar.png';
  const canonicalUrl = toAbsoluteSiteUrl(pageUrlPath);
  const ogImageUrl = toAbsoluteSiteUrl(ogImageRel);
  const jsonLd = buildSchemaJsonLd({
    lang,
    isHome: Boolean((data as Record<string, unknown>).isHome),
    isArticle: Boolean(ctx.isArticle),
    pageUrlPath,
    pageTitle: String(ctx.pageTitle || LANGUAGES[lang].title),
    pageDescription: String(ctx.pageDescription || ''),
    post: (ctx as { post?: PostItem }).post,
    translatedPosts: (ctx as { translatedPosts?: PostItem[] }).translatedPosts,
    catalogResolved,
    catalogList,
  });
  const hreflangAlternates: Array<{ lang: string; href: string }> = [];
  const customHreflangAlternates = (data as { customHreflangAlternates?: Array<{ lang: string; href: string }> }).customHreflangAlternates;
  const customSidebarLangUrls = (data as { customSidebarLangUrls?: Record<string, string> }).customSidebarLangUrls;
  if (customSidebarLangUrls && ctx.sidebar && Array.isArray(ctx.sidebar.languages)) {
    ctx.sidebar.languages = ctx.sidebar.languages.map((sl) => ({
      ...sl,
      url: customSidebarLangUrls[sl.code] || sl.url,
    }));
  }
  const currentPost = (ctx as { post?: PostItem }).post;
  const translatedPosts = (ctx as { translatedPosts?: PostItem[] }).translatedPosts;
  if (Array.isArray(customHreflangAlternates) && customHreflangAlternates.length > 0) {
    for (const alt of customHreflangAlternates) {
      hreflangAlternates.push(alt);
    }
  } else if (currentPost && Array.isArray(translatedPosts) && translatedPosts.length > 0) {
    const allPostLangs = [currentPost, ...translatedPosts];
    for (const tp of allPostLangs) {
      hreflangAlternates.push({ lang: tp.lang, href: toAbsoluteSiteUrl(tp.permalink) });
    }
    const defPost = allPostLangs.find((p) => p.lang === 'en') || allPostLangs.find((p) => p.lang === 'uk') || allPostLangs[0];
    if (defPost) {
      hreflangAlternates.push({ lang: 'x-default', href: toAbsoluteSiteUrl(defPost.permalink) });
    }
  } else if (catalogResolved) {
    const allCatLangs = [catalogResolved.item, ...catalogResolved.translations];
    if (allCatLangs.length > 1) {
      for (const tc of allCatLangs) {
        hreflangAlternates.push({ lang: tc.lang, href: toAbsoluteSiteUrl(tc.permalink) });
      }
      const defCat = allCatLangs.find((c) => c.lang === 'en') || allCatLangs.find((c) => c.lang === 'uk') || allCatLangs[0];
      if (defCat) {
        hreflangAlternates.push({ lang: 'x-default', href: toAbsoluteSiteUrl(defCat.permalink) });
      }
    }
  }
  const analyticsState = loadAnalyticsState();
  const postObj = (ctx as { post?: PostItem }).post;
  const isHomeFlag = Boolean((ctx as { isHome?: boolean }).isHome);
  const analyticsPageType =
    viewName === 'article'
      ? 'article'
      : viewName === 'catalog-item'
      ? 'catalog_item'
      : viewName === 'catalog-list'
      ? 'catalog_list'
      : viewName === 'index'
      ? isHomeFlag
        ? 'home'
        : 'taxonomy'
      : viewName === 'rfid-u'
      ? 'rfid_u'
      : viewName === '404'
      ? 'not_found'
      : viewName;
  const analyticsCtx = {
    lang,
    pageType: analyticsPageType,
    slug: postObj?.slug || catalogResolved?.item.slug || '',
    translationKey: postObj?.translationKey || catalogResolved?.item.translationKey || '',
    sku: catalogResolved?.item.sku || '',
    brand: catalogResolved?.item.manufacturer || '',
    catalogType: catalogResolved?.item.catalogType || '',
    categories: postObj?.categories || [],
  };

  const html = await ejs.renderFile(path.join(viewsDir, `${viewName}.ejs`), {
    ...ctx,
    canonicalUrl,
    ogImageUrl,
    jsonLd,
    hreflangAlternates,
    analytics: analyticsState.config,
    analyticsCtx,
  });
  if (status === 200) {
    const origin = SITE_CONFIG.baseUrl.replace(/\/+$/, '');
    res.setHeader(
      'Link',
      [
        `<${origin}/llms.txt>; rel="alternate"; type="text/plain"; title="LLM Discovery"`,
        `<${origin}/llms-full.txt>; rel="alternate"; type="text/markdown"; title="LLM Full Knowledge Base"`,
        `<${origin}/site-manifest.jsonl>; rel="alternate"; type="application/x-ndjson"; title="Semantic Site Manifest"`,
        `<${origin}/sitemap.xml>; rel="sitemap"; type="application/xml"; title="Sitemap"`,
      ].join(', ')
    );
  }
  res.status(status).type('html').send(html);
}

// Static & vendor routes
app.get('/css/stack.css', (_req: Request, res: Response) => {
  res.type('text/css').send(compiledCss);
});

app.get('/js/main.js', (_req: Request, res: Response) => {
  res.type('application/javascript').send(CLIENT_JS);
});

function applyCrawlerFeedHeaders(res: Response) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('X-Robots-Tag', 'all');
  res.setHeader('Cache-Control', 'public, max-age=300');
}

// Live semantic site manifest, LLM discovery & multilingual SEO sitemap (before express.static)
app.get('/site-manifest.jsonl', (req: Request, res: Response) => {
  applyCrawlerFeedHeaders(res);
  const includeDrafts = req.query.includeDrafts === '1';
  const manifest = buildSiteManifest({ includeDrafts });
  const jsonl = serializeManifestJsonl(manifest, {
    lang: typeof req.query.lang === 'string' ? req.query.lang : undefined,
    kind: typeof req.query.kind === 'string' ? req.query.kind : undefined,
    entityType: typeof req.query.entityType === 'string' ? req.query.entityType : undefined,
  });
  res.type('application/x-ndjson; charset=utf-8').send(jsonl);
});

app.get(['/site-manifest.json', '/.well-known/site-manifest.json'], (req: Request, res: Response) => {
  applyCrawlerFeedHeaders(res);
  const includeDrafts = req.query.includeDrafts === '1';
  const manifest = buildSiteManifest({ includeDrafts });
  res.json(manifest);
});

app.get(['/site-manifest.md', '/llms-full.txt'], (req: Request, res: Response) => {
  applyCrawlerFeedHeaders(res);
  const manifest = buildSiteManifest({ includeDrafts: false });
  const md = serializeManifestMarkdown(
    manifest,
    typeof req.query.lang === 'string' ? req.query.lang : undefined
  );
  res.type('text/markdown; charset=utf-8').send(md);
});

app.get(['/llms.txt', '/.well-known/llms.txt'], (_req: Request, res: Response) => {
  applyCrawlerFeedHeaders(res);
  const manifest = buildSiteManifest({ includeDrafts: false });
  res.type('text/plain; charset=utf-8').send(serializeLlmsTxt(manifest));
});

app.get('/sitemap.xml', (_req: Request, res: Response) => {
  applyCrawlerFeedHeaders(res);
  const manifest = buildSiteManifest({ includeDrafts: false });
  res.type('application/xml; charset=utf-8').send(serializeSitemapXml(manifest));
});

// Semantic Manifest & Link Suggestion API
app.use('/api/manifest', express.json({ limit: '2mb' }));

app.get('/api/manifest/state', (req: Request, res: Response) => {
  const includeDrafts = req.query.includeDrafts !== '0';
  const manifest = buildSiteManifest({ includeDrafts });
  res.json({ ok: true, manifest });
});

app.post('/api/manifest/suggest-links', (req: Request, res: Response) => {
  if (!verifySameOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Запрос отклонён (несовпадение Origin)' });
    return;
  }
  const manifest = buildSiteManifest({ includeDrafts: false });
  const b = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<string, unknown>;
  const suggestions = suggestInternalLinks(manifest, {
    lang: typeof b.lang === 'string' ? b.lang : 'uk',
    translationKey: typeof b.translationKey === 'string' ? b.translationKey : '',
    title: typeof b.title === 'string' ? b.title : '',
    description: typeof b.description === 'string' ? b.description : '',
    tags: Array.isArray(b.tags) ? b.tags.map((t) => String(t ?? '')).filter(Boolean) : [],
    catalogType: typeof b.catalogType === 'string' ? b.catalogType : '',
    manufacturer: typeof b.manufacturer === 'string' ? b.manufacturer : '',
    specsText: typeof b.specsText === 'string' ? b.specsText : '',
    targetKind:
      b.targetKind === 'article' || b.targetKind === 'product' || b.targetKind === 'all'
        ? b.targetKind
        : 'article',
    limit: typeof b.limit === 'number' ? b.limit : 8,
  });
  res.json({ ok: true, suggestions });
});

app.post('/api/manifest/rebuild', (req: Request, res: Response) => {
  if (!verifySameOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Запрос отклонён (несовпадение Origin)' });
    return;
  }
  const { manifest, files } = generateAndWriteStaticManifests();
  res.json({
    ok: true,
    generatedAt: manifest.generatedAt,
    stats: manifest.stats,
    files,
  });
});

app.get(['/manifest', '/manifest/'], (_req: Request, res: Response) => {
  res.redirect('/admin/manifest.html');
});

app.use('/vendor/katex', express.static(path.join(ROOT_DIR, 'node_modules', 'katex', 'dist')));
app.use('/vendor/hljs', express.static(path.join(ROOT_DIR, 'node_modules', 'highlight.js', 'styles')));
app.use('/assets/img', express.static(path.join(ROOT_DIR, 'assets', 'img')));
app.use('/static', express.static(path.join(ROOT_DIR, 'static')));
app.use(express.static(path.join(ROOT_DIR, 'static')));

// Health endpoint
app.get('/health', (_req: Request, res: Response) => {
  const siteContent = loadSiteContent();
  res.json({ status: 'ok', posts: siteContent.allPosts.length });
});

// Taxonomy & Translation Registry API (local filesystem mode)
app.use('/api/registry', express.json({ limit: '2mb' }));

function verifySameOrigin(req: Request): boolean {
  const origin = req.get('origin');
  if (!origin) return true;
  const host = req.get('x-forwarded-host') || req.get('host');
  if (!host) return false;
  try {
    const parsed = new URL(origin);
    return parsed.host === host;
  } catch {
    return false;
  }
}

function sanitizeRegistryChanges(rawChanges: unknown): RegistryChangeInput[] {
  if (!Array.isArray(rawChanges)) {
    throw new Error('Поле changes должно быть массивом');
  }
  return rawChanges.map((item) => {
    if (!item || typeof item !== 'object') {
      throw new Error('Некорректный элемент в списке изменений');
    }
    const obj = item as Record<string, unknown>;
    const relPath = typeof obj.relPath === 'string' ? obj.relPath : '';
    const expectedHash = typeof obj.expectedHash === 'string' ? obj.expectedHash : '';
    const rawPatch = (obj.patch && typeof obj.patch === 'object' ? obj.patch : {}) as Record<string, unknown>;
    const patch: RegistryChangeInput['patch'] = {};
    if ('slug' in rawPatch && rawPatch.slug !== undefined) {
      patch.slug = String(rawPatch.slug).trim();
    }
    if ('translationKey' in rawPatch && rawPatch.translationKey !== undefined) {
      patch.translationKey = String(rawPatch.translationKey).trim();
    }
    if ('categories' in rawPatch && Array.isArray(rawPatch.categories)) {
      patch.categories = rawPatch.categories.map((c) => String(c ?? '').trim()).filter(Boolean);
    }
    if ('tags' in rawPatch && Array.isArray(rawPatch.tags)) {
      patch.tags = rawPatch.tags.map((t) => String(t ?? '').trim()).filter(Boolean);
    }
    return { relPath, expectedHash, patch };
  });
}

app.get('/api/registry/posts', (_req: Request, res: Response) => {
  const posts = loadRegistryEntries();
  res.json({
    mode: 'local',
    repo: 'yurakas-netizen/rfid-blog',
    branch: 'master',
    languages: ORDERED_LANGUAGES.map((l) => ({
      code: l.code,
      shortLabel: l.shortLabel,
      label: l.label,
      urlPrefix: l.urlPrefix,
    })),
    posts,
  });
});

app.post('/api/registry/preview', (req: Request, res: Response) => {
  if (!verifySameOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Запрос отклонён (несовпадение Origin)' });
    return;
  }
  try {
    const changes = sanitizeRegistryChanges(req.body?.changes);
    const previews = previewRegistryChanges(changes);
    res.json({ ok: true, previews });
  } catch (err) {
    res.status(400).json({ ok: false, error: err instanceof Error ? err.message : String(err) });
  }
});

app.post('/api/registry/apply', (req: Request, res: Response) => {
  if (!verifySameOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Запрос отклонён (несовпадение Origin)' });
    return;
  }
  try {
    const changes = sanitizeRegistryChanges(req.body?.changes);
    const result = applyRegistryChanges(changes);
    if (result.ok) safeRefreshStaticManifests();
    res.status(result.status).json(result);
  } catch (err) {
    res.status(400).json({ ok: false, error: err instanceof Error ? err.message : String(err) });
  }
});

app.get(['/registry', '/registry/'], (_req: Request, res: Response) => {
  res.redirect('/admin/registry.html');
});

// Homepage Showcase Builder API (local filesystem mode)
app.use('/api/home-builder', express.json({ limit: '4mb' }));

app.get('/api/home-builder/state', (_req: Request, res: Response) => {
  const siteContent = loadSiteContent();
  const configs: Record<string, unknown> = {};
  const meta: Record<string, unknown> = {};

  for (const l of ORDERED_LANGUAGES) {
    const langPosts = siteContent.postsByLang[l.code] || [];
    const tax = computeTaxonomies(langPosts, siteContent.categoryStyles);
    const loaded = loadShowcaseFileForLang(l.code);
    const effectiveConfig = loaded.config || generateStarterShowcaseForLang(l.code, siteContent);

    const tkCounts = new Map<string, number>();
    for (const p of langPosts) {
      if (p.translationKey) {
        tkCounts.set(p.translationKey, (tkCounts.get(p.translationKey) || 0) + 1);
      }
    }

    configs[l.code] = effectiveConfig;
    meta[l.code] = {
      exists: loaded.exists,
      relPath: loaded.relPath,
      fileHash: loaded.fileHash,
      postCount: langPosts.length,
      categories: tax.categories.map((c) => ({ name: c.name, slug: c.slug, count: c.count })),
      tags: tax.tags.map((t) => ({ name: t.name, slug: t.slug, count: t.count })),
      translationKeys: Array.from(tkCounts.entries())
        .map(([key, count]) => ({ key, count }))
        .sort((a, b) => b.count - a.count || a.key.localeCompare(b.key)),
      posts: langPosts.map((p) => ({
        slug: p.slug,
        folder: path.basename(p.bundleDir),
        title: p.title,
        description: p.description || p.summary,
        date: p.date.toISOString(),
        image: p.image,
        imageUrl: p.imageUrl,
        categories: p.categories,
        tags: p.tags,
        translationKey: p.translationKey,
        permalink: p.permalink,
        readingTime: p.readingTime,
      })),
    };
  }

  res.json({
    mode: 'local',
    repo: 'yurakas-netizen/rfid-blog',
    branch: 'master',
    languages: ORDERED_LANGUAGES.map((l) => ({
      code: l.code,
      shortLabel: l.shortLabel,
      label: l.label,
      urlPrefix: l.urlPrefix,
    })),
    configs,
    meta,
  });
});

app.post('/api/home-builder/generate', (req: Request, res: Response) => {
  if (!verifySameOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Запрос отклонён (несовпадение Origin)' });
    return;
  }
  const siteContent = loadSiteContent();
  const target = String(req.body?.lang || 'all').trim();
  const configs: Record<string, unknown> = {};

  if (target === 'all') {
    for (const l of ORDERED_LANGUAGES) {
      configs[l.code] = generateStarterShowcaseForLang(l.code, siteContent);
    }
  } else if (isValidLang(target)) {
    configs[target] = generateStarterShowcaseForLang(target, siteContent);
  } else {
    res.status(400).json({ ok: false, error: `Неизвестный язык: ${target}` });
    return;
  }

  res.json({ ok: true, configs });
});

app.post('/api/home-builder/apply', (req: Request, res: Response) => {
  if (!verifySameOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Запрос отклонён (несовпадение Origin)' });
    return;
  }
  const rawItems = req.body?.items;
  if (!Array.isArray(rawItems)) {
    res.status(400).json({ ok: false, error: 'Поле items должно быть массивом' });
    return;
  }
  const items: ShowcaseSaveInput[] = rawItems.map((it: unknown) => {
    const obj = it && typeof it === 'object' ? (it as Record<string, unknown>) : {};
    return {
      lang: String(obj.lang || '') as LangCode,
      expectedHash: typeof obj.expectedHash === 'string' ? obj.expectedHash : '',
      config: obj.config,
    };
  });
  const result = applyShowcaseUpdates(items);
  res.status(result.status).json(result);
});

app.get(['/home-builder', '/home-builder/'], (_req: Request, res: Response) => {
  res.redirect('/admin/home-builder.html');
});

// Left Sidebar Builder API (local filesystem mode)
app.use('/api/sidebar-builder', express.json({ limit: '2mb' }));

app.get('/api/sidebar-builder/state', (_req: Request, res: Response) => {
  const sidebarState = loadSidebarState();
  res.json({
    mode: 'local',
    repo: 'yurakas-netizen/rfid-blog',
    branch: 'master',
    exists: sidebarState.exists,
    relPath: sidebarState.relPath,
    fileHash: sidebarState.fileHash,
    config: sidebarState.config,
    defaults: buildDefaultSidebarConfig(),
    siteLanguages: ORDERED_LANGUAGES.map((l) => ({
      code: l.code,
      shortLabel: l.shortLabel,
      label: l.label,
      urlPrefix: l.urlPrefix,
      defaultSubtitle: I18N[l.code].subtitle,
    })),
  });
});

app.post('/api/sidebar-builder/apply', (req: Request, res: Response) => {
  if (!verifySameOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Запрос отклонён (несовпадение Origin)' });
    return;
  }
  const result = applySidebarUpdate({
    config: req.body?.config,
    expectedHash: typeof req.body?.expectedHash === 'string' ? req.body.expectedHash : '',
  });
  res.status(result.status).json(result);
});

app.get(['/sidebar-builder', '/sidebar-builder/'], (_req: Request, res: Response) => {
  res.redirect('/admin/sidebar-builder.html');
});

// RFID-U Terminal Builder API (local filesystem mode)
app.use('/api/rfid-u-builder', express.json({ limit: '4mb' }));

app.get('/api/rfid-u-builder/state', (_req: Request, res: Response) => {
  const rfidUState = loadRfidUBuilderState();
  res.json({
    mode: 'local',
    repo: 'yurakas-netizen/rfid-blog',
    branch: 'master',
    exists: rfidUState.exists,
    relPath: rfidUState.relPath,
    fileHash: rfidUState.fileHash,
    dataset: rfidUState.dataset,
    bundleStatus: rfidUState.bundleStatus,
    siteLanguages: ORDERED_LANGUAGES.map((l) => ({
      code: l.code,
      shortLabel: l.shortLabel,
      label: l.label,
      urlPrefix: l.urlPrefix,
    })),
  });
});

app.post('/api/rfid-u-builder/apply', (req: Request, res: Response) => {
  if (!verifySameOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Запрос отклонён (несовпадение Origin)' });
    return;
  }
  const result = applyRfidUUpdate({
    dataset: req.body?.dataset,
    expectedHash: typeof req.body?.expectedHash === 'string' ? req.body.expectedHash : '',
    syncMarkdownLangs: req.body?.syncMarkdownLangs,
  });
  res.status(result.status).json(result);
});

app.get(['/rfid-u-admin', '/rfid-u-admin/'], (_req: Request, res: Response) => {
  res.redirect('/admin/rfid-u-builder.html');
});

// Analytics & Behavior Tracking Settings API (Microsoft Clarity)
app.use('/api/analytics', express.json({ limit: '512kb' }));

app.get('/api/analytics/state', (_req: Request, res: Response) => {
  const analyticsState = loadAnalyticsState();
  res.json({
    mode: 'local',
    repo: 'yurakas-netizen/rfid-blog',
    branch: 'master',
    exists: analyticsState.exists,
    relPath: analyticsState.relPath,
    fileHash: analyticsState.fileHash,
    config: analyticsState.config,
    defaults: buildDefaultAnalyticsConfig(),
  });
});

app.post('/api/analytics/apply', (req: Request, res: Response) => {
  if (!verifySameOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Запрос отклонён (несовпадение Origin)' });
    return;
  }
  const result = applyAnalyticsUpdate({
    config: req.body?.config,
    expectedHash: typeof req.body?.expectedHash === 'string' ? req.body.expectedHash : '',
  });
  res.status(result.status).json(result);
});

app.get(['/analytics-admin', '/analytics-admin/'], (_req: Request, res: Response) => {
  res.redirect('/admin/analytics.html');
});

// Workspace Patch Exporter API (build clean ZIP with relative paths for GitHub Desktop sync)
app.get(['/patch-admin', '/patch-admin/'], (_req: Request, res: Response) => {
  res.redirect('/admin/patch.html');
});

app.get('/api/patch/diff', async (_req: Request, res: Response) => {
  try {
    const diff = await scanWorkspaceDiff('yurakas-netizen/rfid-blog', 'master');
    const latestExists = fs.existsSync(LATEST_PATCH_PATH);
    const latestStat = latestExists ? fs.statSync(LATEST_PATCH_PATH) : null;
    res.json({
      ...diff,
      latestArchive: latestStat
        ? {
            exists: true,
            url: `/patch-zip/${LATEST_PATCH_FILENAME}`,
            bytes: latestStat.size,
            updatedAt: new Date(latestStat.mtimeMs).toISOString(),
          }
        : { exists: false, url: `/patch-zip/${LATEST_PATCH_FILENAME}` },
    });
  } catch (err) {
    res.status(500).json({
      ok: false,
      error: err instanceof Error ? err.message : 'Failed to scan workspace diff',
    });
  }
});

app.post('/api/patch/download', express.json({ limit: '2mb' }), (req: Request, res: Response) => {
  if (!verifySameOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Invalid origin' });
    return;
  }
  const paths = Array.isArray(req.body?.paths)
    ? req.body.paths.filter((p: unknown): p is string => typeof p === 'string')
    : [];
  if (paths.length === 0) {
    res.status(400).json({ ok: false, error: 'Не выбрано ни одного файла для архива' });
    return;
  }
  const built = buildAndSavePatchZip(paths);
  if (built.includedPaths.length === 0) {
    res.status(400).json({ ok: false, error: 'Ни один из выбранных файлов не найден на диске' });
    return;
  }
  const stamp = new Date().toISOString().slice(0, 10);
  const downloadName = `rfid-patch-${stamp}.zip`;
  res.setHeader('Content-Type', 'application/zip');
  res.setHeader('Content-Disposition', `attachment; filename="${downloadName}"`);
  res.setHeader('X-Patch-Count', String(built.includedPaths.length));
  res.setHeader('X-Patch-Path', built.outPath);
  res.send(built.zipBuffer);
});

app.get([`/patch-zip/${LATEST_PATCH_FILENAME}`, `/exports/${LATEST_PATCH_FILENAME}`], (_req: Request, res: Response) => {
  if (!fs.existsSync(LATEST_PATCH_PATH)) {
    res.status(404).send('Patch archive not generated yet. Open /admin/patch.html to build it.');
    return;
  }
  res.setHeader('Content-Type', 'application/zip');
  res.setHeader('Content-Disposition', `attachment; filename="${LATEST_PATCH_FILENAME}"`);
  res.sendFile(LATEST_PATCH_PATH);
});

// Contact / Inquiry modal preview endpoint (local/AI Studio dev preview; production uses Netlify Forms / Zoho)
app.post('/api/contact', express.json({ limit: '64kb' }), (req: Request, res: Response) => {
  if (!verifySameOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Invalid origin' });
    return;
  }
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const botField = typeof body.botField === 'string' ? body.botField.trim() : '';
  if (botField) {
    res.json({ ok: true });
    return;
  }
  const contact = typeof body.contact === 'string' ? body.contact.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (!contact || !message || contact.length > 200 || message.length > 4000) {
    res.status(400).json({ ok: false, error: 'Missing contact or message' });
    return;
  }
  res.json({ ok: true, mode: 'preview' });
});

// Multi-Language Anchor-Linked Publisher API (local filesystem mode)
app.use('/api/multilang', express.json({ limit: '25mb' }));

app.get('/api/multilang/state', (_req: Request, res: Response) => {
  res.json(loadMultilangState());
});

app.get('/api/multilang/post', (req: Request, res: Response) => {
  try {
    const relPath = String(req.query.relPath || '').trim();
    const detail = loadMultilangPostDetail(relPath);
    res.json({ ok: true, post: detail });
  } catch (err) {
    res.status(400).json({
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    });
  }
});

app.get('/api/multilang/taxonomy', (_req: Request, res: Response) => {
  res.json({ ok: true, taxonomy: loadTaxonomyDictionary() });
});

app.post('/api/multilang/taxonomy', (req: Request, res: Response) => {
  if (!verifySameOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Запрос отклонён (несовпадение Origin)' });
    return;
  }
  const result = saveTaxonomyDictionary(req.body);
  res.status(result.status).json(result);
});

app.post('/api/multilang/publish', (req: Request, res: Response) => {
  if (!verifySameOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Запрос отклонён (несовпадение Origin)' });
    return;
  }
  const result = publishMultilangBundle(req.body);
  if (result.ok) safeRefreshStaticManifests();
  res.status(result.status).json(result);
});

app.get(['/multilang', '/multilang/'], (_req: Request, res: Response) => {
  res.redirect('/admin/multilang-publisher.html');
});

// Engineering Catalog API (Admin + Uploads + Comments + Member Auth)
app.use('/api/catalog', express.json({ limit: '30mb' }));

app.get('/api/catalog/state', (_req: Request, res: Response) => {
  res.json(loadCatalogAdminState());
});

app.get('/api/catalog/item', (req: Request, res: Response) => {
  try {
    const relPath = String(req.query.relPath || '').trim();
    const detail = loadCatalogDetail(relPath);
    res.json({ ok: true, item: detail });
  } catch (err) {
    res.status(400).json({ ok: false, error: err instanceof Error ? err.message : String(err) });
  }
});

app.post('/api/catalog/save', (req: Request, res: Response) => {
  if (!verifySameOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Запрос отклонён (несовпадение Origin)' });
    return;
  }
  const result = saveMultilangCatalogBundle(req.body);
  if (result.ok) safeRefreshStaticManifests();
  res.status(result.status).json(result);
});

app.post('/api/catalog/batch-save', (req: Request, res: Response) => {
  if (!verifySameOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Запрос отклонён (несовпадение Origin)' });
    return;
  }
  const result = batchSaveCatalog(req.body);
  if (result.ok) safeRefreshStaticManifests();
  res.status(result.status).json(result);
});

app.delete('/api/catalog/item', (req: Request, res: Response) => {
  if (!verifySameOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Запрос отклонён (несовпадение Origin)' });
    return;
  }
  const relPath = String(req.query.relPath || req.body?.relPath || '').trim();
  const result = deleteCatalogItem(relPath);
  if (result.ok) safeRefreshStaticManifests();
  res.status(result.status).json(result);
});

app.post('/api/catalog/settings', (req: Request, res: Response) => {
  if (!verifySameOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Запрос отклонён (несовпадение Origin)' });
    return;
  }
  const expectedHash = typeof req.body?.expectedHash === 'string' ? req.body.expectedHash : '';
  const result = saveCatalogSettings(req.body?.settings ?? req.body, expectedHash);
  if (result.ok) safeRefreshStaticManifests();
  res.status(result.status).json(result);
});

app.post('/api/catalog/upload', (req: Request, res: Response) => {
  if (!verifySameOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Запрос отклонён (несовпадение Origin)' });
    return;
  }
  try {
    const result = saveCatalogUpload({
      folder: String(req.body?.folder || ''),
      filename: String(req.body?.filename || ''),
      base64: String(req.body?.base64 || ''),
    });
    res.json(result);
  } catch (err) {
    res.status(400).json({ ok: false, error: err instanceof Error ? err.message : String(err) });
  }
});

app.get('/api/catalog/team-code/status', (_req: Request, res: Response) => {
  res.json({ ok: true, configured: isTeamAuthConfigured(), envManaged: Boolean(process.env.CATALOG_TEAM_CODE?.trim()) });
});

app.post('/api/catalog/team-code/set', (req: Request, res: Response) => {
  if (!verifySameOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Запрос отклонён (несовпадение Origin)' });
    return;
  }
  const result = setTeamAccessCode(String(req.body?.code || ''));
  res.status(result.ok ? 200 : 400).json(result);
});

app.get('/api/catalog/comments', (req: Request, res: Response) => {
  try {
    const key = String(req.query.key || '').trim();
    const isMember = verifyMemberAuthHeader(req.get('authorization'));
    const data = getCommentsForPublic(key, isMember);
    res.json({ ok: true, ...data, isMember });
  } catch (err) {
    res.status(400).json({ ok: false, error: err instanceof Error ? err.message : String(err) });
  }
});

app.post('/api/catalog/comments/auth', (req: Request, res: Response) => {
  if (!verifySameOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Запрос отклонён (несовпадение Origin)' });
    return;
  }
  const code = String(req.body?.code || '');
  if (!isTeamAuthConfigured()) {
    res.status(400).json({ ok: false, error: 'Код доступа команды ещё не настроен в админке' });
    return;
  }
  if (!verifyTeamCode(code)) {
    res.status(401).json({ ok: false, error: 'Неверный код доступа команды' });
    return;
  }
  const token = issueMemberToken();
  res.json({ ok: true, token });
});

app.post('/api/catalog/comments', (req: Request, res: Response) => {
  if (!verifySameOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Запрос отклонён (несовпадение Origin)' });
    return;
  }
  try {
    const isMember = verifyMemberAuthHeader(req.get('authorization'));
    const result = addCatalogComment({
      translationKey: String(req.body?.key || ''),
      lang: String(req.body?.lang || 'uk'),
      author: String(req.body?.author || ''),
      role: String(req.body?.role || ''),
      body: String(req.body?.body || ''),
      isMember,
    });
    res.status(result.status).json(result);
  } catch (err) {
    res.status(400).json({ ok: false, error: err instanceof Error ? err.message : String(err) });
  }
});

app.delete('/api/catalog/comments', (req: Request, res: Response) => {
  if (!verifySameOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Запрос отклонён (несовпадение Origin)' });
    return;
  }
  try {
    const key = String(req.query.key || req.body?.key || '').trim();
    const id = String(req.query.id || req.body?.id || '').trim();
    const result = deleteCatalogComment(key, id);
    res.status(result.status).json(result);
  } catch (err) {
    res.status(400).json({ ok: false, error: err instanceof Error ? err.message : String(err) });
  }
});

app.get(['/catalog-admin', '/catalog-admin/'], (_req: Request, res: Response) => {
  res.redirect('/admin/catalog.html');
});

// Serve page bundle assets at permalink/:filename
function handleBundleAsset(req: Request, res: Response, next: NextFunction) {
  const siteContent = loadSiteContent();
  const rawSlug = decodeURIComponent(String(req.params.slug || ''));
  const rawFile = path.basename(decodeURIComponent(String(req.params.filename || '')));
  const reqLang = req.params.lang ? String(req.params.lang) : SITE_CONFIG.defaultLanguage;
  if (!isValidLang(reqLang)) {
    next();
    return;
  }

  const post = siteContent.postsByLang[reqLang]?.find((p) => p.slug === rawSlug);
  if (!post) {
    next();
    return;
  }

  const assetPath = path.join(post.bundleDir, rawFile);
  if (!fs.existsSync(assetPath) || !fs.statSync(assetPath).isFile()) {
    res.status(404).send('Asset not found');
    return;
  }
  res.sendFile(assetPath);
}

app.get('/p/:slug/:filename', handleBundleAsset);
app.get('/:lang/p/:slug/:filename', handleBundleAsset);

function handleCatalogBundleAsset(req: Request, res: Response, next: NextFunction) {
  const { itemsByLang } = loadAllCatalogItems();
  const rawSlug = decodeURIComponent(String(req.params.slug || ''));
  const rawFile = path.basename(decodeURIComponent(String(req.params.filename || '')));
  const reqLang = req.params.lang ? String(req.params.lang) : SITE_CONFIG.defaultLanguage;
  if (!isValidLang(reqLang)) {
    next();
    return;
  }
  const item = itemsByLang[reqLang]?.find((it) => it.slug === rawSlug);
  if (!item) {
    next();
    return;
  }
  const assetPath = path.resolve(item.bundleDir, rawFile);
  if (!assetPath.startsWith(item.bundleDir + path.sep) || !fs.existsSync(assetPath) || !fs.statSync(assetPath).isFile()) {
    res.status(404).send('Asset not found');
    return;
  }
  res.sendFile(assetPath);
}

app.get('/catalog/:slug/:filename', handleCatalogBundleAsset);
app.get('/:lang/catalog/:slug/:filename', handleCatalogBundleAsset);

// JSON search index (strictly per-language)
app.get(['/search/index.json', '/:lang/search/index.json'], (req: Request, res: Response, next: NextFunction) => {
  const reqLang = req.params.lang ? String(req.params.lang) : undefined;
  if (reqLang && !isValidLang(reqLang)) {
    next();
    return;
  }
  const siteContent = loadSiteContent();
  const lang: LangCode = reqLang && isValidLang(reqLang) ? reqLang : SITE_CONFIG.defaultLanguage;
  const { posts } = getPostsForLanguageView(siteContent, lang);
  const keyword = String(req.query.keyword ?? '').trim().toLowerCase();

  const filtered = keyword
    ? posts.filter(
        (p) =>
          p.title.toLowerCase().includes(keyword) ||
          p.description.toLowerCase().includes(keyword) ||
          p.plainText.toLowerCase().includes(keyword) ||
          p.tags.some((t) => t.toLowerCase().includes(keyword)) ||
          p.categories.some((c) => c.toLowerCase().includes(keyword))
      )
    : posts;

  res.json(
    filtered.map((p) => ({
      title: p.title,
      date: p.date.toISOString(),
      permalink: p.permalink,
      content: p.summary,
      image: p.imageUrl,
    }))
  );
});

// Archives
app.get(['/archives', '/archives/', '/:lang/archives', '/:lang/archives/'], async (req: Request, res: Response, next: NextFunction) => {
  const reqLang = req.params.lang ? String(req.params.lang) : undefined;
  if (reqLang && !isValidLang(reqLang)) {
    next();
    return;
  }
  const siteContent = loadSiteContent();
  const lang: LangCode = reqLang && isValidLang(reqLang) ? reqLang : SITE_CONFIG.defaultLanguage;
  const pageMeta = siteContent.pagesByLang[lang]?.archives;

  await renderView(res, siteContent, 'archives', lang, {
    activeNav: 'archives',
    sectionTitle: pageMeta?.title || I18N[lang].archives,
    pageTitle: `${pageMeta?.title || I18N[lang].archives} — ${LANGUAGES[lang].title}`,
  });
});

// Search
app.get(['/search', '/search/', '/:lang/search', '/:lang/search/'], async (req: Request, res: Response, next: NextFunction) => {
  const reqLang = req.params.lang ? String(req.params.lang) : undefined;
  if (reqLang && !isValidLang(reqLang)) {
    next();
    return;
  }
  const siteContent = loadSiteContent();
  const lang: LangCode = reqLang && isValidLang(reqLang) ? reqLang : SITE_CONFIG.defaultLanguage;
  const keyword = String(req.query.keyword ?? '').trim();
  const q = keyword.toLowerCase();
  const { posts } = getPostsForLanguageView(siteContent, lang);

  const results = q
    ? posts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.plainText.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q)) ||
          p.categories.some((c) => c.toLowerCase().includes(q))
      )
    : posts;

  const pageMeta = siteContent.pagesByLang[lang]?.search;

  await renderView(res, siteContent, 'search', lang, {
    activeNav: 'search',
    sectionTitle: pageMeta?.title || I18N[lang].search,
    pageTitle: `${pageMeta?.title || I18N[lang].search} — ${LANGUAGES[lang].title}`,
    keyword,
    searchQuery: keyword,
    results,
  });
});

// Links
app.get(['/links', '/links/', '/:lang/links', '/:lang/links/'], async (req: Request, res: Response, next: NextFunction) => {
  const reqLang = req.params.lang ? String(req.params.lang) : undefined;
  if (reqLang && !isValidLang(reqLang)) {
    next();
    return;
  }
  const siteContent = loadSiteContent();
  const lang: LangCode = reqLang && isValidLang(reqLang) ? reqLang : SITE_CONFIG.defaultLanguage;
  const page = siteContent.pagesByLang[lang]?.links ?? null;

  await renderView(res, siteContent, 'links', lang, {
    activeNav: 'links',
    pageTitle: `${page?.title || I18N[lang].links} — ${LANGUAGES[lang].title}`,
    page,
  });
});

function getIntegratorsUiStrings(lang: LangCode) {
  const map: Record<string, {
    heading: string;
    lead: string;
    statEntities: string;
    statProducts: string;
    statArticles: string;
    statLangs: string;
    endpointsTitle: string;
    endpointsLead: string;
    epLlms: string;
    epLlmsFull: string;
    epJsonl: string;
    epJson: string;
    epWellKnown: string;
    epSitemap: string;
    snippetsTitle: string;
    explorerTitle: string;
    allLangs: string;
    allKinds: string;
    kindProduct: string;
    kindArticle: string;
    searchPlaceholder: string;
    emptyText: string;
  }> = {
    uk: {
      heading: 'Машиночитні специфікації та граф знань',
      lead: 'Відкриті структуровані фіди обладнання UHF RFID, PDF-даташитів та інженерних оглядів для системних інтеграторів, ERP/PIM-імпорту та AI/RAG-агентів.',
      statEntities: 'Індексованих сторінок',
      statProducts: 'Моделей обладнання та ПЗ',
      statArticles: 'Інженерних статей і кейсів',
      statLangs: 'Активних мовних гілок',
      endpointsTitle: 'Публічні машиночитні ендпоінти',
      endpointsLead: 'Усі фіди оновлюються автоматично та доступні з відкритим CORS.',
      epLlms: 'Компактний структурований путівник для LLM, Perplexity та AI-пошуку.',
      epLlmsFull: 'Повні багатомовні паспорти обладнання, характеристик та статей у Markdown.',
      epJsonl: 'Потоковий JSONL-індекс (один рядок — одна сутність) з фільтрами ?lang= та ?kind=.',
      epJson: 'Повний JSON-граф знань із перехресними зв’язками та метаданими документації.',
      epWellKnown: 'Стандартний well-known маршрут виявлення для автономних краулерів.',
      epSitemap: 'Багатомовна XML-карта сайту з hreflang-кластерами та зображеннями.',
      snippetsTitle: 'Приклади інтеграції (curl / Python)',
      explorerTitle: 'Візуальний огляд каталогу та бази знань',
      allLangs: 'Усі мови',
      allKinds: 'Усі типи',
      kindProduct: 'Обладнання та ПЗ',
      kindArticle: 'Статті та гайди',
      searchPlaceholder: 'Фільтр за моделлю, SKU, брендом або темою...',
      emptyText: 'За вибраними параметрами записів не знайдено.',
    },
    ru: {
      heading: 'Машиночитаемые спецификации и граф знаний',
      lead: 'Открытые структурированные фиды оборудования UHF RFID, PDF-даташитов и инженерных обзоров для системных интеграторов, ERP/PIM-импорта и AI/RAG-агентов.',
      statEntities: 'Индексированных страниц',
      statProducts: 'Моделей оборудования и ПО',
      statArticles: 'Инженерных статей и кейсов',
      statLangs: 'Активных языковых веток',
      endpointsTitle: 'Публичные машиночитаемые эндпоинты',
      endpointsLead: 'Все фиды обновляются автоматически и доступны с открытым CORS.',
      epLlms: 'Компактный структурированный путеводитель для LLM, Perplexity и AI-поиска.',
      epLlmsFull: 'Полные мультиязычные паспорта оборудования, характеристик и статей в Markdown.',
      epJsonl: 'Потоковый JSONL-индекс (одна строка — одна сущность) с фильтрами ?lang= и ?kind=.',
      epJson: 'Полный JSON-граф знаний с перекрёстными связями и метаданными документации.',
      epWellKnown: 'Стандартный well-known маршрут обнаружения для внешних краулеров.',
      epSitemap: 'Мультиязычная XML-карта сайта с hreflang-кластерами и изображениями.',
      snippetsTitle: 'Примеры интеграции (curl / Python)',
      explorerTitle: 'Визуальный обзор каталога и базы знаний',
      allLangs: 'Все языки',
      allKinds: 'Все типы',
      kindProduct: 'Оборудование и ПО',
      kindArticle: 'Статьи и гайды',
      searchPlaceholder: 'Фильтр по модели, SKU, бренду или теме...',
      emptyText: 'По выбранным параметрам записей не найдено.',
    },
    en: {
      heading: 'Machine-Readable Specs & Knowledge Graph',
      lead: 'Open structured feeds of UHF RFID hardware passports, verified PDF datasheets, and engineering guides for system integrators, ERP/PIM sync, and AI/RAG pipelines.',
      statEntities: 'Indexed Pages',
      statProducts: 'Hardware & Software Items',
      statArticles: 'Engineering Guides & Cases',
      statLangs: 'Active Languages',
      endpointsTitle: 'Public Machine-Readable Endpoints',
      endpointsLead: 'All feeds stay synchronized with the catalog and are served with open CORS.',
      epLlms: 'Concise structured directory for LLM search engines and RAG discovery.',
      epLlmsFull: 'Complete multilingual equipment passports and engineering summaries in Markdown.',
      epJsonl: 'Streaming line-per-entity JSONL feed supporting ?lang= and ?kind= filters.',
      epJson: 'Complete JSON knowledge graph with typed properties and PDF metadata.',
      epWellKnown: 'Standardized well-known discovery alias for automated crawlers.',
      epSitemap: 'Multilingual XML Sitemap with hreflang clusters and product imagery.',
      snippetsTitle: 'Integration Snippets (curl / Python)',
      explorerTitle: 'Visual Knowledge & Datasheet Explorer',
      allLangs: 'All languages',
      allKinds: 'All entity types',
      kindProduct: 'Equipment & Software',
      kindArticle: 'Guides & Articles',
      searchPlaceholder: 'Filter by model, SKU, brand, or topic...',
      emptyText: 'No matching entries found for this filter.',
    },
  };
  return map[lang] || map.en;
}

// Public Integrators & Machine-Readable Knowledge Graph Explorer
app.get(
  ['/integrators', '/integrators/', '/:lang/integrators', '/:lang/integrators/', '/ai-manifest', '/ai-manifest/', '/:lang/ai-manifest', '/:lang/ai-manifest/'],
  async (req: Request, res: Response, next: NextFunction) => {
    const reqLang = req.params.lang ? String(req.params.lang) : undefined;
    if (reqLang && !isValidLang(reqLang)) {
      next();
      return;
    }
    const siteContent = loadSiteContent();
    const lang: LangCode = reqLang && isValidLang(reqLang) ? reqLang : SITE_CONFIG.defaultLanguage;
    const manifest = buildSiteManifest({ includeDrafts: false });
    const ui = getIntegratorsUiStrings(lang);

    const activeLangList = manifest.audit.coreLangs.map((code) => ({
      code,
      label: LANGUAGES[code].label,
      count: manifest.stats.byLang[code] || 0,
    }));

    const publicEntities = manifest.entities.map((e) => ({
      kind: e.kind,
      entityType: e.entityType,
      lang: e.lang,
      url: e.url,
      title: e.title,
      summary: e.summary,
      sku: e.sku || '',
      manufacturer: e.manufacturer || '',
      docs: (e.documents || [])
        .filter((d) => d.existsOnDisk)
        .map((d) => ({
          docType: d.docType,
          file: d.file,
          size: d.size || '',
        })),
    }));

    const defaultExplorerLang = manifest.stats.byLang[lang] ? lang : 'all';

    await renderView(res, siteContent, 'integrators', lang, {
      activeNav: '',
      pageTitle: `${ui.heading} — ${LANGUAGES[lang].title}`,
      pageDescription: ui.lead,
      ui,
      stats: {
        totalEntities: manifest.stats.totalEntities,
        products: manifest.stats.products,
        articles: manifest.stats.articles,
        activeLangs: manifest.audit.coreLangs.length,
      },
      activeLangList,
      defaultExplorerLang,
      publicEntitiesJson: JSON.stringify(publicEntities).replace(/</g, '\\u003c'),
    });
  }
);

// Flagship Anchor Product Showcase: RFID-U (multilingual)
app.get(['/rfid-u', '/rfid-u/', '/:lang/rfid-u', '/:lang/rfid-u/'], async (req: Request, res: Response, next: NextFunction) => {
  const reqLang = req.params.lang ? String(req.params.lang) : undefined;
  if (reqLang && !isValidLang(reqLang)) {
    next();
    return;
  }
  const lang: LangCode = reqLang && isValidLang(reqLang) ? reqLang : SITE_CONFIG.defaultLanguage;
  const dataset = loadRfidUDataset();
  if (!isSupportedRfidULang(lang, dataset)) {
    res.redirect(302, '/en/rfid-u/');
    return;
  }

  const supportedLangs = getSupportedRfidULangs(dataset);
  const customSidebarLangUrls: Partial<Record<LangCode, string>> = {};
  const customHreflangAlternates: Array<{ lang: string; href: string }> = [];
  for (const lc of supportedLangs) {
    const relPath = lc === SITE_CONFIG.defaultLanguage ? '/rfid-u/' : `/${lc}/rfid-u/`;
    customSidebarLangUrls[lc] = relPath;
    customHreflangAlternates.push({ lang: lc, href: toAbsoluteSiteUrl(relPath) });
  }
  customHreflangAlternates.push({ lang: 'x-default', href: toAbsoluteSiteUrl('/en/rfid-u/') });

  const siteContent = loadSiteContent();
  const data = getRfidUPageData(lang);
  const rfidUDemoJson = JSON.stringify({
    appUrl: data.appUrl,
    screenTabs: data.copy.screenTabs,
    uiDemo: data.copy.uiDemo,
  }).replace(/</g, '\\u003c');

  await renderView(res, siteContent, 'rfid-u', lang, {
    activeNav: 'rfid-u',
    bodyClass: 'rfid-u-page',
    hideRightSidebar: true,
    extraCss: ['/css/rfid-u.css'],
    pageTitle: data.copy.metaTitle,
    pageDescription: data.copy.metaDescription,
    appUrl: data.appUrl,
    rfidU: data.copy,
    rfidUDemoJson,
    customSidebarLangUrls,
    customHreflangAlternates,
  });
});

// Categories filter
app.get(['/categories/:slug', '/categories/:slug/', '/:lang/categories/:slug', '/:lang/categories/:slug/'], async (req: Request, res: Response, next: NextFunction) => {
  const reqLang = req.params.lang ? String(req.params.lang) : undefined;
  if (reqLang && !isValidLang(reqLang)) {
    next();
    return;
  }
  const siteContent = loadSiteContent();
  const lang: LangCode = reqLang && isValidLang(reqLang) ? reqLang : SITE_CONFIG.defaultLanguage;
  const targetSlug = decodeURIComponent(String(req.params.slug || '')).toLowerCase();
  const { posts } = getPostsForLanguageView(siteContent, lang);

  const matching = posts.filter((p) =>
    p.categories.some((c) => slugify(c) === targetSlug || c.toLowerCase() === targetSlug)
  );
  const label =
    matching[0]?.categories.find((c) => slugify(c) === targetSlug || c.toLowerCase() === targetSlug) ||
    targetSlug;

  await renderView(res, siteContent, 'index', lang, {
    activeNav: 'home',
    pageTitle: `${I18N[lang].categories}: ${label} — ${LANGUAGES[lang].title}`,
    filterHeading: `${I18N[lang].categories}: ${label}`,
    posts: matching,
    isFallback: false,
    currentPage: 1,
    totalPages: 1,
    basePath: `${LANGUAGES[lang].urlPrefix}/categories/${encodeURIComponent(targetSlug)}/`,
  });
});

// Tags filter
app.get(['/tags/:slug', '/tags/:slug/', '/:lang/tags/:slug', '/:lang/tags/:slug/'], async (req: Request, res: Response, next: NextFunction) => {
  const reqLang = req.params.lang ? String(req.params.lang) : undefined;
  if (reqLang && !isValidLang(reqLang)) {
    next();
    return;
  }
  const siteContent = loadSiteContent();
  const lang: LangCode = reqLang && isValidLang(reqLang) ? reqLang : SITE_CONFIG.defaultLanguage;
  const targetSlug = decodeURIComponent(String(req.params.slug || '')).toLowerCase();
  const { posts } = getPostsForLanguageView(siteContent, lang);

  const matching = posts.filter((p) =>
    p.tags.some((t) => slugify(t) === targetSlug || t.toLowerCase() === targetSlug)
  );
  const label =
    matching[0]?.tags.find((t) => slugify(t) === targetSlug || t.toLowerCase() === targetSlug) ||
    targetSlug;

  await renderView(res, siteContent, 'index', lang, {
    activeNav: 'home',
    pageTitle: `#${label} — ${LANGUAGES[lang].title}`,
    filterHeading: `#${label}`,
    posts: matching,
    isFallback: false,
    currentPage: 1,
    totalPages: 1,
    basePath: `${LANGUAGES[lang].urlPrefix}/tags/${encodeURIComponent(targetSlug)}/`,
  });
});

// Article page (strictly matched by language)
app.get(
  ['/p/:slug', '/p/:slug/', '/:lang/p/:slug', '/:lang/p/:slug/', '/:lang/posts/:slug', '/:lang/posts/:slug/'],
  async (req: Request, res: Response, next: NextFunction) => {
    const reqLang = req.params.lang ? String(req.params.lang) : SITE_CONFIG.defaultLanguage;
    if (!isValidLang(reqLang)) {
      next();
      return;
    }
    const siteContent = loadSiteContent();
    const rawSlug = decodeURIComponent(String(req.params.slug || ''));
    const post: PostItem | undefined = siteContent.postsByLang[reqLang]?.find(
      (p) => p.slug === rawSlug
    );

    if (!post) {
      await renderView(res, siteContent, '404', reqLang, { pageTitle: I18N[reqLang].pageNotFound }, 404);
      return;
    }

    const relatedPosts = getRelatedPosts(post, siteContent.postsByLang[post.lang], 3);
    const translatedPosts = getTranslatedPosts(post, siteContent.allPosts);
    const articleSources = selectArticleSources(post);
    const sourcesUi = getSourcesUiStrings(post.lang);
    await renderView(res, siteContent, 'article', post.lang, {
      activeNav: 'home',
      isArticle: true,
      pageTitle: `${post.title} — ${LANGUAGES[post.lang].title}`,
      pageDescription: post.description || post.summary,
      post,
      toc: post.toc,
      relatedPosts,
      translatedPosts,
      articleSources,
      sourcesUi,
      languagesMap: LANGUAGES,
    });
  }
);

// Engineering Catalog Index
app.get(['/catalog', '/catalog/', '/:lang/catalog', '/:lang/catalog/'], async (req: Request, res: Response, next: NextFunction) => {
  const reqLang = req.params.lang ? String(req.params.lang) : undefined;
  if (reqLang && !isValidLang(reqLang)) {
    next();
    return;
  }
  const siteContent = loadSiteContent();
  const lang: LangCode = reqLang && isValidLang(reqLang) ? reqLang : SITE_CONFIG.defaultLanguage;
  const catalogUi = getCatalogUiStrings(lang);
  const { allItems, itemsByLang } = loadAllCatalogItems();
  const settings = loadCatalogSettings().settings;
  const rawItems = itemsByLang[lang] || [];

  const catalogCards = rawItems.map((it) => {
    const showPrice = computeEffectiveShowPrice(it, settings);
    return {
      ...it,
      effectiveShowPrice: showPrice,
      formattedPrice: showPrice ? formatCatalogPrice(it.price, it.currency || settings.defaultCurrency, it.priceUnit) : '',
    };
  });

  // Available catalog languages summary if current branch has 0 items
  const availableCatalogLangs = ORDERED_LANGUAGES
    .filter((l) => (itemsByLang[l.code] || []).length > 0)
    .map((l) => ({
      code: l.code,
      shortLabel: l.shortLabel,
      label: l.label,
      url: `${l.urlPrefix}/catalog/`,
      count: itemsByLang[l.code].length,
    }));

  const fallbackAllCards = rawItems.length === 0
    ? allItems.filter((it) => it.lang === 'en' || it.lang === 'uk').slice(0, 6).map((it) => {
        const showPrice = computeEffectiveShowPrice(it, settings);
        return {
          ...it,
          effectiveShowPrice: showPrice,
          formattedPrice: showPrice ? formatCatalogPrice(it.price, it.currency || settings.defaultCurrency, it.priceUnit) : '',
        };
      })
    : [];

  const sectionUrlPath = req.path.endsWith('/') ? req.path : `${req.path}/`;
  await renderView(res, siteContent, 'catalog-list', lang, {
    activeNav: 'catalog',
    pageTitle: `${catalogUi.sectionTitle} — ${LANGUAGES[lang].title}`,
    pageDescription: catalogUi.sectionSubtitle,
    catalogUi,
    catalogCards,
    catalogList: {
      sectionTitle: catalogUi.sectionTitle,
      sectionUrlPath,
      items: catalogCards,
    },
    availableCatalogLangs,
    fallbackAllCards,
    settings,
  });
});

// Engineering Catalog Item Detail
app.get(['/catalog/:slug', '/catalog/:slug/', '/:lang/catalog/:slug', '/:lang/catalog/:slug/'], async (req: Request, res: Response, next: NextFunction) => {
  const reqLang = req.params.lang ? String(req.params.lang) : SITE_CONFIG.defaultLanguage;
  if (!isValidLang(reqLang)) {
    next();
    return;
  }
  const siteContent = loadSiteContent();
  const rawSlug = decodeURIComponent(String(req.params.slug || ''));
  const { allItems, itemsByLang } = loadAllCatalogItems();
  const settings = loadCatalogSettings().settings;
  const item = itemsByLang[reqLang]?.find((it) => it.slug === rawSlug);

  if (!item) {
    await renderView(res, siteContent, '404', reqLang, { pageTitle: I18N[reqLang].pageNotFound }, 404);
    return;
  }

  const resolved = resolveCatalogItemForRender(item, allItems, siteContent, settings);
  const catalogUi = getCatalogUiStrings(item.lang);

  await renderView(res, siteContent, 'catalog-item', item.lang, {
    activeNav: 'catalog',
    isArticle: true,
    pageTitle: `${item.title} — ${LANGUAGES[item.lang].title}`,
    pageDescription: item.description || item.summary,
    catalogUi,
    resolved,
    toc: item.toc,
    languagesMap: LANGUAGES,
  });
});

// Homepage and language homepages + pagination
async function handleHome(res: Response, lang: LangCode, pageNum: number) {
  const siteContent = loadSiteContent();
  const { posts: allPosts, isFallback } = getPostsForLanguageView(siteContent, lang);
  const pageSize = Math.max(1, SITE_CONFIG.pagerSize);
  const totalPages = Math.max(1, Math.ceil(allPosts.length / pageSize));
  const currentPage = Math.min(Math.max(1, pageNum), totalPages);
  const start = (currentPage - 1) * pageSize;
  const posts = allPosts.slice(start, start + pageSize);
  const prefix = LANGUAGES[lang].urlPrefix;
  const showcase = currentPage === 1 ? resolveShowcaseForLang(lang, siteContent) : null;
  const showcaseEmptyCopy = currentPage === 1 ? getShowcaseEmptyCopy(lang) : null;

  await renderView(res, siteContent, 'index', lang, {
    activeNav: 'home',
    isHome: true,
    pageTitle: `${LANGUAGES[lang].title} — ${I18N[lang].subtitle}`,
    pageDescription: I18N[lang].subtitle,
    posts,
    showcase,
    showcaseEmptyCopy,
    isFallback,
    currentPage,
    totalPages,
    basePath: prefix ? `${prefix}/` : '/',
  });
}

app.get('/', async (_req: Request, res: Response) => {
  await handleHome(res, SITE_CONFIG.defaultLanguage, 1);
});

app.get('/page/:num/', async (req: Request, res: Response) => {
  await handleHome(res, SITE_CONFIG.defaultLanguage, Number(req.params.num) || 1);
});

app.get(['/:lang', '/:lang/'], async (req: Request, res: Response, next: NextFunction) => {
  const rawLang = String(req.params.lang || '');
  if (!isValidLang(rawLang)) {
    next();
    return;
  }
  await handleHome(res, rawLang, 1);
});

app.get(['/:lang/page/:num', '/:lang/page/:num/'], async (req: Request, res: Response, next: NextFunction) => {
  const rawLang = String(req.params.lang || '');
  if (!isValidLang(rawLang)) {
    next();
    return;
  }
  await handleHome(res, rawLang, Number(req.params.num) || 1);
});

// 404 fallback
app.use(async (_req: Request, res: Response) => {
  const siteContent = loadSiteContent();
  const lang = SITE_CONFIG.defaultLanguage;
  await renderView(res, siteContent, '404', lang, { pageTitle: I18N[lang].pageNotFound }, 404);
});

app.listen(PORT, HOST, () => {
  safeRefreshStaticManifests();
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
