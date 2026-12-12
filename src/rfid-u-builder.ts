import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { isValidLang, ORDERED_LANGUAGES, type LangCode } from './config.js';
import type { RfidUDataset, RfidULangData } from './rfid-u-data.js';

const ROOT_DIR = process.cwd();
const DATA_RFID_U_REL = 'data/rfid_u.json';
const DATA_RFID_U_PATH = path.join(ROOT_DIR, DATA_RFID_U_REL);
const CONTENT_DIR = path.join(ROOT_DIR, 'content');

const REQUIRED_TAB_IDS = ['hub', 'audits', 'tamper', 'radar', 'sync', 'bridge'] as const;

function sha256(content: string): string {
  return crypto.createHash('sha256').update(content, 'utf-8').digest('hex');
}

function cleanStr(val: unknown, maxLen = 2000, fallback = ''): string {
  if (typeof val !== 'string') return fallback;
  const trimmed = val.trim();
  return trimmed ? trimmed.slice(0, maxLen) : fallback;
}

function cleanSafeHttpUrl(val: unknown, fallback: string): string {
  if (typeof val !== 'string') return fallback;
  const trimmed = val.trim().slice(0, 500);
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return fallback;
}

function yamlEscapeDoubleQuoted(val: string): string {
  return String(val || '')
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\r?\n/g, ' ')
    .trim();
}

function readExistingDataset(): {
  exists: boolean;
  fileHash: string;
  dataset: RfidUDataset;
} {
  if (!fs.existsSync(DATA_RFID_U_PATH)) {
    return {
      exists: false,
      fileHash: '',
      dataset: {
        appUrl: 'https://rfid-u.netlify.app/',
        version: '1.5',
        bridgeVersion: '1.0-RC',
        langs: {},
      },
    };
  }
  const raw = fs.readFileSync(DATA_RFID_U_PATH, 'utf-8');
  return {
    exists: true,
    fileHash: sha256(raw),
    dataset: JSON.parse(raw) as RfidUDataset,
  };
}

