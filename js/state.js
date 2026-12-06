/**
 * State & Persistence Engine untuk Iluminator KKD 3 (FKUI OSCE Radiology Simulator)
 * Menyimpan progres belajar kasus, bookmark, skor latihan Triage, riwayat simulasi OSCE,
 * preferensi tema ruang baca (dark/light), dan konfigurasi endpoint AI Penguji di localStorage.
 */

const STORAGE_KEY = 'iluminator_kkd3_state_v1';

export const DEFAULT_LLM_CONFIG = Object.freeze({
  baseUrl: 'https://api.tokenfactory.us-north1.nebius.com/v1',
  apiKey: '',
  model: 'zai-org/GLM-5.4'
});

export const AVAILABLE_NEBIUS_MODELS = Object.freeze([
  { id: 'zai-org/GLM-5.4', label: 'GLM-5.4 (Rekomendasi Utama - Cepat & Akurat)' },
  { id: 'moonshotai/Kimi-K3.1-Pro', label: 'Kimi-K3.1-Pro (Analisis Mendalam)' },
  { id: 'deepseek-ai/DeepSeek-V4.1-Flash-1017', label: 'DeepSeek-V4.1-Flash (Respons Kilat)' },
  { id: 'MiniMaxAI/MiniMax-M3.1-Flash', label: 'MiniMax-M3.1-Flash (Cadangan Ringan)' }
]);

const MAX_HISTORY_ITEMS = 100;
const listeners = new Set();

function createEmptyProgress() {
  return {
    studiedCases: [],
    studiedTimestamps: {},
    bookmarks: [],
    triageByCase: {},
    triageAttempts: [],
    osceByCase: {},
    osceAttempts: []
  };
}

function createDefaultRawState() {
  return {
    version: 1,
    theme: 'dark',
    ...createEmptyProgress(),
    llmConfig: { ...DEFAULT_LLM_CONFIG }
  };
}

function safeReadStorage() {
  if (typeof localStorage === 'undefined') {
    return null;
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

function safeWriteStorage(rawState) {
  if (typeof localStorage === 'undefined') {
    return;
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rawState));
  } catch {
    // Abaikan bila mode privat penuh atau kuota localStorage terlampaui
  }
}

function normalizeLoadedState(loaded) {
  const base = createDefaultRawState();
  if (!loaded || typeof loaded !== 'object') {
    return base;
  }

  const theme = loaded.theme === 'light' ? 'light' : 'dark';
  const studiedCases = Array.isArray(loaded.studiedCases)
    ? Array.from(new Set(loaded.studiedCases.filter((x) => typeof x === 'string' && x.length > 0)))
    : [];
  const studiedTimestamps = loaded.studiedTimestamps && typeof loaded.studiedTimestamps === 'object'
    ? { ...loaded.studiedTimestamps }
    : {};
  const bookmarks = Array.isArray(loaded.bookmarks)
    ? Array.from(new Set(loaded.bookmarks.filter((x) => typeof x === 'string' && x.length > 0)))
    : [];
  const triageByCase = loaded.triageByCase && typeof loaded.triageByCase === 'object'
    ? { ...loaded.triageByCase }
    : {};
  const triageAttempts = Array.isArray(loaded.triageAttempts)
    ? loaded.triageAttempts.slice(0, MAX_HISTORY_ITEMS)
    : [];
  const osceByCase = loaded.osceByCase && typeof loaded.osceByCase === 'object'
    ? { ...loaded.osceByCase }
    : {};
  const osceAttempts = Array.isArray(loaded.osceAttempts)
    ? loaded.osceAttempts.slice(0, MAX_HISTORY_ITEMS)
    : [];

  const rawLlm = loaded.llmConfig && typeof loaded.llmConfig === 'object' ? loaded.llmConfig : {};
  const llmConfig = {
    baseUrl: typeof rawLlm.baseUrl === 'string' && rawLlm.baseUrl.trim()
      ? rawLlm.baseUrl.trim().replace(/\/+$/, '')
      : DEFAULT_LLM_CONFIG.baseUrl,
    apiKey: typeof rawLlm.apiKey === 'string' && rawLlm.apiKey.trim()
      ? rawLlm.apiKey.trim()
      : DEFAULT_LLM_CONFIG.apiKey,
    model: typeof rawLlm.model === 'string' && rawLlm.model.trim()
      ? rawLlm.model.trim()
      : DEFAULT_LLM_CONFIG.model
  };

  return {
    version: 1,
    theme,
    studiedCases,
    studiedTimestamps,
    bookmarks,
    triageByCase,
    triageAttempts,
    osceByCase,
    osceAttempts,
    llmConfig
  };
}

