import { CASES, getCaseById } from '../data/cases.js';
import { CORE_ITEMS_BY_ORGAN, OSCE_STATION_STAGES } from '../data/taxonomy.js';
import {
  getState,
  saveOsceAttempt,
  markCaseStudied,
  onStateChange
} from '../state.js';
import { createPacsViewer } from '../components/pacs-viewer.js';
import {
  evaluateOsceReport,
  askExaminerFollowUp,
  evaluateDeterministic,
  sanitizeExaminerText,
  sanitizeMultilineText
} from '../services/llm-examiner.js';

const TIMER_PRESETS = [
  {
    id: '420',
    seconds: 420,
    title: '7 Menit (420 dtk - Standar Station OSCE)',
    desc: 'Durasi resmi penuh stasiun OSCE KKD 3 FKUI dari salam pintu hingga kesan & DDx.'
  },
  {
    id: '480',
    seconds: 480,
    title: '8 Menit (480 dtk)',
    desc: 'Varian stasiun diperpanjang (+60 dtk proporsional untuk pembacaan sistematis & viva).'
  },
  {
    id: '180',
    seconds: 180,
    title: '3 Menit (180 dtk - Speed Drill Baca Cepat)',
    desc: 'Latihan kilat kelancaran lisan Syair Final malam sebelum ujian.'
  },
  {
    id: '0',
    seconds: 0,
    title: 'Tanpa Batas Waktu (Stopwatch Latihan)',
    desc: 'Hitung maju tenang tanpa batas waktu untuk membangun urutan baca pertama kali.'
  }
];

const RITUAL_CHECKBOX_ITEMS = [
  {
    id: 'ritual_greeting_intro',
    label: 'Salam, perkenalan diri & konfirmasi 2 identitas pasien (Nama + Tanggal Lahir)'
  },
  {
    id: 'ritual_request_form_6items',
    label: 'Cek 6 komponen surat pengantar radiologi & skrining kontraindikasi (kehamilan)'
  },
  {
    id: 'ritual_handwash',
    label: 'Cuci tangan 6 langkah WHO & informed consent tindakan pembacaan'
  },
  {
    id: 'ritual_lightbox_mounting',
    label: 'Nyalakan iluminator, verifikasi label film & pasang sesuai marker R/L (R di kiri pemeriksa)'
  },
  {
    id: 'ritual_7_hidden_zones',
    label: 'Cek Terakhir 7 zona tersembunyi sebelum menutup (apeks, retroklavikula, hilus, retrojantung, subdiafragma, alat medis, foto lama)'
  }
];

const SCAFFOLD_DETECTION_PATTERNS = {
  core_cxr_heart: /\b(jantung|cor\b|ctr\b|kardiomegali|apeks\s+jantung|pinggang\s+jantung)\b/i,
  core_cxr_aorta: /\b(aorta|arkus|knob|elongasi|elongatio)\b/i,
  core_cxr_trachea: /\b(trakea|karina|bronkus\s+utama)\b/i,
  core_cxr_mediastinum: /\b(mediastinum|paratrakeal)\b/i,
  core_cxr_hila: /\b(hilus|hila\b|perihiler)\b/i,
  core_cxr_bronchovascular: /\b(bronkovaskul[ae]r|corakan|sefalisasi|avaskul[ae]r)\b/i,
  core_cxr_parenchyma: /\b(parenkim|lapang\s+paru|kedua\s+paru|pulmo\b|infiltrat|konsolidasi|kavitas|nodul|massa|atelektasis|milier)\b/i,
  core_cxr_diaphragm: /\b(diafragma|hemidiafragma|subdiafragma)\b/i,
  core_cxr_pleura_angles: /\b(pleura|kostofrenikus|kardiofrenikus|sinus|sudut|meniskus|meniscus|efusi|pneumotoraks)\b/i,
  core_cxr_bones: /\b(tulang|klavikula|skapula|iga\b|costae|kostae|vertebra|intak)\b/i,
  core_cxr_soft_tissue_devices: /\b(jaringan\s+lunak|soft\s+tissue|emfisema\s+subkutis|ett\b|ntt\b|ngt\b|cvc\b|wsd\b|alat\s+medis|selang|elektroda)\b/i,

  core_msk_alignment: /\b(alignment|kesegarisan|sumbu|angulasi|displacement|pergeseran|dislokasi|subluksasi)\b/i,
  core_msk_bone_density: /\b(densitas|trabekula|trabekulasi|mineralisasi|osteopenia|sklerosis)\b/i,
  core_msk_cortex_periosteum: /\b(korteks|periosteal|periosteum|diskontinuitas|kalus)\b/i,
  core_msk_fracture_lesion: /\b(fraktur|garis\s+fraktur|intak|lesi|komplit|inkomplit|greenstick|transversal|oblik|spiral|kominutif)\b/i,
  core_msk_joint_space: /\b(celah\s+sendi|artikular|permukaan\s+sendi|osteofit|eminentia|radiokarpal|femorotibial|glenohumeral)\b/i,
  core_msk_soft_tissue: /\b(jaringan\s+lunak|soft\s+tissue|pembengkakan|swelling|udara\s+subkutis)\b/i,

  core_abd_preperitoneal_fat: /\b(preperitoneal|fat\s+line)\b/i,
  core_abd_psoas_line: /\b(psoas|garis\s+psoas)\b/i,
  core_abd_renal_contour: /\b(kontur\s+(kedua\s+)?ginjal|bayangan\s+ginjal|ginjal)\b/i,
  core_abd_bowel_gas: /\b(distribusi\s+udara|udara\s+usus|dilatasi|usus\s+halus|kolon|rektum|herringbone|coiled[\s-]*spring)\b/i,
  core_abd_air_fluid_level: /\b(air[\s-]*fluid\s+level|step[\s-]*ladder|batas\s+udara[\s-]*cairan)\b/i,
  core_abd_free_air: /\b(udara\s+bebas|pneumoperitoneum|subdiafragma|crescent)\b/i,
  core_abd_radiopaque_calc: /\b(radioopak|batu|staghorn|nefrolitiasis|ureterolitiasis|vesikolitiasis|traktus\s+urinarius)\b/i,
  core_abd_bones_soft_tissue: /\b(lumbosakral|vertebra\s+lumbal|pelvis|sakroiliaka|tulang|intak|jaringan\s+lunak)\b/i
};

