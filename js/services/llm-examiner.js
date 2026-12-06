import { getLlmConfig, DEFAULT_LLM_CONFIG } from '../state.js';

const DEFAULT_BASE_URL = DEFAULT_LLM_CONFIG.baseUrl;
const DEFAULT_API_KEY = DEFAULT_LLM_CONFIG.apiKey;
const DEFAULT_MODEL = DEFAULT_LLM_CONFIG.model;

const FALLBACK_MODELS = [
  'zai-org/GLM-5.4',
  'moonshotai/Kimi-K3.1-Pro',
  'MiniMaxAI/MiniMax-M3.1-Flash',
  'deepseek-ai/DeepSeek-V4.1-Flash-1017'
];

const PER_MODEL_TIMEOUT_MS = 40000;

export const FKUI_STAGE_RUBRIC = [
  {
    stageIndex: 0,
    title: 'Tahap 0: Salam, Identitas & 6 Item Surat',
    weight: 1,
    maxScore: 2,
    timeHint: '00:00 - 00:40'
  },
  {
    stageIndex: 1,
    title: 'Tahap 1: Lightbox, Marker R/L & Pembuka',
    weight: 2,
    maxScore: 2,
    timeHint: '00:40 - 01:15'
  },
  {
    stageIndex: 2,
    title: 'Tahap 2: Kelayakan PIRA / Rule of Twos',
    weight: 2,
    maxScore: 2,
    timeHint: '01:15 - 02:05'
  },
  {
    stageIndex: 3,
    title: 'Tahap 3: Baca Sistematis Organ Inti',
    weight: 3,
    maxScore: 2,
    timeHint: '02:05 - 04:30'
  },
  {
    stageIndex: 4,
    title: 'Tahap 4: Lesi Kondisional & 7 Zona Cek Terakhir',
    weight: 3,
    maxScore: 2,
    timeHint: '04:30 - 05:45'
  },
  {
    stageIndex: 5,
    title: 'Tahap 5: Kesan, DDx & Penutup',
    weight: 2,
    maxScore: 2,
    timeHint: '05:45 - 07:00'
  }
];

const EM_DASH_CHAR = String.fromCharCode(0x2014);
const EN_DASH_SPACED_RE = new RegExp(`\\s${String.fromCharCode(0x2013)}\\s`, 'g');
const EMOJI_RE = /\p{Extended_Pictographic}/gu;

const TAXONOMY_PATTERNS = {
  core_cxr_heart: /\b(jantung|cor\b|ctr\b|cardiothoracic|kardiomegali|apeks\s+jantung|pinggang\s+jantung|batas\s+(kanan|kiri)\s+jantung)\b/i,
  core_cxr_aorta: /\b(aorta|aortic|arkus|knob|elongasi|elongatio)\b/i,
  core_cxr_trachea: /\b(trakea|trachea|karina|carina|bronkus\s+utama|jalan\s+napas)\b/i,
  core_cxr_mediastinum: /\b(mediastinum|paratrakeal)\b/i,
  core_cxr_hila: /\b(hilus|hila\b|perihiler|parahiler)\b/i,
  core_cxr_bronchovascular: /\b(bronkovaskul[ae]r|corakan|sefalisasi|kranialisasi|avaskul[ae]r)\b/i,
  core_cxr_parenchyma: /\b(parenkim|lapang\s+(atas|tengah|bawah|paru)|kedua\s+paru|pulmo\b|infiltrat|konsolidasi|kavitas|nodul|massa|atelektasis|fibrotik|milier|paru\s+kanan|paru\s+kiri)\b/i,
  core_cxr_diaphragm: /\b(diafragma|hemidiafragma|subdiafragma|kubah)\b/i,
  core_cxr_pleura_angles: /\b(pleura|kostofrenikus|costophrenic|kardiofrenikus|sinus|sudut\s+(kanan|kiri|kostofrenikus)|meniskus|meniscus|efusi|pneumotoraks|hidropneumotoraks)\b/i,
  core_cxr_bones: /\b(tulang|klavikula|clavicula|skapula|scapula|iga\b|costae|kostae|vertebra|sela\s+iga|intak)\b/i,
  core_cxr_soft_tissue_devices: /\b(jaringan\s+lunak|soft\s+tissue|emfisema\s+subkutis|ett\b|ntt\b|ngt\b|cvc\b|wsd\b|chest\s+tube|elektroda|sadapan|alat\s+medis|selang|ekg)\b/i,

  core_msk_alignment: /\b(alignment|kesegarisan|sumbu|angulasi|displacement|pergeseran|dislokasi|subluksasi|overriding|varus|valgus|varum|valgum|dinner[\s-]*fork|kedudukan\s+sendi)\b/i,
  core_msk_bone_density: /\b(densitas|trabekula|trabekulasi|mineralisasi|osteopenia|osteoporosis|sklerosis|sklerotik)\b/i,
  core_msk_cortex_periosteum: /\b(korteks|cortex|periosteal|periosteum|diskontinuitas|kalus|callus)\b/i,
  core_msk_fracture_lesion: /\b(fraktur|patah|garis\s+fraktur|intak|lesi|litik|blastik|komplit|inkomplit|greenstick|torus|buckle|transversal|oblik|spiral|kominutif|avulsi)\b/i,
  core_msk_joint_space: /\b(celah\s+sendi|joint\s+space|artikular|permukaan\s+sendi|osteofit|eminentia|radiokarpal|radioulnar|druj|femorotibial|patelofemoral|glenohumeral|glenoid)\b/i,
  core_msk_soft_tissue: /\b(jaringan\s+lunak|soft\s+tissue|pembengkakan|swelling|fat\s+pad|udara\s+subkutis|benda\s+asing)\b/i,

  core_abd_preperitoneal_fat: /\b(preperitoneal|fat\s+line|lemak\s+preperitoneal)\b/i,
  core_abd_psoas_line: /\b(psoas|garis\s+psoas)\b/i,
  core_abd_renal_contour: /\b(kontur\s+(kedua\s+)?ginjal|bayangan\s+ginjal|renal\s+outline|ginjal\s+kanan|ginjal\s+kiri)\b/i,
  core_abd_bowel_gas: /\b(distribusi\s+udara|udara\s+usus|kaliber|dilatasi|usus\s+halus|kolon|rektum|kavum\s+pelvis|herringbone|coiled[\s-]*spring|haustra|valvulae)\b/i,
  core_abd_air_fluid_level: /\b(air[\s-]*fluid\s+level|step[\s-]*ladder|batas\s+udara[\s-]*cairan|anak\s+tangga)\b/i,
  core_abd_free_air: /\b(udara\s+bebas|pneumoperitoneum|subdiafragma|crescent|rigler|ekstraluminer)\b/i,
  core_abd_radiopaque_calc: /\b(radioopak|batu|kalsifikasi|staghorn|nefrolitiasis|ureterolitiasis|vesikolitiasis|urolitiasis|traktus\s+urinarius)\b/i,
  core_abd_bones_soft_tissue: /\b(lumbosakral|vertebra\s+lumbal|pelvis|sakroiliaka|simfisis|tulang|intak|jaringan\s+lunak)\b/i
};

const STOPWORDS_ID = new Set([
  'yang', 'pada', 'dengan', 'atau', 'dan', 'tidak', 'tampak', 'kesan', 'dari',
  'untuk', 'oleh', 'dalam', 'ke', 'di', 'arah', 'sisi', 'bagian', 'foto',
  'polos', 'gambaran', 'adanya', 'serta', 'maupun', 'tanpa', 'secara', 'bila',
  'karena', 'lebih', 'kurang', 'baik', 'normal', 'kedua', 'kanan', 'kiri'
]);