let internalState = normalizeLoadedState(safeReadStorage());

function bootstrapKeyFromLocationHash() {
  if (typeof window === 'undefined' || !window.location || !window.location.hash) {
    return;
  }
  const rawHash = window.location.hash;
  const qIdx = rawHash.indexOf('?');
  if (qIdx === -1) {
    return;
  }
  const routePart = rawHash.slice(0, qIdx);
  const params = new URLSearchParams(rawHash.slice(qIdx + 1));
  const incomingKey = params.get('apikey');
  if (!incomingKey || !incomingKey.trim()) {
    return;
  }
  internalState = {
    ...internalState,
    llmConfig: {
      ...internalState.llmConfig,
      apiKey: incomingKey.trim()
    }
  };
  safeWriteStorage(internalState);
  params.delete('apikey');
  const remaining = params.toString();
  const cleanHash = remaining ? `${routePart}?${remaining}` : (routePart || '#kasus');
  try {
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${cleanHash}`);
  } catch {
    // Abaikan bila history API dibatasi
  }
}

bootstrapKeyFromLocationHash();

function applyThemeToDocument(theme) {
  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.dataset.theme = theme;
  }
}

applyThemeToDocument(internalState.theme);

function buildCaseProgressMap(raw) {
  const allCaseIds = new Set([
    ...raw.studiedCases,
    ...raw.bookmarks,
    ...Object.keys(raw.triageByCase),
    ...Object.keys(raw.osceByCase)
  ]);

  const map = {};
  for (const caseId of allCaseIds) {
    const triage = raw.triageByCase[caseId] || null;
    const osce = raw.osceByCase[caseId] || null;
    map[caseId] = {
      caseId,
      studied: raw.studiedCases.includes(caseId),
      studiedAt: raw.studiedTimestamps[caseId] || null,
      bookmarked: raw.bookmarks.includes(caseId),
      triageBestScore: triage ? triage.bestScore : null,
      triageLastScore: triage ? triage.lastScore : null,
      triageAttemptsCount: triage ? triage.attemptsCount : 0,
      osceBestPercentage: osce ? osce.bestPercentage : null,
      osceBestPoints: osce ? osce.bestPoints : null,
      osceMaxPoints: osce ? osce.maxPoints : 26,
      oscePassed: osce ? Boolean(osce.passed) : false,
      osceAttemptsCount: osce ? osce.attemptsCount : 0
    };
  }
  return map;
}

function buildSnapshot() {
  const studiedCases = [...internalState.studiedCases];
  const bookmarks = [...internalState.bookmarks];
  const triageAttempts = internalState.triageAttempts.map((item) => ({ ...item }));
  const osceAttempts = internalState.osceAttempts.map((item) => ({ ...item }));
  const triageByCase = {};
  for (const [k, v] of Object.entries(internalState.triageByCase)) {
    triageByCase[k] = { ...v };
  }
  const osceByCase = {};
  for (const [k, v] of Object.entries(internalState.osceByCase)) {
    osceByCase[k] = { ...v };
  }

  return {
    version: internalState.version,
    theme: internalState.theme,
    studiedCases,
    studiedTimestamps: { ...internalState.studiedTimestamps },
    bookmarks,
    bookmarkedCases: bookmarks,
    triageByCase,
    triageScores: triageByCase,
    triageAttempts,
    triageHistory: triageAttempts,
    osceByCase,
    osceScores: osceByCase,
    osceAttempts,
    osceHistory: osceAttempts,
    caseProgress: buildCaseProgressMap(internalState),
    llmConfig: { ...internalState.llmConfig }
  };
}

function commitAndNotify() {
  safeWriteStorage(internalState);
  const snapshot = buildSnapshot();
  for (const listener of listeners) {
    try {
      listener(snapshot);
    } catch {
      // Jangan biarkan error satu subscriber menghentikan subscriber lain
    }
  }
  return snapshot;
}

export function getState() {
  return buildSnapshot();
}

export function setTheme(theme) {
  const normalized = theme === 'light' ? 'light' : 'dark';
  internalState.theme = normalized;
  applyThemeToDocument(normalized);
  return commitAndNotify();
}

export function markCaseStudied(caseId) {
  if (typeof caseId !== 'string' || !caseId.trim()) {
    return getState();
  }
  const id = caseId.trim();
  if (!internalState.studiedCases.includes(id)) {
    internalState.studiedCases.push(id);
  }
  internalState.studiedTimestamps[id] = new Date().toISOString();
  return commitAndNotify();
}

export function toggleBookmark(caseId) {
  if (typeof caseId !== 'string' || !caseId.trim()) {
    return false;
  }
  const id = caseId.trim();
  const idx = internalState.bookmarks.indexOf(id);
  let isNowBookmarked = false;
  if (idx >= 0) {
    internalState.bookmarks.splice(idx, 1);
    isNowBookmarked = false;
  } else {
    internalState.bookmarks.push(id);
    isNowBookmarked = true;
  }
  commitAndNotify();
  return isNowBookmarked;
}

export function saveTriageAttempt({
  caseId,
  mode = '3-bucket',
  score = 0,
  criticalTrapsHit = 0,
  timestamp = null
} = {}) {
  if (typeof caseId !== 'string' || !caseId.trim()) {
    return getState();
  }
  const id = caseId.trim();
  const numericScore = Math.max(0, Math.min(100, Math.round(Number(score) || 0)));
  const trapCount = Array.isArray(criticalTrapsHit)
    ? criticalTrapsHit.length
    : typeof criticalTrapsHit === 'boolean'
      ? (criticalTrapsHit ? 1 : 0)
      : Math.max(0, Number(criticalTrapsHit) || 0);
  const ts = timestamp || new Date().toISOString();

  const attemptRecord = {
    attemptId: `triage_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    caseId: id,
    mode: String(mode || '3-bucket'),
    score: numericScore,
    criticalTrapsHit: Array.isArray(criticalTrapsHit) ? [...criticalTrapsHit] : trapCount,
    criticalTrapCount: trapCount,
    timestamp: ts
  };

  internalState.triageAttempts.unshift(attemptRecord);
  if (internalState.triageAttempts.length > MAX_HISTORY_ITEMS) {
    internalState.triageAttempts.length = MAX_HISTORY_ITEMS;
  }

  const prev = internalState.triageByCase[id];
  const prevBest = prev && typeof prev.bestScore === 'number' ? prev.bestScore : -1;
  const prevCount = prev && typeof prev.attemptsCount === 'number' ? prev.attemptsCount : 0;

  internalState.triageByCase[id] = {
    caseId: id,
    bestScore: Math.max(prevBest, numericScore),
    lastScore: numericScore,
    lastMode: String(mode || '3-bucket'),
    criticalTrapsHit: trapCount,
    attemptsCount: prevCount + 1,
    timestamp: ts
  };

  return commitAndNotify();
}

