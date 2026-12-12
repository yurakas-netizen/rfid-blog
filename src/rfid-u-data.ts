import fs from 'node:fs';
import path from 'node:path';
import { isValidLang, ORDERED_LANGUAGES, type LangCode } from './config.js';

export type RfidULang = LangCode;

export interface RfidULangData {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  ctaPrimary: string;
  ctaSecondary: string;
  ctaInquiry: string;
  heroStats: Array<{ val: string; label: string }>;
  stageTitle: string;
  stageSubtitle: string;
  modeInteractive: string;
  modeLive: string;
  deviceDesktop: string;
  deviceTablet: string;
  devicePhone: string;
  themeLabel: string;
  liveNotice: string;
  openExternal: string;
  screenTabs: Array<{ id: string; label: string }>;
  uiDemo: {
    brandSub: string;
    wsConnected: string;
    offlineReady: string;
    tenantBadge: string;
    shiftPin: string;
    simulateScan: string;
    triggerHint: string;
    hubTitle: string;
    hubKpis: Array<{ k: string; v: string; sub: string }>;
    auditsTitle: string;
    auditStates: Array<{ code: string; label: string; count: string; tone: string }>;
    auditRows: Array<{
      name: string;
      epc: string;
      room: string;
      state: string;
      rssi: string;
      tamper: string;
    }>;
    tamperTitle: string;
    tamperWord: string;
    tamperLoopClosed: string;
    tamperLoopBroken: string;
    tamperToggle: string;
    radarTitle: string;
    radarTarget: string;
    radarPulse: string;
    syncTitle: string;
    syncCol1: string;
    syncCol2: string;
    syncCol3: string;
    syncCol4: string;
    bridgeTitle: string;
    bridgePkg: string;
    bridgePower: string;
  };
  pillarsTitle: string;
  pillarsLead: string;
  pillars: Array<{ kicker: string; title: string; text: string }>;
  modulesTitle: string;
  modulesLead: string;
  modules: Array<{ num: string; name: string; desc: string }>;
  bridgeSectionTitle: string;
  bridgeSectionLead: string;
  bridgeSpecs: Array<{ k: string; v: string }>;
  wsTitle: string;
  wsHeaders: [string, string, string];
  wsRows: Array<{ cmd: string; dir: string; desc: string }>;
  deployTitle: string;
  deploySteps: Array<{ step: string; title: string; text: string }>;
  ctaBannerTitle: string;
  ctaBannerText: string;
  ctaBannerMail: string;
  ctaBannerTg: string;
}

export interface RfidUDataset {
  appUrl: string;
  version: string;
  bridgeVersion: string;
  langs: Partial<Record<RfidULang, RfidULangData>>;
}

const DATA_PATH = path.join(process.cwd(), 'data', 'rfid_u.json');

export function loadRfidUDataset(): RfidUDataset {
  const raw = fs.readFileSync(DATA_PATH, 'utf-8');
  return JSON.parse(raw) as RfidUDataset;
}

export function getSupportedRfidULangs(dataset?: RfidUDataset): RfidULang[] {
  const ds = dataset || loadRfidUDataset();
  const langsMap = ds.langs || {};
  return ORDERED_LANGUAGES.map((l) => l.code).filter((code) => Boolean(langsMap[code]));
}

export function isSupportedRfidULang(lang: string, dataset?: RfidUDataset): lang is RfidULang {
  if (!isValidLang(lang)) return false;
  const ds = dataset || loadRfidUDataset();
  return Boolean(ds.langs && ds.langs[lang]);
}

export function getRfidUPageData(lang: string): {
  appUrl: string;
  version: string;
  bridgeVersion: string;
  lang: RfidULang;
  copy: RfidULangData;
} {
  const dataset = loadRfidUDataset();
  const resolvedLang: RfidULang = isSupportedRfidULang(lang, dataset) ? lang : 'en';
  const copy = dataset.langs[resolvedLang] || dataset.langs.en || Object.values(dataset.langs)[0];
  return {
    appUrl: dataset.appUrl,
    version: dataset.version,
    bridgeVersion: dataset.bridgeVersion,
    lang: resolvedLang,
    copy: copy!,
  };
}