export function sanitizeExaminerText(value) {
  if (typeof value !== 'string') return '';
  return value
    .split(EM_DASH_CHAR)
    .join(' - ')
    .replace(EN_DASH_SPACED_RE, ' - ')
    .replace(EMOJI_RE, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function sanitizeMultilineText(value) {
  if (typeof value !== 'string') return '';
  return value
    .split(EM_DASH_CHAR)
    .join(' - ')
    .replace(EN_DASH_SPACED_RE, ' - ')
    .replace(EMOJI_RE, '')
    .split('\n')
    .map((line) => line.replace(/[ \t]{2,}/g, ' ').trimEnd())
    .join('\n')
    .trim();
}

function normalizeCheckedSet(checkedItems) {
  const set = new Set();
  if (!checkedItems) return set;
  if (checkedItems instanceof Set) {
    for (const item of checkedItems) {
      if (item) set.add(String(item));
    }
    return set;
  }
  if (Array.isArray(checkedItems)) {
    for (const item of checkedItems) {
      if (typeof item === 'string' && item) set.add(item);
      else if (item && typeof item === 'object' && item.checked && item.id) {
        set.add(String(item.id));
      }
    }
    return set;
  }
  if (typeof checkedItems === 'object') {
    for (const [key, val] of Object.entries(checkedItems)) {
      if (Array.isArray(val)) {
        for (const sub of val) {
          if (sub) set.add(String(sub));
        }
      } else if (val === true) {
        set.add(key);
      }
    }
  }
  return set;
}

function extractSignificantTokens(phrase) {
  if (!phrase || typeof phrase !== 'string') return [];
  return phrase
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((tok) => tok.length >= 4 && !STOPWORDS_ID.has(tok));
}

function textMatchesKeywords(lowerText, phrase, minHits = 1) {
  const tokens = extractSignificantTokens(phrase);
  if (tokens.length === 0) return false;
  const required = Math.min(minHits, tokens.length);
  let hits = 0;
  for (const tok of tokens) {
    if (lowerText.includes(tok)) hits += 1;
  }
  return hits >= required;
}

function getCaseVignette(caseObj) {
  return caseObj?.vignette || caseObj?.clinicalVignette || {};
}

function getCaseAdequacy(caseObj) {
  const adeq = caseObj?.adequacy || caseObj?.technicalAdequacy || {};
  const ctrValid =
    typeof adeq.ctrValid === 'boolean'
      ? adeq.ctrValid
      : typeof adeq?.magnification?.ctrValid === 'boolean'
      ? adeq.magnification.ctrValid
      : caseObj?.ctrMeasurement
      ? Boolean(caseObj.ctrMeasurement.evaluable)
      : true;
  const ctrInvalidReason =
    adeq.ctrInvalidReason ||
    adeq?.magnification?.reason ||
    caseObj?.ctrMeasurement?.invalidReason ||
    '';
  return {
    ...adeq,
    ctrValid,
    ctrInvalidReason
  };
}

function getCaseConclusion(caseObj) {
  const c = caseObj?.conclusion || {};
  return {
    primaryDiagnosis: c.primaryDiagnosis || c.diagnosis || caseObj?.title || '',
    fkuiImpression: c.fkuiImpression || c.primaryImpression || '',
    differentialDiagnoses: Array.isArray(c.differentialDiagnoses) ? c.differentialDiagnoses : [],
    technicalLimitationNote: c.technicalLimitationNote || '',
    immediateAction: c.immediateAction || caseObj?.emergencyAction || '',
    fullOralScript: c.fullOralScript || c.fullVerbalSyair || '',
    vivaQuestions: Array.isArray(c.vivaQuestions)
      ? c.vivaQuestions.map((q) => ({
          question: q.question || '',
          expectedAnswer: q.expectedAnswer || q.answer || ''
        }))
      : Array.isArray(c.examinerVivaQuestions)
      ? c.examinerVivaQuestions.map((q) => ({
          question: q.question || '',
          expectedAnswer: q.expectedAnswer || q.answer || ''
        }))
      : []
  };
}

function getConditionalItems(caseObj) {
  if (Array.isArray(caseObj?.conditionalHighlights) && caseObj.conditionalHighlights.length > 0) {
    return caseObj.conditionalHighlights;
  }
  if (Array.isArray(caseObj?.conditionalReportingItems) && caseObj.conditionalReportingItems.length > 0) {
    return caseObj.conditionalReportingItems;
  }
  if (Array.isArray(caseObj?.reportingItems?.conditionalPathologyItems)) {
    return caseObj.reportingItems.conditionalPathologyItems;
  }
  return [];
}

function detectProjectionIsAp(caseObj) {
  const proj = `${caseObj?.projection || ''} ${caseObj?.adequacy?.projection || ''}`.toLowerCase();
  return /\bap\b|anteroposterior|supine|portable|telentang/.test(proj) && !/\bpa\b/.test(proj) && !/ap\s*(dan|&|\+)\s*lateral/i.test(proj);
}

function computeRatingAndPass({ weightedTotal, stageScores, hasFatalError }) {
  const percentage = Math.round((weightedTotal / 26) * 100);
  const stage4Score = stageScores[4]?.score ?? 0;
  const stage5Score = stageScores[5]?.score ?? 0;
  const passed =
    weightedTotal >= 19 &&
    stage4Score >= 1 &&
    stage5Score >= 1 &&
    !hasFatalError;

  let globalRating = 'Tidak Lulus';
  if (passed && percentage >= 85 && !hasFatalError) {
    globalRating = 'Superior';
  } else if (passed) {
    globalRating = 'Lulus';
  } else if (weightedTotal >= 15 && stage4Score >= 1 && !hasFatalError) {
    globalRating = 'Borderline';
  }

  return { percentage, passed, globalRating };
}

export function evaluateDeterministic({
  caseObj,
  reportText = '',
  checkedItems = [],
  stageSelfScores = null
} = {}) {
  const rawReport = typeof reportText === 'string' ? reportText.trim() : '';
  const lower = rawReport.toLowerCase();
  const wordCount = rawReport ? rawReport.split(/\s+/).length : 0;
  const checked = normalizeCheckedSet(checkedItems);

  const organ = caseObj?.organCategory || 'toraks';
  const adequacy = getCaseAdequacy(caseObj);
  const conclusion = getCaseConclusion(caseObj);
  const systematic = Array.isArray(caseObj?.systematicFindings) ? caseObj.systematicFindings : [];
  const conditionalItems = getConditionalItems(caseObj);

  const mentionedItems = [];
  const missedItems = [];
  const criticalMistakes = [];
  let hasFatalError = false;

  // --- Stage 0: Ritual, Identity & 6-Item Request Form (weight 1) ---
  const hasGreeting =
    checked.has('ritual_greeting_intro') ||
    /\b(selamat\s+(pagi|siang|sore|malam)|perkenalkan|izin\s+membaca|izin\s+melakukan|saya\s+dokter|mahasiswa)\b/i.test(lower);
  const hasRequest6 =
    checked.has('ritual_request_form_6items') ||
    /\b(surat\s+(pengantar|permintaan)|6\s+komponen|enam\s+komponen|indikasi|kontraindikasi|hamil|kehamilan)\b/i.test(lower);
  const hasHandwashOrIdentity =
    checked.has('ritual_handwash') ||
    checked.has('ritual_film_identity_match') ||
    /\b(atas\s+nama|tanggal\s+lahir|rekam\s+medis|no\.?\s*rm|cuci\s+tangan|usia|tahun)\b/i.test(lower);

  let stage0Score = 0;
  if (hasGreeting && (hasRequest6 || hasHandwashOrIdentity)) {
    stage0Score = hasRequest6 && hasHandwashOrIdentity ? 2 : 1;
    if (hasGreeting && hasRequest6) stage0Score = 2;
  } else if (hasGreeting || hasRequest6 || hasHandwashOrIdentity) {
    stage0Score = 1;
  }
  if (hasGreeting) mentionedItems.push('Salam, perkenalan & konfirmasi identitas pasien');
  else missedItems.push('Salam, perkenalan & konfirmasi identitas pasien');
  if (hasRequest6) mentionedItems.push('Verifikasi 6 komponen Surat Permintaan Radiologi & kontraindikasi');
  else missedItems.push('Verifikasi 6 komponen Surat Permintaan Radiologi');

  const stage0Feedback =
    stage0Score === 2
      ? 'Ritual pembuka stasiun, konfirmasi identitas pasien, dan verifikasi surat permintaan 6 komponen telah terlaksana lengkap.'
      : stage0Score === 1
      ? 'Sebagian ritual pembuka dilakukan, namun pastikan menyebutkan verifikasi 6 komponen surat pengantar radiologi dan konfirmasi 2 identitas pasien (nama + tanggal lahir).'
      : 'Ritual pembuka stasiun terlewat. Awali selalu dengan salam, perkenalan, konfirmasi nama + tanggal lahir, dan cek 6 item surat permintaan radiologi.';

  // --- Stage 1: Lightbox Mounting, R/L Marker & Opening Sentence (weight 2) ---
  const hasLightboxMarker =
    checked.has('ritual_lightbox_mounting') ||
    /\b(lightbox|iluminator|marker|penanda|dextra|sinistra|orientasi\s+anatomis)\b/i.test(lower);
  const hasOpeningModality =
    /\b(foto\s+polos|rontgen|radiograf|sinar[\s-]*x)\b/i.test(lower) &&
    /\b(proyeksi|posisi|pa\b|ap\b|lateral|erect|berdiri|tegak|supine|telentang|3\s+posisi)\b/i.test(lower);
  const hasFovCheck =
    /\b(lapang\s+pandang|apeks|kostofrenikus|dua\s+sendi|2\s+sendi|simfisis|tercakup|tidak\s+terpotong)\b/i.test(lower);

  const isApThorax = organ === 'toraks' && detectProjectionIsAp(caseObj);
  if (isApThorax && /\bproyeksi\s+pa\b/i.test(lower) && !/\bbukan\s+pa\b/i.test(lower)) {
    criticalMistakes.push(
      'Salah mengidentifikasi proyeksi: Foto ini diambil pada proyeksi AP (perhatikan skapula overlap lapang paru / posisi telentang), bukan PA berdiri.'
    );
  }

  let stage1Score = 0;
  const stage1Hits = [hasLightboxMarker, hasOpeningModality, hasFovCheck].filter(Boolean).length;
  if (stage1Hits >= 2 && hasOpeningModality) stage1Score = 2;
  else if (stage1Hits >= 1) stage1Score = 1;

  if (hasLightboxMarker) mentionedItems.push('Pemasangan film di iluminator sesuai marker R/L');
  else missedItems.push('Pemasangan film di iluminator sesuai marker R/L');
  if (hasOpeningModality) mentionedItems.push('Kalimat Pembuka baku (modalitas, proyeksi, posisi & identitas)');
  else missedItems.push('Kalimat Pembuka baku (modalitas, proyeksi, posisi & identitas)');

  const stage1Feedback =
    stage1Score === 2
      ? 'Pemasangan foto sesuai marker anatomis dan pengucapan kalimat pembuka baku (modalitas, proyeksi, posisi, lapang pandang) sudah tepat.'
      : stage1Score === 1
      ? 'Verifikasi awal disebut sebagian; lengkapi kalimat pembuka dengan jenis foto, proyeksi/posisi, orientasi marker R/L, dan cakupan lapang pandang.'
      : 'Kalimat pembuka baku FKUI dan konfirmasi orientasi marker R/L serta lapang pandang belum disampaikan.';

  // --- Stage 2: Technical Adequacy (PIRA/PRIMA / Rule of Twos / 3 Posisi) (weight 2) ---
  let stage2Score = 0;
  let stage2Feedback = '';

  if (
    /\btidak\s+layak\s+baca\b/i.test(lower) &&
    wordCount < 30 &&
    !/\btetap\s+dibaca\b/i.test(lower)
  ) {
    hasFatalError = true;
    criticalMistakes.push(
      'Kesalahan Fatal Stasiun OSCE: Menyatakan foto tidak layak baca lalu berhenti membaca. Di OSCE FKUI semua foto wajib tetap dibaca sampai tuntas sambil mencatat keterbatasan teknisnya.'
    );
  }

  if (organ === 'toraks') {
    const hasPen = /\b(penetrasi|eksposi|vertebra\s+torakal|kondisi\s+sinar|pira|prima)\b/i.test(lower);
    const hasIns = /\b(inspirasi|iga\s+(anterior|posterior)|costa|kostae)\b/i.test(lower);
    const hasRot = /\b(rotasi|simetris|spinosus|ujung\s+medial\s+klavikula)\b/i.test(lower);
    const hasAngOrMag = /\b(angulasi|lordotik|magnifikasi|skapula)\b/i.test(lower);
    const hasVerdict = /\b(layak\s+(untuk\s+)?dibaca|layak\s+baca|keterbatasan)\b/i.test(lower);
    const piraCount = [hasPen, hasIns, hasRot, hasAngOrMag, hasVerdict].filter(Boolean).length;

    if (!adequacy.ctrValid) {
      const notesInvalidCtr =
        /\b(ctr\s+(tidak|sulit|belum)\s+(valid|andal|dapat\s+dievaluasi|dinilai)|magnifikasi|batas\s+(kanan|kiri)?\s*jantung\s+tertutup|jantung\s+(tidak|sulit)\s+dapat\s+dievaluasi)\b/i.test(lower);
      const cleanedPrimaryDiag = conclusion.primaryDiagnosis.replace(/pseudo[\s-]*kardiomegali/gi, '');
      const diagAllowsCardiomegaly = /\bkardiomegali\b|edema\s+paru/i.test(cleanedPrimaryDiag);
      const claimsInvalidCtrValue =
        !notesInvalidCtr &&
        /\bctr\s*(>|<|=|sekitar|kurang|lebih|\d)/i.test(lower);
      const claimsCtrCardiomegaly =
        !notesInvalidCtr &&
        !diagAllowsCardiomegaly &&
        /\bkardiomegali\b/i.test(lower) &&
        !/\b(tidak\s+tampak\s+kardiomegali|bukan\s+kardiomegali|pseudo[\s-]*kardiomegali)\b/i.test(lower);

      if (claimsCtrCardiomegaly || claimsInvalidCtrValue) {
        criticalMistakes.push(
          `Jebakan Proyeksi/Siluet FKUI: Menilai ukuran jantung menggunakan angka CTR pada foto yang CTR-nya tidak valid (${sanitizeExaminerText(adequacy.ctrInvalidReason || 'proyeksi AP menyebabkan magnifikasi atau batas jantung tertutup opasitas')}).`
        );
      }
      if (notesInvalidCtr) {
        mentionedItems.push('Validasi keterbatasan CTR (magnifikasi AP / batas jantung tertutup)');
      } else {
        missedItems.push('Catatan bahwa CTR tidak valid / batas jantung tertutup pada foto ini');
      }
    }

    if (piraCount >= 4) stage2Score = 2;
    else if (piraCount >= 2) stage2Score = 1;

    if (piraCount >= 3) mentionedItems.push('Kelayakan teknis PIRA/PRIMA (Penetrasi, Inspirasi, Rotasi, Angulasi)');
    else missedItems.push('Kelayakan teknis PIRA/PRIMA lengkap beserta simpulan layak baca');

    stage2Feedback =
      stage2Score === 2
        ? 'Evaluasi kelayakan foto toraks (PIRA/PRIMA, alasan proyeksi, dan simpulan kelayakan baca) dilakukan sistematis.'
        : stage2Score === 1
        ? 'Sebagian komponen PIRA/PRIMA telah disebut, namun lengkapi Penetrasi, Inspirasi (hitung iga), Rotasi, Magnifikasi PA vs AP, Angulasi, dan kalimat simpulan layak baca.'
        : 'Penilaian kelayakan baca PIRA/PRIMA terlewat sebelum masuk pembacaan organ.';
  } else if (organ === 'muskuloskeletal') {
    const hasTwoViews = /\b(dua\s+proyeksi|2\s+proyeksi|ap\s+(dan|&)\s+lateral|ortogonal|rule\s+of\s+two)\b/i.test(lower);
    const hasTwoJoints = /\b(dua\s+sendi|2\s+sendi|sendi\s+proksimal|sendi\s+distal|tervisualisasi)\b/i.test(lower);
    const hasExposure = /\b(eksposi|penetrasi|trabekula|korteks|layak\s+baca|kondisi\s+foto)\b/i.test(lower);
    const mskAdeqHits = [hasTwoViews, hasTwoJoints, hasExposure].filter(Boolean).length;

    if (mskAdeqHits >= 2 && hasExposure) stage2Score = 2;
    else if (mskAdeqHits >= 1) stage2Score = 1;

    if (stage2Score >= 1) mentionedItems.push('Kelayakan Foto Tulang (Rule of Twos: 2 proyeksi, sendi, penetrasi)');
    else missedItems.push('Kelayakan Foto Tulang (Rule of Twos: AP & Lateral, cakupan sendi, eksposi)');

    stage2Feedback =
      stage2Score === 2
        ? 'Kelayakan teknis foto tulang (Rule of Twos: proyeksi, cakupan sendi, dan eksposi korteks-soft tissue) dinilai dengan tepat.'
        : stage2Score === 1
        ? 'Kelayakan foto tulang disebut sebagian; pastikan mengecek Rule of Twos (2 proyeksi AP-Lateral, 2 sendi, marker sisi, dan penetrasi).'
        : 'Evaluasi kelayakan teknis foto tulang (Rule of Twos & eksposi) belum disebutkan.';
  } else {
    const hasPositions = /\b(3\s+posisi|tiga\s+posisi|1\s+posisi|satu\s+posisi|supine|erect|lld|decubitus|bno)\b/i.test(lower);
    const hasAbdFov = /\b(diafragma|simfisis\s+pubis|lapang\s+pandang)\b/i.test(lower);
    const hasAbdExp = /\b(eksposi|penetrasi|layak\s+baca|persiapan)\b/i.test(lower);
    const abdHits = [hasPositions, hasAbdFov, hasAbdExp].filter(Boolean).length;

    if (abdHits >= 2) stage2Score = 2;
    else if (abdHits >= 1) stage2Score = 1;

    if (stage2Score >= 1) mentionedItems.push('Kelayakan Foto Abdomen/BNO (kelengkapan posisi, batas diafragma-simfisis)');
    else missedItems.push('Kelayakan Foto Abdomen/BNO (kelengkapan 1 vs 3 posisi & batas atas-bawah)');

    stage2Feedback =
      stage2Score === 2
        ? 'Kelayakan foto polos abdomen/BNO (posisi pemotretan, batas diafragma-simfisis pubis, dan eksposi) disampaikan jelas.'
        : stage2Score === 1
        ? 'Sebutkan secara eksplisit kelengkapan posisi (1 posisi Supine vs 3 posisi Supine/Erect/LLD) serta cakupan diafragma hingga simfisis pubis.'
        : 'Kelayakan posisi dan batas lapang pandang foto abdomen/BNO belum dilaporkan.';
  }

  // --- Check Wrong-Organ Confusion Traps ---
  if (organ === 'toraks' && /\b(psoas\s+line|preperitoneal\s+fat|femorotibial|kellgren)\b/i.test(lower)) {
    criticalMistakes.push(
      'Pencampuran Item Lintas-Organ: Anda menyebutkan item milik Foto Abdomen/Muskuloskeletal pada pembacaan Foto Toraks.'
    );
  } else if (organ === 'muskuloskeletal' && /\b(kostofrenikus|bronkovaskul[ae]r|psoas\s+line|ctr\b)\b/i.test(lower)) {
    criticalMistakes.push(
      'Pencampuran Item Lintas-Organ: Anda menyebutkan item Toraks/Abdomen pada pembacaan Foto Tulang/Sendi. Fokus pada 5+1 item wajib tulang FKUI.'
    );
  } else if ((organ === 'abdomen' || organ === 'urologi') && /\b(bronkovaskul[ae]r|hilus\s+paru|femorotibial)\b/i.test(lower)) {
    criticalMistakes.push(
      'Pencampuran Item Lintas-Organ: Anda mencampur item Foto Toraks/Sendi ke dalam pembacaan Foto Polos Abdomen/BNO.'
    );
  }

  // --- Stage 3: Systematic Core Organ Reading (weight 3) ---
  let coveredSystematicCount = 0;
  const totalSystematic = systematic.length || 1;

  for (const item of systematic) {
    const taxId = item.taxonomyId || item.itemId || '';
    const label = sanitizeExaminerText(item.label || taxId);
    const rx = TAXONOMY_PATTERNS[taxId];
    const matched = rx
      ? rx.test(lower)
      : textMatchesKeywords(lower, `${label} ${item.findingText || ''}`, 1);

    if (matched) {
      coveredSystematicCount += 1;
      mentionedItems.push(`Item Inti: ${label}`);
    } else {
      missedItems.push(`Item Inti: ${label}`);
    }
  }

  const sysRatio = coveredSystematicCount / totalSystematic;
  let stage3Score = 0;
  if (wordCount >= 20 && sysRatio >= 0.78) stage3Score = 2;
  else if (wordCount >= 12 && sysRatio >= 0.42) stage3Score = 1;

  if (organ === 'muskuloskeletal') {
    const isNormalBone = /normal|intak/i.test(conclusion.primaryDiagnosis) && !/fraktur|dislokasi|osteoartritis/i.test(conclusion.primaryDiagnosis);
    if (isNormalBone && !/\bintak\b/i.test(lower)) {
      missedItems.push('Kata kunci wajib penguji tulang FKUI: "kesan intak"');
      if (stage3Score === 2) stage3Score = 1;
    }
  }

  const stage3Feedback =
    stage3Score === 2
      ? `Pembacaan sistematis sangat baik (${coveredSystematicCount}/${systematic.length} struktur inti organ dilaporkan runtut, termasuk pertinent normals).`
      : stage3Score === 1
      ? `Baru mencakup ${coveredSystematicCount}/${systematic.length} struktur inti organ. Ingat prinsip emas OSCE FKUI: sebutkan seluruh struktur normal maupun abnormal secara berurutan agar tidak kehilangan poin daftar tilik.`
      : `Pembacaan belum sistematis (${coveredSystematicCount}/${systematic.length} struktur inti tercakup). Hindari langsung melompat ke lesi utama tanpa menyapu struktur anatomi lainnya.`;

  // --- Stage 4: Conditional Pathology Details & 7 Hidden Zones (weight 3) ---
  const abnormalFindings = systematic.filter((s) => s.status === 'abnormal' || s.status === 'unevaluable');
  let condMatchedCount = 0;

  for (const cond of conditionalItems) {
    const condLabel = sanitizeExaminerText(cond.label || cond.taxonomyId || '');
    const matchTarget = `${cond.label || ''} ${cond.expectedValue || ''}`;
    if (textMatchesKeywords(lower, matchTarget, 2)) {
      condMatchedCount += 1;
      mentionedItems.push(`Sub-Item Lesi: ${condLabel}`);
    } else {
      missedItems.push(`Sub-Item Lesi: ${condLabel}`);
    }
  }

  // Specific clinical direction / sign traps
  const caseId = caseObj?.id || '';
  if (caseId === 'multi-15' && /\bmeniscus\s+sign\s+positif\b|\bmeniskus\s+positif\b/i.test(lower) && !/\btanpa\s+meniscus\b/i.test(lower)) {
    criticalMistakes.push(
      'Jebakan Hidropneumotoraks: Pada hidropneumotoraks batas atas cairan berbentuk garis horizontal lurus tegas (air-fluid level), BUKAN meniscus sign cekung.'
    );
  }
  if (caseId === 'cxr-09' && /\bterdorong\s+ke\s+(kanan|kontralateral)\b/i.test(lower)) {
    criticalMistakes.push(
      'Jebakan Arah Pergeseran Mediastinum: Pada atelektasis masif paru kiri, trakea dan jantung TERTARIK ke sisi ipsilateral (kiri), bukan terdorong ke kontralateral.'
    );
  }
  if ((caseId === 'cxr-10' || caseId === 'cxr-12') && /\btertarik\s+ke\s+(kiri|ipsilateral)\b/i.test(lower)) {
    criticalMistakes.push(
      'Jebakan Arah Pergeseran Mediastinum: Efusi pleura masif dan tension pneumothorax MENDORONG trakea/mediastinum ke sisi kontralateral (kanan), bukan menarik ke ipsilateral.'
    );
  }

  // Laterality mismatch check when diagnosis explicitly specifies one side
  const diagLower = `${conclusion.primaryDiagnosis} ${conclusion.fkuiImpression}`.toLowerCase();
  const diagRightOnly = /\b(dextra|kanan)\b/.test(diagLower) && !/\b(sinistra|kiri|bilateral|kedua)\b/.test(diagLower);
  const diagLeftOnly = /\b(sinistra|kiri)\b/.test(diagLower) && !/\b(dextra|kanan|bilateral|kedua)\b/.test(diagLower);

  const kesanSlice = lower.includes('kesan') ? lower.slice(lower.indexOf('kesan')) : lower;
  if (wordCount >= 10) {
    if (diagRightOnly && /\b(sinistra|kiri)\b/.test(kesanSlice) && !/\b(dextra|kanan)\b/.test(kesanSlice)) {
      hasFatalError = true;
      criticalMistakes.push(
        'Kesalahan Sisi Anatomis (Wrong-Site Error): Kesan Anda menyebut sisi kiri (sinistra), padahal kelainan utama berada di sisi kanan (dextra). Selalu periksa marker R/L!'
      );
    } else if (diagLeftOnly && /\b(dextra|kanan)\b/.test(kesanSlice) && !/\b(sinistra|kiri)\b/.test(kesanSlice)) {
      hasFatalError = true;
      criticalMistakes.push(
        'Kesalahan Sisi Anatomis (Wrong-Site Error): Kesan Anda menyebut sisi kanan (dextra), padahal kelainan utama berada di sisi kiri (sinistra). Selalu periksa marker R/L!'
      );
    }
  }

  const has7Zones =
    checked.has('ritual_7_hidden_zones') ||
    /\b(cek\s+terakhir|retroklavikula|retrojantung|retrocardiac|zona\s+tersembunyi)\b/i.test(lower);
  if (has7Zones) {
    mentionedItems.push('Cek Terakhir 7 Zona Tersembunyi FKUI');
  }

  let stage4Score = 0;
  if (conditionalItems.length === 0 && abnormalFindings.length === 0) {
    // Normal / technical limitation control case
    const hallucinatesPathology =
      /\b(tampak\s+kavitas|tampak\s+fraktur|tampak\s+pneumotoraks|tampak\s+efusi\s+pleura\s+masif)\b/i.test(lower) &&
      !/\btidak\s+tampak\b/i.test(lower);
    if (!hallucinatesPathology && sysRatio >= 0.65) {
      stage4Score = has7Zones || sysRatio >= 0.8 ? 2 : 1;
    } else if (!hallucinatesPathology && wordCount >= 15) {
      stage4Score = 1;
    }
    if (hallucinatesPathology) {
      criticalMistakes.push(
        'Positif Palsu: Anda melaporkan lesi patologis mayor pada foto yang sebenarnya tidak memiliki kelainan tersebut.'
      );
    }
  } else {
    let abnHits = 0;
    for (const abn of abnormalFindings) {
      if (textMatchesKeywords(lower, `${abn.findingText || ''} ${abn.verbalScript || ''}`, 2)) {
        abnHits += 1;
      }
    }
    const condRatio = conditionalItems.length > 0 ? condMatchedCount / conditionalItems.length : 0;
    const abnRatio = abnormalFindings.length > 0 ? abnHits / abnormalFindings.length : 0;
    const combinedPathScore = Math.max(condRatio, abnRatio);

    if (combinedPathScore >= 0.65 && !hasFatalError) stage4Score = 2;
    else if (combinedPathScore >= 0.25) stage4Score = 1;
  }

  const stage4Feedback =
    stage4Score === 2
      ? 'Identifikasi tanda radiopatologis dan sub-atribut kondisional (lokasi, morfologi, efek ruang/alat medis, serta 7 zona cek terakhir) tajam dan akurat.'
      : stage4Score === 1
      ? 'Temuan utama mulai dikenali, tetapi beberapa sub-atribut kondisional wajib ("Jika melihat X, wajib laporkan Y!") masih belum dirinci lengkap.'
      : 'Tanda patologis kunci dan sub-atribut kondisional pada foto ini belum teridentifikasi secara tepat.';

  // --- Stage 5: Overall Impression (Kesan), DDx, Emergency Action & Closing (weight 2) ---
  const hasKesanPrefix = /\b(kesan|kesimpulan|suspek|mengarah\s+ke|sesuai\s+dengan)\b/i.test(lower);
  const matchesPrimaryDiag = textMatchesKeywords(
    lower,
    `${conclusion.primaryDiagnosis} ${conclusion.fkuiImpression}`,
    2
  );
  const hasDdx =
    /\b(diagnosis\s+banding|ddx|dd\/|banding)\b/i.test(lower) ||
    conclusion.differentialDiagnoses.some((d) => textMatchesKeywords(lower, d, 2));
  const hasEmergencyOrClosing = caseObj?.isEmergency
    ? /\b(dekompresi\s+jarum|needle|wsd|chest\s+tube|gawat\s+darurat|cito|bedah|segera)\b/i.test(lower)
    : /\b(terima\s+kasih|sekian|keterbatasan|edukasi)\b/i.test(lower);

  if (caseObj?.isEmergency && !/\b(dekompresi|needle|wsd|gawat\s+darurat|cito|bedah|segera|diuretik|oksigen)\b/i.test(lower)) {
    missedItems.push('Rekomendasi tindakan kegawatdaruratan segera (kasus cito)');
  }

  let stage5Score = 0;
  if (matchesPrimaryDiag && hasKesanPrefix && (hasDdx || hasEmergencyOrClosing)) {
    stage5Score = 2;
  } else if (matchesPrimaryDiag || (hasKesanPrefix && stage4Score >= 1)) {
    stage5Score = 1;
  }
  if (hasFatalError && stage5Score > 1) stage5Score = 1;

  if (matchesPrimaryDiag) {
    mentionedItems.push(`Kesan Utama: ${sanitizeExaminerText(conclusion.primaryDiagnosis)}`);
  } else {
    missedItems.push(`Rumusan Kesan Utama: ${sanitizeExaminerText(conclusion.primaryDiagnosis)}`);
  }
  if (hasDdx && conclusion.differentialDiagnoses.length > 0) {
    mentionedItems.push('Diagnosis Banding (DDx) relevan');
  } else if (conclusion.differentialDiagnoses.length > 0) {
    missedItems.push('Penyebutan 1-2 Diagnosis Banding (DDx) radiologis');
  }

  const stage5Feedback =
    stage5Score === 2
      ? 'Rumusan Kesan Overall baku FKUI, diagnosis banding/keterbatasan teknis, dan penutup disampaikan dengan tegas.'
      : stage5Score === 1
      ? 'Kesan radiologis sudah mengarah, namun lengkapi dengan format baku ("Gambaran ... di ..., mengarah ke ..."), 1-2 DDx relevan, serta saran tindakan segera bila gawat darurat.'
      : 'Kesan diagnosis radiologis utama dan diagnosis banding belum dirumuskan dengan tepat di akhir pembacaan.';

  // --- Assemble 6 Stage Scores & Totals ---
  const rawScores = [stage0Score, stage1Score, stage2Score, stage3Score, stage4Score, stage5Score];
  if (Array.isArray(stageSelfScores) && rawReport.length === 0) {
    // Keep objective transcript grading; if transcript is empty, score reflects only verified checkboxes
    stage3Score = 0;
  }

  const feedbacks = [
    stage0Feedback,
    stage1Feedback,
    stage2Feedback,
    stage3Feedback,
    stage4Feedback,
    stage5Feedback
  ];

  const stageScores = FKUI_STAGE_RUBRIC.map((meta, idx) => {
    const score = Math.max(0, Math.min(2, Math.round(rawScores[idx] ?? 0)));
    return {
      stageIndex: meta.stageIndex,
      stageTitle: meta.title,
      score,
      maxScore: 2,
      weight: meta.weight,
      weightedScore: score * meta.weight,
      maxWeightedScore: 2 * meta.weight,
      feedback: sanitizeExaminerText(feedbacks[idx])
    };
  });

  const weightedTotal = stageScores.reduce((acc, s) => acc + s.score * s.weight, 0);
  const { percentage, passed, globalRating } = computeRatingAndPass({
    weightedTotal,
    stageScores,
    hasFatalError
  });

  const strengthsParts = [];
  if (stage0Score >= 1 || stage1Score >= 1) {
    strengthsParts.push('Anda telah memulai alur ritual pembuka dan orientasi bacaan foto.');
  }
  if (stage2Score === 2) {
    strengthsParts.push('Penilaian kelayakan teknis foto sudah tepat sasaran.');
  }
  if (stage3Score === 2) {
    strengthsParts.push('Cakupan pembacaan struktur sistematis organ sangat lengkap.');
  }
  if (stage4Score >= 1 || stage5Score >= 1) {
    strengthsParts.push('Arah identifikasi temuan patologis dan kesan klinis sudah berada di jalur yang benar.');
  }
  const strengthsSummary =
    strengthsParts.length > 0
      ? strengthsParts.join(' ')
      : 'Anda telah mencoba menyusun laporan stasiun, namun transkrip masih terlalu singkat untuk mencakup poin daftar tilik FKUI.';

  const adviceParts = [];
  if (stage2Score < 2) {
    adviceParts.push('Biasakan mengunci poin kelayakan (PIRA/PRIMA atau Rule of Twos) sebelum membaca organ.');
  }
  if (stage3Score < 2) {
    adviceParts.push('Ucapkan setiap struktur inti secara berurutan dari awal sampai akhir termasuk temuan normal (seperti "tulang kesan intak").');
  }
  if (stage4Score < 2 && conditionalItems.length > 0) {
    adviceParts.push('Perkuat rincian sub-atribut lesi kondisional (batas atas cairan, arah pergeseran trakea/fragmen, atau tanda komplikasi).');
  }
  if (stage5Score < 2) {
    adviceParts.push('Tutup selalu dengan formula Kesan Overall baku diikuti 1-2 diagnosis banding dan tindakan segera bila kasus cito.');
  }
  const improvementAdvice =
    adviceParts.length > 0
      ? adviceParts.join(' ')
      : 'Pertahankan kecepatan dan ketepatan terminologi Syair Final ini pada kasus-kasus dengan proyeksi berbeda.';

  const idealOralScript = sanitizeMultilineText(
    conclusion.fullOralScript ||
      `${adequacy.oralScript || adequacy.verbalSummary || ''}\n${systematic
        .map((s) => s.verbalScript || s.oralScript || s.findingText)
        .filter(Boolean)
        .join(' ')}\n${conclusion.fkuiImpression || conclusion.primaryDiagnosis}`
  );

  const openingVivaQuestion = sanitizeExaminerText(
    conclusion.vivaQuestions[0]?.question ||
      `Jelaskan dasar anatomi-radiologis utama yang membedakan diagnosis ${conclusion.primaryDiagnosis} dari diagnosis banding utamanya pada foto ini!`
  );

  return {
    stageScores,
    weightedTotal,
    maxWeightedTotal: 26,
    percentage,
    globalRating,
    passed,
    mentionedItems: mentionedItems.slice(0, 24).map(sanitizeExaminerText),
    missedItems: missedItems.slice(0, 20).map(sanitizeExaminerText),
    criticalMistakes: criticalMistakes.map(sanitizeExaminerText),
    strengthsSummary: sanitizeExaminerText(strengthsSummary),
    improvementAdvice: sanitizeExaminerText(improvementAdvice),
    idealOralScript,
    openingVivaQuestion,
    evaluationSource: 'deterministic',
    usedAi: false,
    modelUsed: null,
    aiError: null
  };
}

function extractFirstJsonObject(rawText) {
  if (typeof rawText !== 'string') return null;
  const trimmed = rawText.trim();
  if (!trimmed) return null;

  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : trimmed;

  const firstBrace = candidate.indexOf('{');
  if (firstBrace === -1) return null;

  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let i = firstBrace; i < candidate.length; i += 1) {
    const ch = candidate[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
    } else if (ch === '{') {
      depth += 1;
    } else if (ch === '}') {
      depth -= 1;
      if (depth === 0) {
        const jsonSlice = candidate.slice(firstBrace, i + 1);
        try {
          return JSON.parse(jsonSlice);
        } catch {
          break;
        }
      }
    }
  }

  try {
    return JSON.parse(candidate);
  } catch {
    return null;
  }
}

function createCombinedSignal(externalSignal, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => {
    controller.abort(new Error(`Timeout setelah ${Math.round(timeoutMs / 1000)} detik`));
  }, timeoutMs);

  const onExternalAbort = () => {
    clearTimeout(timer);
    controller.abort(externalSignal.reason || new DOMException('Aborted', 'AbortError'));
  };

  if (externalSignal) {
    if (externalSignal.aborted) {
      clearTimeout(timer);
      controller.abort(externalSignal.reason || new DOMException('Aborted', 'AbortError'));
    } else {
      externalSignal.addEventListener('abort', onExternalAbort, { once: true });
    }
  }

  return {
    signal: controller.signal,
    cleanup() {
      clearTimeout(timer);
      if (externalSignal) {
        externalSignal.removeEventListener('abort', onExternalAbort);
      }
    }
  };
}