function normalizeLangEntry(
  rawEntry: unknown,
  fallbackEntry: RfidULangData
): RfidULangData {
  const src =
    rawEntry && typeof rawEntry === 'object' && !Array.isArray(rawEntry)
      ? (rawEntry as Record<string, unknown>)
      : {};
  const fb = fallbackEntry;

  const rawHeroStats = Array.isArray(src.heroStats) ? src.heroStats : fb.heroStats;
  const heroStats = fb.heroStats.map((def, idx) => {
    const it = rawHeroStats[idx] as Record<string, unknown> | undefined;
    return {
      val: cleanStr(it?.val, 40, def.val),
      label: cleanStr(it?.label, 120, def.label),
    };
  });

  const rawTabs = Array.isArray(src.screenTabs) ? src.screenTabs : [];
  const tabsById = new Map<string, string>();
  for (const t of rawTabs) {
    if (t && typeof t === 'object') {
      const rec = t as Record<string, unknown>;
      const id = cleanStr(rec.id, 32);
      const label = cleanStr(rec.label, 80);
      if (id && label) tabsById.set(id, label);
    }
  }
  const screenTabs = REQUIRED_TAB_IDS.map((id, idx) => ({
    id,
    label: tabsById.get(id) || fb.screenTabs[idx]?.label || id,
  }));

  const rawDemo =
    src.uiDemo && typeof src.uiDemo === 'object' && !Array.isArray(src.uiDemo)
      ? (src.uiDemo as Record<string, unknown>)
      : {};
  const fbDemo = fb.uiDemo;

  const rawKpis = Array.isArray(rawDemo.hubKpis) ? rawDemo.hubKpis : fbDemo.hubKpis;
  const hubKpis = fbDemo.hubKpis.map((def, idx) => {
    const it = rawKpis[idx] as Record<string, unknown> | undefined;
    return {
      k: cleanStr(it?.k, 80, def.k),
      v: cleanStr(it?.v, 40, def.v),
      sub: cleanStr(it?.sub, 120, def.sub),
    };
  });

  const rawStates = Array.isArray(rawDemo.auditStates) ? rawDemo.auditStates : [];
  const stateLabelByCode = new Map<string, { label?: string; count?: string }>();
  for (const s of rawStates) {
    if (s && typeof s === 'object') {
      const rec = s as Record<string, unknown>;
      const code = cleanStr(rec.code, 32);
      if (code) {
        stateLabelByCode.set(code, {
          label: cleanStr(rec.label, 60),
          count: cleanStr(rec.count, 20),
        });
      }
    }
  }
  const auditStates = fbDemo.auditStates.map((def) => {
    const ov = stateLabelByCode.get(def.code);
    return {
      code: def.code,
      label: ov?.label || def.label,
      count: ov?.count || def.count,
      tone: def.tone,
    };
  });

  const rawRows = Array.isArray(rawDemo.auditRows) ? rawDemo.auditRows : fbDemo.auditRows;
  const auditRows = fbDemo.auditRows.map((def, idx) => {
    const it = rawRows[idx] as Record<string, unknown> | undefined;
    return {
      name: cleanStr(it?.name, 140, def.name),
      epc: cleanStr(it?.epc, 60, def.epc),
      room: cleanStr(it?.room, 80, def.room),
      state: def.state,
      rssi: cleanStr(it?.rssi, 32, def.rssi),
      tamper: cleanStr(it?.tamper, 40, def.tamper),
    };
  });

  const rawPillars = Array.isArray(src.pillars) ? src.pillars : fb.pillars;
  const pillars = fb.pillars.map((def, idx) => {
    const it = rawPillars[idx] as Record<string, unknown> | undefined;
    return {
      kicker: cleanStr(it?.kicker, 100, def.kicker),
      title: cleanStr(it?.title, 180, def.title),
      text: cleanStr(it?.text, 800, def.text),
    };
  });

  const rawModules = Array.isArray(src.modules) ? src.modules : fb.modules;
  const modules = fb.modules.map((def, idx) => {
    const it = rawModules[idx] as Record<string, unknown> | undefined;
    return {
      num: cleanStr(it?.num, 10, def.num),
      name: cleanStr(it?.name, 120, def.name),
      desc: cleanStr(it?.desc, 500, def.desc),
    };
  });

  const rawSpecs = Array.isArray(src.bridgeSpecs) ? src.bridgeSpecs : fb.bridgeSpecs;
  const bridgeSpecs = fb.bridgeSpecs.map((def, idx) => {
    const it = rawSpecs[idx] as Record<string, unknown> | undefined;
    return {
      k: cleanStr(it?.k, 100, def.k),
      v: cleanStr(it?.v, 240, def.v),
    };
  });

  const rawHeaders = Array.isArray(src.wsHeaders) ? src.wsHeaders : fb.wsHeaders;
  const wsHeaders: [string, string, string] = [
    cleanStr(rawHeaders[0], 80, fb.wsHeaders[0]),
    cleanStr(rawHeaders[1], 80, fb.wsHeaders[1]),
    cleanStr(rawHeaders[2], 120, fb.wsHeaders[2]),
  ];

  const rawWsRows = Array.isArray(src.wsRows) ? src.wsRows : fb.wsRows;
  const wsRows = fb.wsRows.map((def, idx) => {
    const it = rawWsRows[idx] as Record<string, unknown> | undefined;
    return {
      cmd: cleanStr(it?.cmd, 120, def.cmd),
      dir: cleanStr(it?.dir, 60, def.dir),
      desc: cleanStr(it?.desc, 400, def.desc),
    };
  });

  const rawSteps = Array.isArray(src.deploySteps) ? src.deploySteps : fb.deploySteps;
  const deploySteps = fb.deploySteps.map((def, idx) => {
    const it = rawSteps[idx] as Record<string, unknown> | undefined;
    return {
      step: cleanStr(it?.step, 10, def.step),
      title: cleanStr(it?.title, 140, def.title),
      text: cleanStr(it?.text, 500, def.text),
    };
  });

  return {
    metaTitle: cleanStr(src.metaTitle, 220, fb.metaTitle),
    metaDescription: cleanStr(src.metaDescription, 600, fb.metaDescription),
    eyebrow: cleanStr(src.eyebrow, 160, fb.eyebrow),
    title: cleanStr(src.title, 220, fb.title),
    lead: cleanStr(src.lead, 800, fb.lead),
    ctaPrimary: cleanStr(src.ctaPrimary, 100, fb.ctaPrimary),
    ctaSecondary: cleanStr(src.ctaSecondary, 100, fb.ctaSecondary),
    ctaInquiry: cleanStr(src.ctaInquiry, 100, fb.ctaInquiry),
    heroStats,
    stageTitle: cleanStr(src.stageTitle, 180, fb.stageTitle),
    stageSubtitle: cleanStr(src.stageSubtitle, 400, fb.stageSubtitle),
    modeInteractive: cleanStr(src.modeInteractive, 80, fb.modeInteractive),
    modeLive: cleanStr(src.modeLive, 100, fb.modeLive),
    deviceDesktop: cleanStr(src.deviceDesktop, 80, fb.deviceDesktop),
    deviceTablet: cleanStr(src.deviceTablet, 80, fb.deviceTablet),
    devicePhone: cleanStr(src.devicePhone, 80, fb.devicePhone),
    themeLabel: cleanStr(src.themeLabel, 60, fb.themeLabel),
    liveNotice: cleanStr(src.liveNotice, 600, fb.liveNotice),
    openExternal: cleanStr(src.openExternal, 80, fb.openExternal),
    screenTabs,
    uiDemo: {
      brandSub: cleanStr(rawDemo.brandSub, 100, fbDemo.brandSub),
      wsConnected: cleanStr(rawDemo.wsConnected, 120, fbDemo.wsConnected),
      offlineReady: cleanStr(rawDemo.offlineReady, 80, fbDemo.offlineReady),
      tenantBadge: cleanStr(rawDemo.tenantBadge, 100, fbDemo.tenantBadge),
      shiftPin: cleanStr(rawDemo.shiftPin, 80, fbDemo.shiftPin),
      simulateScan: cleanStr(rawDemo.simulateScan, 100, fbDemo.simulateScan),
      triggerHint: cleanStr(rawDemo.triggerHint, 220, fbDemo.triggerHint),
      hubTitle: cleanStr(rawDemo.hubTitle, 140, fbDemo.hubTitle),
      hubKpis,
      auditsTitle: cleanStr(rawDemo.auditsTitle, 140, fbDemo.auditsTitle),
      auditStates,
      auditRows,
      tamperTitle: cleanStr(rawDemo.tamperTitle, 180, fbDemo.tamperTitle),
      tamperWord: cleanStr(rawDemo.tamperWord, 80, fbDemo.tamperWord),
      tamperLoopClosed: cleanStr(rawDemo.tamperLoopClosed, 120, fbDemo.tamperLoopClosed),
      tamperLoopBroken: cleanStr(rawDemo.tamperLoopBroken, 120, fbDemo.tamperLoopBroken),
      tamperToggle: cleanStr(rawDemo.tamperToggle, 120, fbDemo.tamperToggle),
      radarTitle: cleanStr(rawDemo.radarTitle, 180, fbDemo.radarTitle),
      radarTarget: cleanStr(rawDemo.radarTarget, 160, fbDemo.radarTarget),
      radarPulse: cleanStr(rawDemo.radarPulse, 120, fbDemo.radarPulse),
      syncTitle: cleanStr(rawDemo.syncTitle, 180, fbDemo.syncTitle),
      syncCol1: cleanStr(rawDemo.syncCol1, 80, fbDemo.syncCol1),
      syncCol2: cleanStr(rawDemo.syncCol2, 80, fbDemo.syncCol2),
      syncCol3: cleanStr(rawDemo.syncCol3, 80, fbDemo.syncCol3),
      syncCol4: cleanStr(rawDemo.syncCol4, 80, fbDemo.syncCol4),
      bridgeTitle: cleanStr(rawDemo.bridgeTitle, 160, fbDemo.bridgeTitle),
      bridgePkg: cleanStr(rawDemo.bridgePkg, 120, fbDemo.bridgePkg),
      bridgePower: cleanStr(rawDemo.bridgePower, 120, fbDemo.bridgePower),
    },
    pillarsTitle: cleanStr(src.pillarsTitle, 180, fb.pillarsTitle),
    pillarsLead: cleanStr(src.pillarsLead, 600, fb.pillarsLead),
    pillars,
    modulesTitle: cleanStr(src.modulesTitle, 180, fb.modulesTitle),
    modulesLead: cleanStr(src.modulesLead, 500, fb.modulesLead),
    modules,
    bridgeSectionTitle: cleanStr(src.bridgeSectionTitle, 200, fb.bridgeSectionTitle),
    bridgeSectionLead: cleanStr(src.bridgeSectionLead, 600, fb.bridgeSectionLead),
    bridgeSpecs,
    wsTitle: cleanStr(src.wsTitle, 180, fb.wsTitle),
    wsHeaders,
    wsRows,
    deployTitle: cleanStr(src.deployTitle, 180, fb.deployTitle),
    deploySteps,
    ctaBannerTitle: cleanStr(src.ctaBannerTitle, 240, fb.ctaBannerTitle),
    ctaBannerText: cleanStr(src.ctaBannerText, 600, fb.ctaBannerText),
    ctaBannerMail: cleanStr(src.ctaBannerMail, 100, fb.ctaBannerMail),
    ctaBannerTg: cleanStr(src.ctaBannerTg, 100, fb.ctaBannerTg),
  };
}

