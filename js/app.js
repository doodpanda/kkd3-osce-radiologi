import { CASES } from './data/cases.js';
import { KKD3_MODULES } from './data/kkd3-modules.js';
import {
  getState,
  setTheme,
  getLlmConfig,
  saveLlmConfig,
  resetProgress,
  onStateChange,
  DEFAULT_LLM_CONFIG
} from './state.js';
import { renderCaseStudyView } from './views/case-study-view.js';
import { renderTriageView } from './views/triage-view.js';
import { renderOsceSimView } from './views/osce-sim-view.js';
import { renderGuideView } from './views/guide-view.js';

const DEFAULT_NEBIUS_CONFIG = DEFAULT_LLM_CONFIG;

const ROUTE_META = {
  kasus: {
    docTitle: 'Bank Kasus & Cara Baca | Iluminator KKD 3 FKUI',
    h1: 'Bank Kasus & Cara Baca Terpandu Radiologi FKUI',
    subtitle:
      'Pelajari 26 foto polos asli secara sistematis (PIRA/PRIMA, Rule of Twos, 11 item Toraks, 6 item Tulang, dan pengayaan BNO).',
    mount: (el, params, nav) =>
      renderCaseStudyView(el, { initialCaseId: params.caseId || null, navigate: nav })
  },
  triage: {
    docTitle: 'Latihan Item Pelaporan (Triage 4 Lapis) | Iluminator KKD 3 FKUI',
    h1: 'Latihan Pemilihan Item Pelaporan (Triage 4 Lapis)',
    subtitle:
      'Pilah item pelaporan wajib inti, sub-item patologi kondisional, serta tolak distraktor salah organ dan jebakan proyeksi.',
    mount: (el, params, nav) =>
      renderTriageView(el, { initialCaseId: params.caseId || null, navigate: nav })
  },
  simulasi: {
    docTitle: 'Simulasi Station OSCE & Counter 7 Menit | Iluminator KKD 3 FKUI',
    h1: 'Simulasi Station OSCE Radiologi & Counter 7 Menit',
    subtitle:
      'Simulasi waktu nyata stasiun OSCE dari instruksi pintu, verifikasi identitas & surat pengantar, pembacaan sistematis, hingga viva voce Penguji AI.',
    mount: (el, params, nav) =>
      renderOsceSimView(el, { initialCaseId: params.caseId || null, navigate: nav })
  },
  panduan: {
    docTitle: 'Panduan Syair Final, Matriks 4 Lapis & Surat Rontgen | Iluminator KKD 3 FKUI',
    h1: 'Panduan Syair Final, Matriks 4 Lapis & Surat Permintaan Radiologi',
    subtitle:
      'Rujukan Penyamaan Persepsi OSCE KKD 3 FKUI: taksonomi 4 lapis reporting items, 5 densitas sinar-X, skrip lisan siap ucap, dan latihan audit surat rontgen.',
    mount: (el, params, nav) =>
      renderGuideView(el, { initialSection: params.section || null, navigate: nav })
  }
};

const ROUTE_ALIASES = {
  kasus: 'kasus',
  cases: 'kasus',
  'case-study': 'kasus',
  triage: 'triage',
  simulasi: 'simulasi',
  osce: 'simulasi',
  panduan: 'panduan',
  guide: 'panduan'
};