export function saveOsceAttempt({
  caseId,
  totalPoints,
  weightedTotal,
  maxPoints,
  maxWeightedTotal,
  percentage,
  passed,
  globalRating = null,
  stageScores = [],
  mode = 'belajar',
  durationSec = 0,
  usedAi = false,
  timestamp = null
} = {}) {
  if (typeof caseId !== 'string' || !caseId.trim()) {
    return getState();
  }
  const id = caseId.trim();
  const resolvedPoints = Number.isFinite(Number(totalPoints))
    ? Number(totalPoints)
    : (Number(weightedTotal) || 0);
  const resolvedMax = Number.isFinite(Number(maxPoints)) && Number(maxPoints) > 0
    ? Number(maxPoints)
    : (Number(maxWeightedTotal) || 26);
  const resolvedPct = Number.isFinite(Number(percentage))
    ? Math.max(0, Math.min(100, Math.round(Number(percentage))))
    : Math.max(0, Math.min(100, Math.round((resolvedPoints / resolvedMax) * 100)));
  const resolvedPassed = typeof passed === 'boolean' ? passed : resolvedPct >= 70;
  const resolvedRating = globalRating || (
    resolvedPct >= 85 && resolvedPassed
      ? 'Superior'
      : resolvedPassed
        ? 'Lulus'
        : resolvedPct >= 55
          ? 'Borderline'
          : 'Tidak Lulus'
  );
  const ts = timestamp || new Date().toISOString();

  const attemptRecord = {
    attemptId: `osce_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    caseId: id,
    totalPoints: resolvedPoints,
    weightedTotal: resolvedPoints,
    maxPoints: resolvedMax,
    maxWeightedTotal: resolvedMax,
    percentage: resolvedPct,
    passed: resolvedPassed,
    globalRating: resolvedRating,
    stageScores: Array.isArray(stageScores) ? stageScores : [],
    mode: String(mode || 'belajar'),
    durationSec: Math.max(0, Math.round(Number(durationSec) || 0)),
    usedAi: Boolean(usedAi),
    timestamp: ts
  };

  internalState.osceAttempts.unshift(attemptRecord);
  if (internalState.osceAttempts.length > MAX_HISTORY_ITEMS) {
    internalState.osceAttempts.length = MAX_HISTORY_ITEMS;
  }

  const prev = internalState.osceByCase[id];
  const prevBestPct = prev && typeof prev.bestPercentage === 'number' ? prev.bestPercentage : -1;
  const prevBestPts = prev && typeof prev.bestPoints === 'number' ? prev.bestPoints : -1;
  const prevCount = prev && typeof prev.attemptsCount === 'number' ? prev.attemptsCount : 0;

  internalState.osceByCase[id] = {
    caseId: id,
    bestPoints: Math.max(prevBestPts, resolvedPoints),
    maxPoints: resolvedMax,
    bestPercentage: Math.max(prevBestPct, resolvedPct),
    lastPoints: resolvedPoints,
    lastPercentage: resolvedPct,
    passed: Boolean((prev && prev.passed) || resolvedPassed),
    lastGlobalRating: resolvedRating,
    lastMode: String(mode || 'belajar'),
    usedAi: Boolean(usedAi),
    attemptsCount: prevCount + 1,
    timestamp: ts
  };

  return commitAndNotify();
}

export function getLlmConfig() {
  return { ...internalState.llmConfig };
}

export function saveLlmConfig({ baseUrl, apiKey, model } = {}) {
  internalState.llmConfig = {
    baseUrl: typeof baseUrl === 'string' && baseUrl.trim()
      ? baseUrl.trim().replace(/\/+$/, '')
      : DEFAULT_LLM_CONFIG.baseUrl,
    apiKey: typeof apiKey === 'string' && apiKey.trim()
      ? apiKey.trim()
      : DEFAULT_LLM_CONFIG.apiKey,
    model: typeof model === 'string' && model.trim()
      ? model.trim()
      : DEFAULT_LLM_CONFIG.model
  };
  commitAndNotify();
  return getLlmConfig();
}

export function resetProgress() {
  const preservedTheme = internalState.theme;
  const preservedLlm = { ...internalState.llmConfig };
  internalState = {
    version: 1,
    theme: preservedTheme,
    ...createEmptyProgress(),
    llmConfig: preservedLlm
  };
  return commitAndNotify();
}

export function onStateChange(listener) {
  if (typeof listener !== 'function') {
    return () => {};
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function isCaseStudied(caseId) {
  return internalState.studiedCases.includes(caseId);
}

export function isBookmarked(caseId) {
  return internalState.bookmarks.includes(caseId);
}