function buildModelFallbackChain(configuredModel) {
  const chain = [];
  const candidates = [configuredModel, ...FALLBACK_MODELS];
  for (const m of candidates) {
    const trimmed = typeof m === 'string' ? m.trim() : '';
    if (trimmed && !chain.includes(trimmed)) {
      chain.push(trimmed);
    }
  }
  return chain;
}

async function callNebiusChatWithFallback({ messages, signal, requireJsonObject = false }) {
  const cfg = (typeof getLlmConfig === 'function' ? getLlmConfig() : null) || {};
  const baseUrl = (cfg.baseUrl || DEFAULT_BASE_URL).replace(/\/+$/, '');
  const apiKey = (cfg.apiKey || DEFAULT_API_KEY).trim();
  const models = buildModelFallbackChain(cfg.model || DEFAULT_MODEL);

  if (!apiKey) {
    throw new Error('API Key Penguji AI kosong pada pengaturan aplikasi.');
  }

  const errors = [];

  for (const model of models) {
    if (signal?.aborted) {
      throw signal.reason || new DOMException('Aborted', 'AbortError');
    }

    const { signal: combinedSignal, cleanup } = createCombinedSignal(signal, PER_MODEL_TIMEOUT_MS);
    try {
      const requestBody = {
        model,
        max_tokens: 3200,
        temperature: 0.2,
        reasoning_effort: 'low',
        messages
      };

      let response = await fetch(`${baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify(requestBody),
        signal: combinedSignal
      });

      // If custom OpenAI-compatible provider rejects reasoning_effort parameter, retry cleanly without it
      if (response.status === 400) {
        const errCheck = await response.text().catch(() => '');
        if (/reasoning_effort/i.test(errCheck)) {
          const { reasoning_effort: _ignored, ...cleanBody } = requestBody;
          response = await fetch(`${baseUrl}/chat/completions`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${apiKey}`
            },
            body: JSON.stringify(cleanBody),
            signal: combinedSignal
          });
        } else {
          throw new Error(`HTTP 400 pada model ${model}: ${errCheck.slice(0, 140)}`);
        }
      }

      if (!response.ok) {
        const errBody = await response.text().catch(() => '');
        throw new Error(`HTTP ${response.status} pada model ${model}: ${errBody.slice(0, 140)}`);
      }

      const payload = await response.json();
      const content = payload?.choices?.[0]?.message?.content;
      if (typeof content !== 'string' || !content.trim()) {
        throw new Error(`Model ${model} mengembalikan respons kosong (habis pada token reasoning).`);
      }

      const trimmedContent = content.trim();
      let parsedJson = null;
      if (requireJsonObject) {
        parsedJson = extractFirstJsonObject(trimmedContent);
        if (!parsedJson || typeof parsedJson !== 'object') {
          throw new Error(`Model ${model} mengembalikan JSON yang terpotong atau tidak valid.`);
        }
      }

      cleanup();
      return { content: trimmedContent, parsedJson, modelUsed: model };
    } catch (err) {
      cleanup();
      if (signal?.aborted) {
        throw err;
      }
      errors.push(`${model}: ${err?.message || 'gagal'}`);
    }
  }

  throw new Error(`Seluruh model Penguji AI tidak dapat dihubungi (${errors.join(' | ')})`);
}