export function loadRfidUBuilderState(): {
  exists: boolean;
  relPath: string;
  fileHash: string;
  dataset: RfidUDataset;
  bundleStatus: Record<string, { exists: boolean; relPath: string }>;
} {
  const { exists, fileHash, dataset } = readExistingDataset();
  const bundleStatus: Record<string, { exists: boolean; relPath: string }> = {};
  for (const l of ORDERED_LANGUAGES) {
    const relPath = `content/${l.code}/page/rfid-u/index.md`;
    const fullPath = path.resolve(CONTENT_DIR, l.code, 'page', 'rfid-u', 'index.md');
    bundleStatus[l.code] = {
      exists: fullPath.startsWith(CONTENT_DIR + path.sep) && fs.existsSync(fullPath),
      relPath,
    };
  }
  return {
    exists,
    relPath: DATA_RFID_U_REL,
    fileHash,
    dataset,
    bundleStatus,
  };
}

export function applyRfidUUpdate(input: {
  dataset: unknown;
  expectedHash?: string;
  syncMarkdownLangs?: unknown;
}): {
  ok: boolean;
  status: number;
  error?: string;
  relPath?: string;
  fileHash?: string;
  dataset?: RfidUDataset;
  syncedBundles?: string[];
} {
  const current = readExistingDataset();

  if (
    input.expectedHash !== undefined &&
    input.expectedHash !== '' &&
    input.expectedHash !== current.fileHash
  ) {
    return {
      ok: false,
      status: 409,
      error: `Конфликт версии файла ${DATA_RFID_U_REL}. Перезагрузите редактор.`,
    };
  }

  const raw =
    input.dataset && typeof input.dataset === 'object' && !Array.isArray(input.dataset)
      ? (input.dataset as Record<string, unknown>)
      : null;

  if (!raw || !raw.langs || typeof raw.langs !== 'object' || Array.isArray(raw.langs)) {
    return {
      ok: false,
      status: 400,
      error: 'Некорректная структура данных: отсутствует объект langs.',
    };
  }

  const rawLangs = raw.langs as Record<string, unknown>;
  const existingEn = current.dataset.langs.en || Object.values(current.dataset.langs)[0];
  if (!existingEn) {
    return {
      ok: false,
      status: 500,
      error: 'Не найден базовый шаблон языка в data/rfid_u.json.',
    };
  }

  const nextLangs: Partial<Record<LangCode, RfidULangData>> = {};
  const existingOrder = Object.keys(current.dataset.langs || {});
  const orderedCodes = Array.from(
    new Set([
      ...existingOrder,
      ...ORDERED_LANGUAGES.map((l) => l.code),
    ])
  );

  for (const code of orderedCodes) {
    if (!isValidLang(code)) continue;
    const incoming = rawLangs[code];
    const existing = current.dataset.langs[code];
    if (incoming !== undefined) {
      nextLangs[code] = normalizeLangEntry(incoming, existing || existingEn);
    } else if (existing) {
      nextLangs[code] = existing;
    }
  }

  const nextDataset: RfidUDataset = {
    appUrl: cleanSafeHttpUrl(raw.appUrl, current.dataset.appUrl || 'https://rfid-u.netlify.app/'),
    version: cleanStr(raw.version, 24, current.dataset.version || '1.5'),
    bridgeVersion: cleanStr(raw.bridgeVersion, 32, current.dataset.bridgeVersion || '1.0-RC'),
    langs: nextLangs,
  };

  fs.mkdirSync(path.dirname(DATA_RFID_U_PATH), { recursive: true });
  const nextContent = JSON.stringify(nextDataset, null, 2) + '\n';
  const nextHash = sha256(nextContent);
  const tmpPath = `${DATA_RFID_U_PATH}.tmp-${process.pid}-${Date.now()}`;
  fs.writeFileSync(tmpPath, nextContent, 'utf-8');
  fs.renameSync(tmpPath, DATA_RFID_U_PATH);

  const syncedBundles: string[] = [];
  const syncList = Array.isArray(input.syncMarkdownLangs) ? input.syncMarkdownLangs : [];
  for (const rawLang of syncList) {
    const code = typeof rawLang === 'string' ? rawLang.trim().toLowerCase() : '';
    if (!isValidLang(code)) continue;
    const entry = nextDataset.langs[code];
    if (!entry) continue;

    const mdPath = path.resolve(CONTENT_DIR, code, 'page', 'rfid-u', 'index.md');
    if (!mdPath.startsWith(CONTENT_DIR + path.sep)) continue;

    fs.mkdirSync(path.dirname(mdPath), { recursive: true });
    const mdContent =
      `---\n` +
      `title: "${yamlEscapeDoubleQuoted(entry.metaTitle)}"\n` +
      `description: "${yamlEscapeDoubleQuoted(entry.metaDescription)}"\n` +
      `slug: "rfid-u"\n` +
      `layout: "rfid-u"\n` +
      `translationKey: "rfid-u-platform"\n` +
      `---\n`;
    const mdTmp = `${mdPath}.tmp-${process.pid}-${Date.now()}`;
    fs.writeFileSync(mdTmp, mdContent, 'utf-8');
    fs.renameSync(mdTmp, mdPath);
    syncedBundles.push(`content/${code}/page/rfid-u/index.md`);
  }

  return {
    ok: true,
    status: 200,
    relPath: DATA_RFID_U_REL,
    fileHash: nextHash,
    dataset: nextDataset,
    syncedBundles,
  };
}
