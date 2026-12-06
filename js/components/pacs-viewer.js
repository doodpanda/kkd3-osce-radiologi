// Diagnostic Iluminator & Interactive PACS X-Ray Viewer Component

let viewerInstanceCounter = 0;

const EM_DASH_REGEX = /\u2014/g;

function cleanText(value) {
  if (value == null) return '';
  return String(value).replace(EM_DASH_REGEX, ' - ').trim();
}

function escapeHtml(value) {
  return cleanText(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

// Inline SVG PACS workstation icons (custom medical/radiology glyphs, aria-hidden)
const ICONS = {
  zoomOut: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="9" cy="9" r="6"/><line x1="6" y1="9" x2="12" y2="9"/><line x1="13.5" y1="13.5" x2="17.5" y2="17.5"/></svg>',
  zoomIn: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="9" cy="9" r="6"/><line x1="9" y1="6" x2="9" y2="12"/><line x1="6" y1="9" x2="12" y2="9"/><line x1="13.5" y1="13.5" x2="17.5" y2="17.5"/></svg>',
  invert: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2.5" y="2.5" width="15" height="15" rx="2.5"/><path d="M10 2.5v15H5a2.5 2.5 0 0 1-2.5-2.5V5A2.5 2.5 0 0 1 5 2.5h5Z" fill="currentColor" stroke="none"/></svg>',
  windowing: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M10 3a7 7 0 0 1 0 14V3Z" fill="currentColor" stroke="none"/></svg>',
  flipH: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><line x1="10" y1="2.5" x2="10" y2="17.5" stroke-dasharray="2.5 2"/><polygon points="2.5,6 7.5,10 2.5,14"/><polygon points="17.5,6 12.5,10 17.5,14" fill="currentColor"/></svg>',
  orient: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2.5" y="3.5" width="15" height="13" rx="2"/><path d="M6 12V8h2a1.3 1.3 0 0 1 0 2.6H6m2 0L9.5 12"/><polyline points="12,10.2 13.4,11.6 15.8,8.5"/></svg>',
  caliper: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><line x1="3" y1="5" x2="3" y2="15"/><line x1="17" y1="5" x2="17" y2="15"/><line x1="3" y1="10" x2="17" y2="10"/><polyline points="6,7.5 3.3,10 6,12.5"/><polyline points="14,7.5 16.7,10 14,12.5"/></svg>',
  roi: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="5.5"/><circle cx="10" cy="10" r="1.6" fill="currentColor" stroke="none"/><line x1="10" y1="1.8" x2="10" y2="4.5"/><line x1="10" y1="15.5" x2="10" y2="18.2"/><line x1="1.8" y1="10" x2="4.5" y2="10"/><line x1="15.5" y1="10" x2="18.2" y2="10"/></svg>',
  lock: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4.5" y="9" width="11" height="8" rx="1.8"/><path d="M7 9V6.5a3 3 0 0 1 6 0V9"/></svg>',
  reset: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4.2 7.5A6.5 6.5 0 1 1 5 14"/><polyline points="3.5,3.5 4,7.8 8.3,7.3"/></svg>',
  films: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2.5" y="4" width="10" height="12" rx="1.5"/><path d="M14.5 6h2a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 16.5 17h-7A1.5 1.5 0 0 1 8 15.5"/></svg>',
  prev: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="12.5,5 7.5,10 12.5,15"/></svg>',
  next: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="7.5,5 12.5,10 7.5,15"/></svg>',
  close: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="5.5" y1="5.5" x2="14.5" y2="14.5"/><line x1="14.5" y1="5.5" x2="5.5" y2="14.5"/></svg>',
};

const ROI_CATEGORY_META = {
  pathology: {
    prefix: 'P',
    label: 'Patologi',
    badgeTitle: 'Temuan Patologis',
  },
  anatomy: {
    prefix: 'A',
    label: 'Anatomi & Kelayakan',
    badgeTitle: 'Anatomi / Kelayakan',
  },
  device: {
    prefix: 'D',
    label: 'Alat Medis',
    badgeTitle: 'Alat Medis & Artefak',
  },
  trap: {
    prefix: 'J',
    label: 'Jebakan / Cek Terakhir',
    badgeTitle: 'Zona Jebakan OSCE',
  },
};

// Maps systematic reporting taxonomy IDs to anatomical/pathological keywords on ROIs
const TAXONOMY_ROI_KEYWORDS = {
  core_cxr_heart: ['heart', 'jantung', 'cardiac', 'lvh', 'rvh', 'atrium', 'ventrikel', 'apeks', 'apex', 'kardiomegali', 'ctr', 'boot'],
  core_cxr_aorta: ['aorta', 'aortic', 'knob', 'arkus'],
  core_cxr_trachea: ['trachea', 'trakea', 'karina', 'carina', 'bronkus', 'bronchus', 'airway'],
  core_cxr_mediastinum: ['mediastin', 'paratrakea'],
  core_cxr_hila: ['hilus', 'hila', 'hilar', 'perihilar', 'parahiler'],
  core_cxr_bronchovascular: ['vaskul', 'vascul', 'vessel', 'ortograd', 'cephaliz', 'sefalisasi', 'bronkovaskul', 'bat-wing', 'kerley'],
  core_cxr_parenchyma: ['parenkim', 'infiltrat', 'konsolidasi', 'kavitas', 'cavity', 'abses', 'nodul', 'milier', 'miliary', 'massa', 'mass', 'atelektasis', 'kolaps', 'collapse', 'fibro', 'bronchogram', 'lobus'],
  core_cxr_diaphragm: ['diafragma', 'diaphragm', 'subdiafragma', 'crescent', 'gastric', 'lambung', 'tenting', 'mendatar'],
  core_cxr_pleura_angles: ['pleura', 'efusi', 'effusion', 'meniscus', 'meniskus', 'kostofrenikus', 'costophrenic', 'pneumotoraks', 'pneumothorax', 'avaskular', 'avascular', 'air-fluid', 'schwarte'],
  core_cxr_bones: ['iga', 'costa', 'rib', 'klavikula', 'clavic', 'skapula', 'scapula', 'vertebra', 'spinosus', 'humerus', 'tulang dinding'],
  core_cxr_soft_tissue_devices: ['ett', 'ntt', 'ngt', 'cvc', 'wsd', 'tube', 'selang', 'ekg', 'ecg', 'lead', 'kabel', 'lipatan kulit', 'skin fold', 'emfisema subkutis', 'soft tissue', 'jaringan lunak', 'mammae'],
  core_msk_alignment: ['align', 'dislokasi', 'subluksasi', 'angulasi', 'dorsal', 'volar', 'dinner', 'glenoid', 'kaput', 'overriding', 'sumbu'],
  core_msk_bone_density: ['densitas', 'trabekul', 'sklerosis', 'sclerosis', 'osteopen', 'subkondral'],
  core_msk_cortex_periosteum: ['korteks', 'cortex', 'periost', 'kalus', 'callus', 'fisis', 'physis', 'epifisis'],
  core_msk_fracture_lesion: ['fraktur', 'fracture', 'fx', 'garis fraktur', 'avulsi', 'greenstick', 'spiral', 'colles', 'kominutif', 'intak'],
  core_msk_joint_space: ['sendi', 'joint', 'celah', 'osteofit', 'osteophyte', 'artikul', 'tibial spine', 'eminensia', 'femorotibia', 'radioulnar', 'radiokarpal'],
  core_msk_soft_tissue: ['soft tissue', 'jaringan lunak', 'swelling', 'bengkak', 'pembengkakan', 'fat pad'],
  core_abd_free_air: ['udara bebas', 'free air', 'crescent', 'subdiafragma', 'pneumoperitoneum'],
  core_abd_bowel_gas: ['usus', 'bowel', 'dilatasi', 'coiled', 'herringbone', 'valvula'],
  core_abd_air_fluid_level: ['air-fluid', 'step-ladder', 'batas udara-cairan'],
  core_abd_radiopaque_calc: ['batu', 'stone', 'calculus', 'staghorn', 'radioopak', 'kalsifikasi', 'kaliks'],
  core_abd_psoas_line: ['psoas'],
  core_abd_renal_contour: ['ginjal', 'renal', 'nefrolitiasis'],
  core_abd_preperitoneal_fat: ['preperitoneal', 'fat line', 'lemak'],
  core_abd_bones_soft_tissue: ['vertebra', 'lumbal', 'pelvis', 'tulang'],
};

function extractShortMarker(markerText) {
  const raw = cleanText(markerText);
  if (!raw) return 'R / L';
  if (/L\s*AP\s*SUPINE/i.test(raw)) return 'L AP SUPINE';
  if (/\bDx\b/i.test(raw) && /\bSin\b/i.test(raw)) return 'Dx / Sin';
  if (/\bSin\b/i.test(raw)) return 'Sin (Kiri)';
  if (/tidak tampak/i.test(raw) || /tanpa marker/i.test(raw)) return 'Anatomis';
  const quoted = raw.match(/['"]([RLD]|Dx|Sin|AP|PA)['"]/i);
  if (quoted) return quoted[1].toUpperCase();
  if (/\bmarker\s+L\b/i.test(raw) || /^L\b/.test(raw)) return 'L';
  if (/\bmarker\s+D\b/i.test(raw) || /^D\b/.test(raw)) return 'D (Kanan)';
  if (/\bmarker\s+R\b/i.test(raw) || /^R\b/.test(raw)) return 'R';
  return raw.length <= 14 ? raw : 'R / L';
}

function normalizeRoiCategory(roi) {
  const cat = String(roi.category || '').toLowerCase();
  if (cat === 'pathology' || (!cat && roi.isPathology === true)) return 'pathology';
  if (cat === 'device') return 'device';
  if (cat === 'trap' || cat === 'hidden_zone') return 'trap';
  return 'anatomy';
}

function normalizeCaseForViewer(caseObj) {
  if (!caseObj) return null;
  const img = caseObj.image || {};
  const vig = caseObj.vignette || caseObj.clinicalVignette || {};
  const adeq = caseObj.adequacy || caseObj.technicalAdequacy || {};
  const attr = img.attribution || caseObj.attribution || {};

  const width = Number(img.width) || 1200;
  const height = Number(img.height) || 1350;
  const markerFull = cleanText(img.markerText || img.markerVisible || img.marker || 'Marker sesuai orientasi anatomis standar.');
  const markerCode = extractShortMarker(markerFull);

  const companionRaw = img.companionImage || null;
  const compAttr = (companionRaw && companionRaw.attribution) || {};
  const companion = companionRaw && companionRaw.localPath
    ? {
        localPath: cleanText(companionRaw.localPath),
        width: Number(companionRaw.width) || 1200,
        height: Number(companionRaw.height) || 1000,
        projection: cleanText(companionRaw.projection || 'AP Supine'),
        markerFull: cleanText(companionRaw.markerText || 'Proyeksi AP Supine bedside'),
        markerCode: extractShortMarker(companionRaw.markerText || 'AP'),
        label: cleanText(companionRaw.label || 'Film Pembanding (AP Supine)'),
        description: cleanText(companionRaw.description || 'Foto pembanding proyeksi AP Supine untuk evaluasi perubahan distribusi cairan atau posisi selang medis.'),
        attribution: compAttr.author || compAttr.sourceTitle
          ? {
              sourceTitle: cleanText(compAttr.sourceTitle || 'Wikimedia Commons / Radiopaedia'),
              sourceUrl: cleanText(compAttr.sourceUrl || ''),
              author: cleanText(compAttr.author || 'Kontributor Medis Terbuka'),
              license: cleanText(compAttr.license || 'CC BY-SA'),
              licenseUrl: cleanText(compAttr.licenseUrl || 'https://creativecommons.org/licenses/'),
            }
          : null,
      }
    : null;

  const catCounters = { pathology: 0, anatomy: 0, device: 0, trap: 0 };
  const rois = Array.isArray(caseObj.rois)
    ? caseObj.rois.map((r, idx) => {
        const category = normalizeRoiCategory(r);
        catCounters[category] += 1;
        const prefix = ROI_CATEGORY_META[category].prefix;
        return {
          id: cleanText(r.id || `roi-${idx + 1}`),
          code: `${prefix}${catCounters[category]}`,
          label: cleanText(r.label || `Area Evaluasi ${idx + 1}`),
          category,
          taxonomyId: r.taxonomyId ? cleanText(r.taxonomyId) : null,
          x: clamp(Number(r.x) || 50, 2, 98),
          y: clamp(Number(r.y) || 50, 2, 98),
          r: clamp(Number(r.r) || 8, 3.5, 34),
          finding: cleanText(r.finding || r.description || ''),
          teachingTip: cleanText(r.teachingTip || ''),
          raw: r,
        };
      })
    : [];

  const ctrRaw = caseObj.ctrMeasurement || null;
  let ctr = null;
  if (ctrRaw) {
    const midlineX = Number.isFinite(Number(ctrRaw.midlineX)) ? Number(ctrRaw.midlineX) : 50;
    const rightHeartX = Number.isFinite(Number(ctrRaw.rightHeartX)) ? Number(ctrRaw.rightHeartX) : 35;
    const leftHeartX = Number.isFinite(Number(ctrRaw.leftHeartX)) ? Number(ctrRaw.leftHeartX) : 70;
    const innerThoraxLeftX = Number.isFinite(Number(ctrRaw.innerThoraxLeftX)) ? Number(ctrRaw.innerThoraxLeftX) : 12;
    const innerThoraxRightX = Number.isFinite(Number(ctrRaw.innerThoraxRightX)) ? Number(ctrRaw.innerThoraxRightX) : 88;
    const thoraxY = Number.isFinite(Number(ctrRaw.thoraxY)) ? Number(ctrRaw.thoraxY) : 76;
    const heartYRight = Number.isFinite(Number(ctrRaw.heartYRight)) ? Number(ctrRaw.heartYRight) : clamp(thoraxY - 11, 20, 90);
    const heartYLeft = Number.isFinite(Number(ctrRaw.heartYLeft)) ? Number(ctrRaw.heartYLeft) : clamp(thoraxY - 7, 20, 90);

    const evaluable = ctrRaw.evaluable !== false && adeq.ctrValid !== false;
    const rawPct = ctrRaw.calculatedCtrPercent ?? ctrRaw.estimatedCtrPercent;
    const computedPct = ((Math.abs(midlineX - rightHeartX) + Math.abs(leftHeartX - midlineX)) / Math.max(5, Math.abs(innerThoraxRightX - innerThoraxLeftX))) * 100;

    ctr = {
      evaluable,
      invalidReason: cleanText(
        ctrRaw.invalidReason ||
        adeq.ctrInvalidReason ||
        (adeq.magnification && adeq.magnification.reason) ||
        'Proyeksi AP / Supine atau batas jantung tertutup opasitas menyebabkan perhitungan CTR tidak valid.'
      ),
      midlineX,
      rightHeartX,
      leftHeartX,
      heartYRight,
      heartYLeft,
      innerThoraxLeftX,
      innerThoraxRightX,
      thoraxY,
      calculatedCtrPercent: rawPct != null && Number.isFinite(Number(rawPct)) ? Number(rawPct) : (evaluable ? Number(computedPct.toFixed(1)) : null),
      interpretation: cleanText(
        ctrRaw.interpretation ||
        (evaluable
          ? (computedPct <= 50 ? 'CTR <= 50% (Jantung kesan tidak membesar pada PA erect)' : 'CTR > 50% (Kardiomegali pada PA erect adekuat)')
          : 'CTR tidak dapat dijadikan dasar diagnosis kardiomegali pada foto ini.')
      ),
    };
  }

  const organCategory = cleanText(caseObj.organCategory || 'toraks');
  const modality = cleanText(
    caseObj.modality ||
    (organCategory === 'toraks'
      ? 'Foto Polos Toraks'
      : organCategory === 'muskuloskeletal'
        ? 'Foto Polos Tulang & Sendi'
        : 'Foto Polos Abdomen / BNO')
  );

  return {
    id: cleanText(caseObj.id || 'kasus'),
    number: caseObj.number || caseObj.caseNumber || 1,
    title: cleanText(caseObj.title || modality),
    blindTitle: cleanText(caseObj.blindTitle || `Kasus #${String(caseObj.number || 1).padStart(2, '0')}: ${modality}`),
    organCategory,
    modality,
    projection: cleanText(caseObj.projection || img.projection || adeq.projection || '-'),
    localPath: cleanText(img.localPath || ''),
    width,
    height,
    markerFull,
    markerCode,
    companion,
    patientName: cleanText(vig.patientName || 'Pasien Stasiun OSCE'),
    ageSex: [vig.age != null ? `${vig.age} th` : '', cleanText(vig.sex || '')].filter(Boolean).join(' / ') || '-',
    dob: cleanText(vig.dob || ''),
    mrn: cleanText(vig.mrn || 'RM-KKD3'),
    examDate: cleanText(vig.examDate || '-'),
    ctrValid: ctr ? ctr.evaluable : Boolean(adeq.ctrValid),
    ctrInvalidReason: cleanText(
      (ctr && ctr.invalidReason) ||
      adeq.ctrInvalidReason ||
      'Perhitungan CTR hanya valid pada Foto Polos Toraks proyeksi PA Erect dengan batas jantung tegas.'
    ),
    ctr,
    rois,
    attribution: {
      sourceTitle: cleanText(attr.sourceTitle || attr.fileTitle || img.sourceTitle || 'Wikimedia Commons / Radiopaedia'),
      sourceUrl: cleanText(attr.sourceUrl || img.commonsUrl || img.originalImageUrl || ''),
      author: cleanText(attr.author || img.author || 'Kontributor Medis Terbuka'),
      license: cleanText(attr.license || img.license || 'CC BY-SA'),
      licenseUrl: cleanText(attr.licenseUrl || img.licenseUrl || 'https://creativecommons.org/licenses/'),
    },
  };
}

function defaultStudentCtr() {
  return {
    midlineX: 50.0,
    rightHeartX: 37.0,
    leftHeartX: 68.0,
    heartYRight: 60.0,
    heartYLeft: 65.0,
    innerThoraxLeftX: 13.0,
    innerThoraxRightX: 87.0,
    thoraxY: 75.0,
  };
}

export function createPacsViewer(containerEl, caseObj, options = {}) {
  if (!containerEl) {
    throw new Error('createPacsViewer membutuhkan elemen DOM containerEl yang valid.');
  }

  const uid = `pacs-${++viewerInstanceCounter}`;

  const state = {
    rawCase: caseObj || null,
    norm: normalizeCaseForViewer(caseObj),
    blindMode: Boolean(options.blindMode),
    onRoiSelect: typeof options.onRoiSelect === 'function' ? options.onRoiSelect : null,
    onOrientationVerified: typeof options.onOrientationVerified === 'function' ? options.onOrientationVerified : null,

    // Active film view: 'primary' | 'companion' | 'compare'
    filmMode: 'primary',
    imgStatus: 'loading', // 'loading' | 'ready' | 'error'
    retryCount: 0,

    // PACS Transform & Densitometry State
    zoom: 1,
    panX: 0,
    panY: 0,
    inverted: false,
    brightness: 100,
    contrast: 100,
    isFlipped: false,

    // Active Subdrawer: null | 'window' | 'orient' | 'ctr' | 'roi-filter'
    openDrawer: null,
    orientationVerdict: null, // null | { isCorrect: boolean, message: string }

    // CTR Caliper State
    ctrOverlayMode: 'off', // 'off' | 'student' | 'reference'
    studentCtr: defaultStudentCtr(),
    ctrConclusion: null, // null | { tone: 'warn'|'error'|'valid', title: string, body: string }

    // ROI Overlay State
    roisVisible: !options.blindMode && Boolean(options.showRoisInitially),
    roiCategoryFilter: 'all', // 'all' | 'pathology' | 'anatomy' | 'device' | 'trap'
    activeRoiId: null,
    taxonomyMatchIds: new Set(),

    hudMessage: '',
  };

  let hudTimer = null;
  let activeDrag = null; // { type: 'pan' | 'caliper', pointerId, ... }
  const activePointers = new Map();
  let pinchInitialDist = null;
  let pinchInitialZoom = 1;

  // DOM References populated on mountShell()
  let refs = {};

  function showHudToast(msg, durationMs = 2600) {
    state.hudMessage = cleanText(msg);
    if (!refs.hudToast) return;
    if (!state.hudMessage) {
      refs.hudToast.hidden = true;
      return;
    }
    refs.hudToast.textContent = state.hudMessage;
    refs.hudToast.hidden = false;
    if (hudTimer) clearTimeout(hudTimer);
    hudTimer = setTimeout(() => {
      if (refs.hudToast) refs.hudToast.hidden = true;
    }, durationMs);
  }

  function getActiveFilmDimensions() {
    if (!state.norm) return { width: 1200, height: 1350, src: '' };
    if (state.filmMode === 'companion' && state.norm.companion) {
      return {
        width: state.norm.companion.width,
        height: state.norm.companion.height,
        src: state.norm.companion.localPath,
      };
    }
    return {
      width: state.norm.width,
      height: state.norm.height,
      src: state.norm.localPath,
    };
  }

  function computeFilterCss() {
    const parts = [];
    if (state.inverted) parts.push('invert(1)');
    if (state.brightness !== 100) parts.push(`brightness(${state.brightness}%)`);
    if (state.contrast !== 100) parts.push(`contrast(${state.contrast}%)`);
    return parts.length ? parts.join(' ') : 'none';
  }

  function clampPan(nextPanX, nextPanY, zoomVal = state.zoom) {
    if (zoomVal <= 1.001 || !refs.viewport || !refs.stage) {
      return { x: 0, y: 0 };
    }
    const baseW = refs.stage.offsetWidth || 320;
    const baseH = refs.stage.offsetHeight || 360;
    const vpW = refs.viewport.clientWidth || 320;
    const vpH = refs.viewport.clientHeight || 360;
    const maxX = Math.max(24, (baseW * zoomVal - vpW) / 2 + 48);
    const maxY = Math.max(24, (baseH * zoomVal - vpH) / 2 + 48);
    return {
      x: clamp(nextPanX, -maxX, maxX),
      y: clamp(nextPanY, -maxY, maxY),
    };
  }

  function applyStageTransform() {
    if (!refs.root) return;
    refs.root.style.setProperty('--pacs-img-filter', computeFilterCss());

    if (refs.viewport) {
      refs.viewport.classList.toggle('is-zoomed', state.zoom > 1.001 && state.filmMode !== 'compare');
    }

    if (refs.stage && state.filmMode !== 'compare') {
      const clamped = clampPan(state.panX, state.panY, state.zoom);
      state.panX = clamped.x;
      state.panY = clamped.y;
      refs.stage.style.transform = `translate3d(${state.panX.toFixed(1)}px, ${state.panY.toFixed(1)}px, 0) scale(${state.zoom.toFixed(3)})`;
    }

    if (refs.filmImg) {
      refs.filmImg.style.transform = state.isFlipped ? 'scaleX(-1)' : 'none';
    }

    if (refs.zoomBtn) {
      refs.zoomBtn.textContent = `${Math.round(state.zoom * 100)}%`;
    }
  }

  function mapFilmX(xPct) {
    return state.isFlipped ? 100 - xPct : xPct;
  }

  function unmapFilmX(stageXPct) {
    return state.isFlipped ? 100 - stageXPct : stageXPct;
  }

  function computeStudentCtrMetrics() {
    const s = state.studentCtr;
    const a = Math.abs(s.midlineX - s.rightHeartX);
    const b = Math.abs(s.leftHeartX - s.midlineX);
    const ab = a + b;
    const c = Math.max(5, Math.abs(s.innerThoraxRightX - s.innerThoraxLeftX));
    const pct = (ab / c) * 100;
    return { a, b, ab, c, pct };
  }

  function getFilteredRois() {
    if (!state.norm) return [];
    if (state.roiCategoryFilter === 'all') return state.norm.rois;
    return state.norm.rois.filter((r) => r.category === state.roiCategoryFilter);
  }

  // Renders only the SVG overlay contents (ROIs + CTR vectors) inside .pacs-overlay-svg
  function renderSvgOverlay() {
    if (!refs.overlaySvg || !state.norm || state.filmMode === 'compare') return;
    const dims = getActiveFilmDimensions();
    const vbW = 1000;
    const vbH = Math.max(400, Math.round(1000 * (dims.height / Math.max(1, dims.width))));
    refs.overlaySvg.setAttribute('viewBox', `0 0 ${vbW} ${vbH}`);

    const minDim = Math.min(vbW, vbH);
    const fragments = [];

    // 1. Render CTR Overlay (only on primary film where anatomical coordinates match)
    if (state.filmMode === 'primary' && state.ctrOverlayMode !== 'off') {
      const isRef = state.ctrOverlayMode === 'reference' && !state.blindMode && state.norm.ctr;
      const src = isRef ? state.norm.ctr : state.studentCtr;
      const isInvalidRef = Boolean(isRef && !state.norm.ctr.evaluable);

      const midX = (mapFilmX(src.midlineX) / 100) * vbW;
      const rhX = (mapFilmX(src.rightHeartX) / 100) * vbW;
      const lhX = (mapFilmX(src.leftHeartX) / 100) * vbW;
      const tlX = (mapFilmX(src.innerThoraxLeftX) / 100) * vbW;
      const trX = (mapFilmX(src.innerThoraxRightX) / 100) * vbW;

      const hyR = (src.heartYRight / 100) * vbH;
      const hyL = (src.heartYLeft / 100) * vbH;
      const ty = (src.thoraxY / 100) * vbH;

      const topSpineY = vbH * 0.14;
      const botSpineY = Math.min(vbH * 0.9, ty + vbH * 0.08);

      const aClass = isInvalidRef ? 'pacs-ctr-line pacs-ctr-line--invalid' : 'pacs-ctr-line pacs-ctr-line--heart-a';
      const bClass = isInvalidRef ? 'pacs-ctr-line pacs-ctr-line--invalid' : 'pacs-ctr-line pacs-ctr-line--heart-b';
      const cClass = 'pacs-ctr-line pacs-ctr-line--thorax-c';

      // Vertical spinous process midline + horizontal segments A, B, C
      fragments.push(`
        <g class="pacs-ctr-layer">
          <line class="pacs-ctr-line pacs-ctr-line--midline" x1="${midX.toFixed(1)}" y1="${topSpineY.toFixed(1)}" x2="${midX.toFixed(1)}" y2="${botSpineY.toFixed(1)}" />
          <line class="${cClass}" x1="${tlX.toFixed(1)}" y1="${ty.toFixed(1)}" x2="${trX.toFixed(1)}" y2="${ty.toFixed(1)}" />
          <line class="${cClass}" x1="${tlX.toFixed(1)}" y1="${(ty - 16).toFixed(1)}" x2="${tlX.toFixed(1)}" y2="${(ty + 16).toFixed(1)}" />
          <line class="${cClass}" x1="${trX.toFixed(1)}" y1="${(ty - 16).toFixed(1)}" x2="${trX.toFixed(1)}" y2="${(ty + 16).toFixed(1)}" />

          <line class="${aClass}" x1="${rhX.toFixed(1)}" y1="${hyR.toFixed(1)}" x2="${midX.toFixed(1)}" y2="${hyR.toFixed(1)}" />
          <line class="${aClass}" x1="${rhX.toFixed(1)}" y1="${(hyR - 14).toFixed(1)}" x2="${rhX.toFixed(1)}" y2="${(hyR + 14).toFixed(1)}" />

          <line class="${bClass}" x1="${midX.toFixed(1)}" y1="${hyL.toFixed(1)}" x2="${lhX.toFixed(1)}" y2="${hyL.toFixed(1)}" />
          <line class="${bClass}" x1="${lhX.toFixed(1)}" y1="${(hyL - 14).toFixed(1)}" x2="${lhX.toFixed(1)}" y2="${(hyL + 14).toFixed(1)}" />
      `);

      // Segment Labels (A, B, C, Midline)
      const midA = (rhX + midX) / 2;
      const midB = (midX + lhX) / 2;
      const midC = (tlX + trX) / 2;

      const cLabelText = isRef
        ? (isInvalidRef ? 'CTR TIDAK VALID' : `C (CTR ${state.norm.ctr.calculatedCtrPercent}%)`)
        : `C (CTR ${computeStudentCtrMetrics().pct.toFixed(1)}%)`;
      const cLabelWidth = Math.max(134, Math.round(cLabelText.length * 10.6 + 24));

      fragments.push(`
        <g transform="translate(${midX.toFixed(1)}, ${(topSpineY + 14).toFixed(1)})">
          <rect class="pacs-ctr-svg-label-bg" x="-52" y="-13" width="104" height="26" rx="5" />
          <text class="pacs-ctr-svg-label-text" font-size="16">MIDLINE</text>
        </g>
        <g transform="translate(${midA.toFixed(1)}, ${(hyR - 20).toFixed(1)})">
          <rect class="pacs-ctr-svg-label-bg" x="-22" y="-13" width="44" height="26" rx="5" />
          <text class="pacs-ctr-svg-label-text" font-size="17">A</text>
        </g>
        <g transform="translate(${midB.toFixed(1)}, ${(hyL - 20).toFixed(1)})">
          <rect class="pacs-ctr-svg-label-bg" x="-22" y="-13" width="44" height="26" rx="5" />
          <text class="pacs-ctr-svg-label-text" font-size="17">B</text>
        </g>
        <g transform="translate(${midC.toFixed(1)}, ${(ty + 22).toFixed(1)})">
          <rect class="pacs-ctr-svg-label-bg" x="${(-cLabelWidth / 2).toFixed(1)}" y="-13" width="${cLabelWidth}" height="26" rx="5" />
          <text class="pacs-ctr-svg-label-text" font-size="16">${cLabelText}</text>
        </g>
      `);

      // Interactive Draggable Handles when in Student Caliper mode
      if (state.ctrOverlayMode === 'student') {
        const handles = [
          { key: 'midline', x: midX, y: topSpineY + 52, stroke: '#EDF2F7', xy: false, label: 'Geser garis tengah prosesus spinosus' },
          { key: 'rightHeart', x: rhX, y: hyR, stroke: '#22B8CF', xy: true, label: 'Geser batas kanan maksimal jantung (A)' },
          { key: 'leftHeart', x: lhX, y: hyL, stroke: '#66D9E8', xy: true, label: 'Geser batas kiri maksimal jantung (B)' },
          { key: 'thoraxLeft', x: tlX, y: ty, stroke: '#FFD43B', xy: true, label: 'Geser dinding dalam toraks kanan pasien (C1)' },
          { key: 'thoraxRight', x: trX, y: ty, stroke: '#FFD43B', xy: true, label: 'Geser dinding dalam toraks kiri pasien (C2)' },
        ];

        for (const h of handles) {
          fragments.push(`
            <g class="pacs-ctr-handle ${h.xy ? 'pacs-ctr-handle--xy' : ''}"
               data-caliper-handle="${h.key}"
               role="slider"
               tabindex="0"
               aria-label="${escapeHtml(h.label)}"
               aria-valuemin="2"
               aria-valuemax="98"
               aria-valuenow="${Math.round((h.x / vbW) * 100)}"
               transform="translate(${h.x.toFixed(1)}, ${h.y.toFixed(1)})">
              <circle class="pacs-ctr-handle-hit" r="30" />
              <circle class="pacs-ctr-handle-knob" r="11" stroke="${h.stroke}" />
              <line x1="-5" y1="0" x2="5" y2="0" stroke="${h.stroke}" stroke-width="2" vector-effect="non-scaling-stroke" />
              <line x1="0" y1="-5" x2="0" y2="5" stroke="${h.stroke}" stroke-width="2" vector-effect="non-scaling-stroke" />
            </g>
          `);
        }
      }

      fragments.push('</g>');
    }

    // 2. Render Anatomical & Pathological ROI Circles (locked in blindMode)
    if (!state.blindMode && state.roisVisible && state.filmMode === 'primary') {
      const visibleRois = getFilteredRois();
      for (const roi of visibleRois) {
        const cx = (mapFilmX(roi.x) / 100) * vbW;
        const cy = (roi.y / 100) * vbH;
        const rad = Math.max(26, (roi.r / 100) * minDim);
        const hitRad = Math.max(rad, 32);
        const isActive = state.activeRoiId === roi.id;
        const isTaxMatch = state.taxonomyMatchIds.has(roi.id);
        const tagY = cy - rad > 32 ? cy - rad - 16 : cy + rad + 18;

        // Distinct badge geometry per category (R-39: never color alone)
        let tagShapeSvg = '';
        if (roi.category === 'pathology') {
          // Chamfered octagon tag + crosshair ticks on ring
          tagShapeSvg = `<polygon class="pacs-roi-tag-bg" points="-26,-13 26,-13 32,-6 32,6 26,13 -26,13 -32,6 -32,-6" />`;
        } else if (roi.category === 'device') {
          // Crisp rectangular bracket tag
          tagShapeSvg = `<rect class="pacs-roi-tag-bg" x="-29" y="-13" width="58" height="26" rx="2" />`;
        } else if (roi.category === 'trap') {
          // Pointed hex warning tag
          tagShapeSvg = `<polygon class="pacs-roi-tag-bg" points="-24,-13 24,-13 33,0 24,13 -24,13 -33,0" />`;
        } else {
          // Rounded anatomical capsule tag
          tagShapeSvg = `<rect class="pacs-roi-tag-bg" x="-28" y="-13" width="56" height="26" rx="10" />`;
        }

        const pathologyCrosshairs = roi.category === 'pathology'
          ? `<line class="pacs-roi-tick" x1="${cx.toFixed(1)}" y1="${(cy - rad - 7).toFixed(1)}" x2="${cx.toFixed(1)}" y2="${(cy - rad + 5).toFixed(1)}" stroke="#FF6B6B" />
             <line class="pacs-roi-tick" x1="${cx.toFixed(1)}" y1="${(cy + rad - 5).toFixed(1)}" x2="${cx.toFixed(1)}" y2="${(cy + rad + 7).toFixed(1)}" stroke="#FF6B6B" />
             <line class="pacs-roi-tick" x1="${(cx - rad - 7).toFixed(1)}" y1="${cy.toFixed(1)}" x2="${(cx - rad + 5).toFixed(1)}" y2="${cy.toFixed(1)}" stroke="#FF6B6B" />
             <line class="pacs-roi-tick" x1="${(cx + rad - 5).toFixed(1)}" y1="${cy.toFixed(1)}" x2="${(cx + rad + 7).toFixed(1)}" y2="${cy.toFixed(1)}" stroke="#FF6B6B" />`
          : '';

        fragments.push(`
          <g class="pacs-roi-node pacs-roi-node--${roi.category} ${isActive ? 'is-active' : ''} ${isTaxMatch ? 'is-taxonomy-match' : ''}"
             data-roi-id="${escapeHtml(roi.id)}"
             role="button"
             tabindex="0"
             aria-pressed="${isActive ? 'true' : 'false'}"
             aria-label="${escapeHtml(`${roi.code} (${ROI_CATEGORY_META[roi.category].badgeTitle}): ${roi.label}`)}">
            <circle class="pacs-roi-hit" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${hitRad.toFixed(1)}" />
            <circle class="pacs-roi-focus-halo" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(rad + 6).toFixed(1)}" />
            <circle class="pacs-roi-ring" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rad.toFixed(1)}" />
            ${pathologyCrosshairs}
            <g transform="translate(${cx.toFixed(1)}, ${tagY.toFixed(1)})">
              ${tagShapeSvg}
              <text class="pacs-roi-tag-text" font-size="15.5">${escapeHtml(roi.code)}</text>
            </g>
          </g>
        `);
      }
    }

    refs.overlaySvg.innerHTML = fragments.join('');
  }

  function renderFilmHeader() {
    if (!refs.filmStrip || !state.norm) return;
    const n = state.norm;
    const isCompanion = state.filmMode === 'companion' && n.companion;
    const projectionDisplay = state.blindMode
      ? n.modality
      : (isCompanion ? `${n.modality} (${n.companion.label})` : `${n.modality} - ${n.projection}`);

    const activeMarkerCode = isCompanion ? n.companion.markerCode : n.markerCode;
    const activeMarkerFull = isCompanion ? n.companion.markerFull : n.markerFull;
    const markerDisplay = state.isFlipped ? `${activeMarkerCode} [TERBALIK]` : activeMarkerCode;

    refs.filmStrip.innerHTML = `
      <div class="pacs-film-top-row">
        <div class="pacs-film-id-grid">
          <div class="pacs-id-cell">
            <span class="pacs-id-label">NO. RM</span>
            <span class="pacs-id-value pacs-id-value--mono">${escapeHtml(n.mrn)}</span>
          </div>
          <div class="pacs-id-cell">
            <span class="pacs-id-label">PASIEN (NAMA, USIA/JK)</span>
            <span class="pacs-id-value">${escapeHtml(n.patientName)}</span>
            <span class="pacs-id-sub">${escapeHtml(n.ageSex)}${n.dob ? ` · TTL ${escapeHtml(n.dob)}` : ''}</span>
          </div>
          <div class="pacs-id-cell">
            <span class="pacs-id-label">TGL PEMERIKSAAN</span>
            <span class="pacs-id-value pacs-id-value--mono">${escapeHtml(n.examDate)}</span>
          </div>
          <div class="pacs-id-cell">
            <span class="pacs-id-label">${state.blindMode ? 'MODALITAS FILM' : 'PROYEKSI & MODALITAS'}</span>
            <span class="pacs-id-value">${escapeHtml(projectionDisplay)}</span>
          </div>
        </div>
        <div class="pacs-marker-cluster">
          <div class="pacs-marker-badge ${state.isFlipped ? 'is-flipped' : ''}"
               title="${escapeHtml(state.blindMode ? 'Periksa posisi penanda R/L pada sudut film radiografi' : activeMarkerFull)}">
            <span class="pacs-marker-badge__tag">MARKER</span>
            <span class="pacs-marker-badge__code">${escapeHtml(markerDisplay)}</span>
          </div>
        </div>
      </div>
      <div class="pacs-film-status-row">
        <div class="pacs-film-caption">
          ${state.blindMode
            ? `<strong>${escapeHtml(n.blindTitle)}</strong> · Evaluasi mandiri tanpa bocoran diagnosis`
            : `<strong>Diagnosis Kasus:</strong> ${escapeHtml(n.title)}`}
        </div>
        ${state.blindMode
          ? `<span class="pacs-blind-pill">${ICONS.lock} Mode Ujian Buta Aktif</span>`
          : `<span class="pacs-open-pill">Anotasi & Kunci Jawaban Terbuka</span>`}
      </div>
    `;
  }

  function renderCompanionBar() {
    if (!refs.companionBar || !state.norm) return;
    const comp = state.norm.companion;
    if (!comp) {
      refs.companionBar.hidden = true;
      refs.companionBar.innerHTML = '';
      return;
    }

    refs.companionBar.hidden = false;
    const primaryTabLabel = state.blindMode ? 'Film A (Utama)' : `Film Utama (${state.norm.projection})`;
    const companionTabLabel = state.blindMode ? 'Film B (Pembanding ICU)' : comp.label;

    refs.companionBar.innerHTML = `
      <span class="pacs-companion-label">${ICONS.films} Perbandingan 2 Posisi Film:</span>
      <div class="pacs-companion-tabs" role="tablist" aria-label="Pilih film radiografi">
        <button type="button" role="tab" class="pacs-companion-tab" data-film-mode="primary" aria-selected="${state.filmMode === 'primary' ? 'true' : 'false'}">
          ${escapeHtml(primaryTabLabel)}
        </button>
        <button type="button" role="tab" class="pacs-companion-tab" data-film-mode="companion" aria-selected="${state.filmMode === 'companion' ? 'true' : 'false'}">
          ${escapeHtml(companionTabLabel)}
        </button>
        <button type="button" role="tab" class="pacs-companion-tab" data-film-mode="compare" aria-selected="${state.filmMode === 'compare' ? 'true' : 'false'}">
          Sandingkan 2 Film
        </button>
      </div>
    `;
  }

  function syncToolbarState() {
    if (!refs.toolbar || !state.norm) return;
    const isCompare = state.filmMode === 'compare';

    if (refs.zoomOutBtn) refs.zoomOutBtn.disabled = isCompare || state.zoom <= 1.001;
    if (refs.zoomInBtn) refs.zoomInBtn.disabled = isCompare || state.zoom >= 3.999;
    if (refs.zoomBtn) {
      refs.zoomBtn.disabled = isCompare;
      refs.zoomBtn.textContent = `${Math.round(state.zoom * 100)}%`;
    }
    if (refs.invertBtn) refs.invertBtn.setAttribute('aria-pressed', state.inverted ? 'true' : 'false');
    if (refs.windowBtn) refs.windowBtn.setAttribute('aria-expanded', state.openDrawer === 'window' ? 'true' : 'false');
    if (refs.flipBtn) refs.flipBtn.setAttribute('aria-pressed', state.isFlipped ? 'true' : 'false');
    if (refs.orientBtn) refs.orientBtn.setAttribute('aria-expanded', state.openDrawer === 'orient' ? 'true' : 'false');
    if (refs.ctrBtn) {
      const ctrActive = state.openDrawer === 'ctr' || state.ctrOverlayMode !== 'off';
      refs.ctrBtn.setAttribute('aria-expanded', state.openDrawer === 'ctr' ? 'true' : 'false');
      refs.ctrBtn.setAttribute('aria-pressed', ctrActive ? 'true' : 'false');
    }
    if (refs.roiBtn) {
      if (state.blindMode) {
        refs.roiBtn.setAttribute('aria-disabled', 'true');
        refs.roiBtn.setAttribute('aria-pressed', 'false');
        refs.roiBtn.title = 'Terkunci saat ujian berlangsung - terbuka setelah jawaban dikumpulkan';
        refs.roiBtn.innerHTML = `${ICONS.lock} <span class="pacs-btn-text">ROI Terkunci</span>`;
      } else {
        const hasRois = state.norm.rois.length > 0;
        refs.roiBtn.removeAttribute('aria-disabled');
        refs.roiBtn.disabled = !hasRois || state.filmMode !== 'primary';
        refs.roiBtn.setAttribute('aria-pressed', state.roisVisible ? 'true' : 'false');
        refs.roiBtn.title = hasRois
          ? 'Tampilkan atau sembunyikan pin anatomi & patologi (ROI)'
          : 'Tidak ada anotasi ROI pada film ini';
        refs.roiBtn.innerHTML = `${ICONS.roi} <span class="pacs-btn-text">Pin ROI</span> <span class="pacs-count-chip">${state.norm.rois.length}</span>`;
      }
    }
  }

  function renderSubdrawer() {
    if (!refs.subdrawer || !state.norm) return;

    // Show ROI category filter strip automatically when ROIs are active and no other drawer is open
    const effectiveDrawer = state.openDrawer || (!state.blindMode && state.roisVisible && state.filmMode === 'primary' ? 'roi-filter' : null);

    if (!effectiveDrawer) {
      refs.subdrawer.hidden = true;
      refs.subdrawer.innerHTML = '';
      return;
    }

    refs.subdrawer.hidden = false;

    if (effectiveDrawer === 'window') {
      refs.subdrawer.innerHTML = `
        <div class="pacs-subdrawer-head">
          <h3 class="pacs-subdrawer-title">Pengaturan Windowing Radiografi (Kecerahan & Kontras)</h3>
          <button type="button" class="pacs-chip-btn" data-action="close-drawer">Tutup Panel</button>
        </div>
        <div class="pacs-window-grid">
          <div class="pacs-slider-field">
            <div class="pacs-slider-label-row">
              <label for="${uid}-brightness">Kecerahan (Brightness)</label>
              <span class="pacs-slider-val" id="${uid}-brightness-val">${state.brightness}%</span>
            </div>
            <input id="${uid}-brightness" class="pacs-range-input" type="range" min="50" max="180" step="5" value="${state.brightness}" data-slider="brightness" />
          </div>
          <div class="pacs-slider-field">
            <div class="pacs-slider-label-row">
              <label for="${uid}-contrast">Kontras Densitas (Contrast)</label>
              <span class="pacs-slider-val" id="${uid}-contrast-val">${state.contrast}%</span>
            </div>
            <input id="${uid}-contrast" class="pacs-range-input" type="range" min="50" max="220" step="5" value="${state.contrast}" data-slider="contrast" />
          </div>
        </div>
        <div class="pacs-preset-row">
          <button type="button" class="pacs-chip-btn ${state.brightness === 100 && state.contrast === 100 && !state.inverted ? 'is-active' : ''}" data-window-preset="100,100,0">Reset Window (100/100)</button>
          <button type="button" class="pacs-chip-btn" data-window-preset="108,145,0">Parenkim & Milier</button>
          <button type="button" class="pacs-chip-btn" data-window-preset="92,165,0">Tulang & Korteks</button>
          <button type="button" class="pacs-chip-btn" data-window-preset="105,155,1">Film Negatif Pleura/Selang</button>
        </div>
      `;
      return;
    }

    if (effectiveDrawer === 'orient') {
      const verdictHtml = state.orientationVerdict
        ? `<div class="pacs-alert-box ${state.orientationVerdict.isCorrect ? 'pacs-alert-box--valid' : 'pacs-alert-box--error'}" role="status">
             <strong>${state.orientationVerdict.isCorrect ? 'Pemasangan Lightbox Tepat (Tahap 1 OSCE)' : 'Peringatan: Orientasi Film Terbalik!'}</strong>
             ${escapeHtml(state.orientationVerdict.message)}
           </div>`
        : '';

      refs.subdrawer.innerHTML = `
        <div class="pacs-subdrawer-head">
          <h3 class="pacs-subdrawer-title">Cek Orientasi Pemasangan Film di Meja Iluminator</h3>
          <button type="button" class="pacs-chip-btn" data-action="close-drawer">Tutup Panel</button>
        </div>
        <p class="pacs-id-sub" style="margin:0;">
          Aturan baku FKUI: Pasang foto seolah-olah pasien berdiri berhadapan dengan pemeriksa sehingga <strong>Marker R (kanan pasien) berada di sisi kiri pemeriksa</strong> dan <strong>Marker L (kiri pasien) berada di sisi kanan pemeriksa</strong>.
          ${state.blindMode ? '' : ` Catatan film ini: ${escapeHtml(state.norm.markerFull)}`}
        </p>
        <div class="pacs-preset-row">
          <button type="button" class="pacs-chip-btn is-active" data-action="verify-orientation">
            Verifikasi Posisi Saat Ini (${state.isFlipped ? 'Terbalik Horizontal' : 'Marker R di Kiri Pemeriksa'})
          </button>
          <button type="button" class="pacs-chip-btn" data-action="toggle-flip">
            ${state.isFlipped ? 'Kembalikan ke Orientasi Benar' : 'Simulasikan Salah Pasang (Balik R/L)'}
          </button>
        </div>
        ${verdictHtml}
      `;
      return;
    }

    if (effectiveDrawer === 'ctr') {
      if (state.norm.organCategory !== 'toraks') {
        refs.subdrawer.innerHTML = `
          <div class="pacs-subdrawer-head">
            <h3 class="pacs-subdrawer-title">Kaliper CTR (Cardiothoracic Ratio)</h3>
            <button type="button" class="pacs-chip-btn" data-action="close-ctr">Tutup Kaliper</button>
          </div>
          <div class="pacs-alert-box pacs-alert-box--warn">
            <strong>Item Pelaporan Khusus Foto Toraks PA Erect</strong>
            Perhitungan CTR = (A + B) / C hanya diterapkan pada Foto Polos Toraks proyeksi PA Erect dewasa. Pada <strong>${escapeHtml(state.norm.modality)}</strong>, gunakan daftar item sistematis sesuai organ yang diperiksa.
          </div>
        `;
        return;
      }

      const m = computeStudentCtrMetrics();
      const refLocked = state.blindMode || !state.norm.ctr;
      const isStudentMode = state.ctrOverlayMode === 'student';
      const isRefMode = state.ctrOverlayMode === 'reference' && !refLocked;

      let conclusionHtml = '';
      if (isRefMode && state.norm.ctr) {
        const c = state.norm.ctr;
        conclusionHtml = `
          <div class="pacs-alert-box ${c.evaluable ? 'pacs-alert-box--valid' : 'pacs-alert-box--error'}" role="status">
            <strong>${c.evaluable ? `Garis CTR Rujukan FKUI: ${c.calculatedCtrPercent}%` : 'CTR Tidak Valid / Tidak Dapat Dievaluasi pada Foto Ini'}</strong>
            ${escapeHtml(c.evaluable ? c.interpretation : `${c.invalidReason} - ${c.interpretation}`)}
          </div>
        `;
      } else if (state.ctrConclusion) {
        conclusionHtml = `
          <div class="pacs-alert-box pacs-alert-box--${state.ctrConclusion.tone}" role="alert">
            <strong>${escapeHtml(state.ctrConclusion.title)}</strong>
            ${escapeHtml(state.ctrConclusion.body)}
          </div>
        `;
      }

      refs.subdrawer.innerHTML = `
        <div class="pacs-subdrawer-head">
          <h3 class="pacs-subdrawer-title">Kaliper Pengukuran CTR: (A + B) / C</h3>
          <div class="pacs-preset-row">
            <button type="button" class="pacs-chip-btn ${isStudentMode ? 'is-active' : ''}" data-ctr-mode="student">
              Ukur Mandiri (Interaktif)
            </button>
            <button type="button" class="pacs-chip-btn ${isRefMode ? 'is-active' : ''}" data-ctr-mode="reference" ${refLocked ? 'aria-disabled="true" title="Terkunci saat ujian berlangsung - terbuka setelah jawaban dikumpulkan"' : ''}>
              ${state.blindMode ? `${ICONS.lock} Garis CTR Rujukan (Terkunci)` : 'Tampilkan Garis CTR Rujukan'}
            </button>
            <button type="button" class="pacs-chip-btn" data-action="close-ctr">Sembunyikan Garis</button>
          </div>
        </div>
        ${isStudentMode ? `
          <p class="pacs-id-sub" style="margin:0;">
            Geser langsung kelima titik kaliper pada foto rontgen (atau gunakan tombol panah keyboard saat titik fokus) untuk mengukur lebar maksimal jantung kanan (A), jantung kiri (B), dan diameter dalam rongga toraks (C).
          </p>
          <div class="pacs-ctr-metrics" id="${uid}-ctr-readout">
            <div class="pacs-ctr-stat">
              <span class="pacs-ctr-stat__label">A (Batas Kanan)</span>
              <span class="pacs-ctr-stat__val" data-ctr-field="a">${m.a.toFixed(1)}%</span>
            </div>
            <div class="pacs-ctr-stat">
              <span class="pacs-ctr-stat__label">B (Batas Kiri)</span>
              <span class="pacs-ctr-stat__val" data-ctr-field="b">${m.b.toFixed(1)}%</span>
            </div>
            <div class="pacs-ctr-stat">
              <span class="pacs-ctr-stat__label">C (Diameter Toraks)</span>
              <span class="pacs-ctr-stat__val" data-ctr-field="c">${m.c.toFixed(1)}%</span>
            </div>
            <div class="pacs-ctr-stat pacs-ctr-stat--highlight">
              <span class="pacs-ctr-stat__label">CTR = (A + B) / C</span>
              <span class="pacs-ctr-stat__val" data-ctr-field="pct">${m.pct.toFixed(1)}%</span>
            </div>
          </div>
          <div class="pacs-preset-row">
            <button type="button" class="pacs-chip-btn is-active" data-action="evaluate-ctr">Simpulkan CTR</button>
            <button type="button" class="pacs-chip-btn" data-action="reset-student-ctr">Reset Posisi Kaliper</button>
          </div>
        ` : ''}
        ${conclusionHtml}
      `;
      return;
    }

    if (effectiveDrawer === 'roi-filter') {
      const counts = { all: state.norm.rois.length, pathology: 0, anatomy: 0, device: 0, trap: 0 };
      for (const r of state.norm.rois) counts[r.category] += 1;

      const filterBtns = [
        { key: 'all', label: `Semua (${counts.all})` },
        { key: 'pathology', label: `P: Patologi (${counts.pathology})`, count: counts.pathology },
        { key: 'anatomy', label: `A: Anatomi & Kelayakan (${counts.anatomy})`, count: counts.anatomy },
        { key: 'device', label: `D: Alat Medis (${counts.device})`, count: counts.device },
        { key: 'trap', label: `J: Jebakan (${counts.trap})`, count: counts.trap },
      ].filter((item) => item.key === 'all' || item.count > 0);

      refs.subdrawer.innerHTML = `
        <div class="pacs-subdrawer-head">
          <span class="pacs-id-sub">Klik lingkaran anotasi pada foto (atau tekan Tab + Enter) untuk membaca temuan klinis:</span>
          <div class="pacs-preset-row">
            ${filterBtns.map((f) => `
              <button type="button" class="pacs-chip-btn ${state.roiCategoryFilter === f.key ? 'is-active' : ''}" data-roi-filter="${f.key}">
                ${escapeHtml(f.label)}
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }
  }

  function updateCtrReadoutLive() {
    if (!refs.subdrawer) return;
    const m = computeStudentCtrMetrics();
    const elA = refs.subdrawer.querySelector('[data-ctr-field="a"]');
    const elB = refs.subdrawer.querySelector('[data-ctr-field="b"]');
    const elC = refs.subdrawer.querySelector('[data-ctr-field="c"]');
    const elPct = refs.subdrawer.querySelector('[data-ctr-field="pct"]');
    if (elA) elA.textContent = `${m.a.toFixed(1)}%`;
    if (elB) elB.textContent = `${m.b.toFixed(1)}%`;
    if (elC) elC.textContent = `${m.c.toFixed(1)}%`;
    if (elPct) elPct.textContent = `${m.pct.toFixed(1)}%`;
  }

  function renderRoiCallout() {
    if (!refs.roiCallout || !state.norm) return;
    if (state.blindMode || !state.activeRoiId || state.filmMode !== 'primary') {
      refs.roiCallout.hidden = true;
      refs.roiCallout.innerHTML = '';
      return;
    }

    const list = getFilteredRois();
    const idx = list.findIndex((r) => r.id === state.activeRoiId);
    const roi = idx >= 0 ? list[idx] : state.norm.rois.find((r) => r.id === state.activeRoiId);
    if (!roi) {
      refs.roiCallout.hidden = true;
      refs.roiCallout.innerHTML = '';
      return;
    }

    const catMeta = ROI_CATEGORY_META[roi.category];
    const posText = idx >= 0 ? `${idx + 1} / ${list.length}` : roi.code;

    refs.roiCallout.hidden = false;
    refs.roiCallout.innerHTML = `
      <div class="pacs-roi-callout__head">
        <div>
          <div class="pacs-roi-callout__meta">
            <span class="pacs-roi-cat-badge pacs-roi-cat-badge--${roi.category}">${escapeHtml(`${roi.code} · ${catMeta.badgeTitle}`)}</span>
            <span class="pacs-id-label">${escapeHtml(`Pin ${posText}`)}</span>
          </div>
          <h4 class="pacs-roi-callout__title">${escapeHtml(roi.label)}</h4>
        </div>
        <div class="pacs-roi-callout__nav">
          ${list.length > 1 ? `
            <button type="button" class="pacs-icon-btn" data-action="prev-roi" aria-label="Pin ROI sebelumnya" title="ROI sebelumnya">${ICONS.prev}</button>
            <button type="button" class="pacs-icon-btn" data-action="next-roi" aria-label="Pin ROI berikutnya" title="ROI berikutnya">${ICONS.next}</button>
          ` : ''}
          <button type="button" class="pacs-icon-btn" data-action="close-roi" aria-label="Tutup kartu temuan ROI" title="Tutup (Esc)">${ICONS.close}</button>
        </div>
      </div>
      <div class="pacs-roi-callout__body">
        ${roi.finding ? `<p><strong>Temuan Radiologis:</strong> ${escapeHtml(roi.finding)}</p>` : ''}
        ${roi.teachingTip ? `<div class="pacs-roi-tip"><strong>Poin Ajar OSCE FKUI:</strong> ${escapeHtml(roi.teachingTip)}</div>` : ''}
      </div>
    `;
  }

  function renderFooterAttribution() {
    if (!refs.footer || !state.norm) return;
    const isComp = state.filmMode === 'companion' && state.norm.companion && state.norm.companion.attribution;
    const attr = isComp ? state.norm.companion.attribution : state.norm.attribution;

    const licenseHtml = attr.licenseUrl
      ? `<a href="${escapeHtml(attr.licenseUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(attr.license)}</a>`
      : escapeHtml(attr.license);

    if (state.blindMode) {
      refs.footer.innerHTML = `
        <div class="pacs-attribution">
          Kredit Citra: Koleksi Radiografi Terbuka · Oleh ${escapeHtml(attr.author)} (${licenseHtml}) · <span>Judul berkas asli disembunyikan selama mode ujian</span>
        </div>
        <div class="pacs-shortcut-hint">Scroll: Zoom · Geser: Pan · [I]: Negatif</div>
      `;
      return;
    }

    const sourceLinkHtml = attr.sourceUrl
      ? `<a href="${escapeHtml(attr.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(attr.sourceTitle)}</a>`
      : escapeHtml(attr.sourceTitle);

    refs.footer.innerHTML = `
      <div class="pacs-attribution">
        Sumber Citra: ${sourceLinkHtml} · Oleh ${escapeHtml(attr.author)} · Lisensi ${licenseHtml}
      </div>
      <div class="pacs-shortcut-hint">Scroll: Zoom · Geser: Pan · [I]: Negatif · [0]: Reset</div>
    `;
  }

  function renderViewportContent() {
    if (!refs.viewport || !state.norm) return;
    const n = state.norm;

    if (state.filmMode === 'compare' && n.companion) {
      refs.viewport.classList.add('is-side-by-side');
      refs.viewport.classList.remove('is-zoomed', 'is-panning');
      const primaryAlt = state.blindMode
        ? `Film radiografi utama ${n.modality} pasien ${n.patientName}`
        : `Film utama: ${n.title} (${n.projection})`;
      const companionAlt = state.blindMode
        ? `Film radiografi pembanding pasien ${n.patientName}`
        : `Film pembanding: ${n.companion.label}`;

      refs.viewport.innerHTML = `
        <div class="pacs-compare-grid">
          <figure class="pacs-compare-card" style="margin:0;">
            <div class="pacs-compare-card__head">
              <span>${escapeHtml(state.blindMode ? 'Film A (Posisi Utama)' : `Film Utama: ${n.projection}`)}</span>
              <span class="pacs-id-label">${escapeHtml(n.markerCode)}</span>
            </div>
            <img class="pacs-compare-card__img"
                 src="${escapeHtml(n.localPath)}"
                 alt="${escapeHtml(primaryAlt)}"
                 width="${n.width}"
                 height="${n.height}"
                 style="aspect-ratio: ${n.width} / ${n.height}; ${state.isFlipped ? 'transform: scaleX(-1);' : ''}"
                 fetchpriority="high"
                 decoding="async" />
            ${state.blindMode ? '' : `<p class="pacs-compare-card__desc">Proyeksi ${escapeHtml(n.projection)}: amati ketajaman batas jantung, sudut kostofrenikus, dan posisi skapula.</p>`}
          </figure>
          <figure class="pacs-compare-card" style="margin:0;">
            <div class="pacs-compare-card__head">
              <span>${escapeHtml(state.blindMode ? 'Film B (Posisi Pembanding)' : n.companion.label)}</span>
              <span class="pacs-id-label">ICU / Bedside</span>
            </div>
            <img class="pacs-compare-card__img"
                 src="${escapeHtml(n.companion.localPath)}"
                 alt="${escapeHtml(companionAlt)}"
                 width="${n.companion.width}"
                 height="${n.companion.height}"
                 style="aspect-ratio: ${n.companion.width} / ${n.companion.height}; ${state.isFlipped ? 'transform: scaleX(-1);' : ''}"
                 decoding="async" />
            ${state.blindMode ? '' : `<p class="pacs-compare-card__desc">${escapeHtml(n.companion.description)}</p>`}
          </figure>
        </div>
        <div class="pacs-hud-toast" hidden></div>
      `;

      refs.stage = null;
      refs.filmImg = null;
      refs.overlaySvg = null;
      refs.loadingOverlay = null;
      refs.errorOverlay = null;
      refs.hudToast = refs.viewport.querySelector('.pacs-hud-toast');
      applyStageTransform();
      return;
    }

    refs.viewport.classList.remove('is-side-by-side');
    const dims = getActiveFilmDimensions();
    const cacheSuffix = state.retryCount > 0 ? `?retry=${state.retryCount}` : '';
    const imgSrc = dims.src ? `${dims.src}${cacheSuffix}` : '';
    const altText = state.blindMode
      ? `Film radiografi ${n.modality} atas nama ${n.patientName} untuk pembacaan sistematis OSCE`
      : `Foto radiografi ${n.title} (${n.projection})`;

    refs.viewport.innerHTML = `
      <div class="pacs-stage" tabindex="0" aria-label="Meja baca film radiografi interaktif. Gunakan tombol tambah atau kurang untuk zoom dan tombol panah untuk menggeser saat diperbesar.">
        <img class="pacs-film-img"
             src="${escapeHtml(imgSrc)}"
             alt="${escapeHtml(altText)}"
             width="${dims.width}"
             height="${dims.height}"
             style="aspect-ratio: ${dims.width} / ${dims.height};"
             fetchpriority="high"
             decoding="async" />
        <svg class="pacs-overlay-svg" aria-label="Lapisan anotasi anatomi dan kaliper CTR"></svg>
      </div>
      <div class="pacs-state-overlay" data-state="loading" role="status" aria-live="polite">
        <div class="pacs-skeleton-film" aria-hidden="true"></div>
        <p class="pacs-state-title">Memuat Film Radiografi ke Iluminator...</p>
        <p class="pacs-state-desc">Menyiapkan citra resolusi diagnostik beserta kalibrasi skala milimeter.</p>
      </div>
      <div class="pacs-state-overlay" data-state="error" role="alert" hidden>
        <p class="pacs-state-title">Gagal Memuat Berkas Film Radiografi</p>
        <p class="pacs-state-desc">Berkas citra <code>${escapeHtml(dims.src || '(kosong)')}</code> tidak dapat dimuat dari penyimpanan lokal. Periksa koneksi server statis lalu coba muat ulang.</p>
        <button type="button" class="pacs-chip-btn is-active" data-action="retry-image">Muat Ulang Film</button>
      </div>
      <div class="pacs-hud-toast" hidden></div>
    `;

    refs.stage = refs.viewport.querySelector('.pacs-stage');
    refs.filmImg = refs.viewport.querySelector('.pacs-film-img');
    refs.overlaySvg = refs.viewport.querySelector('.pacs-overlay-svg');
    refs.loadingOverlay = refs.viewport.querySelector('[data-state="loading"]');
    refs.errorOverlay = refs.viewport.querySelector('[data-state="error"]');
    refs.hudToast = refs.viewport.querySelector('.pacs-hud-toast');

    if (!dims.src) {
      state.imgStatus = 'error';
      refs.loadingOverlay.hidden = true;
      refs.errorOverlay.hidden = false;
    } else {
      state.imgStatus = 'loading';
      const handleReady = () => {
        state.imgStatus = 'ready';
        if (refs.loadingOverlay) refs.loadingOverlay.hidden = true;
        if (refs.errorOverlay) refs.errorOverlay.hidden = true;
        renderSvgOverlay();
        applyStageTransform();
      };
      const handleError = () => {
        state.imgStatus = 'error';
        if (refs.loadingOverlay) refs.loadingOverlay.hidden = true;
        if (refs.errorOverlay) refs.errorOverlay.hidden = false;
      };

      if (refs.filmImg.complete && refs.filmImg.naturalWidth > 0) {
        handleReady();
      } else {
        refs.filmImg.addEventListener('load', handleReady, { once: true });
        refs.filmImg.addEventListener('error', handleError, { once: true });
      }
    }

    renderSvgOverlay();
    applyStageTransform();
  }

  function mountShell() {
    if (!state.norm) {
      containerEl.innerHTML = `
        <section class="pacs-viewer" aria-label="Iluminator Radiografi Kosong">
          <div class="pacs-empty-shell" role="status">
            <p class="pacs-state-title">Belum Ada Film Radiografi pada Iluminator</p>
            <p class="pacs-state-desc">Pilih salah satu kasus dari katalog soal radiologi untuk memasang foto sinar-X pada meja baca iluminator ini.</p>
          </div>
        </section>
      `;
      refs = { root: containerEl.querySelector('.pacs-viewer') };
      return;
    }

    const topTicks = [0, 5, 10, 15, 20, 25, 30, 35].map((cm) => `<span>${cm}</span>`).join('');
    const sideTicks = [5, 10, 15, 20, 25, 30, 35].map((cm) => `<span>${cm}</span>`).join('');

    containerEl.innerHTML = `
      <section class="pacs-viewer" aria-label="Meja Baca Iluminator PACS Radiologi">
        <div class="pacs-film-strip"></div>
        <div class="pacs-companion-bar" hidden></div>
        <div class="pacs-toolbar" role="toolbar" aria-label="Alat manipulasi foto rontgen PACS">
          <div class="pacs-tool-group">
            <button type="button" class="pacs-tool-btn" data-action="zoom-out" aria-label="Perkecil zoom foto" title="Perkecil Zoom (-)">
              ${ICONS.zoomOut}
            </button>
            <button type="button" class="pacs-tool-btn pacs-zoom-readout pacs-tool-btn--keep-label" data-action="zoom-reset" aria-label="Reset zoom ke 100 persen" title="Klik untuk reset zoom ke 100%">
              100%
            </button>
            <button type="button" class="pacs-tool-btn" data-action="zoom-in" aria-label="Perbesar zoom foto" title="Perbesar Zoom (+)">
              ${ICONS.zoomIn}
            </button>
            <button type="button" class="pacs-tool-btn" data-action="toggle-invert" aria-pressed="false" title="Film Negatif / Invert (Pintasan: I)">
              ${ICONS.invert} <span class="pacs-btn-text">Negatif</span>
            </button>
            <button type="button" class="pacs-tool-btn" data-action="toggle-window" aria-expanded="false" title="Atur Kecerahan & Kontras (Windowing)">
              ${ICONS.windowing} <span class="pacs-btn-text">W/L</span>
            </button>
          </div>
          <div class="pacs-tool-group">
            <button type="button" class="pacs-tool-btn" data-action="toggle-flip" aria-pressed="false" title="Balik Horizontal (Simulasi Pemasangan Film Terbalik)">
              ${ICONS.flipH} <span class="pacs-btn-text">Balik R/L</span>
            </button>
            <button type="button" class="pacs-tool-btn" data-action="toggle-orient" aria-expanded="false" title="Cek Orientasi Pemasangan Lightbox (Marker R di kiri pemeriksa)">
              ${ICONS.orient} <span class="pacs-btn-text">Cek Orientasi</span>
            </button>
            <button type="button" class="pacs-tool-btn pacs-tool-btn--keep-label" data-action="toggle-ctr" aria-expanded="false" aria-pressed="false" title="Kaliper Pengukuran CTR (Cardiothoracic Ratio)">
              ${ICONS.caliper} <span class="pacs-btn-text">CTR</span>
            </button>
            <button type="button" class="pacs-tool-btn pacs-tool-btn--keep-label" data-action="toggle-rois" aria-pressed="false">
              ${ICONS.roi} <span class="pacs-btn-text">Pin ROI</span>
            </button>
            <button type="button" class="pacs-tool-btn" data-action="reset-all" aria-label="Reset seluruh tampilan film" title="Reset Zoom, Kontras & Orientasi (0)">
              ${ICONS.reset}
            </button>
          </div>
        </div>
        <div class="pacs-subdrawer" hidden></div>
        <div class="pacs-bezel">
          <div class="pacs-ruler-corner" aria-hidden="true">cm</div>
          <div class="pacs-ruler-top" aria-hidden="true">${topTicks}</div>
          <div class="pacs-ruler-left" aria-hidden="true">${sideTicks}</div>
          <div class="pacs-viewport"></div>
        </div>
        <div class="pacs-roi-callout" hidden></div>
        <div class="pacs-footer"></div>
      </section>
    `;

    const root = containerEl.querySelector('.pacs-viewer');
    refs = {
      root,
      filmStrip: root.querySelector('.pacs-film-strip'),
      companionBar: root.querySelector('.pacs-companion-bar'),
      toolbar: root.querySelector('.pacs-toolbar'),
      zoomOutBtn: root.querySelector('[data-action="zoom-out"]'),
      zoomBtn: root.querySelector('[data-action="zoom-reset"]'),
      zoomInBtn: root.querySelector('[data-action="zoom-in"]'),
      invertBtn: root.querySelector('[data-action="toggle-invert"]'),
      windowBtn: root.querySelector('[data-action="toggle-window"]'),
      flipBtn: root.querySelector('[data-action="toggle-flip"]'),
      orientBtn: root.querySelector('[data-action="toggle-orient"]'),
      ctrBtn: root.querySelector('[data-action="toggle-ctr"]'),
      roiBtn: root.querySelector('[data-action="toggle-rois"]'),
      subdrawer: root.querySelector('.pacs-subdrawer'),
      viewport: root.querySelector('.pacs-viewport'),
      roiCallout: root.querySelector('.pacs-roi-callout'),
      footer: root.querySelector('.pacs-footer'),
    };

    renderFilmHeader();
    renderCompanionBar();
    syncToolbarState();
    renderViewportContent();
    renderSubdrawer();
    renderRoiCallout();
    renderFooterAttribution();
  }

  function setZoom(nextZoom, focalClientX = null, focalClientY = null) {
    if (state.filmMode === 'compare') return;
    const prevZoom = state.zoom;
    const clampedZoom = clamp(nextZoom, 1, 4);
    if (Math.abs(clampedZoom - prevZoom) < 0.001) return;

    if (clampedZoom <= 1.001) {
      state.zoom = 1;
      state.panX = 0;
      state.panY = 0;
    } else {
      if (focalClientX != null && focalClientY != null && refs.viewport) {
        const vpRect = refs.viewport.getBoundingClientRect();
        const cx = vpRect.left + vpRect.width / 2;
        const cy = vpRect.top + vpRect.height / 2;
        const dx = focalClientX - cx;
        const dy = focalClientY - cy;
        const ratio = clampedZoom / prevZoom;
        state.panX = dx - (dx - state.panX) * ratio;
        state.panY = dy - (dy - state.panY) * ratio;
      }
      state.zoom = clampedZoom;
    }

    applyStageTransform();
    syncToolbarState();
  }

  function evaluateStudentCtr() {
    if (!state.norm) return;
    const m = computeStudentCtrMetrics();
    const pctStr = `${m.pct.toFixed(1)}%`;

    if (state.blindMode) {
      state.ctrConclusion = {
        tone: 'warn',
        title: `Hasil Ukur Mandiri: CTR = ${pctStr}`,
        body: `Anda mengukur (A ${m.a.toFixed(1)} + B ${m.b.toFixed(1)}) / C ${m.c.toFixed(1)} = ${pctStr}. Karena sedang dalam Mode Ujian, putuskan sendiri apakah proyeksi foto (PA vs AP), kecukupan inspirasi, dan kejelasan batas jantung membuat nilai CTR ini valid atau tidak valid!`,
      };
      renderSubdrawer();
      return;
    }

    if (!state.norm.ctrValid) {
      state.ctrConclusion = {
        tone: 'error',
        title: `Peringatan Klinis FKUI: CTR (${pctStr}) Tidak Valid pada Foto Ini!`,
        body: `${state.norm.ctrInvalidReason} Sesuai penyamaan persepsi OSCE FKUI, jangan menyimpulkan kardiomegali dari angka CTR pada proyeksi AP/Supine atau ketika siluet batas jantung tertutup opasitas.`,
      };
      renderSubdrawer();
      return;
    }

    const refPct = state.norm.ctr && state.norm.ctr.calculatedCtrPercent;
    const diffNote = refPct != null
      ? ` (Rujukan kasus: ${refPct.toFixed(1)}%; selisih ukur Anda ${Math.abs(m.pct - refPct).toFixed(1)}%).`
      : '.';
    const statusLabel = m.pct <= 50
      ? 'CTR <= 50%: Kesan ukuran jantung normal (tidak tampak kardiomegali pada proyeksi PA erect).'
      : 'CTR > 50%: Memenuhi kriteria radiologis Kardiomegali pada proyeksi PA erect adekuat.';

    state.ctrConclusion = {
      tone: 'valid',
      title: `Simpulan CTR Mandiri: ${pctStr} (Valid Dievaluasi pada Proyeksi PA)`,
      body: `${statusLabel}${diffNote} ${state.norm.ctr ? state.norm.ctr.interpretation : ''}`.trim(),
    };
    renderSubdrawer();
  }

  function selectRoiById(roiId, fireCallback = true) {
    if (!state.norm || state.blindMode) return;
    if (!roiId) {
      state.activeRoiId = null;
      renderSvgOverlay();
      renderRoiCallout();
      return;
    }
    const found = state.norm.rois.find((r) => r.id === roiId);
    if (!found) return;

    if (state.filmMode !== 'primary') {
      state.filmMode = 'primary';
      renderFilmHeader();
      renderCompanionBar();
      renderViewportContent();
    }

    state.roisVisible = true;
    if (state.roiCategoryFilter !== 'all' && state.roiCategoryFilter !== found.category) {
      state.roiCategoryFilter = 'all';
    }
    state.activeRoiId = found.id;
    syncToolbarState();
    renderSubdrawer();
    renderSvgOverlay();
    renderRoiCallout();

    if (fireCallback && state.onRoiSelect) {
      state.onRoiSelect({
        ...(found.raw || {}),
        id: found.id,
        code: found.code,
        label: found.label,
        category: found.category,
        taxonomyId: found.taxonomyId,
        x: found.x,
        y: found.y,
        r: found.r,
        finding: found.finding,
        teachingTip: found.teachingTip,
      });
    }
  }

  function stepActiveRoi(delta) {
    const list = getFilteredRois();
    if (!list.length) return;
    const curIdx = list.findIndex((r) => r.id === state.activeRoiId);
    const nextIdx = curIdx < 0 ? 0 : (curIdx + delta + list.length) % list.length;
    selectRoiById(list[nextIdx].id, true);
  }

  function applyCaliperHandleMove(handleKey, filmXPct, filmYPct) {
    const s = state.studentCtr;
    const yClamped = clamp(filmYPct, 18, 92);

    if (handleKey === 'midline') {
      s.midlineX = clamp(filmXPct, 20, 80);
    } else if (handleKey === 'rightHeart') {
      s.rightHeartX = clamp(filmXPct, 5, 92);
      s.heartYRight = yClamped;
    } else if (handleKey === 'leftHeart') {
      s.leftHeartX = clamp(filmXPct, 8, 96);
      s.heartYLeft = yClamped;
    } else if (handleKey === 'thoraxLeft') {
      s.innerThoraxLeftX = clamp(filmXPct, 2, 48);
      s.thoraxY = yClamped;
    } else if (handleKey === 'thoraxRight') {
      s.innerThoraxRightX = clamp(filmXPct, 52, 98);
      s.thoraxY = yClamped;
    }

    state.ctrConclusion = null;
    renderSvgOverlay();
    updateCtrReadoutLive();
  }

  // Event Delegation on containerEl
  function onContainerClick(e) {
    if (!state.norm) return;

    // 1. Companion film switcher tab
    const filmTab = e.target.closest('[data-film-mode]');
    if (filmTab) {
      const nextMode = filmTab.getAttribute('data-film-mode');
      if (nextMode && nextMode !== state.filmMode) {
        state.filmMode = nextMode;
        state.zoom = 1;
        state.panX = 0;
        state.panY = 0;
        renderFilmHeader();
        renderCompanionBar();
        syncToolbarState();
        renderViewportContent();
        renderSubdrawer();
        renderRoiCallout();
        renderFooterAttribution();
      }
      return;
    }

    // 2. SVG ROI click
    const roiNode = e.target.closest('[data-roi-id]');
    if (roiNode) {
      const id = roiNode.getAttribute('data-roi-id');
      state.taxonomyMatchIds.clear();
      if (state.activeRoiId === id) {
        selectRoiById(null, false);
      } else {
        selectRoiById(id, true);
      }
      return;
    }

    // 3. Windowing preset chip
    const presetBtn = e.target.closest('[data-window-preset]');
    if (presetBtn) {
      const [b, c, inv] = presetBtn.getAttribute('data-window-preset').split(',').map(Number);
      state.brightness = b;
      state.contrast = c;
      state.inverted = Boolean(inv);
      applyStageTransform();
      syncToolbarState();
      renderSubdrawer();
      return;
    }

    // 4. CTR mode switch
    const ctrModeBtn = e.target.closest('[data-ctr-mode]');
    if (ctrModeBtn) {
      const targetMode = ctrModeBtn.getAttribute('data-ctr-mode');
      if (targetMode === 'reference') {
        if (state.blindMode) {
          showHudToast('Terkunci saat ujian berlangsung - terbuka setelah jawaban dikumpulkan');
          return;
        }
        if (!state.norm.ctr) {
          showHudToast('Data rujukan CTR tidak tersedia untuk kasus ini.');
          return;
        }
      }
      if (state.filmMode !== 'primary') {
        state.filmMode = 'primary';
        renderFilmHeader();
        renderCompanionBar();
        renderViewportContent();
      }
      state.ctrOverlayMode = targetMode;
      renderSvgOverlay();
      syncToolbarState();
      renderSubdrawer();
      return;
    }

    // 5. ROI category filter chip
    const roiFilterBtn = e.target.closest('[data-roi-filter]');
    if (roiFilterBtn) {
      state.roiCategoryFilter = roiFilterBtn.getAttribute('data-roi-filter');
      renderSvgOverlay();
      renderSubdrawer();
      renderRoiCallout();
      return;
    }

    // 6. Named actions
    const actionBtn = e.target.closest('[data-action]');
    if (!actionBtn) return;
    const action = actionBtn.getAttribute('data-action');

    switch (action) {
      case 'zoom-in':
        setZoom(state.zoom + 0.25);
        break;
      case 'zoom-out':
        setZoom(state.zoom - 0.25);
        break;
      case 'zoom-reset':
        setZoom(1);
        break;
      case 'toggle-invert':
        state.inverted = !state.inverted;
        applyStageTransform();
        syncToolbarState();
        if (state.openDrawer === 'window') renderSubdrawer();
        break;
      case 'toggle-window':
        state.openDrawer = state.openDrawer === 'window' ? null : 'window';
        syncToolbarState();
        renderSubdrawer();
        break;
      case 'toggle-flip':
        state.isFlipped = !state.isFlipped;
        state.orientationVerdict = null;
        renderFilmHeader();
        if (state.filmMode === 'compare') {
          renderViewportContent();
        } else {
          applyStageTransform();
          renderSvgOverlay();
        }
        syncToolbarState();
        if (state.openDrawer === 'orient') renderSubdrawer();
        showHudToast(state.isFlipped ? 'Simulasi salah pasang: Film dibalik horizontal (R/L tertukar)' : 'Orientasi standar: Marker R berada di sisi kiri pemeriksa');
        break;
      case 'toggle-orient':
        state.openDrawer = state.openDrawer === 'orient' ? null : 'orient';
        syncToolbarState();
        renderSubdrawer();
        break;
      case 'verify-orientation': {
        const isCorrect = !state.isFlipped;
        state.orientationVerdict = {
          isCorrect,
          message: isCorrect
            ? 'Benar! Film dipasang sesuai konvensi anatomis OSCE FKUI: sisi kanan pasien (Marker R / Dextra) berada di sebelah kiri pemeriksa.'
            : 'Salah pasang! Film terbalik secara horizontal sehingga hemitoraks kanan dan kiri tertukar (dekstrokardia/situs inversus semu). Klik "Kembalikan ke Orientasi Benar" sebelum membaca.',
        };
        renderSubdrawer();
        if (state.onOrientationVerified) {
          state.onOrientationVerified(isCorrect);
        }
        break;
      }
      case 'toggle-ctr':
        if (state.openDrawer === 'ctr') {
          state.openDrawer = null;
        } else {
          state.openDrawer = 'ctr';
          if (state.norm.organCategory === 'toraks' && state.ctrOverlayMode === 'off') {
            if (state.filmMode !== 'primary') {
              state.filmMode = 'primary';
              renderFilmHeader();
              renderCompanionBar();
              renderViewportContent();
            }
            state.ctrOverlayMode = 'student';
          }
        }
        renderSvgOverlay();
        syncToolbarState();
        renderSubdrawer();
        break;
      case 'close-ctr':
        state.ctrOverlayMode = 'off';
        state.openDrawer = null;
        renderSvgOverlay();
        syncToolbarState();
        renderSubdrawer();
        break;
      case 'evaluate-ctr':
        evaluateStudentCtr();
        break;
      case 'reset-student-ctr':
        state.studentCtr = defaultStudentCtr();
        state.ctrConclusion = null;
        renderSvgOverlay();
        renderSubdrawer();
        break;
      case 'toggle-rois':
        if (state.blindMode) {
          showHudToast('Terkunci saat ujian berlangsung - terbuka setelah jawaban dikumpulkan');
          return;
        }
        if (state.filmMode !== 'primary') {
          state.filmMode = 'primary';
          renderFilmHeader();
          renderCompanionBar();
          renderViewportContent();
        }
        state.roisVisible = !state.roisVisible;
        if (!state.roisVisible) {
          state.activeRoiId = null;
          state.taxonomyMatchIds.clear();
        }
        syncToolbarState();
        renderSubdrawer();
        renderSvgOverlay();
        renderRoiCallout();
        break;
      case 'close-drawer':
        state.openDrawer = null;
        syncToolbarState();
        renderSubdrawer();
        break;
      case 'prev-roi':
        stepActiveRoi(-1);
        break;
      case 'next-roi':
        stepActiveRoi(1);
        break;
      case 'close-roi':
        selectRoiById(null, false);
        break;
      case 'retry-image':
        state.retryCount += 1;
        renderViewportContent();
        break;
      case 'reset-all':
        api.resetTransform();
        showHudToast('Tampilan foto direset ke kondisi standar (100%).');
        break;
      default:
        break;
    }
  }

  function onContainerInput(e) {
    const slider = e.target.closest('[data-slider]');
    if (!slider) return;
    const kind = slider.getAttribute('data-slider');
    const val = Number(slider.value);
    if (kind === 'brightness') {
      state.brightness = clamp(val, 50, 180);
      const labelEl = refs.subdrawer && refs.subdrawer.querySelector(`#${uid}-brightness-val`);
      if (labelEl) labelEl.textContent = `${state.brightness}%`;
    } else if (kind === 'contrast') {
      state.contrast = clamp(val, 50, 220);
      const labelEl = refs.subdrawer && refs.subdrawer.querySelector(`#${uid}-contrast-val`);
      if (labelEl) labelEl.textContent = `${state.contrast}%`;
    }
    applyStageTransform();
  }

  function onContainerKeyDown(e) {
    if (!state.norm) return;
    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
    const isFormInput = tag === 'input' || tag === 'textarea' || tag === 'select';

    // Escape closes active ROI callout or open subdrawer
    if (e.key === 'Escape') {
      if (state.activeRoiId) {
        e.preventDefault();
        selectRoiById(null, false);
        return;
      }
      if (state.openDrawer) {
        e.preventDefault();
        state.openDrawer = null;
        syncToolbarState();
        renderSubdrawer();
        return;
      }
    }

    // Keyboard activation & arrow adjustment on SVG elements
    const roiNode = e.target.closest && e.target.closest('[data-roi-id]');
    if (roiNode && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      const id = roiNode.getAttribute('data-roi-id');
      selectRoiById(id, true);
      return;
    }

    const caliperNode = e.target.closest && e.target.closest('[data-caliper-handle]');
    if (caliperNode && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
      e.preventDefault();
      const key = caliperNode.getAttribute('data-caliper-handle');
      const step = e.shiftKey ? 2.0 : 0.6;
      const dirX = state.isFlipped ? -1 : 1;
      const s = state.studentCtr;

      let curX = s.midlineX;
      let curY = s.thoraxY;
      if (key === 'rightHeart') { curX = s.rightHeartX; curY = s.heartYRight; }
      if (key === 'leftHeart') { curX = s.leftHeartX; curY = s.heartYLeft; }
      if (key === 'thoraxLeft') { curX = s.innerThoraxLeftX; curY = s.thoraxY; }
      if (key === 'thoraxRight') { curX = s.innerThoraxRightX; curY = s.thoraxY; }

      if (e.key === 'ArrowLeft') curX -= step * dirX;
      if (e.key === 'ArrowRight') curX += step * dirX;
      if (e.key === 'ArrowUp') curY -= step;
      if (e.key === 'ArrowDown') curY += step;

      applyCaliperHandleMove(key, curX, curY);
      // Restore focus to same handle after SVG re-render
      const nextHandle = refs.overlaySvg && refs.overlaySvg.querySelector(`[data-caliper-handle="${key}"]`);
      if (nextHandle) nextHandle.focus();
      return;
    }

    if (isFormInput) return;

    // Shortcuts when viewer or stage has focus: I (Invert), +/- (Zoom), 0 (Reset), Arrows (Pan)
    if (e.key === 'i' || e.key === 'I') {
      e.preventDefault();
      state.inverted = !state.inverted;
      applyStageTransform();
      syncToolbarState();
      showHudToast(state.inverted ? 'Mode Film Negatif Aktif' : 'Mode Film Standar');
      return;
    }
    if (e.key === '+' || e.key === '=') {
      e.preventDefault();
      setZoom(state.zoom + 0.25);
      return;
    }
    if (e.key === '-' || e.key === '_') {
      e.preventDefault();
      setZoom(state.zoom - 0.25);
      return;
    }
    if (e.key === '0') {
      e.preventDefault();
      api.resetTransform();
      return;
    }
    if (state.zoom > 1.001 && e.target === refs.stage && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
      e.preventDefault();
      const panStep = 36;
      if (e.key === 'ArrowLeft') state.panX += panStep;
      if (e.key === 'ArrowRight') state.panX -= panStep;
      if (e.key === 'ArrowUp') state.panY += panStep;
      if (e.key === 'ArrowDown') state.panY -= panStep;
      applyStageTransform();
    }
  }

  function onViewportWheel(e) {
    if (!state.norm || state.filmMode === 'compare') return;
    if (!refs.viewport || !refs.viewport.contains(e.target)) return;
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.2 : -0.2;
    setZoom(state.zoom + delta, e.clientX, e.clientY);
  }

  function onPointerDown(e) {
    if (!state.norm || state.filmMode === 'compare' || !refs.viewport) return;
    if (!refs.viewport.contains(e.target)) return;

    // Ignore clicks on retry button inside state overlay
    if (e.target.closest('button')) return;

    // 1. Check if pointer grabbed a CTR caliper handle
    const handleEl = e.target.closest('[data-caliper-handle]');
    if (handleEl && state.ctrOverlayMode === 'student') {
      e.preventDefault();
      e.stopPropagation();
      const handleKey = handleEl.getAttribute('data-caliper-handle');
      activeDrag = {
        type: 'caliper',
        pointerId: e.pointerId,
        handleKey,
      };
      if (refs.viewport.setPointerCapture) {
        try { refs.viewport.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
      }
      return;
    }

    // Do not start stage pan if clicking an ROI circle directly at 1x zoom
    if (e.target.closest('[data-roi-id]') && state.zoom <= 1.001) return;

    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointers.size === 2) {
      const pts = Array.from(activePointers.values());
      pinchInitialDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      pinchInitialZoom = state.zoom;
      activeDrag = null;
      return;
    }

    if (state.zoom > 1.001 && activePointers.size === 1) {
      e.preventDefault();
      activeDrag = {
        type: 'pan',
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        origPanX: state.panX,
        origPanY: state.panY,
      };
      refs.viewport.classList.add('is-panning');
      if (refs.viewport.setPointerCapture) {
        try { refs.viewport.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
      }
    }
  }

  function onPointerMove(e) {
    if (activePointers.has(e.pointerId)) {
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    // Two-finger touch pinch zoom
    if (activePointers.size === 2 && pinchInitialDist && pinchInitialDist > 12) {
      const pts = Array.from(activePointers.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;
      setZoom(pinchInitialZoom * (dist / pinchInitialDist), midX, midY);
      return;
    }

    if (!activeDrag || activeDrag.pointerId !== e.pointerId) return;

    if (activeDrag.type === 'caliper' && refs.stage) {
      e.preventDefault();
      const rect = refs.stage.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const stageXPct = ((e.clientX - rect.left) / rect.width) * 100;
      const stageYPct = ((e.clientY - rect.top) / rect.height) * 100;
      applyCaliperHandleMove(activeDrag.handleKey, unmapFilmX(stageXPct), stageYPct);
      return;
    }

    if (activeDrag.type === 'pan') {
      e.preventDefault();
      const dx = e.clientX - activeDrag.startX;
      const dy = e.clientY - activeDrag.startY;
      state.panX = activeDrag.origPanX + dx;
      state.panY = activeDrag.origPanY + dy;
      applyStageTransform();
    }
  }

  function onPointerUp(e) {
    activePointers.delete(e.pointerId);
    if (activePointers.size < 2) {
      pinchInitialDist = null;
    }
    if (activeDrag && activeDrag.pointerId === e.pointerId) {
      activeDrag = null;
      if (refs.viewport) refs.viewport.classList.remove('is-panning');
    }
  }

  function onWindowResize() {
    if (state.zoom > 1.001) {
      applyStageTransform();
    }
  }

  // Attach listeners
  containerEl.addEventListener('click', onContainerClick);
  containerEl.addEventListener('input', onContainerInput);
  containerEl.addEventListener('keydown', onContainerKeyDown);
  containerEl.addEventListener('wheel', onViewportWheel, { passive: false });
  containerEl.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove, { passive: false });
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);
  window.addEventListener('resize', onWindowResize);

  mountShell();

  const api = {
    setCase(newCaseObj, newOptions = {}) {
      state.rawCase = newCaseObj || null;
      state.norm = normalizeCaseForViewer(newCaseObj);
      if (typeof newOptions.blindMode === 'boolean') {
        state.blindMode = newOptions.blindMode;
      }
      if (typeof newOptions.onRoiSelect === 'function') {
        state.onRoiSelect = newOptions.onRoiSelect;
      }
      if (typeof newOptions.onOrientationVerified === 'function') {
        state.onOrientationVerified = newOptions.onOrientationVerified;
      }

      state.filmMode = 'primary';
      state.retryCount = 0;
      state.zoom = 1;
      state.panX = 0;
      state.panY = 0;
      state.inverted = false;
      state.brightness = 100;
      state.contrast = 100;
      state.isFlipped = false;
      state.openDrawer = null;
      state.orientationVerdict = null;
      state.ctrOverlayMode = 'off';
      state.studentCtr = defaultStudentCtr();
      state.ctrConclusion = null;
      state.roisVisible = !state.blindMode && Boolean(newOptions.showRoisInitially);
      state.roiCategoryFilter = 'all';
      state.activeRoiId = null;
      state.taxonomyMatchIds.clear();

      mountShell();
      return api;
    },

    setBlindMode(bool) {
      const nextBlind = Boolean(bool);
      if (state.blindMode === nextBlind) return api;
      state.blindMode = nextBlind;

      if (state.blindMode) {
        state.roisVisible = false;
        state.activeRoiId = null;
        state.taxonomyMatchIds.clear();
        if (state.ctrOverlayMode === 'reference') {
          state.ctrOverlayMode = 'student';
        }
        state.ctrConclusion = null;
      }

      if (state.norm) {
        renderFilmHeader();
        renderCompanionBar();
        syncToolbarState();
        if (state.filmMode === 'compare') {
          renderViewportContent();
        } else {
          if (refs.filmImg) {
            refs.filmImg.alt = state.blindMode
              ? `Film radiografi ${state.norm.modality} atas nama ${state.norm.patientName} untuk pembacaan sistematis OSCE`
              : `Foto radiografi ${state.norm.title} (${state.norm.projection})`;
          }
          renderSvgOverlay();
        }
        renderSubdrawer();
        renderRoiCallout();
        renderFooterAttribution();
      }
      return api;
    },

    highlightRoi(roiIdOrNull) {
      if (!state.norm || state.blindMode) return api;
      state.taxonomyMatchIds.clear();
      selectRoiById(roiIdOrNull, false);
      return api;
    },

    highlightByTaxonomy(taxonomyId) {
      if (!state.norm || state.blindMode) return api;
      state.taxonomyMatchIds.clear();

      if (!taxonomyId) {
        selectRoiById(null, false);
        return api;
      }

      const cleanTax = cleanText(taxonomyId);
      const keywords = TAXONOMY_ROI_KEYWORDS[cleanTax] || [];

      const matched = state.norm.rois.filter((roi) => {
        if (roi.taxonomyId && roi.taxonomyId === cleanTax) return true;
        if (roi.id === cleanTax) return true;
        if (!keywords.length) return false;
        const haystack = `${roi.id} ${roi.label} ${roi.finding}`.toLowerCase();
        return keywords.some((kw) => haystack.includes(kw));
      });

      if (matched.length > 0) {
        for (const m of matched) state.taxonomyMatchIds.add(m.id);
        selectRoiById(matched[0].id, false);
      } else if (cleanTax === 'core_cxr_heart' && state.norm.ctr) {
        // When clicking Heart & CTR item on a chest radiograph without a separate heart pin, show CTR reference
        api.toggleCtrReference(true);
      } else {
        state.roisVisible = state.norm.rois.length > 0;
        state.activeRoiId = null;
        syncToolbarState();
        renderSubdrawer();
        renderSvgOverlay();
        renderRoiCallout();
        showHudToast('Struktur ini tampak normal tanpa pin lesi khusus; amati langsung pada lapang foto.');
      }
      return api;
    },

    toggleRois(forceBool) {
      if (!state.norm) return false;
      if (state.blindMode) {
        showHudToast('Terkunci saat ujian berlangsung - terbuka setelah jawaban dikumpulkan');
        return false;
      }
      const next = typeof forceBool === 'boolean' ? forceBool : !state.roisVisible;
      state.roisVisible = next && state.norm.rois.length > 0;
      if (!state.roisVisible) {
        state.activeRoiId = null;
        state.taxonomyMatchIds.clear();
      } else if (state.filmMode !== 'primary') {
        state.filmMode = 'primary';
        renderFilmHeader();
        renderCompanionBar();
        renderViewportContent();
      }
      syncToolbarState();
      renderSubdrawer();
      renderSvgOverlay();
      renderRoiCallout();
      return state.roisVisible;
    },

    toggleCtrReference(forceBool) {
      if (!state.norm || state.blindMode || !state.norm.ctr) return false;
      const currentlyRef = state.ctrOverlayMode === 'reference';
      const next = typeof forceBool === 'boolean' ? forceBool : !currentlyRef;
      if (next) {
        if (state.filmMode !== 'primary') {
          state.filmMode = 'primary';
          renderFilmHeader();
          renderCompanionBar();
          renderViewportContent();
        }
        state.ctrOverlayMode = 'reference';
        state.openDrawer = 'ctr';
      } else {
        state.ctrOverlayMode = 'off';
        if (state.openDrawer === 'ctr') state.openDrawer = null;
      }
      syncToolbarState();
      renderSubdrawer();
      renderSvgOverlay();
      return state.ctrOverlayMode === 'reference';
    },

    resetTransform() {
      state.zoom = 1;
      state.panX = 0;
      state.panY = 0;
      state.inverted = false;
      state.brightness = 100;
      state.contrast = 100;
      state.isFlipped = false;
      state.orientationVerdict = null;
      if (state.norm) {
        renderFilmHeader();
        if (state.filmMode === 'compare') {
          renderViewportContent();
        } else {
          applyStageTransform();
          renderSvgOverlay();
        }
        syncToolbarState();
        renderSubdrawer();
      }
      return api;
    },

    destroy() {
      if (hudTimer) clearTimeout(hudTimer);
      containerEl.removeEventListener('click', onContainerClick);
      containerEl.removeEventListener('input', onContainerInput);
      containerEl.removeEventListener('keydown', onContainerKeyDown);
      containerEl.removeEventListener('wheel', onViewportWheel);
      containerEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('resize', onWindowResize);
      activePointers.clear();
      activeDrag = null;
      containerEl.innerHTML = '';
    },
  };

  return api;
}