function buildEvaluationMessages({
  caseObj,
  reportText,
  checkedItems,
  durationSec,
  deterministicBaseline
}) {
  const vignette = getCaseVignette(caseObj);
  const adequacy = getCaseAdequacy(caseObj);
  const conclusion = getCaseConclusion(caseObj);
  const conditionalItems = getConditionalItems(caseObj);
  const checkedList = Array.from(normalizeCheckedSet(checkedItems));

  const trapsSummary = Array.isArray(caseObj?.triageDeck)
    ? caseObj.triageDeck
        .filter((c) => c.bucket === 'JEBAKAN_TIDAK_RELEVAN' || c.isCriticalTrap)
        .map((c) => `${c.label}: ${c.explanation || ''}`)
        .slice(0, 6)
    : [];

  const groundTruth = {
    id: caseObj?.id,
    title: caseObj?.title,
    organCategory: caseObj?.organCategory,
    modality: caseObj?.modality,
    projection: caseObj?.projection,
    isEmergency: Boolean(caseObj?.isEmergency),
    vignette: {
      patientName: vignette.patientName,
      age: vignette.age,
      sex: vignette.sex,
      dob: vignette.dob,
      mrn: vignette.mrn || vignette.medicalRecordNumber,
      chiefComplaint: vignette.chiefComplaint,
      clinicalIndication: vignette.clinicalIndication
    },
    adequacy: {
      isAdequate: adequacy.isAdequate,
      ctrValid: adequacy.ctrValid,
      ctrInvalidReason: adequacy.ctrInvalidReason,
      verdict: adequacy.verdict || adequacy.overallAdequacyVerdict || adequacy.verbalSummary,
      oralScript: adequacy.oralScript || adequacy.oralScriptAdequacy || adequacy.verbalSummary
    },
    systematicFindings: (caseObj?.systematicFindings || []).map((f) => ({
      taxonomyId: f.taxonomyId || f.itemId,
      label: f.label,
      status: f.status,
      findingText: f.findingText
    })),
    conditionalHighlights: conditionalItems.map((c) => ({
      label: c.label,
      expectedValue: c.expectedValue,
      whyMandatory: c.whyMandatory
    })),
    primaryDiagnosis: conclusion.primaryDiagnosis,
    fkuiImpression: conclusion.fkuiImpression,
    differentialDiagnoses: conclusion.differentialDiagnoses,
    immediateAction: conclusion.immediateAction,
    commonTraps: trapsSummary
  };

  const systemPrompt = [
    'Anda adalah Dosen Penguji Station Radiologi OSCE Tingkat 3 Fakultas Kedokteran Universitas Indonesia (KKD 3 FKUI).',
    'Tugas Anda adalah menilai laporan lisan/tertulis mahasiswa beserta tindakan ritual yang dicentang secara objektif, ketat, dan edukatif sesuai standar Penyamaan Persepsi OSCE FKUI ("Syair Final" 11 item Toraks, 5+1 item Foto Tulang, dan 8 item BNO/Abdomen).',
    'ATURAN PENULISAN MUTLAK: DILARANG menggunakan karakter em-dash atau emoji apa pun di seluruh nilai string JSON. Gunakan tanda hubung biasa (-), titik dua (:), atau koma (,). Gunakan Bahasa Indonesia medis baku FKUI.',
    'RUBRIK 6 TAHAP (Skor tiap tahap WAJIB bilangan bulat 0, 1, atau 2):',
    '- stageIndex 0 (weight 1): Salam, perkenalan, konfirmasi Nama + Tgl Lahir, cek 6 item surat permintaan radiologi & kontraindikasi, cuci tangan.',
    '- stageIndex 1 (weight 2): Nyalakan iluminator, pasang film sesuai marker R/L (R di kiri pemeriksa), cek lapang pandang tidak terpotong, ucapkan Kalimat Pembuka lengkap.',
    '- stageIndex 2 (weight 2): Kelayakan baca sistematis (Toraks: PIRA/PRIMA + alasan PA vs AP + validitas CTR; Tulang: Rule of Twos 2 proyeksi & 2 sendi; Abdomen: 1 vs 3 posisi) + simpulan layak baca.',
    '- stageIndex 3 (weight 3): Pembacaan berurutan seluruh struktur inti organ (11 item Toraks / 6 item Tulang / 8 item Abdomen), membandingkan kanan-kiri, termasuk struktur normal (misal "tulang kesan intak").',
    '- stageIndex 4 (weight 3): Ketepatan identifikasi lesi patologis utama beserta sub-atribut kondisional wajib (meniscus vs garis horizontal lurus, air bronchogram, dorong kontralateral vs tarik ipsilateral, tebal dinding & air-fluid level kavitas, jenis/segmen/angulasi fraktur, alat medis) + cek 7 zona tersembunyi.',
    '- stageIndex 5 (weight 2): Rumusan Kesan Overall baku FKUI, 1-2 DDx relevan, catatan keterbatasan teknis bila AP, tindakan segera bila gawat darurat, dan penutup.',
    'ATURAN KELULUSAN: Total bobot maksimal = 26 poin. Lulus bila weightedTotal >= 19 (>= 70%) DAN skor stageIndex 4 >= 1 DAN stageIndex 5 >= 1 tanpa kesalahan fatal keselamatan pasien (salah sisi kanan/kiri pada patologi utama, mendiagnosis kardiomegali dari CTR pada proyeksi AP yang tidak valid, atau berhenti membaca karena menyebut tidak layak baca).',
    'Kembalikan HANYA 1 objek JSON valid tanpa teks tambahan di luar JSON, dengan skema persis:',
    '{"stageScores":[{"stageIndex":0,"score":0,"maxScore":2,"weight":1,"feedback":"..."},{"stageIndex":1,"score":0,"maxScore":2,"weight":2,"feedback":"..."},{"stageIndex":2,"score":0,"maxScore":2,"weight":2,"feedback":"..."},{"stageIndex":3,"score":0,"maxScore":2,"weight":3,"feedback":"..."},{"stageIndex":4,"score":0,"maxScore":2,"weight":3,"feedback":"..."},{"stageIndex":5,"score":0,"maxScore":2,"weight":2,"feedback":"..."}],"weightedTotal":0,"maxWeightedTotal":26,"percentage":0,"globalRating":"Superior|Lulus|Borderline|Tidak Lulus","passed":false,"mentionedItems":["..."],"missedItems":["..."],"criticalMistakes":["..."],"strengthsSummary":"...","improvementAdvice":"...","openingVivaQuestion":"..."}'
  ].join('\n');

  const userPrompt = JSON.stringify({
    kunciKasusGroundTruth: groundTruth,
    waktuDigunakanDetik: durationSec ?? null,
    tindakanRitualDicentangMahasiswa: checkedList,
    transkripLaporanMahasiswa: reportText || '(Transkrip lisan/tertulis kosong)',
    referensiDeteksiAwal: {
      baselineStageScores: deterministicBaseline.stageScores.map((s) => ({
        stageIndex: s.stageIndex,
        score: s.score
      })),
      criticalTrapsTerdeteksi: deterministicBaseline.criticalMistakes
    }
  });

  return [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: userPrompt }
  ];
}