let activeViewInstance = null;
let activeRouteKey = null;
let activeRouteSig = '';
let headingObserver = null;
let pendingProgrammaticParams = null;
let activeModalEl = null;
let lastFocusedBeforeModal = null;
let currentModuleTrackFilter = 'all';
let activeTestController = null;

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function normalizeRouteName(rawRoute) {
  const cleaned = String(rawRoute || '')
    .trim()
    .toLowerCase()
    .replace(/^#\/?/, '');
  return ROUTE_ALIASES[cleaned] || 'kasus';
}

function parseLocationHash(hashStr) {
  const raw = String(hashStr || '').replace(/^#\/?/, '').trim();
  if (!raw) {
    return { route: 'kasus', params: {} };
  }

  const [pathPart, queryPart = ''] = raw.split('?');
  const segments = pathPart.split('/').filter(Boolean);
  const candidateRoute = (segments[0] || '').toLowerCase();

  if (!ROUTE_ALIASES[candidateRoute]) {
    const inPageTarget = document.getElementById(raw);
    if (inPageTarget && activeRouteKey) {
      return { route: activeRouteKey, params: {}, inPageAnchorId: raw };
    }
    return { route: 'kasus', params: {} };
  }

  const route = ROUTE_ALIASES[candidateRoute];
  const params = {};

  if (segments[1]) {
    if (route === 'panduan') {
      params.section = decodeURIComponent(segments[1]);
    } else {
      params.caseId = decodeURIComponent(segments[1]);
    }
  }

  if (queryPart) {
    const searchParams = new URLSearchParams(queryPart);
    const caseParam = searchParams.get('caseId') || searchParams.get('case');
    const sectionParam = searchParams.get('section');
    if (caseParam) params.caseId = caseParam;
    if (sectionParam) params.section = sectionParam;
  }

  return { route, params };
}

function buildLocationHash(route, params = {}) {
  const normalized = normalizeRouteName(route);
  const query = new URLSearchParams();
  if (params && params.caseId) {
    query.set('case', String(params.caseId));
  }
  if (params && params.section) {
    query.set('section', String(params.section));
  }
  const qs = query.toString();
  return qs ? `#${normalized}?${qs}` : `#${normalized}`;
}

export function navigate(route, params = {}) {
  const normalized = normalizeRouteName(route);
  const targetHash = buildLocationHash(normalized, params);

  if (window.location.hash === targetHash) {
    mountRoute(normalized, params, { forceRemount: true });
    return;
  }

  pendingProgrammaticParams = { route: normalized, params: { ...params } };
  window.location.hash = targetHash;
}

function destroyActiveView() {
  if (headingObserver) {
    headingObserver.disconnect();
    headingObserver = null;
  }

  if (!activeViewInstance) return;

  try {
    if (typeof activeViewInstance === 'function') {
      activeViewInstance();
    } else if (typeof activeViewInstance.destroy === 'function') {
      activeViewInstance.destroy();
    }
  } catch (err) {
    console.error('Gagal membersihkan view sebelumnya:', err);
  } finally {
    activeViewInstance = null;
  }
}

function syncSingleH1Hierarchy() {
  const contextBar = document.getElementById('route-context-bar');
  const viewRoot = document.getElementById('view-root');
  if (!contextBar || !viewRoot) return;

  const viewH1s = Array.from(viewRoot.querySelectorAll('h1')).filter(
    (el) => !el.closest('[hidden]')
  );
  contextBar.hidden = viewH1s.length > 0;
}

function syncNavActiveLinks(route) {
  const allLinks = document.querySelectorAll('[data-route]');
  allLinks.forEach((link) => {
    const isMatch = link.getAttribute('data-route') === route;
    link.classList.toggle('is-active', isMatch);
    if (isMatch) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

function renderRouteError(viewRoot, route, err) {
  const message = err && err.message ? err.message : 'Terjadi kendala saat memuat tampilan ini.';
  viewRoot.innerHTML = `
    <div class="error-state" role="alert">
      <div class="state-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
      </div>
      <h2 class="state-title">Gagal Memuat Halaman (${escapeHtml(route)})</h2>
      <p class="state-desc">${escapeHtml(message)}</p>
      <div class="state-actions">
        <button type="button" class="btn btn-primary" id="btn-retry-route">Coba Muat Ulang Tampilan</button>
        <button type="button" class="btn btn-secondary" id="btn-fallback-guide">Buka Panduan Syair FKUI</button>
      </div>
    </div>
  `;

  const retryBtn = viewRoot.querySelector('#btn-retry-route');
  if (retryBtn) {
    retryBtn.addEventListener('click', () => {
      mountRoute(route, {}, { forceRemount: true });
    });
  }

  const guideBtn = viewRoot.querySelector('#btn-fallback-guide');
  if (guideBtn) {
    guideBtn.addEventListener('click', () => {
      navigate('panduan');
    });
  }
}

function mountRoute(route, params = {}, { forceRemount = false } = {}) {
  const normalized = ROUTE_META[route] ? route : 'kasus';
  const routeMeta = ROUTE_META[normalized];
  const signature = `${normalized}::${JSON.stringify(params || {})}`;

  if (!forceRemount && signature === activeRouteSig && activeViewInstance) {
    return;
  }

  const viewRoot = document.getElementById('view-root');
  const pageH1 = document.getElementById('page-h1');
  const pageSubtitle = document.getElementById('page-subtitle');
  const contextBar = document.getElementById('route-context-bar');

  if (!viewRoot) return;

  destroyActiveView();
  activeRouteKey = normalized;
  activeRouteSig = signature;

  document.title = routeMeta.docTitle;
  if (pageH1) pageH1.textContent = routeMeta.h1;
  if (pageSubtitle) pageSubtitle.textContent = routeMeta.subtitle;
  if (contextBar) contextBar.hidden = false;

  syncNavActiveLinks(normalized);
  viewRoot.innerHTML = '';

  try {
    activeViewInstance = routeMeta.mount(viewRoot, params || {}, navigate) || { destroy() {} };
  } catch (err) {
    console.error(`Error mounting route "${normalized}":`, err);
    renderRouteError(viewRoot, normalized, err);
  }

  syncSingleH1Hierarchy();

  headingObserver = new MutationObserver(() => {
    syncSingleH1Hierarchy();
  });
  headingObserver.observe(viewRoot, { childList: true, subtree: true });

  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
}

function handleHashChange() {
  const parsed = parseLocationHash(window.location.hash);

  if (parsed.inPageAnchorId) {
    const anchorTarget = document.getElementById(parsed.inPageAnchorId);
    if (anchorTarget) {
      anchorTarget.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return;
  }

  let mergedParams = { ...parsed.params };
  if (pendingProgrammaticParams && pendingProgrammaticParams.route === parsed.route) {
    mergedParams = { ...mergedParams, ...pendingProgrammaticParams.params };
  }
  pendingProgrammaticParams = null;

  mountRoute(parsed.route, mergedParams);
}

/* ==========================================================================
   Live State Extraction & Header Synchronization
   ========================================================================== */

function extractProgressStats(state) {
  const totalCases = Array.isArray(CASES) && CASES.length > 0 ? CASES.length : 26;
  if (!state || typeof state !== 'object') {
    return {
      totalCases,
      studiedCount: 0,
      bookmarkCount: 0,
      triageCount: 0,
      osceCount: 0,
      osceAvgPercent: null
    };
  }

  let studiedCount = 0;
  if (Array.isArray(state.studiedCases)) {
    studiedCount = new Set(state.studiedCases.filter(Boolean)).size;
  } else if (state.studiedCases && typeof state.studiedCases === 'object') {
    studiedCount = Object.keys(state.studiedCases).filter((k) => Boolean(state.studiedCases[k])).length;
  } else if (Array.isArray(state.casesStudied)) {
    studiedCount = new Set(state.casesStudied.filter(Boolean)).size;
  } else if (state.caseProgress && typeof state.caseProgress === 'object') {
    studiedCount = Object.values(state.caseProgress).filter((v) => v && v.studied).length;
  }

  let bookmarkCount = 0;
  if (Array.isArray(state.bookmarks)) {
    bookmarkCount = new Set(state.bookmarks.filter(Boolean)).size;
  } else if (state.bookmarks && typeof state.bookmarks === 'object') {
    bookmarkCount = Object.keys(state.bookmarks).filter((k) => Boolean(state.bookmarks[k])).length;
  } else if (Array.isArray(state.bookmarkedCases)) {
    bookmarkCount = new Set(state.bookmarkedCases.filter(Boolean)).size;
  }

  let triageCount = 0;
  if (Array.isArray(state.triageHistory)) {
    triageCount = state.triageHistory.length;
  } else if (Array.isArray(state.triageAttempts)) {
    triageCount = state.triageAttempts.length;
  } else if (state.triageByCase && typeof state.triageByCase === 'object') {
    triageCount = Object.values(state.triageByCase).reduce(
      (acc, entry) => acc + (Number(entry?.attempts) || (entry ? 1 : 0)),
      0
    );
  } else if (state.triageScores && typeof state.triageScores === 'object') {
    triageCount = Object.keys(state.triageScores).length;
  }

  let osceList = [];
  if (Array.isArray(state.osceHistory)) {
    osceList = state.osceHistory;
  } else if (Array.isArray(state.osceAttempts)) {
    osceList = state.osceAttempts;
  }

  const osceCount = osceList.length;
  let osceAvgPercent = null;
  if (osceCount > 0) {
    const sumPct = osceList.reduce((sum, item) => {
      if (typeof item?.percentage === 'number') return sum + item.percentage;
      if (typeof item?.totalPoints === 'number' && typeof item?.maxPoints === 'number' && item.maxPoints > 0) {
        return sum + Math.round((item.totalPoints / item.maxPoints) * 100);
      }
      return sum;
    }, 0);
    osceAvgPercent = Math.round(sumPct / osceCount);
  }

  return {
    totalCases,
    studiedCount: Math.min(studiedCount, totalCases),
    bookmarkCount,
    triageCount,
    osceCount,
    osceAvgPercent
  };
}

function syncThemeUi(themeValue) {
  const theme = themeValue === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;

  const toggleBtn = document.getElementById('btn-theme-toggle');
  const toggleText = document.getElementById('theme-toggle-text');
  const sunIcon = document.getElementById('icon-theme-sun');
  const moonIcon = document.getElementById('icon-theme-moon');

  if (!toggleBtn) return;

  const isLight = theme === 'light';
  toggleBtn.setAttribute('aria-pressed', isLight ? 'true' : 'false');

  if (isLight) {
    toggleBtn.setAttribute(
      'aria-label',
      'Tema aktif: Lembar Tilik (Terang). Klik untuk beralih ke Ruang Iluminator (Gelap)'
    );
    toggleBtn.title = 'Tema aktif: Lembar Tilik. Klik ke Ruang Iluminator (Gelap)';
    if (toggleText) toggleText.textContent = 'Iluminator';
    if (sunIcon) sunIcon.hidden = true;
    if (moonIcon) moonIcon.hidden = false;
  } else {
    toggleBtn.setAttribute(
      'aria-label',
      'Tema aktif: Ruang Iluminator (Gelap). Klik untuk beralih ke Lembar Tilik (Terang)'
    );
    toggleBtn.title = 'Tema aktif: Ruang Iluminator. Klik ke Lembar Tilik (Terang)';
    if (toggleText) toggleText.textContent = 'Lembar Tilik';
    if (sunIcon) sunIcon.hidden = false;
    if (moonIcon) moonIcon.hidden = true;
  }
}

function syncHeaderAndSettingsStats(state) {
  const stats = extractProgressStats(state);

  const countEl = document.getElementById('header-progress-count');
  const pillEl = document.getElementById('header-progress-pill');
  if (countEl) {
    countEl.textContent = `${stats.studiedCount}/${stats.totalCases}`;
  }
  if (pillEl) {
    pillEl.setAttribute(
      'aria-label',
      `Progres kasus dipelajari: ${stats.studiedCount} dari ${stats.totalCases} kasus`
    );
  }

  const statsGrid = document.getElementById('settings-stats-grid');
  if (statsGrid) {
    const osceSubtitle =
      stats.osceCount > 0 && stats.osceAvgPercent !== null
        ? `${stats.osceCount} sesi (Rata-rata ${stats.osceAvgPercent}%)`
        : '0 sesi';

    statsGrid.innerHTML = `
      <div class="stat-tile">
        <div class="stat-tile-value">${stats.studiedCount}/${stats.totalCases}</div>
        <div class="stat-tile-label">Kasus Dipelajari</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-value">${stats.bookmarkCount}</div>
        <div class="stat-tile-label">Kasus Disimpan</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-value">${stats.triageCount}</div>
        <div class="stat-tile-label">Sesi Triage Item</div>
      </div>
      <div class="stat-tile">
        <div class="stat-tile-value">${escapeHtml(osceSubtitle)}</div>
        <div class="stat-tile-label">Simulasi Station OSCE</div>
      </div>
    `;
  }
}

/* ==========================================================================
   Accessible Modal System (Focus Trap, Escape, Backdrop Click, Focus Restore)
   ========================================================================== */

function getFocusableElements(root) {
  if (!root) return [];
  const selector = [
    'a[href]',
    'button:not(:disabled)',
    'input:not(:disabled)',
    'select:not(:disabled)',
    'textarea:not(:disabled)',
    '[tabindex]:not([tabindex="-1"])'
  ].join(',');
  return Array.from(root.querySelectorAll(selector)).filter(
    (el) => !el.closest('[hidden]') && el.offsetParent !== null
  );
}

function openModal(modalId, openerEl = null) {
  const modal = document.getElementById(modalId);
  if (!modal) return;

  if (activeModalEl && activeModalEl !== modal) {
    closeModal(activeModalEl.id, { restoreFocus: false });
  }

  lastFocusedBeforeModal = openerEl || document.activeElement;
  modal.hidden = false;
  activeModalEl = modal;
  document.body.classList.add('modal-open');

  if (modalId === 'modal-kkd3-modules') {
    renderKkd3ModulesModalList();
  } else if (modalId === 'modal-ai-settings') {
    populateAiSettingsModal();
  }

  requestAnimationFrame(() => {
    const focusables = getFocusableElements(modal);
    if (focusables.length > 0) {
      focusables[0].focus();
    }
  });
}

function closeModal(modalId, { restoreFocus = true } = {}) {
  const modal = modalId ? document.getElementById(modalId) : activeModalEl;
  if (!modal) return;

  modal.hidden = true;
  if (activeModalEl === modal) {
    activeModalEl = null;
  }
  document.body.classList.remove('modal-open');

  const resetConfirmBox = document.getElementById('reset-confirm-box');
  if (resetConfirmBox) resetConfirmBox.hidden = true;

  if (restoreFocus && lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === 'function') {
    lastFocusedBeforeModal.focus();
  }
  lastFocusedBeforeModal = null;
}

function handleDocumentKeydown(event) {
  if (!activeModalEl) return;

  if (event.key === 'Escape') {
    event.preventDefault();
    closeModal(activeModalEl.id);
    return;
  }

  if (event.key === 'Tab') {
    const focusables = getFocusableElements(activeModalEl);
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
}

/* ==========================================================================
   Modal (a): Peta 12 Modul KKD 3 FKUI
   ========================================================================== */

const FALLBACK_KKD3_MODULES = [
  {
    id: 'kkd3-01-radiologi',
    number: 1,
    title: 'Pemeriksaan Radiologi (Toraks, Tulang & Surat Permintaan)',
    track: 'Station Interpretasi Radiologi',
    status: 'active',
    rubricPageRange: 'Hlm. 40-47',
    summary:
      'Indikasi/kontraindikasi sinar-X, 6 komponen surat permintaan radiologi, kelayakan PIRA/PRIMA & Rule of Twos, 11 item Toraks, dan 5+1 item Foto Tulang.'
  },
  {
    id: 'kkd3-02-kardiovaskular',
    number: 2,
    title: 'PF Kardiovaskular / Prekordial & Bunyi Jantung',
    track: 'Track A - Station 5',
    status: 'coming_soon',
    rubricPageRange: 'Hlm. 1-6 & 23-26',
    summary:
      'Inspeksi & palpasi iktus kordis, perkusi batas jantung, serta auskultasi S1/S2 dan identifikasi bising jantung (pustaka Nasco).'
  },
  {
    id: 'kkd3-03-ekg',
    number: 3,
    title: 'Pemeriksaan EKG (Pemasangan 12 Sadapan)',
    track: 'Track B - Station 3',
    status: 'coming_soon',
    rubricPageRange: 'Hlm. 7-9',
    summary:
      'Persiapan pasien, penempatan sadapan ekstremitas dan prekordial V1-V6 secara anatomis, kalibrasi 25 mm/dtk & 10 mm/mV, serta perekaman bebas artefak.'
  },
  {
    id: 'kkd3-04-colok-dubur',
    number: 4,
    title: 'Pemeriksaan Colok Dubur (Rectal Toucher)',
    track: 'Track A - Station 2',
    status: 'coming_soon',
    rubricPageRange: 'Hlm. 10-13',
    summary:
      'Informed consent sensitif, inspeksi perianal, penilaian tonus sfingter ani, mukosa ampula rekti, evaluasi prostat, serta pemeriksaan sarung tangan.'
  },
  {
    id: 'kkd3-05-ngt',
    number: 5,
    title: 'Pemasangan Pipa Nasogastrik (NGT)',
    track: 'Track A - Station 4',
    status: 'coming_soon',
    rubricPageRange: 'Hlm. 14-16',
    summary:
      'Pengukuran panjang NEX (hidung-telinga-xiphoid), lubrikasi dan insersi kooperatif saat pasien menelan, verifikasi posisi intragastrik, dan fiksasi.'
  },
  {
    id: 'kkd3-06-kateter',
    number: 6,
    title: 'Pemasangan Kateter Uretra Menetap',
    track: 'Track B - Station 5',
    status: 'coming_soon',
    rubricPageRange: 'Hlm. 17-19',
    summary:
      'Prinsip sterilitas ketat, asepsis meatus uretra eksterna, instilasi gel anestesi/lubrikan, insersi kateter Foley, pengembangan balon, dan fiksasi.'
  },
  {
    id: 'kkd3-07-intubasi',
    number: 7,
    title: 'Intubasi Endotrakeal & Ventilasi Masker',
    track: 'Track B - Station 4',
    status: 'coming_soon',
    rubricPageRange: 'Hlm. 20-22',
    summary:
      'Manajemen jalan napas, pre-oksigenasi bag-valve-mask, laringoskopi visualisasi plika vokalis, insersi ETT, dan konfirmasi auskultasi 5 titik.'
  },
  {
    id: 'kkd3-08-agd',
    number: 8,
    title: 'Pungsi Arteri & Analisis Gas Darah (AGD)',
    track: 'Track A - Station 3',
    status: 'coming_soon',
    rubricPageRange: 'Hlm. 27-28',
    summary:
      'Modified Allen test untuk kolateral ulnaris, asepsis arteri radialis, pungsi sudut 30-45 derajat dengan spuit berheparin, pengeluaran gelembung udara, dan penekanan.'
  },
  {
    id: 'kkd3-09-bss',
    number: 9,
    title: 'Basic Surgical Skills (BSS / Jahit Luka)',
    track: 'Track B - Station 1',
    status: 'coming_soon',
    rubricPageRange: 'Hlm. 29-33',
    summary:
      'Cuci tangan & pemakaian sarung tangan steril, asepsis & anestesi infiltrasi luka, jahitan terputus sederhana (simple interrupted suture), dan simpul instrumen.'
  },
  {
    id: 'kkd3-10-gastro',
    number: 10,
    title: 'Pemeriksaan Fisik Gastrointestinal (Abdomen)',
    track: 'Track A - Station 1',
    status: 'coming_soon',
    rubricPageRange: 'Hlm. 34-37',
    summary:
      'Urutan inspeksi, auskultasi bising usus, perkusi 9 regio/shifting dullness/liver span, serta palpasi superfisial-dalam hepar, limpa, dan titik McBurney.'
  },
  {
    id: 'kkd3-11-uronefro',
    number: 11,
    title: 'Pemeriksaan Fisik Uronefrologi',
    track: 'Track B - Station 2',
    status: 'coming_soon',
    rubricPageRange: 'Hlm. 38-39',
    summary:
      'Palpasi bimanual & balotemen ginjal kanan-kiri, nyeri ketok sudut kostovertebra (CVA), inspeksi/palpasi/perkusi suprapubik vesika urinaria, dan cek edema.'
  },
  {
    id: 'kkd3-12-resep',
    number: 12,
    title: 'Penulisan Resep Rasional',
    track: 'Modul Tertulis / Post-Test',
    status: 'coming_soon',
    rubricPageRange: 'Panduan Tutorial Resep',
    summary:
      'Kelengkapan inscriptio, invocatio (R/), praescriptio/ordinatio dosis rasional, signatura komunikatif, dan subscriptio paraf dokter.'
  }
];

function getNormalizedKkd3Modules() {
  const rawList = Array.isArray(KKD3_MODULES) && KKD3_MODULES.length > 0 ? KKD3_MODULES : FALLBACK_KKD3_MODULES;
  return rawList.map((mod, idx) => ({
    id: mod.id || `kkd3-${idx + 1}`,
    number: mod.number ?? idx + 1,
    title: mod.title || mod.name || `Modul KKD 3 #${idx + 1}`,
    track: mod.track || mod.scheduleTrack || 'Kurikulum KKD 3 FKUI',
    status: mod.status === 'active' ? 'active' : 'coming_soon',
    rubricPageRange: mod.rubricPageRange || mod.pages || '',
    summary: mod.summary || mod.description || '',
    checklistHighlights: Array.isArray(mod.checklistHighlights) ? mod.checklistHighlights : []
  }));
}

function renderKkd3ModulesModalList() {
  const listEl = document.getElementById('kkd3-modules-list');
  if (!listEl) return;

  const modules = getNormalizedKkd3Modules();
  const filtered = modules.filter((mod) => {
    if (currentModuleTrackFilter === 'all') return true;
    if (currentModuleTrackFilter === 'active') return mod.status === 'active';
    return String(mod.track).toLowerCase().includes(currentModuleTrackFilter.toLowerCase());
  });

  if (filtered.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <h3 class="state-title">Tidak Ada Modul pada Filter Ini</h3>
        <p class="state-desc">Silakan kembali ke tab Semua Modul untuk melihat ke-12 stasiun KKD 3 FKUI.</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = filtered
    .map((mod) => {
      const isActive = mod.status === 'active';
      const statusBadge = isActive
        ? '<span class="badge badge-core">Aktif Penuh (26 Kasus)</span>'
        : '<span class="badge badge-enrichment">Segera Hadir</span>';
      const pageBadge = mod.rubricPageRange
        ? `<span class="badge badge-mono">${escapeHtml(mod.rubricPageRange)}</span>`
        : '';

      const actionMarkup = isActive
        ? `
          <div style="display: flex; flex-wrap: wrap; gap: var(--space-2); margin-top: var(--space-2);">
            <button type="button" class="btn btn-primary btn-sm" data-module-nav="kasus">Bank Kasus</button>
            <button type="button" class="btn btn-secondary btn-sm" data-module-nav="triage">Drill Item Pelaporan</button>
            <button type="button" class="btn btn-secondary btn-sm" data-module-nav="simulasi">Simulasi Counter</button>
          </div>
        `
        : '';

      const checklistHtml =
        mod.checklistHighlights.length > 0
          ? `
            <details style="margin-top: var(--space-2); font-size: var(--text-xs); color: var(--text-secondary);">
              <summary style="font-weight: 600; color: var(--text-primary); padding: 4px 0;">Ringkasan Daftar Tilik (${mod.checklistHighlights.length} butir)</summary>
              <ul style="margin: 6px 0 0; padding-left: 1.1rem; display: flex; flex-direction: column; gap: 4px;">
                ${mod.checklistHighlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
              </ul>
            </details>
          `
          : '';

      return `
        <article class="module-card ${isActive ? 'is-active-module' : ''}">
          <div>
            <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-2); margin-bottom: var(--space-2);">
              <span class="font-mono" style="font-size: var(--text-xs); color: var(--text-muted);">MODUL #${String(mod.number).padStart(2, '0')} | ${escapeHtml(mod.track)}</span>
              ${statusBadge}
            </div>
            <h3 style="font-size: var(--text-base); margin-bottom: var(--space-2);">${escapeHtml(mod.title)}</h3>
            <p style="font-size: var(--text-xs); color: var(--text-secondary); line-height: 1.5;">${escapeHtml(mod.summary)}</p>
            ${checklistHtml}
          </div>
          <div>
            ${pageBadge ? `<div style="margin-bottom: var(--space-1);">${pageBadge}</div>` : ''}
            ${actionMarkup}
          </div>
        </article>
      `;
    })
    .join('');

  listEl.querySelectorAll('[data-module-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetRoute = btn.getAttribute('data-module-nav');
      closeModal('modal-kkd3-modules', { restoreFocus: false });
      navigate(targetRoute);
    });
  });
}

/* ==========================================================================
   Modal (b): Pengaturan AI Penguji & Tes Koneksi Nyata ke /models
   ========================================================================== */

function ensureModelSelectOption(selectEl, modelValue) {
  if (!selectEl || !modelValue) return;
  const exists = Array.from(selectEl.options).some((opt) => opt.value === modelValue);
  if (!exists) {
    const customOpt = document.createElement('option');
    customOpt.value = modelValue;
    customOpt.textContent = `${modelValue} (Model Kustom Tersimpan)`;
    selectEl.appendChild(customOpt);
  }
  selectEl.value = modelValue;
}

function populateAiSettingsModal() {
  const config = getLlmConfig ? getLlmConfig() : DEFAULT_NEBIUS_CONFIG;
  const baseUrlInput = document.getElementById('input-llm-baseurl');
  const apiKeyInput = document.getElementById('input-llm-apikey');
  const modelSelect = document.getElementById('select-llm-model');
  const feedbackBox = document.getElementById('llm-connection-feedback');

  if (baseUrlInput) baseUrlInput.value = config.baseUrl || DEFAULT_NEBIUS_CONFIG.baseUrl;
  if (apiKeyInput) {
    apiKeyInput.type = 'password';
    apiKeyInput.value = config.apiKey ?? DEFAULT_NEBIUS_CONFIG.apiKey;
  }
  const toggleBtn = document.getElementById('btn-toggle-apikey');
  if (toggleBtn) toggleBtn.textContent = 'Tampilkan';

  ensureModelSelectOption(modelSelect, config.model || DEFAULT_NEBIUS_CONFIG.model);
  if (feedbackBox) feedbackBox.innerHTML = '';

  syncHeaderAndSettingsStats(getState());
}

function showConnectionFeedback(kind, title, detail) {
  const feedbackBox = document.getElementById('llm-connection-feedback');
  if (!feedbackBox) return;

  if (kind === 'loading') {
    feedbackBox.innerHTML = `
      <div class="callout callout-info">
        <div class="loading-spinner" style="width: 18px; height: 18px; border-width: 2px;" aria-hidden="true"></div>
        <div>
          <strong>${escapeHtml(title)}</strong>
          <p style="font-size: var(--text-xs); margin-top: 2px;">${escapeHtml(detail)}</p>
        </div>
      </div>
    `;
    return;
  }

  const calloutClass =
    kind === 'success' ? 'callout-success' : kind === 'warn' ? 'callout-warn' : 'callout-danger';

  feedbackBox.innerHTML = `
    <div class="callout ${calloutClass}">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        ${
          kind === 'success'
            ? '<path d="M20 6 9 17l-5-5"></path>'
            : '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>'
        }
      </svg>
      <div>
        <strong>${escapeHtml(title)}</strong>
        <p style="font-size: var(--text-xs); margin-top: 2px;">${escapeHtml(detail)}</p>
      </div>
    </div>
  `;
}

async function testLlmEndpointConnection() {
  const baseUrlInput = document.getElementById('input-llm-baseurl');
  const apiKeyInput = document.getElementById('input-llm-apikey');
  const modelSelect = document.getElementById('select-llm-model');
  const testBtn = document.getElementById('btn-test-llm');

  const rawBaseUrl = (baseUrlInput?.value || '').trim().replace(/\/+$/, '');
  const apiKey = (apiKeyInput?.value || '').trim();
  const selectedModel = (modelSelect?.value || '').trim();

  if (!rawBaseUrl) {
    showConnectionFeedback(
      'error',
      'Base URL Kosong',
      'Masukkan URL endpoint OpenAI-compatible terlebih dahulu (contoh: https://api.tokenfactory.us-north1.nebius.com/v1).'
    );
    baseUrlInput?.focus();
    return;
  }

  if (activeTestController) {
    activeTestController.abort();
  }
  activeTestController = new AbortController();
  const timeoutId = window.setTimeout(() => {
    activeTestController?.abort();
  }, 12000);

  if (testBtn) testBtn.disabled = true;
  showConnectionFeedback(
    'loading',
    'Menguji Koneksi ke Endpoint /models...',
    `Menghubungi ${rawBaseUrl}/models dan memverifikasi ketersediaan model "${selectedModel}".`
  );

  const startedAt = performance.now();
  try {
    const headers = { Accept: 'application/json' };
    if (apiKey) {
      headers.Authorization = `Bearer ${apiKey}`;
    }

    const response = await fetch(`${rawBaseUrl}/models`, {
      method: 'GET',
      headers,
      signal: activeTestController.signal
    });

    const elapsedMs = Math.round(performance.now() - startedAt);

    if (!response.ok) {
      showConnectionFeedback(
        'error',
        `Endpoint Merespons HTTP ${response.status}`,
        `Server menolak permintaan (${response.statusText || 'cek API Key atau URL'}). Bila API belum diatur, Anda tetap dapat berlatih menggunakan Evaluator Rubrik Deterministik Lokal 26 Poin.`
      );
      return;
    }

    const payload = await response.json();
    const modelList = Array.isArray(payload?.data) ? payload.data : [];
    const modelIds = modelList.map((m) => m?.id).filter(Boolean);
    const hasSelected = modelIds.includes(selectedModel);

    if (hasSelected || modelIds.length === 0) {
      showConnectionFeedback(
        'success',
        `Koneksi Aktif (${elapsedMs} ms)`,
        modelIds.length > 0
          ? `Terhubung ke ${modelIds.length} model di endpoint. Model "${selectedModel}" terverifikasi siap menilai laporan OSCE.`
          : `Endpoint merespons sukses dalam ${elapsedMs} ms.`
      );
    } else {
      showConnectionFeedback(
        'warn',
        `Endpoint Aktif (${elapsedMs} ms), Model Berbeda`,
        `Server aktif dengan ${modelIds.length} model, namun "${selectedModel}" tidak tercantum di daftar /models. Sistem fallback otomatis akan memilih model aktif saat ujian.`
      );
    }
  } catch (err) {
    const isAbort = err && err.name === 'AbortError';
    showConnectionFeedback(
      'error',
      isAbort ? 'Waktu Koneksi Habis (12 Detik)' : 'Gagal Menghubungi Endpoint LLM',
      isAbort
        ? 'Server tidak merespons dalam 12 detik. Periksa jaringan Anda atau gunakan Penilaian Rubrik Lokal Instan.'
        : `Tidak dapat menjangkau ${rawBaseUrl}/models (${err?.message || 'kendala jaringan/CORS'}). Mode Penilaian Rubrik Deterministik Lokal 26 Poin tetap siap digunakan tanpa hambatan.`
    );
  } finally {
    window.clearTimeout(timeoutId);
    activeTestController = null;
    if (testBtn) testBtn.disabled = false;
  }
}

/* ==========================================================================
   Event Wiring & Initialization
   ========================================================================== */

function wireShellControls() {
  // Theme toggle button
  const themeBtn = document.getElementById('btn-theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      setTheme(next);
      syncThemeUi(next);
    });
  }

  // Re-clicking active primary nav link resets route params (e.g., returns to Case Catalog)
  document.querySelectorAll('[data-route]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetRoute = link.getAttribute('data-route');
      const targetHash = `#${targetRoute}`;
      if (window.location.hash === targetHash && activeRouteKey === targetRoute) {
        event.preventDefault();
        mountRoute(targetRoute, {}, { forceRemount: true });
      }
    });
  });

  // Open Modals
  const openModulesBtn = document.getElementById('btn-open-modules');
  if (openModulesBtn) {
    openModulesBtn.addEventListener('click', () => openModal('modal-kkd3-modules', openModulesBtn));
  }

  const footerModulesBtn = document.getElementById('btn-footer-modules');
  if (footerModulesBtn) {
    footerModulesBtn.addEventListener('click', () => openModal('modal-kkd3-modules', footerModulesBtn));
  }

  const openSettingsBtn = document.getElementById('btn-open-settings');
  if (openSettingsBtn) {
    openSettingsBtn.addEventListener('click', () => openModal('modal-ai-settings', openSettingsBtn));
  }

  // Close Modals via button or backdrop click
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeModal(btn.getAttribute('data-close-modal'));
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) {
        closeModal(backdrop.id);
      }
    });
  });

  document.addEventListener('keydown', handleDocumentKeydown);

  // KKD 3 Modules Filter Tabs
  const modulesFilterBar = document.getElementById('modules-filter-bar');
  if (modulesFilterBar) {
    modulesFilterBar.addEventListener('click', (event) => {
      const tabBtn = event.target.closest('[data-track-filter]');
      if (!tabBtn) return;
      currentModuleTrackFilter = tabBtn.getAttribute('data-track-filter') || 'all';
      modulesFilterBar.querySelectorAll('[data-track-filter]').forEach((btn) => {
        const selected = btn === tabBtn;
        btn.classList.toggle('is-active', selected);
        btn.setAttribute('aria-selected', selected ? 'true' : 'false');
      });
      renderKkd3ModulesModalList();
    });
  }

  // AI Settings Form Controls
  const toggleKeyBtn = document.getElementById('btn-toggle-apikey');
  const apiKeyInput = document.getElementById('input-llm-apikey');
  if (toggleKeyBtn && apiKeyInput) {
    toggleKeyBtn.addEventListener('click', () => {
      const nextIsText = apiKeyInput.type === 'password';
      apiKeyInput.type = nextIsText ? 'text' : 'password';
      toggleKeyBtn.textContent = nextIsText ? 'Sembunyikan' : 'Tampilkan';
    });
  }

  const settingsForm = document.getElementById('form-llm-settings');
  if (settingsForm) {
    settingsForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const baseUrl = (document.getElementById('input-llm-baseurl')?.value || '').trim().replace(/\/+$/, '');
      const apiKey = (document.getElementById('input-llm-apikey')?.value || '').trim();
      const model = (document.getElementById('select-llm-model')?.value || DEFAULT_NEBIUS_CONFIG.model).trim();

      if (!baseUrl) {
        showConnectionFeedback('error', 'Base URL Wajib Diisi', 'Masukkan URL endpoint API sebelum menyimpan.');
        return;
      }

      saveLlmConfig({ baseUrl, apiKey, model });
      showConnectionFeedback(
        'success',
        'Pengaturan AI Tersimpan',
        `Model utama "${model}" pada endpoint ${baseUrl} telah disimpan untuk simulasi OSCE.`
      );
    });
  }

  const restoreDefaultBtn = document.getElementById('btn-restore-default-llm');
  if (restoreDefaultBtn) {
    restoreDefaultBtn.addEventListener('click', () => {
      const defaults = DEFAULT_LLM_CONFIG || DEFAULT_NEBIUS_CONFIG;
      saveLlmConfig({ ...defaults });
      populateAiSettingsModal();
      showConnectionFeedback(
        'success',
        'Konfigurasi Default Nebius Dipulihkan',
        `Endpoint dan model default (${defaults.model}) siap digunakan.`
      );
    });
  }

  const testLlmBtn = document.getElementById('btn-test-llm');
  if (testLlmBtn) {
    testLlmBtn.addEventListener('click', () => {
      testLlmEndpointConnection();
    });
  }

  // Safe two-step progress reset
  const resetBtn = document.getElementById('btn-reset-progress');
  const confirmBox = document.getElementById('reset-confirm-box');
  const confirmResetBtn = document.getElementById('btn-confirm-reset');
  const cancelResetBtn = document.getElementById('btn-cancel-reset');

  if (resetBtn && confirmBox) {
    resetBtn.addEventListener('click', () => {
      confirmBox.hidden = false;
      confirmResetBtn?.focus();
    });
  }
  if (cancelResetBtn && confirmBox) {
    cancelResetBtn.addEventListener('click', () => {
      confirmBox.hidden = true;
      resetBtn?.focus();
    });
  }
  if (confirmResetBtn && confirmBox) {
    confirmResetBtn.addEventListener('click', () => {
      resetProgress();
      confirmBox.hidden = true;
      syncHeaderAndSettingsStats(getState());
      showConnectionFeedback(
        'success',
        'Progres Latihan Berhasil Direset',
        'Seluruh catatan kasus dipelajari, skor triage, dan riwayat nilai OSCE telah dikembalikan ke awal.'
      );
      if (activeRouteKey) {
        mountRoute(activeRouteKey, parseLocationHash(window.location.hash).params, { forceRemount: true });
      }
    });
  }
}

function initApp() {
  const initialState = getState ? getState() : { theme: 'dark' };
  syncThemeUi(initialState?.theme || 'dark');
  syncHeaderAndSettingsStats(initialState);

  if (typeof onStateChange === 'function') {
    onStateChange((updatedState) => {
      const st = updatedState || getState();
      syncThemeUi(st?.theme || document.documentElement.dataset.theme || 'dark');
      syncHeaderAndSettingsStats(st);
    });
  }

  wireShellControls();
  window.addEventListener('hashchange', handleHashChange);
  handleHashChange();
}

initApp();