const SVG_ICONS = {
  clock:
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15.5 14"></polyline></svg>',
  play:
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>',
  pause:
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>',
  bellOn:
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>',
  bellOff:
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13.73 21a2 2 0 0 1-3.46 0"></path><path d="M18.63 13A17.89 17.89 0 0 1 18 8"></path><path d="M6.26 6.26A5.86 5.86 0 0 0 6 8c0 7-3 9-3 9h14"></path><path d="M18 8a6 6 0 0 0-9.33-5"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>',
  mic:
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>',
  shuffle:
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 3 21 3 21 8"></polyline><line x1="4" y1="20" x2="21" y2="3"></line><polyline points="21 16 21 21 16 21"></polyline><line x1="15" y1="15" x2="21" y2="21"></line><line x1="4" y1="4" x2="9" y2="9"></line></svg>',
  check:
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>',
  alert:
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
  copy:
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>',
  door:
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 4h3a2 2 0 0 1 2 2v14"></path><path d="M2 20h3"></path><path d="M13 20h9"></path><path d="M10 12v.01"></path><path d="M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z"></path></svg>',
  plusTime:
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>'
};

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatClock(totalSeconds) {
  const safe = Math.max(0, Math.floor(Number(totalSeconds) || 0));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function formatShortTime(totalSeconds) {
  const safe = Math.max(0, Math.round(Number(totalSeconds) || 0));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

function formatTimestampId(isoStr) {
  if (!isoStr) return '-';
  try {
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return '-';
    return d.toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return String(isoStr).slice(0, 16);
  }
}

function getOrganDisplayLabel(organCategory) {
  if (organCategory === 'toraks') return '11 Item Syair Final Toraks';
  if (organCategory === 'muskuloskeletal') return '6 Item Sistematis Tulang & Sendi';
  if (organCategory === 'urologi') return '8 Item Sistematis BNO / Traktus Urinarius';
  return '8 Item Sistematis Foto Polos Abdomen / BNO';
}

function getOrganCoreScaffoldItems(organCategory) {
  if (organCategory === 'toraks') return CORE_ITEMS_BY_ORGAN.toraks || [];
  if (organCategory === 'muskuloskeletal') return CORE_ITEMS_BY_ORGAN.muskuloskeletal || [];
  if (organCategory === 'urologi') {
    return CORE_ITEMS_BY_ORGAN.urologi || CORE_ITEMS_BY_ORGAN.abdomen || [];
  }
  return CORE_ITEMS_BY_ORGAN.abdomen || [];
}

function buildScaledStages(targetDurationSec) {
  const baseTotal = 420;
  const scale = targetDurationSec > 0 ? targetDurationSec / baseTotal : 1;
  return OSCE_STATION_STAGES.map((stg) => {
    const startSec = Math.round(stg.startSec * scale);
    const endSec = Math.round(stg.endSec * scale);
    return {
      ...stg,
      scaledStartSec: startSec,
      scaledEndSec: endSec,
      scaledLabel:
        targetDurationSec > 0
          ? `${formatShortTime(startSec)}-${formatShortTime(endSec)}`
          : stg.timeLabel.replace(/\s+/g, '')
    };
  });
}

function buildOpeningSkeleton(caseObj) {
  const v = caseObj?.vignette || {};
  const organ = caseObj?.organCategory || 'toraks';
  const name = v.patientName || 'Pasien';
  const ageSex = `${v.age ? `${v.age} tahun` : ''}${v.sex ? `, ${v.sex}` : ''}`;
  const dob = v.dob ? `, tanggal lahir ${v.dob}` : '';
  const mrn = v.mrn ? `, nomor RM ${v.mrn}` : '';
  const examDate = v.examDate || 'hari ini';

  if (organ === 'muskuloskeletal') {
    return [
      `Selamat pagi Dok, perkenalkan saya dokter muda FKUI yang bertugas. Surat permintaan radiologi 6 komponen dan identitas film telah sesuai atas nama ${name} (${ageSex}${dob}${mrn}), tanggal pemeriksaan ${examDate}.`,
      `Saya nyalakan iluminator dan memasang foto sesuai marker sisi anatomis. Ini adalah ${caseObj?.modality || 'foto polos tulang/sendi'} proyeksi [sebutkan proyeksi, misal AP dan Lateral], mencakup sendi dan struktur tulang yang dievaluasi.`,
      'Kelayakan Rule of Twos: jumlah proyeksi [cukup/terbatas], cakupan sendi [baik], penetrasi memperlihatkan korteks, trabekula, dan jaringan lunak; secara teknis foto layak baca.',
      'Pembacaan sistematis: (1) Alignment: ... (2) Densitas tulang: ... (3) Korteks & periosteum: ... (4) Kelainan tulang/garis fraktur: ... (5) Celah sendi: ... (6) Jaringan lunak: ...',
      'Kesan: ... DD/: ... Terima kasih Dok.'
    ].join('\n\n');
  }

  if (organ === 'abdomen' || organ === 'urologi') {
    return [
      `Selamat pagi Dok, perkenalkan saya dokter muda FKUI yang bertugas. Surat permintaan radiologi 6 komponen dan identitas film telah sesuai atas nama ${name} (${ageSex}${dob}${mrn}), tanggal pemeriksaan ${examDate}.`,
      `Saya nyalakan iluminator dan memasang foto sesuai marker R/L. Ini adalah ${caseObj?.modality || 'foto polos abdomen / BNO'} posisi [sebutkan posisi: Supine / Erect / 3 Posisi], batas atas kubah diafragma hingga batas bawah simfisis pubis.`,
      'Eksposi cukup memperlihatkan psoas line dan preperitoneal fat line; foto layak baca.',
      'Pembacaan sistematis: (1) Preperitoneal fat line: ... (2) Psoas line: ... (3) Kontur kedua ginjal: ... (4) Distribusi udara usus & kaliber: ... (5) Air-fluid level: ... (6) Udara bebas subdiafragma: ... (7) Bayangan radioopak/batu: ... (8) Tulang lumbosakral-pelvis & jaringan lunak: ...',
      'Kesan: ... DD/: ... Terima kasih Dok.'
    ].join('\n\n');
  }

  return [
    `Selamat pagi Dok, perkenalkan saya dokter muda FKUI yang bertugas. Surat permintaan radiologi 6 komponen dan identitas film telah sesuai atas nama ${name} (${ageSex}${dob}${mrn}), tanggal pemeriksaan ${examDate}.`,
    'Saya nyalakan iluminator dan memasang foto sesuai marker R di sisi kiri pemeriksa. Ini adalah foto polos toraks proyeksi [PA / AP], posisi [berdiri / telentang]. Lapang pandang mencakup kedua apeks paru hingga kedua sudut kostofrenikus.',
    'Kelayakan PIRA/PRIMA: Penetrasi [cukup/kurang], Inspirasi [setinggi iga anterior ke-... / posterior ke-...], Rotasi [simetris/rotasi], Magnifikasi [CTR valid / tidak valid karena ...], Angulasi klavikula [setinggi T3]. Secara teknis foto layak dibaca.',
    'Pembacaan sistematis: (1) Jantung & CTR: ... (2) Aorta: ... (3) Trakea: ... (4) Mediastinum: ... (5) Kedua hilus: ... (6) Corakan bronkovaskular: ... (7) Parenkim paru kanan-kiri: ... (8) Diafragma: ... (9) Pleura & sinus kostofrenikus: ... (10) Tulang dinding toraks: ... (11) Jaringan lunak & alat medis: ...',
    'Kesan: Gambaran ... pada ..., mengarah ke ... DD/: ... Terima kasih Dok.'
  ].join('\n\n');
}

function getSpeechRecognitionCtor() {
  if (typeof window === 'undefined') return null;
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

export function renderOsceSimView(containerEl, { initialCaseId = null, navigate } = {}) {
  if (!containerEl) {
    return { destroy() {} };
  }

  const allCases = Array.isArray(CASES) ? CASES : [];
  const coreCases = allCases.filter((c) => !c.isEnrichment);
  const emergencyCases = allCases.filter((c) => c.isEmergency);

  const pickRandomFrom = (pool, excludeId = null) => {
    if (!pool || pool.length === 0) return allCases[0] || null;
    const candidates =
      pool.length > 1 && excludeId ? pool.filter((c) => c.id !== excludeId) : pool;
    const idx = Math.floor(Math.random() * candidates.length);
    return candidates[idx] || pool[0];
  };

  const initialMatchedCase = initialCaseId ? getCaseById(initialCaseId) : null;

  // View State
  let phase = 'briefing'; // 'briefing' | 'station' | 'evaluation'
  let caseSelectionMode = initialMatchedCase ? 'specific' : 'random-core';
  let activeCase =
    initialMatchedCase || pickRandomFrom(coreCases.length ? coreCases : allCases);
  let timerPresetSec = 420;
  let assistMode = 'belajar'; // 'belajar' | 'ujian'
  let bellEnabled = true;

  // Active Station Runtime State
  let elapsedSec = 0;
  let totalAllottedSec = 420; // 0 = unlimited stopwatch
  let isPaused = false;
  let warnedAt90 = false;
  let expiredBellPlayed = false;
  let selectedStageIdx = 0;
  let ritualChecked = new Set();
  let scaffoldManualChecked = new Set();
  let reportDraft = '';

  // Post-Station Evaluation & Viva State
  let evalResult = null;
  let isAiEvaluating = false;
  let vivaTurns = []; // [{ role: 'examiner' | 'student', content, verdict?, keyPointCovered?, nextQuestion? }]
  let isVivaLoading = false;
  let vivaError = null;
  let lastFailedVivaReply = '';
  let showVivaReferenceKeys = false;

  // Resource Handles (cleaned up strictly inside destroy())
  let timerIntervalId = null;
  let pacsViewer = null;
  let audioCtx = null;
  let activeSpeechRec = null;
  let activeSpeechTarget = null; // 'composer' | 'viva' | null
  let speechErrorMsg = '';
  let speechInterimText = '';
  let evalAbortController = null;
  let vivaAbortController = null;
  let isDestroyed = false;

  const rootEl = document.createElement('div');
  rootEl.className = 'osce-sim-root';
  containerEl.innerHTML = '';
  containerEl.appendChild(rootEl);

  // --- Web Audio API Gentle Station Bell ---
  function playStationBell(pattern = 'start') {
    if (!bellEnabled || isDestroyed || typeof window === 'undefined') return;
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return;

    try {
      if (!audioCtx || audioCtx.state === 'closed') {
        audioCtx = new AudioCtor();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }

      const ringChime = (freq, startTimeOffset, durationSec, peakGain = 0.14) => {
        const now = audioCtx.currentTime + startTimeOffset;
        const osc = audioCtx.createOscillator();
        const harmonic = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        harmonic.type = 'triangle';
        harmonic.frequency.setValueAtTime(freq * 2, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

        osc.connect(gain);
        harmonic.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(now);
        harmonic.start(now);
        osc.stop(now + durationSec + 0.03);
        harmonic.stop(now + durationSec + 0.03);
      };

      if (pattern === 'start') {
        ringChime(784, 0, 0.55, 0.13); // G5 single crisp station-enter chime
      } else if (pattern === 'warning90') {
        ringChime(659.25, 0, 0.35, 0.11); // E5 gentle 90s reminder
      } else if (pattern === 'end') {
        ringChime(784, 0, 0.42, 0.14);
        ringChime(659.25, 0.34, 0.65, 0.14); // Double bell time-up
      }
    } catch {
      // Ignore audio errors if blocked by autoplay policy
    }
  }

  // --- Cleanup Helpers ---
  function stopTimerInterval() {
    if (timerIntervalId !== null) {
      clearInterval(timerIntervalId);
      timerIntervalId = null;
    }
  }

  function stopSpeechDictation() {
    if (activeSpeechRec) {
      try {
        activeSpeechRec.onresult = null;
        activeSpeechRec.onerror = null;
        activeSpeechRec.onend = null;
        activeSpeechRec.stop();
      } catch {
        try {
          activeSpeechRec.abort();
        } catch {
          // Ignore
        }
      }
      activeSpeechRec = null;
    }
    activeSpeechTarget = null;
    speechInterimText = '';
    syncSpeechUiStatus();
  }

  function destroyPacsViewerInstance() {
    if (pacsViewer) {
      try {
        pacsViewer.destroy?.();
      } catch {
        // Ignore
      }
      pacsViewer = null;
    }
  }

  function abortPendingRequests() {
    if (evalAbortController) {
      evalAbortController.abort();
      evalAbortController = null;
    }
    if (vivaAbortController) {
      vivaAbortController.abort();
      vivaAbortController = null;
    }
  }

  // --- Speech Recognition Engine (id-ID) ---
  function toggleSpeechDictation(target, textareaEl) {
    const SpeechCtor = getSpeechRecognitionCtor();
    if (!SpeechCtor || !textareaEl) return;

    if (activeSpeechRec && activeSpeechTarget === target) {
      stopSpeechDictation();
      return;
    }

    stopSpeechDictation();
    speechErrorMsg = '';

    try {
      const rec = new SpeechCtor();
      rec.lang = 'id-ID';
      rec.continuous = true;
      rec.interimResults = true;
      rec.maxAlternatives = 1;

      activeSpeechRec = rec;
      activeSpeechTarget = target;

      rec.onresult = (event) => {
        if (isDestroyed) return;
        let finalChunk = '';
        let interimChunk = '';
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const transcriptPiece = event.results[i][0]?.transcript || '';
          if (event.results[i].isFinal) {
            finalChunk += `${transcriptPiece} `;
          } else {
            interimChunk += transcriptPiece;
          }
        }

        if (finalChunk.trim()) {
          const cur = textareaEl.value;
          const sep = cur && !/\s$/.test(cur) ? ' ' : '';
          textareaEl.value = `${cur}${sep}${sanitizeExaminerText(finalChunk)}`;
          textareaEl.dispatchEvent(new Event('input', { bubbles: true }));
        }
        speechInterimText = sanitizeExaminerText(interimChunk);
        syncSpeechUiStatus();
      };

      rec.onerror = (event) => {
        if (isDestroyed) return;
        const code = event?.error || 'unknown';
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          speechErrorMsg =
            'Izin mikrofon ditolak oleh peramban. Izinkan akses mikrofon pada bilah alamat atau ketik laporan secara langsung.';
        } else if (code === 'no-speech') {
          speechErrorMsg = 'Tidak terdeteksi suara. Silakan klik Rekam Suara Lisan kembali saat siap berbicara.';
        } else if (code !== 'aborted') {
          speechErrorMsg = `Dikte suara terhenti (${code}). Anda tetap dapat mengetik langsung pada kolom transkrip.`;
        }
        stopSpeechDictation();
      };

      rec.onend = () => {
        if (isDestroyed) return;
        if (activeSpeechRec === rec) {
          activeSpeechRec = null;
          activeSpeechTarget = null;
          speechInterimText = '';
          syncSpeechUiStatus();
        }
      };

      rec.start();
      syncSpeechUiStatus();
    } catch (err) {
      speechErrorMsg = `Gagal memulai pengenalan suara: ${err?.message || 'Tidak didukung'}.`;
      stopSpeechDictation();
    }
  }

  function syncSpeechUiStatus() {
    const composerBtn = rootEl.querySelector('#btn-voice-composer');
    const composerStatus = rootEl.querySelector('#osce-composer-speech-status');
    if (composerBtn) {
      const isRec = activeSpeechTarget === 'composer' && Boolean(activeSpeechRec);
      composerBtn.classList.toggle('is-recording', isRec);
      composerBtn.setAttribute('aria-pressed', isRec ? 'true' : 'false');
      composerBtn.innerHTML = isRec
        ? '<span class="osce-recording-indicator" aria-hidden="true"></span> Hentikan Dikte Suara'
        : `${SVG_ICONS.mic} Rekam Suara Lisan (id-ID)`;
    }
    if (composerStatus) {
      const isRec = activeSpeechTarget === 'composer' && Boolean(activeSpeechRec);
      composerStatus.classList.toggle('is-live', isRec);
      if (isRec) {
        composerStatus.hidden = false;
        composerStatus.textContent = speechInterimText
          ? `Merekam lisan (id-ID): "${speechInterimText}..."`
          : 'Mikrofon aktif (Bahasa Indonesia). Ucapkan Syair Final Anda secara runtut...';
      } else if (speechErrorMsg) {
        composerStatus.hidden = false;
        composerStatus.textContent = speechErrorMsg;
      } else if (!getSpeechRecognitionCtor()) {
        composerStatus.hidden = false;
        composerStatus.textContent =
          'Dikte suara Web Speech API tidak tersedia di peramban ini (gunakan Chrome/Edge untuk dikte suara, atau ketik langsung di bawah).';
      } else {
        composerStatus.hidden = true;
      }
    }

    const vivaVoiceBtn = rootEl.querySelector('#btn-voice-viva');
    if (vivaVoiceBtn) {
      const isVivaRec = activeSpeechTarget === 'viva' && Boolean(activeSpeechRec);
      vivaVoiceBtn.classList.toggle('is-recording', isVivaRec);
      vivaVoiceBtn.setAttribute('aria-pressed', isVivaRec ? 'true' : 'false');
      vivaVoiceBtn.innerHTML = isVivaRec
        ? '<span class="osce-recording-indicator" aria-hidden="true"></span> Hentikan Dikte Jawaban'
        : `${SVG_ICONS.mic} Jawab dengan Suara`;
    }
  }

  // --- Stage & Timer Computation ---
  function getRecommendedStageIndex() {
    const stages = buildScaledStages(totalAllottedSec);
    for (let i = stages.length - 1; i >= 0; i -= 1) {
      if (elapsedSec >= stages[i].scaledStartSec) {
        return stages[i].stageIndex;
      }
    }
    return 0;
  }

  function updateActiveTimerDom() {
    if (phase !== 'station') return;
    const stickyEl = rootEl.querySelector('#osce-sticky-header');
    const clockDigitsEl = rootEl.querySelector('#osce-clock-digits');
    const clockModeEl = rootEl.querySelector('#osce-clock-mode-tag');
    const statusLineEl = rootEl.querySelector('#osce-station-status-line');

    const isUnlimited = totalAllottedSec === 0;
    const remaining = isUnlimited ? null : Math.max(0, totalAllottedSec - elapsedSec);

    if (clockDigitsEl) {
      clockDigitsEl.textContent = isUnlimited
        ? formatClock(elapsedSec)
        : formatClock(remaining);
    }

    if (stickyEl) {
      stickyEl.classList.remove('is-warning', 'is-critical', 'is-expired');
      if (!isUnlimited) {
        if (remaining === 0) stickyEl.classList.add('is-expired');
        else if (remaining <= 30) stickyEl.classList.add('is-critical');
        else if (remaining <= 90) stickyEl.classList.add('is-warning');
      }
    }

    if (clockModeEl) {
      if (isPaused) {
        clockModeEl.textContent = 'DIJEDA';
      } else if (isUnlimited) {
        clockModeEl.textContent = 'STOPWATCH';
      } else if (remaining === 0) {
        clockModeEl.textContent = 'WAKTU HABIS';
      } else if (remaining <= 90) {
        clockModeEl.textContent = 'PERINGATAN <= 90 DTK';
      } else {
        clockModeEl.textContent = 'SISA WAKTU';
      }
    }

    const recIdx = getRecommendedStageIndex();
    const stages = buildScaledStages(totalAllottedSec);
    const recStage = stages[recIdx] || stages[0];

    if (statusLineEl) {
      if (!isUnlimited && remaining === 0) {
        statusLineEl.textContent =
          'Bel waktu habis telah berbunyi. Kumpulkan laporan sekarang atau klik +60 dtk untuk latihan tambahan.';
      } else if (!isUnlimited && remaining <= 90) {
        statusLineEl.textContent =
          'Sisa waktu kurang dari 90 detik: segera tuntaskan Cek Terakhir 7 Zona, Kesan Overall, dan DDx!';
      } else {
        statusLineEl.textContent = `Target waktu saat ini: ${recStage.title} (${recStage.scaledLabel})`;
      }
    }

    const stepBtns = rootEl.querySelectorAll('.osce-stage-step-btn');
    stepBtns.forEach((btn) => {
      const idx = Number(btn.getAttribute('data-stage-idx'));
      btn.classList.toggle('is-past', idx < recIdx);
      btn.classList.toggle('is-recommended', idx === recIdx);
      btn.classList.toggle('is-selected', idx === selectedStageIdx);
    });
  }

  function renderStageGuideBarContent() {
    const guideEl = rootEl.querySelector('#osce-stage-guide-bar');
    if (!guideEl) return;
    const stages = buildScaledStages(totalAllottedSec);
    const stg = stages[selectedStageIdx] || stages[0];
    if (assistMode === 'ujian') {
      guideEl.innerHTML = `
        <span><strong>${escapeHtml(stg.title)}</strong> (Bobot x${stg.weight} = Maks ${stg.maxWeightedScore} poin)</span>
        <span>Mode Ujian Murni aktif: panduan daftar item disembunyikan.</span>
      `;
      return;
    }
    const prompts = Array.isArray(stg.checklistPrompts) ? stg.checklistPrompts.join(' | ') : stg.description;
    guideEl.innerHTML = `
      <span><strong>Panduan ${escapeHtml(stg.code)} (${escapeHtml(stg.scaledLabel)}, Bobot x${stg.weight}):</strong> ${escapeHtml(prompts)}</span>
    `;
  }

  function startStationCounter() {
    stopTimerInterval();
    timerIntervalId = setInterval(() => {
      if (isDestroyed || phase !== 'station' || isPaused) return;

      if (totalAllottedSec > 0) {
        const prevRemaining = Math.max(0, totalAllottedSec - elapsedSec);
        if (prevRemaining <= 0) {
          isPaused = true;
          updateActiveTimerDom();
          syncPauseButtonUi();
          return;
        }
      }

      const prevRecStage = getRecommendedStageIndex();
      elapsedSec += 1;
      const newRecStage = getRecommendedStageIndex();

      // Advance selected stage automatically only if student had not manually pinned a different one
      if (selectedStageIdx === prevRecStage && newRecStage !== prevRecStage) {
        selectedStageIdx = newRecStage;
        renderStageGuideBarContent();
      }

      if (totalAllottedSec > 0) {
        const remaining = Math.max(0, totalAllottedSec - elapsedSec);
        if (remaining === 90 && !warnedAt90) {
          warnedAt90 = true;
          playStationBell('warning90');
        }
        if (remaining === 0 && !expiredBellPlayed) {
          expiredBellPlayed = true;
          isPaused = true;
          playStationBell('end');
          syncPauseButtonUi();
        }
      }

      updateActiveTimerDom();
    }, 1000);
  }

  function syncPauseButtonUi() {
    const pauseBtn = rootEl.querySelector('#btn-osce-pause');
    if (!pauseBtn) return;
    pauseBtn.setAttribute('aria-pressed', isPaused ? 'true' : 'false');
    pauseBtn.innerHTML = isPaused
      ? `${SVG_ICONS.play} Lanjut Counter`
      : `${SVG_ICONS.pause} Jeda Counter`;
  }

  function syncBellButtonUi() {
    const bellBtns = rootEl.querySelectorAll('[data-bell-toggle]');
    bellBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', bellEnabled ? 'true' : 'false');
      btn.innerHTML = bellEnabled
        ? `${SVG_ICONS.bellOn} Suara Bel: Aktif`
        : `${SVG_ICONS.bellOff} Suara Bel: Nonaktif`;
    });
  }

  function syncScaffoldDetectionUi() {
    if (assistMode !== 'belajar') return;
    const lower = reportDraft.toLowerCase();
    const items = rootEl.querySelectorAll('[data-scaffold-tax-id]');
    items.forEach((row) => {
      const taxId = row.getAttribute('data-scaffold-tax-id');
      const rx = SCAFFOLD_DETECTION_PATTERNS[taxId];
      const detected = rx ? rx.test(lower) : false;
      row.classList.toggle('is-detected', detected);
      const tagEl = row.querySelector('.osce-scaffold-tag');
      if (tagEl) {
        tagEl.textContent = detected ? 'Tercakup' : '';
      }
    });
  }

  // ==========================================================================
  // 1. Render Pre-Station Door Briefing + Past Attempts History
  // ==========================================================================
  function renderBriefingPhase() {
    stopTimerInterval();
    stopSpeechDictation();
    abortPendingRequests();
    destroyPacsViewerInstance();

    if (!activeCase && allCases.length > 0) {
      activeCase = allCases[0];
    }
    if (!activeCase) {
      rootEl.innerHTML = `
        <div class="empty-state">
          <h2 class="state-title">Bank Kasus Belum Tersedia</h2>
          <p class="state-desc">Data kasus radiologi tidak ditemukan untuk memulai simulasi OSCE.</p>
        </div>
      `;
      return;
    }

    const v = activeCase.vignette || {};
    const vitals = v.vitals || {};
    const stateSnap = getState();
    const pastAttempts = Array.isArray(stateSnap.osceAttempts) ? stateSnap.osceAttempts : [];

    rootEl.innerHTML = `
      <section class="osce-briefing-grid" aria-label="Instruksi di Depan Pintu Station OSCE">
        <!-- Left Column: Station Configuration -->
        <div class="card osce-config-panel">
          <div>
            <h2 class="osce-section-heading">Konfigurasi Simulasi Station OSCE</h2>
            <p class="osce-section-lead">
              Atur pemilihan soal, durasi hitung mundur counter, dan mode bantuan sebelum mengetuk pintu ruang iluminator.
            </p>
          </div>

          <!-- 1. Case Selection Mode -->
          <div class="form-group" style="margin-bottom:0">
            <span class="form-label">1. Mode Pemilihan Soal Station</span>
            <div class="osce-preset-stack" role="radiogroup" aria-label="Mode pemilihan soal station">
              <label class="osce-radio-card">
                <input type="radio" name="osce-case-mode" value="random-core" ${
                  caseSelectionMode === 'random-core' ? 'checked' : ''
                }>
                <span class="osce-radio-content">
                  <span class="osce-radio-title">Acak Simulasi Ujian Inti FKUI (Buta)</span>
                  <span class="osce-radio-desc">Mengundi acak dari ${coreCases.length} kasus inti Toraks &amp; Tulang KKD 3 FKUI tanpa membocorkan diagnosis.</span>
                </span>
              </label>

              <label class="osce-radio-card">
                <input type="radio" name="osce-case-mode" value="random-emergency" ${
                  caseSelectionMode === 'random-emergency' ? 'checked' : ''
                }>
                <span class="osce-radio-content">
                  <span class="osce-radio-title">Acak Gawat Darurat</span>
                  <span class="osce-radio-desc">Mengundi acak dari ${emergencyCases.length} kasus kegawatdaruratan akut (Tension Pneumothorax, Edema Paru, Perforasi, dll.).</span>
                </span>
              </label>

              <label class="osce-radio-card">
                <input type="radio" name="osce-case-mode" value="specific" ${
                  caseSelectionMode === 'specific' ? 'checked' : ''
                }>
                <span class="osce-radio-content">
                  <span class="osce-radio-title">Pilih Kasus Spesifik (${allCases.length} Soal Tersedia)</span>
                  <span class="osce-radio-desc">Pilih nomor kasus tertentu dengan judul skenario buta untuk mengulang topik spesifik.</span>
                </span>
              </label>
            </div>
          </div>

          <div class="osce-case-picker-row">
            ${
              caseSelectionMode === 'specific'
                ? `
              <div class="form-group" style="width:100%;margin-bottom:0">
                <label class="form-label" for="osce-specific-case-select">Pilih Nomor Skenario Station</label>
                <select id="osce-specific-case-select" class="form-select">
                  ${allCases
                    .map(
                      (c) => `
                    <option value="${escapeHtml(c.id)}" ${c.id === activeCase.id ? 'selected' : ''}>
                      ${escapeHtml(c.blindTitle || `Kasus #${c.number}: ${c.modality}`)}${
                        c.isEnrichment ? ' [Pengayaan]' : ' [Inti FKUI]'
                      }${c.isEmergency ? ' [Gawat Darurat]' : ''}
                    </option>
                  `
                    )
                    .join('')}
                </select>
              </div>
            `
                : `
              <button type="button" class="btn btn-secondary btn-sm" id="btn-reroll-case">
                ${SVG_ICONS.shuffle} Kocok Soal ${
                  caseSelectionMode === 'random-emergency' ? 'Gawat Darurat' : 'Inti FKUI'
                } Lainnya
              </button>
            `
            }
          </div>

          <!-- 2. Timer Preset -->
          <div class="form-group" style="margin-bottom:0">
            <span class="form-label">2. Preset Waktu Counter Station</span>
            <div class="osce-preset-stack" role="radiogroup" aria-label="Preset waktu counter station">
              ${TIMER_PRESETS.map(
                (p) => `
                <label class="osce-radio-card">
                  <input type="radio" name="osce-timer-preset" value="${p.seconds}" ${
                    timerPresetSec === p.seconds ? 'checked' : ''
                  }>
                  <span class="osce-radio-content">
                    <span class="osce-radio-title">${escapeHtml(p.title)}</span>
                    <span class="osce-radio-desc">${escapeHtml(p.desc)}</span>
                  </span>
                </label>
              `
              ).join('')}
            </div>
          </div>

          <!-- 3. Assistance Level -->
          <div class="form-group" style="margin-bottom:0">
            <span class="form-label">3. Tingkat Bantuan Daftar Tilik</span>
            <div class="osce-preset-stack" role="radiogroup" aria-label="Tingkat bantuan daftar tilik">
              <label class="osce-radio-card">
                <input type="radio" name="osce-assist-mode" value="belajar" ${
                  assistMode === 'belajar' ? 'checked' : ''
                }>
                <span class="osce-radio-content">
                  <span class="osce-radio-title">Mode Belajar (Panduan Tahap &amp; Checklist Kosong Item Pelaporan)</span>
                  <span class="osce-radio-desc">Menampilkan nama item struktural kosong (11 Toraks / 6 Tulang / 8 BNO) dan kerangka pembuka tanpa membocorkan jawaban.</span>
                </span>
              </label>

              <label class="osce-radio-card">
                <input type="radio" name="osce-assist-mode" value="ujian" ${
                  assistMode === 'ujian' ? 'checked' : ''
                }>
                <span class="osce-radio-content">
                  <span class="osce-radio-title">Mode Ujian Murni (Tanpa Bantuan Daftar Item)</span>
                  <span class="osce-radio-desc">Simulasi ketat layaknya ujian sumatif OSCE FKUI sesungguhnya tanpa petunjuk daftar organ.</span>
                </span>
              </label>
            </div>
          </div>

          <!-- 4. Bell Toggle -->
          <div class="osce-bell-pref-bar">
            <button type="button" class="btn btn-secondary btn-sm" data-bell-toggle="true" aria-pressed="${
              bellEnabled ? 'true' : 'false'
            }">
              ${bellEnabled ? SVG_ICONS.bellOn : SVG_ICONS.bellOff}
              Suara Bel: ${bellEnabled ? 'Aktif' : 'Nonaktif'}
            </button>
            <button type="button" class="btn btn-ghost btn-sm" id="btn-test-bell">
              Uji Nada Bel Masuk
            </button>
          </div>
        </div>

        <!-- Right Column: Authentic Door Vignette Card -->
        <article class="osce-door-sheet" aria-labelledby="door-vignette-heading">
          <header class="osce-door-header">
            <div>
              <div class="osce-door-kicker">INSTRUKSI DI DEPAN PINTU STATION OSCE KKD 3</div>
              <h2 class="osce-door-title" id="door-vignette-heading">
                ${escapeHtml(activeCase.blindTitle || `Station Radiologi #${activeCase.number}`)}
              </h2>
            </div>
            <div class="osce-door-badges">
              <span class="badge ${activeCase.isEnrichment ? 'badge-enrichment' : 'badge-core'}">
                ${activeCase.isEnrichment ? 'Pengayaan Lintas-Organ' : 'Kurikulum Inti KKD 3 FKUI'}
              </span>
              ${
                activeCase.isEmergency
                  ? '<span class="badge badge-emergency">Kasus Gawat Darurat</span>'
                  : ''
              }
              <span class="badge badge-mono">${escapeHtml(activeCase.modality || 'Foto Polos')}</span>
            </div>
          </header>

          <div class="osce-door-body">
            <div class="osce-door-prompt-box">
              <div class="osce-door-prompt-label">TUGAS KANDIDAT DI DALAM RUANG UJIAN:</div>
              <p class="osce-door-prompt-text">
                ${escapeHtml(
                  v.doorPrompt ||
                    'Lakukan salam & konfirmasi identitas, verifikasi 6 komponen surat pengantar radiologi, pasang film pada iluminator sesuai marker R/L, nilai kelayakan teknis foto, laporkan pembacaan sistematis organ secara lisan/tertulis, serta sampaikan kesan radiologis dan diagnosis banding kepada penguji!'
                )}
              </p>
            </div>

            <!-- Vitals -->
            <div>
              <h3 class="osce-clinical-item-title">TANDA VITAL PASIEN SAAT DATANG</h3>
              <div class="osce-vitals-strip">
                <div class="osce-vital-box">
                  <span class="osce-vital-label">Tekanan Darah</span>
                  <span class="osce-vital-value">${escapeHtml(vitals.bp || '-')}</span>
                </div>
                <div class="osce-vital-box">
                  <span class="osce-vital-label">Frekuensi Nadi</span>
                  <span class="osce-vital-value">${escapeHtml(vitals.hr || '-')}</span>
                </div>
                <div class="osce-vital-box">
                  <span class="osce-vital-label">Laju Napas</span>
                  <span class="osce-vital-value">${escapeHtml(vitals.rr || '-')}</span>
                </div>
                <div class="osce-vital-box">
                  <span class="osce-vital-label">Suhu Tubuh</span>
                  <span class="osce-vital-value">${escapeHtml(vitals.temp || '-')}</span>
                </div>
                <div class="osce-vital-box">
                  <span class="osce-vital-label">Saturasi SpO2</span>
                  <span class="osce-vital-value">${escapeHtml(vitals.spo2 || '-')}</span>
                </div>
              </div>
            </div>

            <!-- Anamnesis & PF -->
            <div class="osce-clinical-notes">
              <div class="osce-clinical-item">
                <div class="osce-clinical-item-title">KELUHAN UTAMA &amp; RIWAYAT SINGKAT</div>
                <p class="osce-clinical-item-body">
                  <strong>${escapeHtml(v.chiefComplaint || '-')}</strong>
                  ${v.historyBrief ? `<br>${escapeHtml(v.historyBrief)}` : ''}
                </p>
              </div>
              <div class="osce-clinical-item">
                <div class="osce-clinical-item-title">TEMUAN PEMERIKSAAN FISIK KUNCI</div>
                <p class="osce-clinical-item-body">${escapeHtml(v.physicalExam || '-')}</p>
              </div>
            </div>

            <!-- 6-Item Radiology Request Form Preview -->
            <div class="osce-request-preview">
              <div class="osce-request-header">
                <h3 class="osce-section-heading" style="font-size:var(--text-sm)">
                  Pratinjau Formulir Permintaan Pemeriksaan Radiologi (6 Komponen FKUI)
                </h3>
                <span class="badge badge-mono">Tgl Foto: ${escapeHtml(v.examDate || '-')}</span>
              </div>
              <div class="osce-request-grid">
                <div class="osce-request-cell">
                  <span class="osce-request-cell-num">[a]</span>
                  <span class="osce-request-cell-label">Nama Pasien &amp; No. RM</span>
                  <span class="osce-request-cell-val">${escapeHtml(v.patientName || '-')} (${escapeHtml(
                    v.mrn || '-'
                  )})</span>
                </div>
                <div class="osce-request-cell">
                  <span class="osce-request-cell-num">[b]</span>
                  <span class="osce-request-cell-label">Umur, JK &amp; Tanggal Lahir</span>
                  <span class="osce-request-cell-val">${escapeHtml(
                    v.age ? `${v.age} tahun` : '-'
                  )}, ${escapeHtml(v.sex || '-')} (Lahir: ${escapeHtml(v.dob || '-')})</span>
                </div>
                <div class="osce-request-cell">
                  <span class="osce-request-cell-num">[c]</span>
                  <span class="osce-request-cell-label">Klinis / Indikasi Pemeriksaan</span>
                  <span class="osce-request-cell-val">${escapeHtml(
                    v.clinicalIndication || v.chiefComplaint || '-'
                  )}</span>
                </div>
                <div class="osce-request-cell">
                  <span class="osce-request-cell-num">[d]</span>
                  <span class="osce-request-cell-label">Alamat &amp; No. Telepon Pasien</span>
                  <span class="osce-request-cell-val">${escapeHtml(v.addressPhone || '-')}</span>
                </div>
                <div class="osce-request-cell">
                  <span class="osce-request-cell-num">[e]</span>
                  <span class="osce-request-cell-label">Dokter Pengirim &amp; Kontak</span>
                  <span class="osce-request-cell-val">${escapeHtml(v.referringDoctor || '-')}</span>
                </div>
                <div class="osce-request-cell">
                  <span class="osce-request-cell-num">[f]</span>
                  <span class="osce-request-cell-label">Jenis Pemeriksaan &amp; Posisi Diminta</span>
                  <span class="osce-request-cell-val">${escapeHtml(
                    v.requestedExamPosition || `${activeCase.modality} (${activeCase.projection})`
                  )}</span>
                </div>
              </div>
            </div>
          </div>

          <footer class="osce-door-footer">
            <div class="form-hint">
              Foto rontgen dan diagnosis masih dikunci hingga Anda menekan tombol masuk station.
            </div>
            <button type="button" class="btn btn-primary btn-lg" id="btn-enter-station">
              ${SVG_ICONS.door} Masuk Station &amp; Mulai Counter
            </button>
          </footer>
        </article>
      </section>

      <!-- Past Attempts History Section -->
      <section class="card" aria-labelledby="osce-history-heading">
        <div class="card-header">
          <div>
            <h2 class="card-title" id="osce-history-heading">Riwayat Simulasi Station OSCE Anda</h2>
            <p class="card-subtitle">
              Catatan skor riil berdasarkan skala 26 poin terbobot FKUI yang tersimpan pada perangkat ini (${pastAttempts.length} sesi tercatat).
            </p>
          </div>
        </div>

        ${
          pastAttempts.length === 0
            ? `
          <div class="empty-state">
            <div class="state-icon">${SVG_ICONS.clock}</div>
            <h3 class="state-title">Belum Ada Riwayat Simulasi Station</h3>
            <p class="state-desc">
              Anda belum menyelesaikan sesi simulasi station OSCE. Pilih skenario di atas lalu tekan "Masuk Station &amp; Mulai Counter" untuk merekam latihan pertama Anda.
            </p>
          </div>
        `
            : `
          <div class="clinical-table-wrap">
            <table class="clinical-table">
              <thead>
                <tr>
                  <th scope="col">Waktu Latihan</th>
                  <th scope="col">Kasus Radiologi</th>
                  <th scope="col">Mode &amp; Penilai</th>
                  <th scope="col">Durasi</th>
                  <th scope="col">Skor (/26)</th>
                  <th scope="col">Global Rating</th>
                  <th scope="col">Tindak Lanjut</th>
                </tr>
              </thead>
              <tbody>
                ${pastAttempts
                  .slice(0, 15)
                  .map((att) => {
                    const cRef = getCaseById(att.caseId);
                    const cLabel = cRef ? `${cRef.id.toUpperCase()} - ${cRef.title}` : att.caseId;
                    const rating = att.globalRating || (att.passed ? 'Lulus' : 'Tidak Lulus');
                    const badgeCls =
                      rating === 'Superior' || rating === 'Lulus'
                        ? 'badge-score-2'
                        : rating === 'Borderline'
                        ? 'badge-score-1'
                        : 'badge-score-0';
                    return `
                      <tr>
                        <td class="font-mono">${escapeHtml(formatTimestampId(att.timestamp))}</td>
                        <td><strong>${escapeHtml(cLabel)}</strong></td>
                        <td>
                          ${att.mode === 'ujian' ? 'Ujian Murni' : 'Mode Belajar'}
                          <span class="badge">${att.usedAi ? 'Penguji AI' : 'Rubrik Lokal'}</span>
                        </td>
                        <td class="font-mono">${escapeHtml(formatClock(att.durationSec || 0))}</td>
                        <td class="font-mono"><strong>${escapeHtml(att.totalPoints)}/${escapeHtml(
                      att.maxPoints || 26
                    )}</strong> (${escapeHtml(att.percentage)}%)</td>
                        <td><span class="badge ${badgeCls}">${escapeHtml(rating)}</span></td>
                        <td>
                          <div style="display:flex;flex-wrap:wrap;gap:6px">
                            <button type="button" class="btn btn-secondary btn-sm" data-retry-case="${escapeHtml(
                              att.caseId
                            )}">Ulangi</button>
                            <button type="button" class="btn btn-ghost btn-sm" data-open-study="${escapeHtml(
                              att.caseId
                            )}">Cara Baca</button>
                          </div>
                        </td>
                      </tr>
                    `;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>
        `
        }
      </section>
    `;

    // Wire Briefing Event Listeners
    rootEl.querySelectorAll('input[name="osce-case-mode"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        caseSelectionMode = e.target.value;
        if (caseSelectionMode === 'random-core') {
          activeCase = pickRandomFrom(coreCases, activeCase?.id);
        } else if (caseSelectionMode === 'random-emergency') {
          activeCase = pickRandomFrom(emergencyCases, activeCase?.id);
        }
        renderBriefingPhase();
      });
    });

    const specificSelect = rootEl.querySelector('#osce-specific-case-select');
    if (specificSelect) {
      specificSelect.addEventListener('change', (e) => {
        const picked = getCaseById(e.target.value);
        if (picked) {
          activeCase = picked;
          renderBriefingPhase();
        }
      });
    }

    const rerollBtn = rootEl.querySelector('#btn-reroll-case');
    if (rerollBtn) {
      rerollBtn.addEventListener('click', () => {
        const pool = caseSelectionMode === 'random-emergency' ? emergencyCases : coreCases;
        activeCase = pickRandomFrom(pool, activeCase?.id);
        renderBriefingPhase();
      });
    }

    rootEl.querySelectorAll('input[name="osce-timer-preset"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        timerPresetSec = Number(e.target.value);
      });
    });

    rootEl.querySelectorAll('input[name="osce-assist-mode"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        assistMode = e.target.value;
      });
    });

    rootEl.querySelectorAll('[data-bell-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        bellEnabled = !bellEnabled;
        syncBellButtonUi();
      });
    });

    const testBellBtn = rootEl.querySelector('#btn-test-bell');
    if (testBellBtn) {
      testBellBtn.addEventListener('click', () => {
        const prev = bellEnabled;
        bellEnabled = true;
        playStationBell('start');
        bellEnabled = prev;
      });
    }

    const enterBtn = rootEl.querySelector('#btn-enter-station');
    if (enterBtn) {
      enterBtn.addEventListener('click', () => {
        enterActiveStation();
      });
    }

    rootEl.querySelectorAll('[data-retry-case]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetCase = getCaseById(btn.getAttribute('data-retry-case'));
        if (targetCase) {
          caseSelectionMode = 'specific';
          activeCase = targetCase;
          renderBriefingPhase();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });

    rootEl.querySelectorAll('[data-open-study]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cid = btn.getAttribute('data-open-study');
        if (typeof navigate === 'function' && cid) {
          navigate('kasus', { caseId: cid });
        }
      });
    });
  }

  // ==========================================================================
  // 2. Active Station & Post-Station Shared Workbench Layout
  // ==========================================================================
  function enterActiveStation() {
    phase = 'station';
    elapsedSec = 0;
    totalAllottedSec = timerPresetSec;
    isPaused = false;
    warnedAt90 = false;
    expiredBellPlayed = false;
    selectedStageIdx = 0;
    ritualChecked = new Set();
    scaffoldManualChecked = new Set();
    reportDraft = '';
    evalResult = null;
    isAiEvaluating = false;
    vivaTurns = [];
    vivaError = null;
    speechErrorMsg = '';
    showVivaReferenceKeys = false;

    renderStationAndEvaluationShell();
    playStationBell('start');
    startStationCounter();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderStationAndEvaluationShell() {
    destroyPacsViewerInstance();

    const v = activeCase.vignette || {};
    const vitals = v.vitals || {};
    const stages = buildScaledStages(totalAllottedSec);
    const scaffoldItems = getOrganCoreScaffoldItems(activeCase.organCategory);
    const speechSupported = Boolean(getSpeechRecognitionCtor());

    rootEl.innerHTML = `
      <!-- Sticky OSCE Counter & 6-Stage Stepper (Visible during active station) -->
      <section class="osce-sticky-header" id="osce-sticky-header" aria-label="Counter waktu dan tahapan station OSCE">
        <div class="osce-counter-bar">
          <div class="osce-clock-cluster">
            <div class="osce-clock-box" role="timer" aria-live="off">
              <span class="osce-clock-digits" id="osce-clock-digits">${
                totalAllottedSec > 0 ? formatClock(totalAllottedSec) : '00:00'
              }</span>
              <span class="osce-clock-mode-tag" id="osce-clock-mode-tag">${
                totalAllottedSec > 0 ? 'SISA WAKTU' : 'STOPWATCH'
              }</span>
            </div>
            <div class="osce-station-status-meta">
              <span class="osce-station-case-label">${escapeHtml(
                activeCase.blindTitle || `Station #${activeCase.number}`
              )}</span>
              <span class="osce-station-status-line" id="osce-station-status-line">
                Target waktu saat ini: ${escapeHtml(stages[0].title)}
              </span>
            </div>
          </div>

          <div class="osce-counter-controls">
            <button type="button" class="btn btn-secondary btn-sm" id="btn-osce-pause" aria-pressed="false">
              ${SVG_ICONS.pause} Jeda Counter
            </button>
            <button
              type="button"
              class="btn btn-secondary btn-sm"
              id="btn-osce-extend60"
              ${totalAllottedSec === 0 ? 'disabled title="Mode stopwatch tanpa batas waktu sudah aktif"' : ''}
            >
              ${SVG_ICONS.plusTime} +60 dtk
            </button>
            <button type="button" class="btn btn-secondary btn-sm" data-bell-toggle="true" aria-pressed="${
              bellEnabled ? 'true' : 'false'
            }">
              ${bellEnabled ? SVG_ICONS.bellOn : SVG_ICONS.bellOff}
              Suara Bel: ${bellEnabled ? 'Aktif' : 'Nonaktif'}
            </button>
            <button type="button" class="btn btn-ghost btn-sm" id="btn-back-to-door">
              Kembali ke Pintu
            </button>
          </div>
        </div>

        <!-- Interactive 6-Stage Stepper -->
        <div class="osce-stage-stepper" role="tablist" aria-label="6 Tahap Station OSCE FKUI">
          ${stages
            .map(
              (stg) => `
            <button
              type="button"
              role="tab"
              class="osce-stage-step-btn ${stg.stageIndex === 0 ? 'is-recommended is-selected' : ''}"
              data-stage-idx="${stg.stageIndex}"
              aria-selected="${stg.stageIndex === 0 ? 'true' : 'false'}"
            >
              <span class="osce-stage-top-row">
                <span class="osce-stage-code">${escapeHtml(stg.code)} (x${stg.weight})</span>
                <span class="osce-stage-time">[${escapeHtml(stg.scaledLabel)}]</span>
              </span>
              <span class="osce-stage-name">${escapeHtml(stg.shortTitle)}</span>
            </button>
          `
            )
            .join('')}
        </div>

        <div class="osce-stage-guide-bar" id="osce-stage-guide-bar"></div>
      </section>

      <!-- Main Split Workbench: Left PACS Illuminator + Right Reporting / Evaluation Pane -->
      <div class="osce-active-workbench">
        <!-- Left Pane: Persistent PACS Viewer (blindMode=true during station, unlocked post-station) -->
        <div class="osce-left-column">
          <div class="osce-viewer-mount" id="osce-pacs-mount"></div>

          <details class="osce-mini-vignette" open>
            <summary>
              <span>Ringkasan Klinis &amp; 6 Item Surat Pengantar Pasien</span>
              <span class="badge badge-mono">${escapeHtml(v.mrn || '-')}</span>
            </summary>
            <div class="osce-mini-vignette-body">
              <div><strong>Pasien:</strong> ${escapeHtml(v.patientName || '-')} (${escapeHtml(
                v.age ? `${v.age} thn` : '-'
              )}, ${escapeHtml(v.sex || '-')}, Lahir: ${escapeHtml(v.dob || '-')})</div>
              <div><strong>Keluhan &amp; Klinis:</strong> ${escapeHtml(v.chiefComplaint || '-')}</div>
              <div><strong> Pemeriksaan Fisik &amp; Vital:</strong> TD ${escapeHtml(
                vitals.bp || '-'
              )}, Nadi ${escapeHtml(vitals.hr || '-')}, RR ${escapeHtml(
                vitals.rr || '-'
              )}, Suhu ${escapeHtml(vitals.temp || '-')}, SpO2 ${escapeHtml(
                vitals.spo2 || '-'
              )}. ${escapeHtml(v.physicalExam || '')}</div>
              <div><strong>Permintaan Foto:</strong> ${escapeHtml(
                v.requestedExamPosition || activeCase.modality
              )} | Pengirim: ${escapeHtml(v.referringDoctor || '-')}</div>
            </div>
          </details>
        </div>

        <!-- Right Pane: Active Reporting Console OR Post-Station Evaluation -->
        <div class="osce-right-column">
          <div id="osce-active-work-pane" style="display:flex;flex-direction:column;gap:var(--space-5)">
            <!-- 1. Non-Verbal / Ritual Action Checkboxes -->
            <section class="card" aria-labelledby="osce-ritual-heading">
              <div class="card-header">
                <div>
                  <h2 class="card-title" id="osce-ritual-heading">
                    1. Tindakan Ritual &amp; Non-Verbal Station OSCE
                  </h2>
                  <p class="card-subtitle">
                    Centang tindakan fisik yang telah Anda lakukan di hadapan penguji / pasien standar.
                  </p>
                </div>
                <span class="badge badge-mono">Tahap 0, 1 &amp; 4</span>
              </div>
              <div class="osce-checklist-grid">
                ${RITUAL_CHECKBOX_ITEMS.map(
                  (item) => `
                  <label class="checkbox-card">
                    <input type="checkbox" data-ritual-id="${escapeHtml(item.id)}">
                    <span style="font-size:var(--text-sm);font-weight:600;color:var(--text-primary)">
                      ${escapeHtml(item.label)}
                    </span>
                  </label>
                `
                ).join('')}
              </div>
            </section>

            <!-- 2. Optional Reporting-Items Memory Scaffold (Mode Belajar ONLY) -->
            ${
              assistMode === 'belajar'
                ? `
              <section class="card" aria-labelledby="osce-scaffold-heading">
                <div class="card-header">
                  <div>
                    <h2 class="card-title" id="osce-scaffold-heading">
                      2. Pengingat Struktur Organ (${escapeHtml(
                        getOrganDisplayLabel(activeCase.organCategory)
                      )})
                    </h2>
                    <p class="card-subtitle">
                      Mode Belajar: daftar struktur anatomis murni tanpa bocoran normal/abnormal. Otomatis menyala saat istilah disebut di transkrip atau centang manual saat latihan lisan.
                    </p>
                  </div>
                  <span class="badge badge-core">Mode Belajar</span>
                </div>
                <div class="osce-scaffold-grid">
                  ${scaffoldItems
                    .map((item, idx) => {
                      const taxId = item.taxonomyId || item.id;
                      return `
                        <label class="osce-scaffold-item" data-scaffold-tax-id="${escapeHtml(taxId)}">
                          <span class="osce-scaffold-left">
                            <input type="checkbox" data-scaffold-check="${escapeHtml(taxId)}">
                            <span class="osce-scaffold-label">${idx + 1}. ${escapeHtml(
                        item.label || item.title
                      )}</span>
                          </span>
                          <span class="osce-scaffold-tag"></span>
                        </label>
                      `;
                    })
                    .join('')}
                </div>
              </section>
            `
                : ''
            }

            <!-- 3. Live Oral / Written Report Composer -->
            <section class="card" aria-labelledby="osce-composer-heading">
              <div class="card-header">
                <div>
                  <h2 class="card-title" id="osce-composer-heading">
                    ${assistMode === 'belajar' ? '3.' : '2.'} Laporan Lisan / Tertulis ("Syair Final" Anda)
                  </h2>
                  <p class="card-subtitle">
                    Ucapkan dengan fitur dikte suara Bahasa Indonesia atau ketik laporan sistematis Anda dari kalimat pembuka, kelayakan, organ demi organ, hingga kesan &amp; DDx.
                  </p>
                </div>
              </div>

              <div class="osce-composer-toolbar">
                <div class="osce-composer-tools-left">
                  <button
                    type="button"
                    class="btn btn-secondary btn-sm osce-voice-btn"
                    id="btn-voice-composer"
                    aria-pressed="false"
                    ${speechSupported ? '' : 'disabled'}
                  >
                    ${SVG_ICONS.mic} Rekam Suara Lisan (id-ID)
                  </button>
                  ${
                    assistMode === 'belajar'
                      ? `
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-insert-skeleton">
                      Sisipkan Kerangka Kalimat Pembuka
                    </button>
                  `
                      : ''
                  }
                </div>
                <span class="osce-word-counter" id="osce-word-counter">0 kata</span>
              </div>

              <div class="osce-speech-status" id="osce-composer-speech-status" role="status" aria-live="polite" hidden></div>

              <div class="form-group" style="margin-bottom:0">
                <label class="form-label" for="osce-report-textarea">
                  Transkrip Laporan Pembacaan Radiologi Station OSCE
                </label>
                <textarea
                  id="osce-report-textarea"
                  class="form-textarea osce-composer-textarea"
                  placeholder="Contoh: Selamat pagi Dok, perkenalkan saya dokter muda FKUI. Surat pengantar 6 komponen dan identitas film sesuai atas nama pasien... Saya pasang film sesuai marker R/L..."
                ></textarea>
              </div>

              <div class="osce-submit-row">
                <button type="button" class="btn btn-primary btn-lg" id="btn-submit-ai">
                  Selesaikan Station &amp; Nilai dengan Penguji AI
                </button>
                <button type="button" class="btn btn-secondary btn-lg" id="btn-submit-local">
                  Nilai Cepat Rubrik Lokal
                </button>
              </div>
            </section>
          </div>

          <!-- Post-Station Evaluation Container (Hidden until submitted) -->
          <div id="osce-evaluation-pane" hidden></div>
        </div>
      </div>
    `;

    // Mount PACS Viewer in Blind Mode
    const viewerMount = rootEl.querySelector('#osce-pacs-mount');
    if (viewerMount) {
      try {
        pacsViewer = createPacsViewer(viewerMount, activeCase, {
          blindMode: true,
          showRoisInitially: false
        });
      } catch (err) {
        viewerMount.innerHTML = `
          <div class="error-state">
            <h3 class="state-title">Gagal Memuat Meja Baca Iluminator</h3>
            <p class="state-desc">${escapeHtml(err?.message || 'Komponen PACS viewer gagal dimuat.')}</p>
          </div>
        `;
      }
    }

    renderStageGuideBarContent();
    syncSpeechUiStatus();

    // Wire Sticky Counter Controls
    const pauseBtn = rootEl.querySelector('#btn-osce-pause');
    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        isPaused = !isPaused;
        syncPauseButtonUi();
        updateActiveTimerDom();
      });
    }

    const extendBtn = rootEl.querySelector('#btn-osce-extend60');
    if (extendBtn) {
      extendBtn.addEventListener('click', () => {
        if (totalAllottedSec > 0) {
          totalAllottedSec += 60;
          expiredBellPlayed = false;
          if (isPaused) {
            isPaused = false;
            syncPauseButtonUi();
          }
          updateActiveTimerDom();
          renderStageGuideBarContent();
        }
      });
    }

    rootEl.querySelectorAll('[data-bell-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        bellEnabled = !bellEnabled;
        syncBellButtonUi();
      });
    });

    const backDoorBtn = rootEl.querySelector('#btn-back-to-door');
    if (backDoorBtn) {
      backDoorBtn.addEventListener('click', () => {
        if (
          phase === 'station' &&
          reportDraft.trim().length > 15 &&
          typeof window !== 'undefined' &&
          !window.confirm('Keluar dari station sekarang? Transkrip yang belum dinilai akan direset.')
        ) {
          return;
        }
        phase = 'briefing';
        renderBriefingPhase();
      });
    }

    // Wire Interactive 6-Stage Stepper Click
    rootEl.querySelectorAll('.osce-stage-step-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedStageIdx = Number(btn.getAttribute('data-stage-idx')) || 0;
        rootEl.querySelectorAll('.osce-stage-step-btn').forEach((b) => {
          const match = Number(b.getAttribute('data-stage-idx')) === selectedStageIdx;
          b.classList.toggle('is-selected', match);
          b.setAttribute('aria-selected', match ? 'true' : 'false');
        });
        renderStageGuideBarContent();
      });
    });

    // Wire Ritual & Scaffold Checkboxes
    rootEl.querySelectorAll('[data-ritual-id]').forEach((chk) => {
      chk.addEventListener('change', (e) => {
        const id = e.target.getAttribute('data-ritual-id');
        if (e.target.checked) ritualChecked.add(id);
        else ritualChecked.delete(id);
      });
    });

    rootEl.querySelectorAll('[data-scaffold-check]').forEach((chk) => {
      chk.addEventListener('change', (e) => {
        const id = e.target.getAttribute('data-scaffold-check');
        if (e.target.checked) scaffoldManualChecked.add(id);
        else scaffoldManualChecked.delete(id);
      });
    });

    // Wire Composer Textarea, Skeleton & Voice Dictation
    const textareaEl = rootEl.querySelector('#osce-report-textarea');
    const wordCounterEl = rootEl.querySelector('#osce-word-counter');

    if (textareaEl) {
      textareaEl.addEventListener('input', () => {
        reportDraft = textareaEl.value;
        const words = reportDraft.trim() ? reportDraft.trim().split(/\s+/).length : 0;
        if (wordCounterEl) {
          wordCounterEl.textContent = `${words} kata`;
        }
        syncScaffoldDetectionUi();
      });
    }

    const skeletonBtn = rootEl.querySelector('#btn-insert-skeleton');
    if (skeletonBtn && textareaEl) {
      skeletonBtn.addEventListener('click', () => {
        const skeleton = buildOpeningSkeleton(activeCase);
        textareaEl.value = textareaEl.value.trim()
          ? `${skeleton}\n\n${textareaEl.value}`
          : skeleton;
        textareaEl.dispatchEvent(new Event('input', { bubbles: true }));
        textareaEl.focus();
      });
    }

    const voiceBtn = rootEl.querySelector('#btn-voice-composer');
    if (voiceBtn && textareaEl) {
      voiceBtn.addEventListener('click', () => {
        toggleSpeechDictation('composer', textareaEl);
      });
    }

    // Wire Submit CTAs
    const submitAiBtn = rootEl.querySelector('#btn-submit-ai');
    if (submitAiBtn) {
      submitAiBtn.addEventListener('click', () => {
        finishStationAndEvaluate({ useAi: true });
      });
    }

    const submitLocalBtn = rootEl.querySelector('#btn-submit-local');
    if (submitLocalBtn) {
      submitLocalBtn.addEventListener('click', () => {
        finishStationAndEvaluate({ useAi: false });
      });
    }
  }

  // ==========================================================================
  // 3. Post-Station Evaluation & Interactive Viva Voce
  // ==========================================================================
  async function finishStationAndEvaluate({ useAi = true, isRetry = false } = {}) {
    stopTimerInterval();
    stopSpeechDictation();
    abortPendingRequests();

    phase = 'evaluation';

    // Unlock PACS Viewer Blind Mode + Show Pathological ROIs!
    if (pacsViewer) {
      try {
        pacsViewer.setBlindMode?.(false);
        pacsViewer.toggleRois?.(true);
      } catch {
        // Ignore viewer unlock errors
      }
    }

    const stickyHeader = rootEl.querySelector('#osce-sticky-header');
    const activeWorkPane = rootEl.querySelector('#osce-active-work-pane');
    const evalPane = rootEl.querySelector('#osce-evaluation-pane');
    if (stickyHeader) stickyHeader.hidden = true;
    if (activeWorkPane) activeWorkPane.hidden = true;
    if (evalPane) evalPane.hidden = false;

    const checkedArray = Array.from(ritualChecked);
    const localInstant = evaluateDeterministic({
      caseObj: activeCase,
      reportText: reportDraft,
      checkedItems: checkedArray
    });

    if (!useAi) {
      isAiEvaluating = false;
      evalResult = localInstant;
      initializeVivaFromResult(evalResult);
      persistAttemptRecord(evalResult);
      renderEvaluationPane();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Show deterministic baseline immediately + clear AI Loading Banner so student is NEVER blocked
    isAiEvaluating = true;
    if (!isRetry || !evalResult) {
      evalResult = localInstant;
      initializeVivaFromResult(evalResult);
    }
    renderEvaluationPane();
    if (!isRetry) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    const controller = new AbortController();
    evalAbortController = controller;

    try {
      const aiRes = await evaluateOsceReport({
        caseObj: activeCase,
        reportText: reportDraft,
        checkedItems: checkedArray,
        durationSec: elapsedSec,
        signal: controller.signal
      });
      if (isDestroyed || controller.signal.aborted) return;

      isAiEvaluating = false;
      evalResult = aiRes;
      if (vivaTurns.length <= 1 && aiRes.openingVivaQuestion) {
        vivaTurns = [
          {
            role: 'examiner',
            content: aiRes.openingVivaQuestion,
            verdict: null,
            keyPointCovered: '',
            nextQuestion: null
          }
        ];
      }
      persistAttemptRecord(evalResult);
      renderEvaluationPane();
    } catch {
      if (isDestroyed || controller.signal.aborted) return;
      isAiEvaluating = false;
      renderEvaluationPane();
    }
  }

  function initializeVivaFromResult(res) {
    if (vivaTurns.length === 0 && res?.openingVivaQuestion) {
      vivaTurns = [
        {
          role: 'examiner',
          content: res.openingVivaQuestion,
          verdict: null,
          keyPointCovered: '',
          nextQuestion: null
        }
      ];
    }
  }

  function persistAttemptRecord(resultObj) {
    if (!activeCase || !resultObj) return;
    markCaseStudied(activeCase.id);
    saveOsceAttempt({
      caseId: activeCase.id,
      totalPoints: resultObj.weightedTotal,
      maxPoints: resultObj.maxWeightedTotal || 26,
      percentage: resultObj.percentage,
      passed: Boolean(resultObj.passed),
      globalRating: resultObj.globalRating,
      stageScores: resultObj.stageScores,
      mode: assistMode,
      durationSec: elapsedSec,
      usedAi: Boolean(resultObj.usedAi),
      timestamp: new Date().toISOString()
    });
  }

  function renderEvaluationPane() {
    const evalPane = rootEl.querySelector('#osce-evaluation-pane');
    if (!evalPane || !evalResult) return;

    const r = evalResult;
    const ratingClass =
      r.globalRating === 'Superior'
        ? 'rating-superior'
        : r.globalRating === 'Lulus'
        ? 'rating-lulus'
        : r.globalRating === 'Borderline'
        ? 'rating-borderline'
        : 'rating-gagal';

    const conc = activeCase.conclusion || {};
    const caseVivaList = Array.isArray(conc.vivaQuestions) ? conc.vivaQuestions : [];
    const speechSupported = Boolean(getSpeechRecognitionCtor());

    evalPane.innerHTML = `
      <div style="display:flex;flex-direction:column;gap:var(--space-5)">
        <!-- AI Loading Banner -->
        ${
          isAiEvaluating
            ? `
          <div class="osce-ai-banner" role="status" aria-live="polite">
            <div class="osce-ai-banner-left">
              <div class="loading-spinner" aria-hidden="true"></div>
              <div>
                <div style="font-weight:700;font-size:var(--text-sm);color:var(--text-primary)">
                  Penguji AI FKUI Sedang Menilai Transkrip Laporan Anda...
                </div>
                <div style="font-size:var(--text-xs);color:var(--text-secondary)">
                  Menelaah 6 tahap rubrik 26 poin &amp; sub-atribut patologi kasus. Pratinjau rubrik deterministik lokal ditampilkan instan di bawah agar Anda tidak perlu menunggu kosong.
                </div>
              </div>
            </div>
          </div>
        `
            : ''
        }

        <!-- AI Network Error + Retry Banner (while deterministic results stay visible!) -->
        ${
          !isAiEvaluating && r.aiError
            ? `
          <div class="error-state" role="alert" style="padding:var(--space-4);align-items:flex-start;text-align:left">
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:var(--space-3);width:100%">
              <div style="flex:1 1 280px">
                <h2 class="state-title" style="font-size:var(--text-base)">
                  Penilaian Penguji AI Gagal Terhubung - Rubrik Lokal Ditampilkan
                </h2>
                <p class="state-desc" style="margin-top:4px">${escapeHtml(r.aiError)}</p>
              </div>
              <button type="button" class="btn btn-primary btn-sm" id="btn-retry-ai-eval">
                Coba Lagi Penilaian Penguji AI
              </button>
            </div>
          </div>
        `
            : ''
        }

        <!-- Score Hero Card -->
        <section class="osce-eval-hero" aria-labelledby="osce-score-heading">
          <div>
            <div class="form-hint" id="osce-score-heading">
              HASIL EVALUASI STATION OSCE (${escapeHtml(activeCase.id.toUpperCase())}: ${escapeHtml(
                activeCase.title
              )})
            </div>
            <div class="osce-score-display" style="margin-top:4px">
              <span class="osce-score-big">${escapeHtml(r.weightedTotal)} / ${escapeHtml(
                r.maxWeightedTotal || 26
              )} Poin</span>
              <span class="osce-score-pct">(${escapeHtml(r.percentage)}%)</span>
            </div>
            <div style="margin-top:var(--space-2);display:flex;flex-wrap:wrap;gap:var(--space-2);align-items:center">
              <span class="badge badge-mono">Waktu: ${escapeHtml(formatClock(elapsedSec))}</span>
              <span class="badge">${
                r.usedAi
                  ? `Penguji AI (${escapeHtml(r.modelUsed || 'Nebius')})`
                  : 'Evaluator Rubrik Lokal FKUI'
              }</span>
              <span class="badge">${assistMode === 'ujian' ? 'Mode Ujian Murni' : 'Mode Belajar'}</span>
            </div>
          </div>

          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
            <span class="osce-rating-pill ${ratingClass}">
              ${r.passed ? SVG_ICONS.check : SVG_ICONS.alert}
              Global Rating: ${escapeHtml(r.globalRating)}
            </span>
            <span class="form-hint">
              Ambang lulus: &gt;= 19/26 (70%) tanpa skor 0 di Tahap 4 &amp; 5
            </span>
          </div>
        </section>

        <!-- Ground Truth Unlock Callout -->
        <div class="callout callout-info">
          ${SVG_ICONS.check}
          <div>
            <strong>Iluminator PACS &amp; Pin ROI Telah Dibuka:</strong>
            Diagnosis sebenarnya adalah <strong>${escapeHtml(
              conc.primaryDiagnosis || activeCase.title
            )}</strong>. Klik lingkaran ROI pada foto rontgen di panel kiri atau tombol kaliper CTR untuk meninjau penanda anatomi-patologis kasus ini.
            ${
              !isAiEvaluating && !r.usedAi && !r.aiError
                ? `<div style="margin-top:8px"><button type="button" class="btn btn-primary btn-sm" id="btn-upgrade-to-ai">Minta Telaah Mendalam Penguji AI</button></div>`
                : ''
            }
          </div>
        </div>

        <!-- Critical Clinical Traps -->
        <section class="card" aria-labelledby="osce-traps-heading">
          <h2 class="card-title" id="osce-traps-heading" style="margin-bottom:var(--space-3)">
            Audit Jebakan Klinis &amp; Keselamatan Pasien
          </h2>
          ${
            Array.isArray(r.criticalMistakes) && r.criticalMistakes.length > 0
              ? `
            <div style="display:flex;flex-direction:column;gap:var(--space-2)">
              ${r.criticalMistakes
                .map(
                  (trap) => `
                <div class="callout callout-danger">
                  ${SVG_ICONS.alert}
                  <div>${escapeHtml(trap)}</div>
                </div>
              `
                )
                .join('')}
            </div>
          `
              : `
            <div class="callout callout-success">
              ${SVG_ICONS.check}
              <div>
                <strong>Bebas Jebakan Fatal:</strong> Tidak terdeteksi kesalahan salah sisi (marker R/L), penyalahgunaan CTR pada proyeksi tidak valid, maupun pencampuran daftar item lintas-organ.
              </div>
            </div>
          `
          }
        </section>

        <!-- 6-Stage FKUI Weighted Rubric Table -->
        <section class="card" aria-labelledby="osce-rubric-table-heading">
          <div class="card-header">
            <div>
              <h2 class="card-title" id="osce-rubric-table-heading">
                Rincian Skor 6 Tahap Rubrik Station Radiologi FKUI
              </h2>
              <p class="card-subtitle">
                Skala penilaian 0 / 1 / 2 dikalikan bobot kompetensi resmi (Total Maksimal = 26 Poin).
              </p>
            </div>
          </div>

          <div class="clinical-table-wrap">
            <table class="clinical-table">
              <thead>
                <tr>
                  <th scope="col">Tahap Kompetensi</th>
                  <th scope="col">Skor (0-2)</th>
                  <th scope="col">Bobot</th>
                  <th scope="col">Terbobot</th>
                  <th scope="col">Catatan Penguji</th>
                </tr>
              </thead>
              <tbody>
                ${(r.stageScores || [])
                  .map((s) => {
                    const sBadge =
                      s.score === 2
                        ? 'badge-score-2'
                        : s.score === 1
                        ? 'badge-score-1'
                        : 'badge-score-0';
                    const stageMeta = OSCE_STATION_STAGES[s.stageIndex] || {};
                    const stTitle = s.stageTitle || stageMeta.title || `Tahap ${s.stageIndex}`;
                    const wVal = s.weight ?? stageMeta.weight ?? 1;
                    return `
                      <tr>
                        <td><strong>${escapeHtml(stTitle)}</strong></td>
                        <td><span class="badge ${sBadge} badge-mono">${escapeHtml(s.score)} / 2</span></td>
                        <td class="font-mono">x${escapeHtml(wVal)}</td>
                        <td class="font-mono"><strong>${escapeHtml(s.score * wVal)} / ${escapeHtml(
                      2 * wVal
                    )}</strong></td>
                        <td>${escapeHtml(s.feedback || '-')}</td>
                      </tr>
                    `;
                  })
                  .join('')}
              </tbody>
            </table>
          </div>

          <div class="grid-2" style="margin-top:var(--space-4)">
            <div class="osce-clinical-item">
              <div class="osce-clinical-item-title">KEKUATAN PELAPORAN ANDA</div>
              <p class="osce-clinical-item-body">${escapeHtml(r.strengthsSummary || '-')}</p>
            </div>
            <div class="osce-clinical-item">
              <div class="osce-clinical-item-title">SARAN PERBAIKAN PRIORITAS</div>
              <p class="osce-clinical-item-body">${escapeHtml(r.improvementAdvice || '-')}</p>
            </div>
          </div>
        </section>

        <!-- Mentioned vs Missed Reporting Items -->
        <section class="card" aria-labelledby="osce-coverage-heading">
          <h2 class="card-title" id="osce-coverage-heading" style="margin-bottom:var(--space-3)">
            Cakupan Item Pelaporan: Tercakup vs Terlewat
          </h2>
          <div class="osce-items-compare-grid">
            <div>
              <h3 style="font-size:var(--text-sm);color:var(--score-2-text);margin-bottom:var(--space-2)">
                Item Pelaporan Tercakup (${(r.mentionedItems || []).length})
              </h3>
              ${
                (r.mentionedItems || []).length === 0
                  ? '<p class="form-hint">Belum ada item pelaporan yang terdeteksi pada transkrip.</p>'
                  : `<ul class="osce-item-list">
                      ${r.mentionedItems
                        .map(
                          (it) =>
                            `<li><span class="badge badge-score-2">Ya</span><span>${escapeHtml(
                              it
                            )}</span></li>`
                        )
                        .join('')}
                    </ul>`
              }
            </div>

            <div>
              <h3 style="font-size:var(--text-sm);color:var(--score-1-text);margin-bottom:var(--space-2)">
                Item Pelaporan Terlewat / Perlu Dilengkapi (${(r.missedItems || []).length})
              </h3>
              ${
                (r.missedItems || []).length === 0
                  ? '<p class="form-hint">Seluruh item pelaporan wajib telah tercakup dengan lengkap.</p>'
                  : `<ul class="osce-item-list">
                      ${r.missedItems
                        .map(
                          (it) =>
                            `<li><span class="badge badge-score-1">Cek</span><span>${escapeHtml(
                              it
                            )}</span></li>`
                        )
                        .join('')}
                    </ul>`
              }
            </div>
          </div>
        </section>

        <!-- Side-by-Side Comparison: Student Report vs Official FKUI Syair Final -->
        <section class="card" aria-labelledby="osce-syair-compare-heading">
          <div class="card-header">
            <div>
              <h2 class="card-title" id="osce-syair-compare-heading">
                Perbandingan Berdampingan: Laporan Anda vs Syair Final Baku FKUI
              </h2>
              <p class="card-subtitle">
                Bandingkan alur kalimat Anda dengan skrip lisan rujukan lengkap untuk kasus ini.
              </p>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-copy-ideal-syair">
              ${SVG_ICONS.copy} Salin Syair Final Baku
            </button>
          </div>

          <div class="osce-script-compare">
            <div class="osce-script-panel">
              <h3 style="font-size:var(--text-sm);margin-bottom:4px">Transkrip Laporan Anda</h3>
              <div class="osce-script-body">${escapeHtml(
                reportDraft.trim() || '(Anda belum mengetik atau mendiktekan teks laporan pada sesi ini.)'
              )}</div>
            </div>

            <div class="osce-script-panel is-reference">
              <h3 style="font-size:var(--text-sm);margin-bottom:4px">Syair Final Baku FKUI (Rujukan Skor Penuh)</h3>
              <div class="osce-script-body">${escapeHtml(
                r.idealOralScript || conc.fullOralScript || conc.fkuiImpression || '-'
              )}</div>
            </div>
          </div>

          <div class="grid-2" style="margin-top:var(--space-4)">
            <div class="osce-clinical-item">
              <div class="osce-clinical-item-title">KESAN BAKU &amp; DIAGNOSIS BANDING</div>
              <p class="osce-clinical-item-body">
                <strong>${escapeHtml(conc.fkuiImpression || conc.primaryDiagnosis || '-')}</strong>
                ${
                  Array.isArray(conc.differentialDiagnoses) && conc.differentialDiagnoses.length > 0
                    ? `<br><span class="form-hint">DDx: ${escapeHtml(
                        conc.differentialDiagnoses.join('; ')
                      )}</span>`
                    : ''
                }
              </p>
            </div>
            <div class="osce-clinical-item">
              <div class="osce-clinical-item-title">TINDAKAN KLINIS &amp; CATATAN TEKNIS</div>
              <p class="osce-clinical-item-body">
                ${escapeHtml(conc.immediateAction || '-')}
                ${
                  conc.technicalLimitationNote
                    ? `<br><span class="form-hint">Catatan Teknis: ${escapeHtml(
                        conc.technicalLimitationNote
                      )}</span>`
                    : ''
                }
              </p>
            </div>
          </div>
        </section>

        <!-- Interactive Viva Voce Session with AI Examiner -->
        <section class="card" aria-labelledby="osce-viva-heading">
          <div class="card-header">
            <div>
              <h2 class="card-title" id="osce-viva-heading">
                Sesi Tanya-Jawab Lisan (Viva Voce) dengan Penguji OSCE
              </h2>
              <p class="card-subtitle">
                Jawab pertanyaan penguji seperti pada 60 detik terakhir station OSCE untuk menguji pemahaman patofisiologi, proyeksi PA vs AP, dan tatalaksana awal.
              </p>
            </div>
            ${
              caseVivaList.length > 0
                ? `
              <button type="button" class="btn btn-ghost btn-sm" id="btn-toggle-viva-keys" aria-expanded="${
                showVivaReferenceKeys ? 'true' : 'false'
              }">
                ${showVivaReferenceKeys ? 'Sembunyikan Kunci Referensi' : 'Lihat Kunci Referensi Kasus'}
              </button>
            `
                : ''
            }
          </div>

          ${
            caseVivaList.length > 1
              ? `
            <div class="osce-viva-quick-prompts">
              ${caseVivaList
                .map(
                  (vq, idx) => `
                <button type="button" class="btn btn-secondary btn-sm" data-ask-case-viva="${idx}">
                  Pertanyaan Kasus #${idx + 1}
                </button>
              `
                )
                .join('')}
            </div>
          `
              : ''
          }

          <div class="osce-viva-log" id="osce-viva-log" aria-live="polite">
            ${vivaTurns
              .map((turn) => {
                if (turn.role === 'student') {
                  return `
                    <div class="osce-viva-msg role-student">
                      <div class="osce-viva-sender">Jawaban Anda</div>
                      <p class="osce-viva-text">${escapeHtml(turn.content)}</p>
                    </div>
                  `;
                }
                const vBadge =
                  turn.verdict === 'Tepat'
                    ? '<span class="badge badge-score-2">Tepat</span>'
                    : turn.verdict === 'Kurang Lengkap'
                    ? '<span class="badge badge-score-1">Kurang Lengkap</span>'
                    : turn.verdict === 'Perlu Koreksi'
                    ? '<span class="badge badge-score-0">Perlu Koreksi</span>'
                    : '<span class="badge badge-core">Pertanyaan Penguji</span>';
                return `
                  <div class="osce-viva-msg role-examiner">
                    <div class="osce-viva-sender">
                      <span>Dosen Penguji Radiologi FKUI</span>
                      ${vBadge}
                    </div>
                    <p class="osce-viva-text">${escapeHtml(turn.content)}</p>
                    ${
                      turn.nextQuestion
                        ? `<div class="osce-viva-next-q">Pertanyaan Lanjutan: ${escapeHtml(
                            turn.nextQuestion
                          )}</div>`
                        : ''
                    }
                  </div>
                `;
              })
              .join('')}

            ${
              isVivaLoading
                ? `
              <div class="osce-viva-msg role-examiner">
                <div style="display:flex;align-items:center;gap:10px">
                  <div class="loading-spinner" style="width:20px;height:20px;border-width:2px"></div>
                  <span style="font-size:var(--text-xs);color:var(--text-secondary)">
                    Penguji sedang mengevaluasi jawaban lisan Anda...
                  </span>
                </div>
              </div>
            `
                : ''
            }
          </div>

          ${
            vivaError
              ? `
            <div class="callout callout-warn" style="margin-bottom:var(--space-3)">
              ${SVG_ICONS.alert}
              <div style="flex:1">
                ${escapeHtml(vivaError)}
                ${
                  lastFailedVivaReply
                    ? `<button type="button" class="btn btn-secondary btn-sm" id="btn-retry-viva" style="margin-left:8px">Kirim Ulang ke AI</button>`
                    : ''
                }
              </div>
            </div>
          `
              : ''
          }

          ${
            showVivaReferenceKeys && caseVivaList.length > 0
              ? `
            <div class="card-elevated" style="margin-bottom:var(--space-4)">
              <h3 style="font-size:var(--text-sm);margin-bottom:var(--space-2)">
                Kunci Jawaban Viva Voce Resmi Bank Kasus FKUI
              </h3>
              <div style="display:flex;flex-direction:column;gap:var(--space-3)">
                ${caseVivaList
                  .map(
                    (vq, idx) => `
                  <div style="font-size:var(--text-xs);line-height:1.5">
                    <div style="font-weight:700;color:var(--text-primary)">Q${idx + 1}: ${escapeHtml(
                      vq.question
                    )}</div>
                    <div style="color:var(--text-secondary);margin-top:2px">Kunci: ${escapeHtml(
                      vq.expectedAnswer || vq.answer || '-'
                    )}</div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>
          `
              : ''
          }

          <form id="osce-viva-form">
            <div class="form-group" style="margin-bottom:var(--space-3)">
              <label class="form-label" for="osce-viva-input">
                Jawaban Lisan / Tertulis Anda kepada Penguji
              </label>
              <textarea
                id="osce-viva-input"
                class="form-textarea"
                style="min-height:92px"
                placeholder="Ketik atau diktekan jawaban klinis Anda di sini..."
                ${isVivaLoading ? 'disabled' : ''}
              ></textarea>
            </div>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-2)">
              <button type="submit" class="btn btn-primary" ${isVivaLoading ? 'disabled' : ''}>
                Kirim Jawaban Lisan ke Penguji
              </button>
              <button
                type="button"
                class="btn btn-secondary osce-voice-btn"
                id="btn-voice-viva"
                aria-pressed="false"
                ${speechSupported && !isVivaLoading ? '' : 'disabled'}
              >
                ${SVG_ICONS.mic} Jawab dengan Suara
              </button>
            </div>
          </form>
        </section>

        <!-- Post-Station Navigation Bar -->
        <div class="osce-post-actions">
          <button type="button" class="btn btn-primary" id="btn-new-station-door">
            ${SVG_ICONS.door} Simulasi Kasus Baru di Pintu Station
          </button>
          <button type="button" class="btn btn-secondary" id="btn-repeat-same-case">
            Ulangi Station Kasus Ini
          </button>
          <button type="button" class="btn btn-secondary" id="btn-goto-guided">
            Pelajari Cara Baca &amp; ROI Kasus Ini
          </button>
          <button type="button" class="btn btn-secondary" id="btn-goto-triage">
            Latih Triage Item Kasus Ini
          </button>
        </div>
      </div>
    `;

    syncSpeechUiStatus();

    // Wire Evaluation Action Handlers
    const retryAiBtn = evalPane.querySelector('#btn-retry-ai-eval');
    if (retryAiBtn) {
      retryAiBtn.addEventListener('click', () => {
        finishStationAndEvaluate({ useAi: true, isRetry: true });
      });
    }

    const upgradeAiBtn = evalPane.querySelector('#btn-upgrade-to-ai');
    if (upgradeAiBtn) {
      upgradeAiBtn.addEventListener('click', () => {
        finishStationAndEvaluate({ useAi: true, isRetry: true });
      });
    }

    const copyBtn = evalPane.querySelector('#btn-copy-ideal-syair');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const scriptToCopy = sanitizeMultilineText(
          r.idealOralScript || conc.fullOralScript || conc.fkuiImpression || ''
        );
        try {
          await navigator.clipboard.writeText(scriptToCopy);
          copyBtn.innerHTML = `${SVG_ICONS.check} Tersalin ke Papan Klip`;
          setTimeout(() => {
            if (!isDestroyed && copyBtn.isConnected) {
              copyBtn.innerHTML = `${SVG_ICONS.copy} Salin Syair Final Baku`;
            }
          }, 2000);
        } catch {
          copyBtn.textContent = 'Gagal menyalin otomatis';
        }
      });
    }

    const toggleVivaKeysBtn = evalPane.querySelector('#btn-toggle-viva-keys');
    if (toggleVivaKeysBtn) {
      toggleVivaKeysBtn.addEventListener('click', () => {
        showVivaReferenceKeys = !showVivaReferenceKeys;
        renderEvaluationPane();
      });
    }

    evalPane.querySelectorAll('[data-ask-case-viva]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-ask-case-viva'));
        const qObj = caseVivaList[idx];
        if (qObj?.question) {
          vivaTurns.push({
            role: 'examiner',
            content: sanitizeExaminerText(qObj.question),
            verdict: null,
            keyPointCovered: '',
            nextQuestion: null
          });
          renderEvaluationPane();
        }
      });
    });

    const vivaInput = evalPane.querySelector('#osce-viva-input');
    const vivaVoiceBtn = evalPane.querySelector('#btn-voice-viva');
    if (vivaVoiceBtn && vivaInput) {
      vivaVoiceBtn.addEventListener('click', () => {
        toggleSpeechDictation('viva', vivaInput);
      });
    }

    const vivaForm = evalPane.querySelector('#osce-viva-form');
    if (vivaForm && vivaInput) {
      vivaForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const reply = vivaInput.value.trim();
        if (!reply || isVivaLoading) return;
        submitVivaReply(reply);
      });
    }

    const retryVivaBtn = evalPane.querySelector('#btn-retry-viva');
    if (retryVivaBtn && lastFailedVivaReply) {
      retryVivaBtn.addEventListener('click', () => {
        submitVivaReply(lastFailedVivaReply, { isRetry: true });
      });
    }

    const newDoorBtn = evalPane.querySelector('#btn-new-station-door');
    if (newDoorBtn) {
      newDoorBtn.addEventListener('click', () => {
        if (caseSelectionMode === 'random-core') {
          activeCase = pickRandomFrom(coreCases, activeCase?.id);
        } else if (caseSelectionMode === 'random-emergency') {
          activeCase = pickRandomFrom(emergencyCases, activeCase?.id);
        }
        phase = 'briefing';
        renderBriefingPhase();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    const repeatBtn = evalPane.querySelector('#btn-repeat-same-case');
    if (repeatBtn) {
      repeatBtn.addEventListener('click', () => {
        enterActiveStation();
      });
    }

    const gotoGuidedBtn = evalPane.querySelector('#btn-goto-guided');
    if (gotoGuidedBtn) {
      gotoGuidedBtn.addEventListener('click', () => {
        if (typeof navigate === 'function') {
          navigate('kasus', { caseId: activeCase.id });
        }
      });
    }

    const gotoTriageBtn = evalPane.querySelector('#btn-goto-triage');
    if (gotoTriageBtn) {
      gotoTriageBtn.addEventListener('click', () => {
        if (typeof navigate === 'function') {
          navigate('triage', { caseId: activeCase.id });
        }
      });
    }

    const vivaLog = evalPane.querySelector('#osce-viva-log');
    if (vivaLog) {
      vivaLog.scrollTop = vivaLog.scrollHeight;
    }
  }

  async function submitVivaReply(replyText, { isRetry = false } = {}) {
    stopSpeechDictation();
    if (vivaAbortController) {
      vivaAbortController.abort();
    }

    const historyBeforeReply = [...vivaTurns];
    if (!isRetry) {
      vivaTurns.push({
        role: 'student',
        content: sanitizeExaminerText(replyText)
      });
    }

    isVivaLoading = true;
    vivaError = null;
    lastFailedVivaReply = replyText;
    renderEvaluationPane();

    const controller = new AbortController();
    vivaAbortController = controller;

    try {
      const response = await askExaminerFollowUp({
        caseObj: activeCase,
        reportText: reportDraft,
        conversationHistory: historyBeforeReply,
        userReply: replyText,
        signal: controller.signal
      });
      if (isDestroyed || controller.signal.aborted) return;

      isVivaLoading = false;
      vivaError = response.aiError || null;
      if (!response.aiError) {
        lastFailedVivaReply = '';
      }

      vivaTurns.push({
        role: 'examiner',
        content: response.examinerReply,
        verdict: response.verdict,
        keyPointCovered: response.keyPointCovered,
        nextQuestion: response.nextQuestion
      });

      renderEvaluationPane();
    } catch {
      if (isDestroyed || controller.signal.aborted) return;
      isVivaLoading = false;
      vivaError = 'Gagal mengirim jawaban Viva. Silakan klik Kirim Ulang.';
      renderEvaluationPane();
    }
  }

  // Re-render briefing history if user resets progress in Settings modal while on briefing screen
  const unsubscribeState = onStateChange(() => {
    if (!isDestroyed && phase === 'briefing') {
      renderBriefingPhase();
    }
  });

  // Initial mount
  renderBriefingPhase();

  return {
    destroy() {
      isDestroyed = true;
      stopTimerInterval();
      stopSpeechDictation();
      abortPendingRequests();
      destroyPacsViewerInstance();
      if (typeof unsubscribeState === 'function') {
        unsubscribeState();
      }
      if (audioCtx && audioCtx.state !== 'closed') {
        audioCtx.close().catch(() => {});
        audioCtx = null;
      }
      containerEl.innerHTML = '';
    }
  };
}