function normalizeAiEvaluationResult(parsed, deterministicBaseline) {
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Respons JSON Penguji AI tidak valid.');
  }

  const aiStageMap = new Map();
  if (Array.isArray(parsed.stageScores)) {
    parsed.stageScores.forEach((entry, idx) => {
      const sIdx = Number.isInteger(entry?.stageIndex) ? entry.stageIndex : idx;
      aiStageMap.set(sIdx, entry);
    });
  }

  const stageScores = FKUI_STAGE_RUBRIC.map((meta) => {
    const fromAi = aiStageMap.get(meta.stageIndex);
    const fallbackStage = deterministicBaseline.stageScores[meta.stageIndex];
    const rawScore = Number.isFinite(Number(fromAi?.score))
      ? Number(fromAi.score)
      : fallbackStage.score;
    const clampedScore = Math.max(0, Math.min(2, Math.round(rawScore)));
    const feedback = sanitizeExaminerText(fromAi?.feedback || fallbackStage.feedback);

    return {
      stageIndex: meta.stageIndex,
      stageTitle: meta.title,
      score: clampedScore,
      maxScore: 2,
      weight: meta.weight,
      weightedScore: clampedScore * meta.weight,
      maxWeightedScore: 2 * meta.weight,
      feedback
    };
  });

  const weightedTotal = stageScores.reduce((sum, s) => sum + s.score * s.weight, 0);

  const aiMistakes = Array.isArray(parsed.criticalMistakes)
    ? parsed.criticalMistakes.map(sanitizeExaminerText).filter(Boolean)
    : [];
  const mergedMistakes = [...aiMistakes];
  for (const detMistake of deterministicBaseline.criticalMistakes) {
    const exists = mergedMistakes.some(
      (m) => m.toLowerCase().slice(0, 28) === detMistake.toLowerCase().slice(0, 28)
    );
    if (!exists) mergedMistakes.push(detMistake);
  }

  const hasFatalError =
    mergedMistakes.some((m) => /fatal|wrong-site|salah\s+sisi/i.test(m)) ||
    stageScores[4].score === 0 ||
    stageScores[5].score === 0;

  const computed = computeRatingAndPass({
    weightedTotal,
    stageScores,
    hasFatalError
  });

  const validRatings = new Set(['Superior', 'Lulus', 'Borderline', 'Tidak Lulus']);
  let globalRating = sanitizeExaminerText(parsed.globalRating || '');
  if (!validRatings.has(globalRating)) {
    globalRating = computed.globalRating;
  }
  // Keep rating honest against FKUI pass thresholds
  if (!computed.passed && (globalRating === 'Superior' || globalRating === 'Lulus')) {
    globalRating = computed.globalRating;
  }
  if (computed.passed && (globalRating === 'Tidak Lulus' || globalRating === 'Borderline')) {
    globalRating = computed.globalRating;
  }

  const mentionedItems =
    Array.isArray(parsed.mentionedItems) && parsed.mentionedItems.length > 0
      ? parsed.mentionedItems.map(sanitizeExaminerText).filter(Boolean)
      : deterministicBaseline.mentionedItems;

  const missedItems =
    Array.isArray(parsed.missedItems) && parsed.missedItems.length > 0
      ? parsed.missedItems.map(sanitizeExaminerText).filter(Boolean)
      : deterministicBaseline.missedItems;

  return {
    stageScores,
    weightedTotal,
    maxWeightedTotal: 26,
    percentage: computed.percentage,
    globalRating,
    passed: computed.passed,
    mentionedItems,
    missedItems,
    criticalMistakes: mergedMistakes,
    strengthsSummary: sanitizeExaminerText(
      parsed.strengthsSummary || deterministicBaseline.strengthsSummary
    ),
    improvementAdvice: sanitizeExaminerText(
      parsed.improvementAdvice || deterministicBaseline.improvementAdvice
    ),
    idealOralScript: sanitizeMultilineText(
      parsed.idealOralScript || deterministicBaseline.idealOralScript
    ),
    openingVivaQuestion: sanitizeExaminerText(
      parsed.openingVivaQuestion || deterministicBaseline.openingVivaQuestion
    )
  };
}

