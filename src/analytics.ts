import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT_DIR = process.cwd();
export const DATA_ANALYTICS_REL = 'data/analytics.json';
const DATA_ANALYTICS_PATH = path.join(ROOT_DIR, DATA_ANALYTICS_REL);

const CLARITY_ID_RE = /^[a-z0-9]{6,20}$/;

export interface AnalyticsEventsConfig {
  pageContextTags: boolean;
  datasheetDownloads: boolean;
  messengerAndInquiryClicks: boolean;
  catalogFiltersAndSearch: boolean;
  scrollDepthAndEngagement: boolean;
}

export interface AnalyticsConfig {
  version: 1;
  provider: 'clarity';
  clarityEnabled: boolean;
  clarityProjectId: string;
  trackLocalhost: boolean;
  trackAdminPages: boolean;
  respectDoNotTrack: boolean;
  events: AnalyticsEventsConfig;
}

export interface AnalyticsStateResult {
  exists: boolean;
  relPath: string;
  fileHash: string;
  config: AnalyticsConfig;
  defaults: AnalyticsConfig;
}

function sha256(val: string): string {
  return crypto.createHash('sha256').update(val, 'utf-8').digest('hex');
}

export function buildDefaultAnalyticsConfig(): AnalyticsConfig {
  return {
    version: 1,
    provider: 'clarity',
    clarityEnabled: false,
    clarityProjectId: '',
    trackLocalhost: false,
    trackAdminPages: false,
    respectDoNotTrack: false,
    events: {
      pageContextTags: true,
      datasheetDownloads: true,
      messengerAndInquiryClicks: true,
      catalogFiltersAndSearch: true,
      scrollDepthAndEngagement: true,
    },
  };
}

export function normalizeAnalyticsConfig(raw: unknown): { config: AnalyticsConfig; error?: string } {
  const defaults = buildDefaultAnalyticsConfig();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { config: defaults };
  }
  const obj = raw as Record<string, unknown>;
  const rawId = typeof obj.clarityProjectId === 'string' ? obj.clarityProjectId.trim().toLowerCase() : '';
  if (rawId && !CLARITY_ID_RE.test(rawId)) {
    return {
      config: defaults,
      error: 'Clarity Project ID должен содержать только латинские буквы и цифры (6–20 символов, например k9x4m2p1ab).',
    };
  }

  const clarityEnabled = Boolean(obj.clarityEnabled) && Boolean(rawId);
  const rawEvents =
    obj.events && typeof obj.events === 'object' && !Array.isArray(obj.events)
      ? (obj.events as Record<string, unknown>)
      : {};

  const config: AnalyticsConfig = {
    version: 1,
    provider: 'clarity',
    clarityEnabled,
    clarityProjectId: rawId,
    trackLocalhost: Boolean(obj.trackLocalhost),
    trackAdminPages: Boolean(obj.trackAdminPages),
    respectDoNotTrack: Boolean(obj.respectDoNotTrack),
    events: {
      pageContextTags:
        rawEvents.pageContextTags !== undefined ? Boolean(rawEvents.pageContextTags) : defaults.events.pageContextTags,
      datasheetDownloads:
        rawEvents.datasheetDownloads !== undefined
          ? Boolean(rawEvents.datasheetDownloads)
          : defaults.events.datasheetDownloads,
      messengerAndInquiryClicks:
        rawEvents.messengerAndInquiryClicks !== undefined
          ? Boolean(rawEvents.messengerAndInquiryClicks)
          : defaults.events.messengerAndInquiryClicks,
      catalogFiltersAndSearch:
        rawEvents.catalogFiltersAndSearch !== undefined
          ? Boolean(rawEvents.catalogFiltersAndSearch)
          : defaults.events.catalogFiltersAndSearch,
      scrollDepthAndEngagement:
        rawEvents.scrollDepthAndEngagement !== undefined
          ? Boolean(rawEvents.scrollDepthAndEngagement)
          : defaults.events.scrollDepthAndEngagement,
    },
  };

  return { config };
}

export function loadAnalyticsState(): AnalyticsStateResult {
  const defaults = buildDefaultAnalyticsConfig();
  if (!fs.existsSync(DATA_ANALYTICS_PATH)) {
    return {
      exists: false,
      relPath: DATA_ANALYTICS_REL,
      fileHash: '',
      config: defaults,
      defaults,
    };
  }

  try {
    const raw = fs.readFileSync(DATA_ANALYTICS_PATH, 'utf-8');
    const parsed = JSON.parse(raw);
    const { config } = normalizeAnalyticsConfig(parsed);
    return {
      exists: true,
      relPath: DATA_ANALYTICS_REL,
      fileHash: sha256(raw),
      config,
      defaults,
    };
  } catch {
    return {
      exists: false,
      relPath: DATA_ANALYTICS_REL,
      fileHash: '',
      config: defaults,
      defaults,
    };
  }
}

export function applyAnalyticsUpdate(input: { config: unknown; expectedHash?: string }): {
  ok: boolean;
  status: number;
  error?: string;
  fileHash?: string;
  config?: AnalyticsConfig;
} {
  const current = loadAnalyticsState();
  if (input.expectedHash && current.fileHash && input.expectedHash !== current.fileHash) {
    return {
      ok: false,
      status: 409,
      error: 'Файл data/analytics.json был изменён извне. Обновите страницу перед сохранением.',
    };
  }

  const { config, error } = normalizeAnalyticsConfig(input.config);
  if (error) {
    return { ok: false, status: 400, error };
  }

  fs.mkdirSync(path.dirname(DATA_ANALYTICS_PATH), { recursive: true });
  const json = JSON.stringify(config, null, 2) + '\n';
  const tmpPath = `${DATA_ANALYTICS_PATH}.tmp-${process.pid}-${Date.now()}`;
  fs.writeFileSync(tmpPath, json, 'utf-8');
  fs.renameSync(tmpPath, DATA_ANALYTICS_PATH);

  return {
    ok: true,
    status: 200,
    fileHash: sha256(json),
    config,
  };
}