export async function evaluateOsceReport({
  caseObj,
  reportText = '',
  checkedItems = [],
  stageSelfScores = null,
  durationSec = 0,
  signal
} = {}) {
  const deterministicBaseline = evaluateDeterministic({
    caseObj,
    reportText,
    checkedItems,
    stageSelfScores
  });

  const messages = buildEvaluationMessages({
    caseObj,
    reportText,
    checkedItems,
    durationSec,
    deterministicBaseline
  });

  try {
    const { parsedJson, modelUsed } = await callNebiusChatWithFallback({
      messages,
      signal,
      requireJsonObject: true
    });
    const normalized = normalizeAiEvaluationResult(parsedJson, deterministicBaseline);
    return {
      ...normalized,
      evaluationSource: 'ai',
      usedAi: true,
      modelUsed,
      aiError: null
    };
  } catch (err) {
    if (signal?.aborted) {
      throw err;
    }
    return {
      ...deterministicBaseline,
      evaluationSource: 'deterministic-fallback',
      usedAi: false,
      modelUsed: null,
      aiError: sanitizeExaminerText(
        `Koneksi Penguji AI sedang terkendala (${err?.message || 'Jaringan gagal'}). Menampilkan hasil penilaian Rubrik Deterministik Lokal FKUI secara instan.`
      )
    };
  }
}

export async function askExaminerFollowUp({
  caseObj,
  reportText = '',
  conversationHistory = [],
  userReply = '',
  signal
} = {}) {
  const conclusion = getCaseConclusion(caseObj);
  const adequacy = getCaseAdequacy(caseObj);

  const systemPrompt = [
    'Anda adalah Dosen Penguji Station Radiologi OSCE KKD 3 FKUI yang sedang melakukan sesi tanya-jawab lisan (Viva Voce) singkat di akhir station.',
    'Gunakan Bahasa Indonesia medis yang lugas, objektif, dan mendidik.',
    'DILARANG menggunakan karakter em-dash atau emoji apa pun di seluruh output JSON. Gunakan tanda hubung biasa (-), titik dua (:), atau koma (,).',
    `Kasus saat ini: ${sanitizeExaminerText(caseObj?.title || '')} (${sanitizeExaminerText(caseObj?.modality || '')} - ${sanitizeExaminerText(caseObj?.projection || '')}).`,
    `Diagnosis utama: ${sanitizeExaminerText(conclusion.primaryDiagnosis)}.`,
    `Kesan baku FKUI: ${sanitizeExaminerText(conclusion.fkuiImpression)}.`,
    `Catatan kelayakan/CTR: ${sanitizeExaminerText(adequacy.ctrInvalidReason || adequacy.verdict || 'Layak baca')}.`,
    `Tindakan segera/klinis: ${sanitizeExaminerText(conclusion.immediateAction)}.`,
    `Referensi tanya-jawab kasus: ${JSON.stringify(conclusion.vivaQuestions)}`,
    'Tugas Anda:',
    '1. Evaluasi jawaban lisan terbaru mahasiswa (apakah Tepat, Kurang Lengkap, atau Perlu Koreksi) dan berikan penjelasan klinis singkat 2-3 kalimat.',
    '2. Ajukan 1 pertanyaan lanjutan yang relevan dengan patofisiologi radiologis, proyeksi PA vs AP, 6 komponen surat permintaan rontgen, atau tatalaksana awal kasus ini.',
    'Kembalikan HANYA 1 objek JSON valid dengan format:',
    '{"verdict":"Tepat|Kurang Lengkap|Perlu Koreksi","examinerReply":"...","keyPointCovered":"...","nextQuestion":"..."}'
  ].join('\n');

  const historyMessages = [];
  if (reportText) {
    historyMessages.push({
      role: 'user',
      content: `Laporan awal saya pada station ini: ${sanitizeExaminerText(reportText)}`
    });
  }
  if (Array.isArray(conversationHistory)) {
    for (const turn of conversationHistory.slice(-8)) {
      if (!turn || !turn.content) continue;
      historyMessages.push({
        role: turn.role === 'examiner' || turn.role === 'assistant' ? 'assistant' : 'user',
        content: sanitizeExaminerText(String(turn.content))
      });
    }
  }
  historyMessages.push({
    role: 'user',
    content: sanitizeExaminerText(userReply)
  });

  try {
    const { content, parsedJson, modelUsed } = await callNebiusChatWithFallback({
      messages: [{ role: 'system', content: systemPrompt }, ...historyMessages],
      signal,
      requireJsonObject: true
    });

    const parsed = parsedJson || extractFirstJsonObject(content);
    const replyText =
      parsed && typeof parsed === 'object'
        ? parsed.examinerReply ||
          parsed.explanation ||
          parsed.feedback ||
          parsed.reply ||
          parsed.response ||
          parsed.comment ||
          ''
        : '';

    if (parsed && typeof parsed === 'object' && replyText) {
      const validVerdicts = new Set(['Tepat', 'Kurang Lengkap', 'Perlu Koreksi']);
      const verdict = validVerdicts.has(parsed.verdict) ? parsed.verdict : 'Kurang Lengkap';
      return {
        verdict,
        examinerReply: sanitizeExaminerText(replyText),
        keyPointCovered: sanitizeExaminerText(parsed.keyPointCovered || parsed.keyPoint || ''),
        nextQuestion: parsed.nextQuestion ? sanitizeExaminerText(parsed.nextQuestion) : null,
        usedAi: true,
        modelUsed,
        aiError: null
      };
    }

    return {
      verdict: 'Kurang Lengkap',
      examinerReply: sanitizeExaminerText(content),
      keyPointCovered: '',
      nextQuestion: null,
      usedAi: true,
      modelUsed,
      aiError: null
    };
  } catch (err) {
    if (signal?.aborted) {
      throw err;
    }

    // Resilient local Viva fallback using caseObj.conclusion.vivaQuestions
    const examinerTurnsCount = Array.isArray(conversationHistory)
      ? conversationHistory.filter((t) => t.role === 'examiner' || t.role === 'assistant').length
      : 0;
    const currentIdx = Math.max(0, examinerTurnsCount - 1);
    const activeRef =
      conclusion.vivaQuestions[currentIdx] ||
      conclusion.vivaQuestions[0] || {
        question: '',
        expectedAnswer: conclusion.fkuiImpression || conclusion.primaryDiagnosis
      };
    const nextRef = conclusion.vivaQuestions[currentIdx + 1] || null;

    const matched = textMatchesKeywords(
      userReply.toLowerCase(),
      activeRef.expectedAnswer || conclusion.primaryDiagnosis,
      2
    );

    const verdict = matched ? 'Tepat' : userReply.trim().length > 25 ? 'Kurang Lengkap' : 'Perlu Koreksi';
    const replyParts = [
      matched
        ? 'Jawaban Anda sudah menangkap konsep intinya dengan baik.'
        : 'Mari kita pertajam poin kunci yang diharapkan penguji FKUI.',
      activeRef.expectedAnswer
        ? `Kunci penjelasan: ${sanitizeExaminerText(activeRef.expectedAnswer)}`
        : `Ingat korelasi temuan utama pada ${sanitizeExaminerText(conclusion.primaryDiagnosis)}.`
    ];

    const fallbackNextQ = nextRef
      ? sanitizeExaminerText(nextRef.question)
      : 'Sebutkan 6 komponen wajib Surat Permintaan Pemeriksaan Radiologi dan kontraindikasi relatif utama sinar-X sesuai standar FKUI!';

    return {
      verdict,
      examinerReply: sanitizeExaminerText(replyParts.join(' ')),
      keyPointCovered: sanitizeExaminerText(conclusion.primaryDiagnosis),
      nextQuestion: fallbackNextQ,
      usedAi: false,
      modelUsed: null,
      aiError: sanitizeExaminerText(
        `Mode Viva Lokal Aktif (${err?.message || 'Koneksi AI terputus'}). Pembahasan diambil dari kunci resmi bank kasus FKUI.`
      )
    };
  }
}
