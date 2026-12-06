// ==========================================================================
// case-study-view.js - Mode A: Bank Kasus Radiologi (26 Kasus) &
// Mode B: Cara Baca Terpandu 6 Langkah (Split-Screen Interactive Workbench)
// ==========================================================================

import { CASES, getCaseById } from '../data/cases.js';
import { SEVEN_HIDDEN_ZONES, PA_VS_AP_TABLE } from '../data/taxonomy.js';
import {
  getState,
  markCaseStudied,
  toggleBookmark,
  onStateChange
} from '../state.js';
import { createPacsViewer } from '../components/pacs-viewer.js';

// ---------- Clean Inline Medical & PACS SVG Icons (aria-hidden="true") ----------

const ICONS = {
  search: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="20" y1="20" x2="16.35" y2="16.35"></line></svg>',
  bookmarkOutline: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>',
  bookmarkFilled: '<svg class="tr-icon" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>',
  alert: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
  check: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>',
  eyeOff: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"></path><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>',
  eye: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>',
  arrowLeft: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>',
  chevronLeft: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>',
  chevronRight: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>',
  chevronDown: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>',
  crosshair: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><line x1="21" y1="12" x2="17" y2="12"></line><line x1="7" y1="12" x2="3" y2="12"></line><line x1="12" y1="7" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="17"></line></svg>',
  copy: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>',
  layers: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>',
  clock: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15 14"></polyline></svg>',
  film: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"></rect><line x1="7" y1="3" x2="7" y2="21"></line><line x1="17" y1="3" x2="17" y2="21"></line><line x1="3" y1="9" x2="7" y2="9"></line><line x1="3" y1="15" x2="7" y2="15"></line><line x1="17" y1="9" x2="21" y2="9"></line><line x1="17" y1="15" x2="21" y2="15"></line></svg>',
  reset: '<svg class="tr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>'
};

// ---------- Safe Utilities & Defensive State Readers ----------

function escapeHtml(val) {
  if (val === null || val === undefined) return '';
  return String(val)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/\u2014/g, '-');
}

function getHeadingRankBase() {
  const shellH1 = typeof document !== 'undefined' ? document.querySelector('header h1') : null;
  return shellH1 ? 2 : 1;
}

function hTag(offset = 0) {
  const level = Math.min(6, getHeadingRankBase() + offset);
  return `h${level}`;
}

function isCaseStudied(state, caseId) {
  if (!state || !caseId) return false;
  const sc = state.studiedCases ?? state.progress?.studiedCases;
  if (Array.isArray(sc)) return sc.includes(caseId);
  if (sc instanceof Set) return sc.has(caseId);
  if (sc && typeof sc === 'object') return Boolean(sc[caseId]);
  if (state.cases?.[caseId]?.studied) return true;
  return false;
}

function isCaseBookmarked(state, caseId) {
  if (!state || !caseId) return false;
  const bm = state.bookmarks ?? state.bookmarkedCases ?? state.progress?.bookmarks;
  if (Array.isArray(bm)) return bm.includes(caseId);
  if (bm instanceof Set) return bm.has(caseId);
  if (bm && typeof bm === 'object') return Boolean(bm[caseId]);
  if (state.cases?.[caseId]?.bookmarked) return true;
  return false;
}

function getBestTriageScore(state, caseId) {
  if (!state || !caseId) return null;
  const byCase = state.triageByCase?.[caseId] ?? state.triageScores?.[caseId] ?? state.cases?.[caseId]?.triage;
  if (byCase !== undefined && byCase !== null) {
    if (typeof byCase === 'number') return Math.round(byCase);
    if (typeof byCase.bestScore === 'number') return Math.round(byCase.bestScore);
    if (typeof byCase.score === 'number') return Math.round(byCase.score);
  }
  const list = state.triageAttempts ?? state.triageHistory ?? state.progress?.triageAttempts;
  if (Array.isArray(list)) {
    const matches = list.filter((a) => a && a.caseId === caseId && typeof a.score === 'number');
    if (matches.length > 0) {
      return Math.round(Math.max(...matches.map((m) => m.score)));
    }
  } else if (list && typeof list === 'object' && list[caseId]) {
    const entry = list[caseId];
    if (typeof entry === 'number') return Math.round(entry);
    if (typeof entry.bestScore === 'number') return Math.round(entry.bestScore);
    if (typeof entry.score === 'number') return Math.round(entry.score);
  }
  return null;
}

function getBestOsceInfo(state, caseId) {
  if (!state || !caseId) return null;
  const byCase = state.osceByCase?.[caseId] ?? state.osceScores?.[caseId] ?? state.cases?.[caseId]?.osce;
  if (byCase && typeof byCase === 'object') {
    const pts = byCase.bestPoints ?? byCase.totalPoints;
    const max = byCase.maxPoints ?? 26;
    if (typeof pts === 'number') {
      return { totalPoints: pts, maxPoints: max, passed: Boolean(byCase.passed) };
    }
  }
  const list = state.osceAttempts ?? state.osceHistory ?? state.progress?.osceAttempts;
  if (Array.isArray(list)) {
    const matches = list.filter((a) => a && a.caseId === caseId && typeof a.totalPoints === 'number');
    if (matches.length > 0) {
      const best = matches.reduce((acc, cur) => (cur.totalPoints > acc.totalPoints ? cur : acc), matches[0]);
      return {
        totalPoints: best.totalPoints,
        maxPoints: best.maxPoints || 26,
        passed: Boolean(best.passed)
      };
    }
  } else if (list && typeof list === 'object' && list[caseId]) {
    const entry = list[caseId];
    if (typeof entry.totalPoints === 'number' || typeof entry.bestPoints === 'number') {
      return {
        totalPoints: entry.bestPoints ?? entry.totalPoints,
        maxPoints: entry.maxPoints || 26,
        passed: Boolean(entry.passed)
      };
    }
  }
  return null;
}

function formatDifficultyLabel(diff) {
  const d = String(diff || '').toLowerCase();
  if (d === 'mudah' || d === 'dasar') return 'Mudah';
  if (d === 'sulit' || d === 'lanjut') return 'Sulit';
  return 'Sedang';
}

function normalizeDifficultyKey(diff) {
  const d = String(diff || '').toLowerCase();
  if (d === 'mudah' || d === 'dasar') return 'mudah';
  if (d === 'sulit' || d === 'lanjut') return 'sulit';
  return 'sedang';
}

function getFallbackHiddenZones() {
  if (Array.isArray(SEVEN_HIDDEN_ZONES) && SEVEN_HIDDEN_ZONES.length > 0) {
    return SEVEN_HIDDEN_ZONES.map((z, idx) => ({
      id: z.id || `zone-${idx + 1}`,
      name: z.label || z.name || z.title || `Zona ${idx + 1}`,
      pitfall: z.whatToLookFor || z.description || z.pitfall || z.detail || ''
    }));
  }
  return [
    { id: 'z1', name: '1. Kedua Apeks Paru', pitfall: 'Fokus TB apikal minimal, tumor Pancoast, atau garis pneumotoraks apikal tipis.' },
    { id: 'z2', name: '2. Area Retroklavikula', pitfall: 'Nodul atau infiltrat kecil yang bersembunyi di balik persilangan klavikula dan iga pertama.' },
    { id: 'z3', name: '3. Kedua Hilus', pitfall: 'Asimetri densitas/ukuran KGB hilus, massa sentral, atau penarikan hilus ke kranial.' },
    { id: 'z4', name: '4. Area Retrojantung (Retrocardiac)', pitfall: 'Konsolidasi lobus bawah kiri, atelektasis retrokardiak, atau hernia hiatal di balik bayangan jantung.' },
    { id: 'z5', name: '5. Area Bawah Diafragma (Subdiaphragmatic)', pitfall: 'Udara bebas bulan sabit (crescent sign) pneumoperitoneum di bawah kubah diafragma kanan.' },
    { id: 'z6', name: '6. Alat atau Selang Medis Terpasang', pitfall: 'Posisi ujung ETT/NTT (3-5 cm di atas karina), NGT di bawah diafragma, CVC, WSD, atau sadapan EKG.' },
    { id: 'z7', name: '7. Perbandingan Foto Lama', pitfall: 'Bandingkan progresivitas infiltrat, efusi, atau ukuran lesi bila foto sebelumnya tersedia.' }
  ];
}

// ---------- Clinical Contrast Reference Builder for Step 4 ----------

function getClinicalContrastGuide(caseObj) {
  const organ = caseObj.organCategory;
  const id = caseObj.id || '';
  const titleLower = `${caseObj.title || ''} ${caseObj.subtitle || ''}`.toLowerCase();

  if (organ === 'muskuloskeletal') {
    if (titleLower.includes('osteoartritis') || titleLower.includes('genu')) {
      return {
        heading: 'Kontras Diferensial Sendi FKUI: Osteoartritis (OA) vs Artritis Reumatoid (RA)',
        columns: ['Parameter Radiologis', 'Osteoartritis (Degeneratif / LOSS)', 'Artritis Inflamasi / Reumatoid'],
        rows: [
          ['Celah Sendi', 'Menyempit ASIMETRIS (terberat pada kompartemen penumpu beban, mis. medial genu)', 'Menyempit SIMETRIS merata di seluruh kompartemen sendi'],
          ['Osteofit & Erosi', 'Tampak osteofit marginal tegas dan peruncingan eminentia interkondilaris', 'Erosi tepi artikular (marginal erosions) tanpa pembentukan osteofit'],
          ['Densitas Subkondral', 'Sklerosis subkondral (putih padat) dan kista subkondral (geode)', 'Osteopenia jukstaartikular (tulang sekitar sendi lebih radiolusen)'],
          ['Kesegarisan (Alignment)', 'Cenderung deformitas varus (genu varum)', 'Subluksasi/deformitas lanjut pada sendi kecil tangan-kaki']
        ]
      };
    }
    return {
      heading: 'Aturan Konvensi Pelaporan Fraktur & Kontras Eponim Distal Radius FKUI',
      columns: ['Aspek Evaluasi', 'Aturan Baku Penguji FKUI', 'Kesalahan yang Mengurangi Nilai'],
      rows: [
        ['Arah Pergeseran & Angulasi', 'Selalu nyatakan posisi FRAGMEN DISTAL terhadap fragmen proksimal', 'Terbalik melaporkan pergeseran fragmen proksimal terhadap distal'],
        ['Fraktur Colles vs Smith', 'Colles: angulasi/displacement fragmen distal radius ke DORSAL (dinner-fork). Smith: angulasi ke VOLAR (garden-spade)', 'Menyebut Fraktur Colles padahal fragmen distal mengarah ke volar'],
        ['Rule of Twos (2 Sendi)', 'Wajib periksa sendi proksimal dan distal (mis. DRUJ & stiloideus ulna; Monteggia vs Galeazzi)', 'Hanya fokus pada garis patah utama sehingga dislokasi sendi pasangan terlewat'],
        ['Tulang Normal', 'Gunakan kata kunci tegas: "Korteks utuh, tulang yang tervisualisasi kesan INTAK"', 'Menguraikan teori osteologi panjang lebar tanpa menyebut kesan intak']
      ]
    };
  }

  if (organ === 'abdomen' || organ === 'urologi') {
    if (id === 'multi-17' || titleLower.includes('pneumoperitoneum')) {
      return {
        heading: 'Kontras Kritis Bawah Diafragma: Pneumoperitoneum vs Udara Gaster Normal vs Chilaiditi',
        columns: ['Tanda Visual', 'Pneumoperitoneum (Gawat Bedah)', 'Udara Fundus Gaster Normal', 'Chilaiditi Sign'],
        rows: [
          ['Lokasi Khas', 'Tegas di bawah kubah hemidiafragma KANAN (antara hepar & diafragma) maupun kiri', 'Hanya di bawah hemidiafragma KIRI (kuadran kiri atas)', 'Antara hepar dan hemidiafragma kanan'],
          ['Bentuk Lusensi', 'Bulan sabit tipis tajam (crescent sign) mengikuti lengkung bawah diafragma', 'Bulat/kubah dengan batas cairan gaster di bawahnya', 'Tampak lipatan haustra kolon di dalam ruang udara'],
          ['Tindakan Klinis', 'Kegawatdaruratan bedah akut (curiga perforasi viskus berongga)', 'Varian anatomi fisiologis normal', 'Interposisi kolon jinak (konfirmasi klinis tanpa peritonitis)']
        ]
      };
    }
    return {
      heading: 'Kontras Diferensial Foto Polos Abdomen: Ileus Obstruktif vs Ileus Paralitik vs Urolitiasis',
      columns: ['Parameter Evaluasi', 'Ileus Obstruktif Mekanik', 'Ileus Paralitik (Adinamik)', 'BNO 1 Posisi Urolitiasis'],
      rows: [
        ['Distribusi & Kaliber (3-6-9)', 'Sentral usus halus >3 cm (coiled-spring/herringbone) atau kolon proksimal >6 cm', 'Dilatasi difus merata gaster, usus halus, hingga kolon', 'Distribusi gas normal; telusuri batu radioopak paravertebral VL 1-3, jalur ureter, suprasimfisis'],
        ['Air-Fluid Level (Erect/LLD)', 'Multipel pendek bertingkat (step-ladder appearance)', 'Memanjang dan cenderung sejajar sama tinggi', 'TIDAK DAPAT dinilai pada BNO 1 posisi AP Supine murni'],
        ['Udara di Kavum Pelvis / Rektum', 'Menghilang / kolaps di distal sumbatan', 'Tetap tampak udara mencapai rektum', 'Tampak normal']
      ]
    };
  }

  // Thorax contrasts tailored to specific pathology groups
  if (id === 'cxr-02' || String(caseObj.projection || '').toUpperCase().includes('AP')) {
    const rows = Array.isArray(PA_VS_AP_TABLE) && PA_VS_AP_TABLE.length > 0
      ? PA_VS_AP_TABLE.slice(0, 6).map((r) => [
          r.parameter || r.aspect || '',
          r.pa || r.paErect || '',
          r.ap || r.apSupine || ''
        ])
      : [
          ['Bayangan Skapula', 'Terlempar keluar lapang paru', 'Overlap menutupi lapang paru superolateral'],
          ['Klavikula', 'Miring mediodistal memotong VTh 3-4', 'Lebih horizontal/terangkat ke arah apeks'],
          ['Ukuran Jantung & CTR', 'Mendekati anatomis sebenarnya (CTR valid <= 50%)', 'Mengalami magnifikasi geometris (CTR TIDAK VALID!)'],
          ['Letak Diafragma & Basal', 'Inspirasi optimal iga posterior 9-10', 'Diafragma lebih tinggi & corakan tampak ramai posisi berbaring']
        ];
    return {
      heading: 'Tabel Pembeda Wajib Diskusi KKD FKUI: Proyeksi Toraks PA Erect vs AP Supine',
      columns: ['Parameter Pembeda', 'Proyeksi PA (Posteroanterior) Tegak', 'Proyeksi AP (Anteroposterior) / Supine'],
      rows
    };
  }

  if (id === 'multi-16' || titleLower.includes('milier') || id === 'cxr-01') {
    return {
      heading: 'Catatan Emas Kelas Reguler FKUI: Vaskuler Ortograd Normal vs Mikronodul TB Milier',
      columns: ['Ciri Radiologis', 'Pembuluh Darah Ortograd (Normal)', 'Mikronodul TB Milier (Patologis)'],
      rows: [
        ['Lokasi Distribusi', 'Sentral / perihiler mengikuti jalur percabangan vaskular, menghilang di 1/3 perifer', 'Tersebar difus merata dari apeks hingga basal dan mencapai 1/3 tepi perifer'],
        ['Densitas & Batas', 'Putih sangat padat (radioopak terang), bulat kecil berbatas sangat tajam', 'Titik-titik halus samar ukuran seragam 1-3 mm (millet-seed) di jaringan interstisial'],
        ['Hubungan Pembuluh Darah', 'Ukuran setara diameter cabang arteri pulmonalis di dekatnya', 'Berdiri sendiri di luar percabangan pembuluh darah']
      ]
    };
  }

  if (id === 'multi-15' || id === 'cxr-10' || id === 'cxr-09' || id === 'cxr-05' || id === 'cxr-11' || id === 'cxr-12') {
    return {
      heading: 'Kontras Emas Penguji FKUI: Dorong Kontralateral vs Tarik Ipsilateral & Meniscus vs Air-Fluid Level',
      columns: ['Kondisi Patologis', 'Arah Trakea & Mediastinum', 'Sela Iga & Diafragma', 'Ciri Khas Batas Lesi'],
      rows: [
        ['Efusi Pleura Sedang-Masif', 'TERDORONG ke Kontralateral (menjauhi sisi putih)', 'Sela iga melebar, diafragma tertutup cairan', 'Perselubungan homogen dengan batas atas cekung (Meniscus Sign)'],
        ['Hidropneumotoraks', 'Terdorong ke Kontralateral bila volume besar', 'Sinus kostofrenikus tertutup cairan', 'Batas udara-cairan LURUS HORIZONTAL TEGAS tanpa meniscus + visceral pleural line di atasnya'],
        ['Atelektasis Lobaris / Masif', 'TERTARIK ke Ipsilateral (mendekati sisi putih)', 'Sela iga menyempit (rib crowding), diafragma naik', 'Opasitas homogen dengan pergeseran fisura interlobaris'],
        ['Konsolidasi Pneumonia Lobaris', 'TETAP DI TENGAH (tanpa volume shift)', 'Sela iga & tinggi diafragma normal', 'Opasitas mengikuti batas fisura disertai Air Bronchogram (+)'],
        ['Tension Pneumothorax', 'TERDORONG JAUH ke Kontralateral (Gawat Darurat!)', 'Sela iga melebar, diafragma tertekan mendatar/cekung', 'Hiperlusen avaskular luas + visceral pleural line -> Dekompresi jarum segera!']
      ]
    };
  }

  return {
    heading: 'Kontras Diferensial Lesi Berongga & Parenkim: Kavitas TB Aktif vs Abses Paru vs Fibrokalsifikasi TB Lama',
    columns: ['Karakteristik Lesi', 'TB Paru Aktif Berkavitas', 'Abses Paru Akut', 'TB Paru Lama (Sekuele)'],
    rows: [
      ['Predileksi Lokasi', 'Apeks / subklavikula (segmen apikal-posterior lobus atas)', 'Segmen superior lobus bawah atau posterior lobus atas (aspirasi)', 'Apeks / lapang atas paru'],
      ['Isi Kavitas (Air-Fluid Level)', 'Umumnya kosong udara (TANPA atau minimal air-fluid level)', 'Khas tampak AIR-FLUID LEVEL horizontal tegas di dalam kavitas', 'Garis fibrotik kaku & bintik kalsifikasi padat tanpa kavitas aktif baru'],
      ['Efek Volume & Sekitarnya', 'Bercak fibroinfiltrat kasar & nodul satelit di sekitarnya', 'Konsolidasi pneumonik tebal mengelilingi dinding kavitas', 'Retraksi kronik: trakea & hilus TERTARIK ke ipsilateral + pleural cap']
    ]
  };
}

// ---------- Adequacy Quick-Check Quiz Generator for Step 2 ----------

function buildAdequacyQuizSpec(caseObj) {
  const organ = caseObj.organCategory;
  const projUpper = String(caseObj.projection || caseObj.adequacy?.projection || '').toUpperCase();
  const ctrValid = Boolean(caseObj.adequacy?.ctrValid);

  if (organ === 'toraks') {
    const isAp = projUpper.includes('AP') && !projUpper.startsWith('PA');
    return {
      q1: {
        prompt: '1. Perhatikan bayangan skapula, orientasi klavikula, dan label pada film. Proyeksi foto toraks ini adalah:',
        options: [
          { value: 'pa', label: 'Proyeksi PA (Posteroanterior) posisi tegak/berdiri' },
          { value: 'ap', label: 'Proyeksi AP (Anteroposterior) posisi supine / semi-erect / portable' }
        ],
        correct: isAp ? 'ap' : 'pa',
        explanation: isAp
          ? `Tepat: Ini adalah proyeksi ${caseObj.projection}. Terlihat dari skapula yang masih overlap dengan lapang paru dan konteks posisi pasien.`
          : `Tepat: Ini adalah proyeksi ${caseObj.projection}. Kedua skapula terputar keluar lapang paru dan pasien dalam posisi tegak.`
      },
      q2: {
        prompt: '2. Apakah pengukuran CTR (Cardiothoracic Ratio) valid digunakan untuk menyimpulkan kardiomegali pada foto ini?',
        options: [
          { value: 'valid', label: 'Valid dievaluasi (Proyeksi PA tegak, inspirasi cukup, dan batas kanan-kiri jantung tampak tegas)' },
          { value: 'invalid', label: 'Tidak valid / tidak akurat (Akibat magnifikasi proyeksi AP, kurang inspirasi, atau batas jantung tertutup opasitas)' }
        ],
        correct: ctrValid ? 'valid' : 'invalid',
        explanation: ctrValid
          ? 'CTR valid dihitung pada foto PA erect adekuat ini karena jantung menempel dekat detektor tanpa magnifikasi bermakna dan kedua batas jantung tegas.'
          : `CTR TIDAK valid pada foto ini: ${caseObj.adequacy?.ctrInvalidReason || 'Proyeksi AP atau tertutupnya siluet batas jantung membuat pengukuran CTR tidak akurat.'}`
      }
    };
  }

  if (organ === 'muskuloskeletal') {
    const hasTwoViews = projUpper.includes('LATERAL') || projUpper.includes('2') || projUpper.includes('DAN');
    return {
      q1: {
        prompt: '1. Evaluasi kelayakan proyeksi foto tulang/sendi berdasarkan prinsip Rule of Twos pada kasus ini:',
        options: [
          { value: 'two', label: 'Tersedia minimal 2 proyeksi ortogonal (mis. AP dan Lateral)' },
          { value: 'one', label: 'Hanya disajikan 1 proyeksi tunggal (mis. AP saja, perlu catatan keterbatasan bidang ortogonal)' }
        ],
        correct: hasTwoViews ? 'two' : 'one',
        explanation: hasTwoViews
          ? `Sesuai: Pemeriksaan mencakup proyeksi ${caseObj.projection} sehingga evaluasi alignment dan angulasi 2 bidang terpenuhi.`
          : `Sesuai: Foto disajikan pada proyeksi ${caseObj.projection}; di OSCE tetap dibaca tuntas sambil menyarankan proyeksi ortogonal pendamping bila klinis meragukan.`
      },
      q2: {
        prompt: '2. Berdasarkan catatan Penyamaan Persepsi Penguji FKUI untuk stasiun foto tulang, apa fokus pelaporan yang benar?',
        options: [
          { value: 'clinical', label: 'Sebutkan 5+1 poin sistematis; bila normal nyatakan "kesan intak", bila fraktur sebut jenis, tulang, sisi, segmen & arah fragmen distal' },
          { value: 'osteo', label: 'Menghafal dan menguraikan seluruh tonjolan anatomi osteologi satu per satu tanpa menyimpulkan lesi' }
        ],
        correct: 'clinical',
        explanation: 'Tepat: Penguji FKUI menekankan pembacaan klinis terstruktur ("kalau normal sebut intak, kalau fraktur sebutkan jenis dan lokasinya secara presisi").'
      }
    };
  }

  const isErectOr3Pos = projUpper.includes('ERECT') || projUpper.includes('TEGAK') || projUpper.includes('3 POSISI') || projUpper.includes('LLD');
  return {
    q1: {
      prompt: '1. Identifikasi posisi pengambilan foto abdomen/BNO pada kasus ini beserta cakupan lapang pandang utamanya:',
      options: [
        { value: 'supine1', label: 'Foto Polos BNO 1 Posisi AP Supine (kutub atas ginjal hingga simfisis pubis untuk evaluasi traktus urinarius/batu)' },
        { value: 'erect3', label: 'Foto Abdomen Tegak / 3 Posisi yang mencakup kubah diafragma (untuk evaluasi udara bebas subdiafragma & air-fluid level)' }
      ],
      correct: isErectOr3Pos ? 'erect3' : 'supine1',
      explanation: isErectOr3Pos
        ? `Benar: Proyeksi ${caseObj.projection} menggunakan berkas sinar horizontal dan memasukkan kubah diafragma untuk mendeteksi pneumoperitoneum atau air-fluid level.`
        : `Benar: Proyeksi ${caseObj.projection} merupakan BNO AP Supine untuk menelusuri bayangan batu radioopak sepanjang ginjal, ureter, hingga vesika urinaria.`
    },
    q2: {
      prompt: '2. Kapan gambaran air-fluid level bertingkat (step-ladder) boleh dilaporkan sebagai temuan valid?',
      options: [
        { value: 'horiz', label: 'Hanya pada posisi dengan arah sinar horizontal terhadap gravitasi (Erect / Setengah Duduk / LLD)' },
        { value: 'any', label: 'Dapat langsung dinilai pada foto posisi AP Supine tidur telentang murni' }
      ],
      correct: 'horiz',
        explanation: 'Tepat: Pada posisi AP Supine murni, cairan dan udara menyebar sejajar bidang film sehingga batas mendatar udara-cairan (air-fluid level) tidak terbentuk.'
    }
  };
}

// ==========================================================================
// Main Export: renderCaseStudyView
// ==========================================================================

export function renderCaseStudyView(containerEl, { initialCaseId = null, navigate } = {}) {
  if (!containerEl) {
    return { destroy() {} };
  }

  const allCases = Array.isArray(CASES) ? CASES : [];

  // Local UI state
  const ui = {
    activeCaseId: initialCaseId && getCaseById(initialCaseId) ? initialCaseId : null,
    // Mode A catalog filters
    scopeFilter: 'all', // 'all' | 'toraks_core' | 'msk_core' | 'enrichment'
    difficultyFilter: 'all', // 'all' | 'mudah' | 'sedang' | 'sulit'
    emergencyOnly: false,
    bookmarkedOnly: false,
    hideDiagnosisCatalog: false,
    searchQuery: '',

    // Mode B Guided Reader state (reset per opened case)
    blindMode: false,
    activeStep: 1, // 1..6
    showAllSteps: false,
    completedSteps: new Set(),
    // Step 2 quiz
    quizAns1: '',
    quizAns2: '',
    quizChecked: false,
    adequacyRevealed: false,
    // Step 3 systematic checklist
    scriptDisplayMode: 'both', // 'visual' | 'oral' | 'both'
    abnormalOnlyFilter: false,
    thoraxOrderMode: 'fkui', // 'fkui' | 'abcdef'
    checkedFindingIds: new Set(),
    revealedBlindFindingIds: new Set(),
    activeHighlightedTaxonomy: null,
    activeRoiBanner: null,
    // Step 4 conditional blind gate
    step4RevealedInBlind: false,
    // Step 5 7 hidden zones
    checkedZoneIds: new Set(),
    // Step 6 blind draft & viva
    blindImpressionDraft: '',
    openVivaIndices: new Set(),
    copiedScriptToast: false
  };

  let pacsController = null;
  let copyTimerId = null;

  function destroyPacs() {
    if (pacsController && typeof pacsController.destroy === 'function') {
      try {
        pacsController.destroy();
      } catch (_err) {
        // Ignore viewer cleanup error
      }
    }
    pacsController = null;
  }

  function initCaseSession(caseId, startBlind) {
    ui.activeCaseId = caseId;
    ui.blindMode = Boolean(startBlind);
    ui.activeStep = 1;
    ui.completedSteps = new Set();
    ui.quizAns1 = '';
    ui.quizAns2 = '';
    ui.quizChecked = false;
    ui.adequacyRevealed = !startBlind;
    ui.checkedFindingIds = new Set();
    ui.revealedBlindFindingIds = new Set();
    ui.activeHighlightedTaxonomy = null;
    ui.activeRoiBanner = null;
    ui.step4RevealedInBlind = false;
    ui.checkedZoneIds = new Set();
    ui.blindImpressionDraft = '';
    ui.openVivaIndices = new Set();
    ui.copiedScriptToast = false;
  }

  if (ui.activeCaseId) {
    initCaseSession(ui.activeCaseId, false);
  }

  // ---------- Filtering Logic for Mode A ----------

  function getFilteredCases(appState) {
    const q = ui.searchQuery.trim().toLowerCase();
    return allCases.filter((c) => {
      if (ui.scopeFilter === 'toraks_core') {
        if (c.organCategory !== 'toraks' || c.isEnrichment) return false;
      } else if (ui.scopeFilter === 'msk_core') {
        if (c.organCategory !== 'muskuloskeletal' || c.isEnrichment) return false;
      } else if (ui.scopeFilter === 'enrichment') {
        if (!c.isEnrichment) return false;
      }

      if (ui.difficultyFilter !== 'all') {
        if (normalizeDifficultyKey(c.difficulty) !== ui.difficultyFilter) return false;
      }

      if (ui.emergencyOnly && !c.isEmergency) return false;
      if (ui.bookmarkedOnly && !isCaseBookmarked(appState, c.id)) return false;

      if (q) {
        const safeFields = [
          c.id,
          `kasus #${String(c.number).padStart(2, '0')}`,
          c.blindTitle,
          c.modality,
          c.projection,
          c.organCategory,
          c.vignette?.chiefComplaint,
          c.vignette?.patientName
        ];
        if (!ui.hideDiagnosisCatalog) {
          safeFields.push(c.title, c.subtitle, c.fkuiReferenceMatch, c.conclusion?.primaryDiagnosis);
        }
        const hay = safeFields.filter(Boolean).join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });
  }

  function hasAnyActiveFilter() {
    return (
      ui.scopeFilter !== 'all' ||
      ui.difficultyFilter !== 'all' ||
      ui.emergencyOnly ||
      ui.bookmarkedOnly ||
      ui.searchQuery.trim() !== ''
    );
  }

  function resetAllFilters() {
    ui.scopeFilter = 'all';
    ui.difficultyFilter = 'all';
    ui.emergencyOnly = false;
    ui.bookmarkedOnly = false;
    ui.searchQuery = '';
    render();
  }

  // ---------- Mode A Renderer: Catalog / Bank Kasus (26 Kasus) ----------

  function renderCatalogMode(appState) {
    destroyPacs();

    if (allCases.length === 0) {
      containerEl.innerHTML = `
        <div class="tr-page">
          <div class="tr-error-state" role="alert">
            ${ICONS.alert}
            <p class="tr-empty-title">Data Bank Kasus Tidak Ditemukan</p>
            <p class="tr-empty-desc">Modul data kasus radiologi gagal dimuat atau kosong. Muat ulang halaman untuk mencoba kembali.</p>
          </div>
        </div>
      `;
      return;
    }

    const totalCount = allCases.length;
    const toraksCoreCount = allCases.filter((c) => c.organCategory === 'toraks' && !c.isEnrichment).length;
    const mskCoreCount = allCases.filter((c) => c.organCategory === 'muskuloskeletal' && !c.isEnrichment).length;
    const enrichmentCount = allCases.filter((c) => c.isEnrichment).length;
    const coreTotal = toraksCoreCount + mskCoreCount;

    const studiedTotal = allCases.filter((c) => isCaseStudied(appState, c.id)).length;
    const studiedCore = allCases.filter((c) => !c.isEnrichment && isCaseStudied(appState, c.id)).length;
    const triagedTotal = allCases.filter((c) => getBestTriageScore(appState, c.id) !== null).length;
    const osceTotal = allCases.filter((c) => getBestOsceInfo(appState, c.id) !== null).length;
    const bookmarkedTotal = allCases.filter((c) => isCaseBookmarked(appState, c.id)).length;

    const filtered = getFilteredCases(appState);
    const H1 = hTag(0);
    const H2 = hTag(1);

    const cardsHtml = filtered.length > 0
      ? `<div class="cs-grid" id="cs-cards-grid">
          ${filtered.map((c, idx) => renderCatalogCardHtml(c, idx, appState)).join('')}
        </div>`
      : renderCatalogEmptyHtml();

    containerEl.innerHTML = `
      <div class="tr-page" id="cs-catalog-root">
        <header class="tr-header">
          <div class="tr-header-top">
            <${H1} class="tr-title">Bank Kasus Radiologi &amp; Cara Baca Terpandu (${totalCount} Kasus)</${H1}>
            <p class="tr-subtitle">
              Kurasi foto polos sinar-X sesuai Penyamaan Persepsi OSCE KKD 3 FKUI: ${toraksCoreCount} kasus Toraks Inti, ${mskCoreCount} kasus Tulang &amp; Sendi Inti, serta ${enrichmentCount} kasus Pengayaan Abdomen/Urologi untuk melatih pembedaan item pelaporan lintas-organ.
            </p>
          </div>

          <div class="tr-ledger" aria-label="Ringkasan progres belajar nyata">
            <div class="tr-ledger-item">
              <span class="tr-ledger-label">Kasus Selesai Dipelajari</span>
              <span class="tr-ledger-value">${studiedTotal} / ${totalCount}</span>
              <span class="tr-ledger-sub">Inti KKD 3 FKUI: ${studiedCore} / ${coreTotal}</span>
            </div>
            <div class="tr-ledger-item">
              <span class="tr-ledger-label">Pernah Dilatih Triage Item</span>
              <span class="tr-ledger-value">${triagedTotal} / ${totalCount}</span>
              <span class="tr-ledger-sub">Pilah item wajib vs jebakan</span>
            </div>
            <div class="tr-ledger-item">
              <span class="tr-ledger-label">Pernah Disimulasikan OSCE</span>
              <span class="tr-ledger-value">${osceTotal} / ${totalCount}</span>
              <span class="tr-ledger-sub">Skala rubrik 26 poin FKUI</span>
            </div>
            <div class="tr-ledger-item">
              <span class="tr-ledger-label">Kasus Disimpan (Bookmark)</span>
              <span class="tr-ledger-value">${bookmarkedTotal}</span>
              <span class="tr-ledger-sub">Daftar ulang cepat pra-ujian</span>
            </div>
          </div>
        </header>

        <section class="cs-filter-panel" aria-label="Filter dan Pencarian Bank Kasus">
          <div class="cs-scope-tabs" role="group" aria-label="Filter cakupan sistem organ">
            <button type="button" class="cs-scope-tab" data-scope="all" aria-pressed="${ui.scopeFilter === 'all'}">
              <span>Semua Kasus</span>
              <span class="cs-scope-count">${totalCount}</span>
            </button>
            <button type="button" class="cs-scope-tab" data-scope="toraks_core" aria-pressed="${ui.scopeFilter === 'toraks_core'}">
              <span>Toraks Inti FKUI</span>
              <span class="cs-scope-count">${toraksCoreCount}</span>
            </button>
            <button type="button" class="cs-scope-tab" data-scope="msk_core" aria-pressed="${ui.scopeFilter === 'msk_core'}">
              <span>Tulang &amp; Sendi Inti FKUI</span>
              <span class="cs-scope-count">${mskCoreCount}</span>
            </button>
            <button type="button" class="cs-scope-tab" data-scope="enrichment" aria-pressed="${ui.scopeFilter === 'enrichment'}">
              <span>Pengayaan Abdomen &amp; Urologi</span>
              <span class="cs-scope-count">${enrichmentCount}</span>
            </button>
          </div>

          <div class="cs-filter-controls">
            <div class="tr-field">
              <label class="tr-label" for="cs-search-input">
                ${ui.hideDiagnosisCatalog ? 'Cari kode kasus, keluhan pasien, atau proyeksi (diagnosis disembunyikan)' : 'Cari diagnosis, keluhan utama, proyeksi, atau kode kasus'}
              </label>
              <input
                type="search"
                id="cs-search-input"
                class="tr-input"
                value="${escapeHtml(ui.searchQuery)}"
                placeholder="${ui.hideDiagnosisCatalog ? 'Contoh: sesak napas, AP Supine, cxr-10...' : 'Contoh: efusi pleura, Colles, kavitas, AP Supine...'}"
                autocomplete="off"
              />
            </div>

            <div class="tr-field">
              <label class="tr-label" for="cs-difficulty-select">Tingkat Kesulitan</label>
              <select id="cs-difficulty-select" class="tr-select">
                <option value="all" ${ui.difficultyFilter === 'all' ? 'selected' : ''}>Semua Tingkat</option>
                <option value="mudah" ${ui.difficultyFilter === 'mudah' ? 'selected' : ''}>Mudah</option>
                <option value="sedang" ${ui.difficultyFilter === 'sedang' ? 'selected' : ''}>Sedang</option>
                <option value="sulit" ${ui.difficultyFilter === 'sulit' ? 'selected' : ''}>Sulit</option>
              </select>
            </div>

            <div class="cs-toggle-group" role="group" aria-label="Filter tambahan dan mode tebak kasus">
              <button type="button" class="tr-btn tr-btn-toggle tr-btn-sm" id="cs-toggle-emergency" aria-pressed="${ui.emergencyOnly}">
                ${ICONS.alert}
                <span>Gawat Darurat Saja</span>
              </button>
              <button type="button" class="tr-btn tr-btn-toggle tr-btn-sm" id="cs-toggle-bookmarked" aria-pressed="${ui.bookmarkedOnly}">
                ${ui.bookmarkedOnly ? ICONS.bookmarkFilled : ICONS.bookmarkOutline}
                <span>Disimpan (${bookmarkedTotal})</span>
              </button>
              <button type="button" class="tr-btn tr-btn-toggle tr-btn-sm" id="cs-toggle-blind-catalog" aria-pressed="${ui.hideDiagnosisCatalog}">
                ${ui.hideDiagnosisCatalog ? ICONS.eyeOff : ICONS.eye}
                <span>Sembunyikan Diagnosis (Mode Tebak Kasus)</span>
              </button>
            </div>
          </div>

          <div class="cs-filter-meta">
            <span>Menampilkan <strong class="tr-mono">${filtered.length}</strong> dari <strong class="tr-mono">${totalCount}</strong> kasus radiografi${ui.hideDiagnosisCatalog ? ' (Judul diagnosis disembunyikan untuk latihan menebak mandiri)' : ''}.</span>
            ${hasAnyActiveFilter() ? `
              <button type="button" class="tr-btn tr-btn-ghost tr-btn-sm" id="cs-inline-reset-filters">
                ${ICONS.reset}
                <span>Reset Filter</span>
              </button>
            ` : ''}
          </div>
        </section>

        <section aria-labelledby="cs-list-heading">
          <${H2} id="cs-list-heading" class="tr-sr-only">Daftar Kasus Radiologi</${H2}>
          ${cardsHtml}
        </section>
      </div>
    `;

    bindCatalogEvents();
  }

  function renderCatalogCardHtml(c, idx, appState) {
    const H3 = hTag(2);
    const studied = isCaseStudied(appState, c.id);
    const bookmarked = isCaseBookmarked(appState, c.id);
    const triageBest = getBestTriageScore(appState, c.id);
    const osceBest = getBestOsceInfo(appState, c.id);

    const displayTitle = ui.hideDiagnosisCatalog
      ? (c.blindTitle || `Kasus #${String(c.number).padStart(2, '0')}: ${c.modality}`)
      : c.title;

    const imgAlt = ui.hideDiagnosisCatalog
      ? `Radiograf ${c.modality} proyeksi ${c.projection} untuk ${c.blindTitle || c.id}`
      : `Radiograf ${c.title} (${c.modality}, ${c.projection})`;

    const isAboveFold = idx < 3;
    const imgLoadingAttrs = isAboveFold
      ? 'fetchpriority="high" decoding="async"'
      : 'loading="lazy" decoding="async"';

    const imgW = c.image?.width || 800;
    const imgH = c.image?.height || 600;
    const diffLabel = formatDifficultyLabel(c.difficulty);

    return `
      <article class="cs-card" data-case-card="${escapeHtml(c.id)}">
        <div class="cs-thumb-frame">
          <span class="cs-film-id">#${String(c.number).padStart(2, '0')} · ${escapeHtml(c.id.toUpperCase())}</span>
          <span class="cs-projection-tag">${escapeHtml(c.projection)}</span>
          <button
            type="button"
            class="cs-bookmark-btn"
            data-action="toggle-bookmark"
            data-case-id="${escapeHtml(c.id)}"
            aria-pressed="${bookmarked}"
            aria-label="${bookmarked ? 'Hapus simpanan kasus' : 'Simpan kasus'} ${escapeHtml(displayTitle)}"
            title="${bookmarked ? 'Tersimpan di Bookmark' : 'Simpan ke Bookmark'}"
          >
            ${bookmarked ? ICONS.bookmarkFilled : ICONS.bookmarkOutline}
          </button>
          <img
            class="cs-thumb-img"
            src="${escapeHtml(c.image?.localPath || '')}"
            alt="${escapeHtml(imgAlt)}"
            width="${imgW}"
            height="${imgH}"
            ${imgLoadingAttrs}
            data-thumb-img="${escapeHtml(c.id)}"
          />
        </div>

        <div class="cs-card-body">
          <div class="cs-card-badges">
            <span class="tr-badge">${escapeHtml(c.modality)}</span>
            ${c.isEnrichment
              ? '<span class="tr-badge tr-badge-enrichment">Pengayaan Lintas-Organ</span>'
              : '<span class="tr-badge tr-badge-core">Inti KKD 3 FKUI</span>'}
            <span class="tr-badge">Tingkat: ${escapeHtml(diffLabel)}</span>
            ${c.isEmergency
              ? `<span class="tr-badge tr-badge-emergency">${ICONS.alert}<span>Gawat Darurat</span></span>`
              : ''}
          </div>

          <${H3} class="cs-card-title">${escapeHtml(displayTitle)}</${H3}>

          <p class="cs-card-complaint">
            <strong>${escapeHtml(c.vignette?.sex || 'Pasien')}, ${escapeHtml(c.vignette?.age ?? '-')} thn:</strong>
            ${escapeHtml(c.vignette?.chiefComplaint || '')}
          </p>

          <div class="cs-status-strip" aria-label="Status latihan kasus ini">
            <div class="cs-status-cell ${studied ? 'is-done' : ''}">
              <span class="cs-status-name">Baca 6 Langkah</span>
              <span class="cs-status-val">${studied ? 'Selesai' : 'Belum'}</span>
            </div>
            <div class="cs-status-cell ${triageBest !== null ? 'is-done' : ''}">
              <span class="cs-status-name">Triage Item</span>
              <span class="cs-status-val">${triageBest !== null ? `${triageBest}/100` : 'Belum'}</span>
            </div>
            <div class="cs-status-cell ${osceBest !== null ? 'is-done' : ''}">
              <span class="cs-status-name">Ujian OSCE</span>
              <span class="cs-status-val">${osceBest !== null ? `${osceBest.totalPoints}/${osceBest.maxPoints}` : 'Belum'}</span>
            </div>
          </div>

          <div class="cs-card-actions">
            <button
              type="button"
              class="tr-btn tr-btn-primary cs-btn-read"
              data-action="open-guided"
              data-case-id="${escapeHtml(c.id)}"
            >
              ${ICONS.film}
              <span>${ui.hideDiagnosisCatalog ? 'Baca Terpandu (Mode Tebak)' : 'Baca Terpandu'}</span>
            </button>
            <button
              type="button"
              class="tr-btn tr-btn-sm"
              data-action="go-triage"
              data-case-id="${escapeHtml(c.id)}"
            >
              ${ICONS.layers}
              <span>Latih Item Pelaporan</span>
            </button>
            <button
              type="button"
              class="tr-btn tr-btn-sm"
              data-action="go-osce"
              data-case-id="${escapeHtml(c.id)}"
            >
              ${ICONS.clock}
              <span>Ujian OSCE</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderCatalogEmptyHtml() {
    const reasons = [];
    if (ui.searchQuery.trim()) {
      reasons.push(`kata kunci "${escapeHtml(ui.searchQuery.trim())}"${ui.hideDiagnosisCatalog ? ' (ingat: pencarian nama diagnosis dinonaktifkan saat Mode Tebak Kasus aktif)' : ''}`);
    }
    if (ui.scopeFilter !== 'all') reasons.push('filter kategori organ terpilih');
    if (ui.difficultyFilter !== 'all') reasons.push(`tingkat kesulitan "${escapeHtml(formatDifficultyLabel(ui.difficultyFilter))}"`);
    if (ui.emergencyOnly) reasons.push('filter khusus kasus Gawat Darurat');
    if (ui.bookmarkedOnly) reasons.push('filter kasus Disimpan/Bookmark (belum ada kasus yang sesuai di daftar simpanan)');

    const reasonText = reasons.length > 0
      ? `Tidak ada dari 26 kasus radiologi yang cocok dengan kombinasi ${reasons.join(', ')}.`
      : 'Tidak ada kasus yang cocok dengan filter saat ini.';

    return `
      <div class="tr-empty-state" role="status">
        ${ICONS.search}
        <p class="tr-empty-title">0 Kasus Ditemukan untuk Filter Ini</p>
        <p class="tr-empty-desc">${reasonText}</p>
        <button type="button" class="tr-btn tr-btn-primary" id="cs-empty-reset-btn">
          ${ICONS.reset}
          <span>Reset Semua Filter</span>
        </button>
      </div>
    `;
  }

  function bindCatalogEvents() {
    // Image fallback handler (R-27)
    containerEl.querySelectorAll('img[data-thumb-img]').forEach((imgEl) => {
      imgEl.addEventListener('error', () => {
        const frame = imgEl.parentElement;
        if (!frame) return;
        imgEl.remove();
        const fb = document.createElement('div');
        fb.className = 'cs-thumb-fallback';
        fb.innerHTML = `${ICONS.film}<span>Pratinjau gambar rontgen gagal dimuat. Buka kasus untuk mencoba ulang pada iluminator.</span>`;
        frame.appendChild(fb);
      }, { once: true });
    });

    containerEl.querySelectorAll('.cs-scope-tab[data-scope]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.scopeFilter = btn.dataset.scope;
        render();
      });
    });

    const searchInput = containerEl.querySelector('#cs-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const caretPos = e.target.selectionStart;
        ui.searchQuery = e.target.value;
        render();
        const nextInput = containerEl.querySelector('#cs-search-input');
        if (nextInput) {
          nextInput.focus();
          try {
            nextInput.setSelectionRange(caretPos, caretPos);
          } catch (_err) {
            // Ignore selection range on search inputs in some browsers
          }
        }
      });
    }

    const diffSelect = containerEl.querySelector('#cs-difficulty-select');
    if (diffSelect) {
      diffSelect.addEventListener('change', (e) => {
        ui.difficultyFilter = e.target.value;
        render();
      });
    }

    const btnEmergency = containerEl.querySelector('#cs-toggle-emergency');
    if (btnEmergency) {
      btnEmergency.addEventListener('click', () => {
        ui.emergencyOnly = !ui.emergencyOnly;
        render();
      });
    }

    const btnBookmarked = containerEl.querySelector('#cs-toggle-bookmarked');
    if (btnBookmarked) {
      btnBookmarked.addEventListener('click', () => {
        ui.bookmarkedOnly = !ui.bookmarkedOnly;
        render();
      });
    }

    const btnBlindCatalog = containerEl.querySelector('#cs-toggle-blind-catalog');
    if (btnBlindCatalog) {
      btnBlindCatalog.addEventListener('click', () => {
        ui.hideDiagnosisCatalog = !ui.hideDiagnosisCatalog;
        render();
      });
    }

    const btnInlineReset = containerEl.querySelector('#cs-inline-reset-filters');
    if (btnInlineReset) {
      btnInlineReset.addEventListener('click', resetAllFilters);
    }

    const btnEmptyReset = containerEl.querySelector('#cs-empty-reset-btn');
    if (btnEmptyReset) {
      btnEmptyReset.addEventListener('click', resetAllFilters);
    }

    // Delegated card actions
    const gridEl = containerEl.querySelector('#cs-cards-grid');
    if (gridEl) {
      gridEl.addEventListener('click', (e) => {
        const target = e.target.closest('button[data-action]');
        if (!target) return;
        const action = target.dataset.action;
        const caseId = target.dataset.caseId;
        if (!caseId) return;

        if (action === 'toggle-bookmark') {
          toggleBookmark(caseId);
          render();
        } else if (action === 'open-guided') {
          initCaseSession(caseId, ui.hideDiagnosisCatalog);
          render();
          if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'auto' });
        } else if (action === 'go-triage') {
          if (typeof navigate === 'function') navigate('triage', { caseId });
        } else if (action === 'go-osce') {
          if (typeof navigate === 'function') navigate('simulasi', { caseId });
        }
      });
    }
  }

  // ---------- Mode B Renderer: Split-Screen 6-Step Guided Reader ----------

  function renderGuidedReaderMode(appState) {
    const activeCase = getCaseById(ui.activeCaseId);
    if (!activeCase) {
      ui.activeCaseId = null;
      renderCatalogMode(appState);
      return;
    }

    const currentIdx = allCases.findIndex((c) => c.id === activeCase.id);
    const prevCase = currentIdx > 0 ? allCases[currentIdx - 1] : null;
    const nextCase = currentIdx >= 0 && currentIdx < allCases.length - 1 ? allCases[currentIdx + 1] : null;

    const studied = isCaseStudied(appState, activeCase.id);
    const bookmarked = isCaseBookmarked(appState, activeCase.id);
    const H1 = hTag(0);

    const headerCaseTitle = ui.blindMode
      ? (activeCase.blindTitle || `Kasus #${String(activeCase.number).padStart(2, '0')}: ${activeCase.modality}`)
      : `#${String(activeCase.number).padStart(2, '0')} · ${activeCase.title}`;

    // Render shell if case changed or mode switched from catalog, preserving pacsViewer when only right-pane step state changes!
    let shellRoot = containerEl.querySelector('#cs-guided-root');
    const mountedCaseId = shellRoot ? shellRoot.dataset.mountedCaseId : null;

    if (!shellRoot || mountedCaseId !== activeCase.id) {
      destroyPacs();
      containerEl.innerHTML = `
        <div class="tr-page" id="cs-guided-root" data-mounted-case-id="${escapeHtml(activeCase.id)}">
          <div id="cs-wb-topbar-slot"></div>

          <div class="tr-mobile-jump" aria-label="Lompat cepat antara foto dan langkah baca">
            <button type="button" class="tr-btn tr-btn-sm" id="cs-jump-to-viewer">
              ${ICONS.film}
              <span>Lihat Iluminator Foto</span>
            </button>
            <button type="button" class="tr-btn tr-btn-sm" id="cs-jump-to-steps">
              ${ICONS.layers}
              <span>Lompat ke Langkah Baca</span>
            </button>
          </div>

          <div class="tr-split">
            <aside class="tr-pane-viewer" id="cs-viewer-pane" aria-label="Meja Baca Iluminator PACS">
              <div id="cs-pacs-mount"></div>
            </aside>

            <div class="tr-pane-work" id="cs-work-pane"></div>
          </div>
        </div>
      `;

      shellRoot = containerEl.querySelector('#cs-guided-root');
      const pacsMount = containerEl.querySelector('#cs-pacs-mount');
      if (pacsMount) {
        pacsController = createPacsViewer(pacsMount, activeCase, {
          blindMode: ui.blindMode,
          showRoisInitially: !ui.blindMode,
          onRoiSelect: (roi) => {
            if (!roi) return;
            ui.activeRoiBanner = {
              label: roi.label,
              finding: roi.finding,
              teachingTip: roi.teachingTip
            };
            renderGuidedDynamicSlots(activeCase, prevCase, nextCase, studied, bookmarked, headerCaseTitle, H1);
          }
        });
      }

      const btnJumpViewer = containerEl.querySelector('#cs-jump-to-viewer');
      const btnJumpSteps = containerEl.querySelector('#cs-jump-to-steps');
      if (btnJumpViewer) {
        btnJumpViewer.addEventListener('click', () => {
          containerEl.querySelector('#cs-viewer-pane')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
      if (btnJumpSteps) {
        btnJumpSteps.addEventListener('click', () => {
          containerEl.querySelector('#cs-work-pane')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    } else if (pacsController && typeof pacsController.setBlindMode === 'function') {
      pacsController.setBlindMode(ui.blindMode);
    }

    renderGuidedDynamicSlots(activeCase, prevCase, nextCase, studied, bookmarked, headerCaseTitle, H1);
  }

  function renderGuidedDynamicSlots(activeCase, prevCase, nextCase, studied, bookmarked, headerCaseTitle, H1) {
    const topbarSlot = containerEl.querySelector('#cs-wb-topbar-slot');
    const workPane = containerEl.querySelector('#cs-work-pane');
    if (!topbarSlot || !workPane) return;

    topbarSlot.innerHTML = `
      <div class="tr-wb-topbar">
        <div class="tr-wb-nav-group">
          <button type="button" class="tr-btn tr-btn-sm" id="cs-back-catalog">
            ${ICONS.arrowLeft}
            <span>Bank Kasus (${allCases.length})</span>
          </button>

          <button type="button" class="tr-btn tr-btn-ghost tr-btn-sm" id="cs-prev-case" ${prevCase ? '' : 'disabled'} aria-label="Kasus sebelumnya">
            ${ICONS.chevronLeft}
            <span>Sebelumnya</span>
          </button>

          <div class="tr-field" style="min-width: 210px;">
            <label class="tr-sr-only" for="cs-case-switcher">Pindah cepat ke kasus lain</label>
            <select id="cs-case-switcher" class="tr-select" aria-label="Pindah cepat ke kasus lain">
              ${allCases.map((c) => {
                const optLabel = ui.blindMode
                  ? (c.blindTitle || `Kasus #${String(c.number).padStart(2, '0')} - ${c.modality}`)
                  : `#${String(c.number).padStart(2, '0')} - ${c.title}`;
                return `<option value="${escapeHtml(c.id)}" ${c.id === activeCase.id ? 'selected' : ''}>${escapeHtml(optLabel)}</option>`;
              }).join('')}
            </select>
          </div>

          <button type="button" class="tr-btn tr-btn-ghost tr-btn-sm" id="cs-next-case" ${nextCase ? '' : 'disabled'} aria-label="Kasus berikutnya">
            <span>Berikutnya</span>
            ${ICONS.chevronRight}
          </button>
        </div>

        <div class="tr-wb-nav-group">
          <div class="tr-seg-group" role="group" aria-label="Mode tampilan diagnosis">
            <button type="button" class="tr-seg-btn" id="cs-mode-blind" aria-pressed="${ui.blindMode}">
              ${ICONS.eyeOff}
              <span>Mode Tebak Dulu</span>
            </button>
            <button type="button" class="tr-seg-btn" id="cs-mode-open" aria-pressed="${!ui.blindMode}">
              ${ICONS.eye}
              <span>Mode Belajar Terbuka</span>
            </button>
          </div>

          <button type="button" class="tr-btn tr-btn-toggle tr-btn-sm" id="cs-wb-bookmark" aria-pressed="${bookmarked}">
            ${bookmarked ? ICONS.bookmarkFilled : ICONS.bookmarkOutline}
            <span>${bookmarked ? 'Tersimpan' : 'Simpan'}</span>
          </button>
        </div>
      </div>
    `;

    const stepsMeta = [
      { num: 1, short: 'Vignette & 6 Item Surat' },
      { num: 2, short: 'Kelayakan Foto' },
      { num: 3, short: 'Baca Sistematis' },
      { num: 4, short: 'Jika X -> Lapor Y' },
      { num: 5, short: '7 Zona Cek Terakhir' },
      { num: 6, short: 'Kesan, Syair & Viva' }
    ];

    const stepsBodyHtml = ui.showAllSteps
      ? [1, 2, 3, 4, 5, 6].map((stepNum) => renderGuidedStepCard(activeCase, stepNum, studied)).join('')
      : renderGuidedStepCard(activeCase, ui.activeStep, studied);

    workPane.innerHTML = `
      <div class="cs-case-banner">
        <div class="cs-card-badges">
          <span class="tr-badge">${escapeHtml(activeCase.modality)} · <strong class="tr-mono">${escapeHtml(activeCase.projection)}</strong></span>
          ${activeCase.isEnrichment
            ? '<span class="tr-badge tr-badge-enrichment">Pengayaan Lintas-Organ</span>'
            : '<span class="tr-badge tr-badge-core">Inti KKD 3 FKUI</span>'}
          ${activeCase.isEmergency
            ? `<span class="tr-badge tr-badge-emergency">${ICONS.alert}<span>Gawat Darurat</span></span>`
            : ''}
          ${studied
            ? `<span class="tr-badge tr-badge-ok">${ICONS.check}<span>Selesai Dipelajari</span></span>`
            : ''}
        </div>
        <${H1} class="cs-case-banner-title">${escapeHtml(headerCaseTitle)}</${H1}>
        ${!ui.blindMode && activeCase.subtitle
          ? `<p class="cs-step-desc">${escapeHtml(activeCase.subtitle)}</p>`
          : `<p class="cs-step-desc">Mode Tebak Dulu aktif: amati film pada iluminator di kiri, kerjakan langkah baca secara berurutan, lalu buka kunci jawaban pada Langkah 6.</p>`}
      </div>

      ${ui.activeRoiBanner && !ui.blindMode ? `
        <div class="cs-script-callout" role="status">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
            <span class="cs-script-callout-label" style="margin:0;">Titik Anatomi/Patologi Dipilih pada Iluminator: ${escapeHtml(ui.activeRoiBanner.label)}</span>
            <button type="button" class="tr-btn tr-btn-ghost tr-btn-sm" id="cs-dismiss-roi-banner" style="min-height:36px;padding:0.2rem 0.55rem;">Tutup</button>
          </div>
          <p class="cs-script-callout-text" style="margin-top:0.35rem;">
            <strong>Temuan:</strong> ${escapeHtml(ui.activeRoiBanner.finding)}
            ${ui.activeRoiBanner.teachingTip ? `<br/><strong>Tips Penguji:</strong> ${escapeHtml(ui.activeRoiBanner.teachingTip)}` : ''}
          </p>
        </div>
      ` : ''}

      <nav class="cs-stepper-wrap" aria-label="Tahapan Cara Baca Terpandu 6 Langkah">
        <div class="cs-stepper-header">
          <span class="tr-label" style="font-size:0.84rem;">Alur Baca Terpandu 6 Langkah FKUI</span>
          <button type="button" class="tr-btn tr-btn-ghost tr-btn-sm" id="cs-toggle-all-steps" aria-pressed="${ui.showAllSteps}">
            <span>${ui.showAllSteps ? 'Fokus Satu Langkah' : 'Tampilkan Semua 6 Langkah'}</span>
          </button>
        </div>
        <div class="cs-stepper-list">
          ${stepsMeta.map((s) => {
            const isCurrent = !ui.showAllSteps && ui.activeStep === s.num;
            const isDone = ui.completedSteps.has(s.num);
            return `
              <button
                type="button"
                class="cs-step-tab ${isDone ? 'is-completed' : ''}"
                data-step-jump="${s.num}"
                ${isCurrent ? 'aria-current="step"' : ''}
              >
                <span class="cs-step-num">${isDone ? ICONS.check : s.num}</span>
                <span>${escapeHtml(s.short)}</span>
              </button>
            `;
          }).join('')}
        </div>
      </nav>

      ${stepsBodyHtml}
    `;

    bindGuidedEvents(activeCase, prevCase, nextCase);
  }

  // ---------- Individual Guided Step Card Renderers (Steps 1 - 6) ----------

  function renderStepNavFooter(stepNum) {
    if (ui.showAllSteps) return '';
    return `
      <div class="cs-step-footer">
        <button type="button" class="tr-btn tr-btn-sm" data-step-move="${stepNum - 1}" ${stepNum <= 1 ? 'disabled' : ''}>
          ${ICONS.chevronLeft}
          <span>Langkah ${Math.max(1, stepNum - 1)}</span>
        </button>
        <span class="tr-mono" style="font-size:0.8rem;color:var(--text-muted);">Langkah ${stepNum} / 6</span>
        ${stepNum < 6 ? `
          <button type="button" class="tr-btn tr-btn-primary tr-btn-sm" data-step-next="${stepNum + 1}" data-complete-step="${stepNum}">
            <span>Lanjut ke Langkah ${stepNum + 1}</span>
            ${ICONS.chevronRight}
          </button>
        ` : `
          <button type="button" class="tr-btn tr-btn-ghost tr-btn-sm" data-step-move="1">
            <span>Kembali ke Langkah 1</span>
          </button>
        `}
      </div>
    `;
  }

  function renderGuidedStepCard(caseObj, stepNum, studied) {
    const H2 = hTag(1);
    const H3 = hTag(2);
    const v = caseObj.vignette || {};
    const vitals = v.vitals || {};

    if (stepNum === 1) {
      const openingSentence = `Foto polos ${caseObj.modality ? caseObj.modality.replace(/^Foto Polos\s+/i, '').toLowerCase() : caseObj.organCategory} proyeksi ${caseObj.projection}, atas nama ${v.patientName || '-'}, usia ${v.age ?? '-'} tahun (tanggal lahir ${v.dob || '-'}), nomor rekam medis ${v.mrn || '-'}, diambil pada tanggal ${v.examDate || '-'}.`;

      return `
        <section class="cs-step-card" id="cs-step-1" aria-labelledby="cs-step-title-1">
          <div class="cs-step-card-head">
            <span class="cs-step-kicker">LANGKAH 1 DARI 6 · RITUAL STASIUN &amp; 01 VERIFIKASI</span>
            <${H2} class="cs-step-heading" id="cs-step-title-1">Vignette Klinis &amp; 6 Komponen Surat Pengantar Radiologi FKUI</${H2}>
            <p class="cs-step-desc">
              Sebelum menyentuh foto, lakukan salam, perkenalan, konfirmasi identitas pasien, dan pastikan kelengkapan 6 komponen wajib formulir permintaan pemeriksaan radiologi (Penyamaan Persepsi OSCE FKUI hlm. 40).
            </p>
          </div>

          ${v.doorPrompt ? `
            <div class="cs-req-item" style="border-left:3px solid var(--accent-primary, #22B8CF);">
              <span class="cs-req-num">INSTRUKSI PINTU STATION OSCE</span>
              <p class="cs-req-val">${escapeHtml(v.doorPrompt)}</p>
            </div>
          ` : ''}

          <${H3} style="margin:0;font-size:0.95rem;">Formulir Permintaan Pemeriksaan Radiologi (6 Komponen Wajib FKUI)</${H3}>
          <div class="cs-req-grid">
            <div class="cs-req-item">
              <span class="cs-req-num">KOMPONEN 1</span>
              <span class="cs-req-label">Nama Lengkap Pasien &amp; No. Rekam Medis</span>
              <p class="cs-req-val">${escapeHtml(v.patientName || '-')} <span class="tr-mono">(${escapeHtml(v.mrn || '-')})</span></p>
            </div>
            <div class="cs-req-item">
              <span class="cs-req-num">KOMPONEN 2</span>
              <span class="cs-req-label">Umur, Tanggal Lahir &amp; Jenis Kelamin</span>
              <p class="cs-req-val">${escapeHtml(v.age ?? '-')} tahun · Lahir: <span class="tr-mono">${escapeHtml(v.dob || '-')}</span> · ${escapeHtml(v.sex || '-')}</p>
            </div>
            <div class="cs-req-item">
              <span class="cs-req-num">KOMPONEN 3</span>
              <span class="cs-req-label">Klinis / Indikasi Pemeriksaan &amp; Skrining Kontraindikasi</span>
              <p class="cs-req-val"><strong>Keluhan:</strong> ${escapeHtml(v.chiefComplaint || '-')}<br/><strong>Indikasi:</strong> ${escapeHtml(v.clinicalIndication || '-')}</p>
            </div>
            <div class="cs-req-item">
              <span class="cs-req-num">KOMPONEN 4</span>
              <span class="cs-req-label">Alamat &amp; Nomor Telepon Pasien</span>
              <p class="cs-req-val">${escapeHtml(v.addressPhone || '-')}</p>
            </div>
            <div class="cs-req-item">
              <span class="cs-req-num">KOMPONEN 5</span>
              <span class="cs-req-label">Nama &amp; Kontak Dokter Pengirim</span>
              <p class="cs-req-val">${escapeHtml(v.referringDoctor || '-')}</p>
            </div>
            <div class="cs-req-item">
              <span class="cs-req-num">KOMPONEN 6</span>
              <span class="cs-req-label">Jenis Pemeriksaan &amp; Posisi/Proyeksi yang Diminta</span>
              <p class="cs-req-val">${escapeHtml(v.requestedExamPosition || `${caseObj.modality} - ${caseObj.projection}`)} · Tgl: <span class="tr-mono">${escapeHtml(v.examDate || '-')}</span></p>
            </div>
          </div>

          <${H3} style="margin:0;font-size:0.95rem;">Anamnesis Singkat, Tanda Vital &amp; Pemeriksaan Fisik</${H3}>
          <div class="cs-vitals-strip" aria-label="Tanda vital pasien">
            <div class="cs-vital-box">
              <span class="cs-vital-key">Tekanan Darah</span>
              <span class="cs-vital-val">${escapeHtml(vitals.bp || '-')}</span>
            </div>
            <div class="cs-vital-box">
              <span class="cs-vital-key">Frekuensi Nadi</span>
              <span class="cs-vital-val">${escapeHtml(vitals.hr || '-')}</span>
            </div>
            <div class="cs-vital-box">
              <span class="cs-vital-key">Frekuensi Napas</span>
              <span class="cs-vital-val">${escapeHtml(vitals.rr || '-')}</span>
            </div>
            <div class="cs-vital-box">
              <span class="cs-vital-key">Suhu Tubuh</span>
              <span class="cs-vital-val">${escapeHtml(vitals.temp || '-')}</span>
            </div>
            <div class="cs-vital-box">
              <span class="cs-vital-key">SpO2</span>
              <span class="cs-vital-val">${escapeHtml(vitals.spo2 || '-')}</span>
            </div>
          </div>

          <div class="cs-req-item">
            <p class="cs-req-val" style="margin:0;">
              <strong>Riwayat Singkat:</strong> ${escapeHtml(v.historyBrief || '-')}<br/>
              <strong>Pemeriksaan Fisik:</strong> ${escapeHtml(v.physicalExam || '-')}
            </p>
          </div>

          <div class="cs-script-callout">
            <span class="cs-script-callout-label">KALIMAT PEMBUKA LISAN BAKU FKUI (PASANG LIGHTBOX + 01 VERIFIKASI)</span>
            <p class="cs-script-callout-text">
              "Saya nyalakan iluminator dan memasang film sesuai penanda anatomis (${escapeHtml(caseObj.image?.markerText || 'marker R di sebelah kiri pemeriksa')}) seolah berhadapan langsung dengan pasien. ${escapeHtml(openingSentence)}"
            </p>
          </div>

          ${renderStepNavFooter(1)}
        </section>
      `;
    }

    if (stepNum === 2) {
      const ad = caseObj.adequacy || {};
      const quiz = buildAdequacyQuizSpec(caseObj);
      const q1Correct = ui.quizChecked && ui.quizAns1 === quiz.q1.correct;
      const q2Correct = ui.quizChecked && ui.quizAns2 === quiz.q2.correct;
      const showBreakdown = ui.adequacyRevealed || ui.quizChecked || !ui.blindMode;

      const adRows = [
        { k: 'Kerangka Evaluasi', v: ad.framework || 'PIRA / PRIMA' },
        { k: 'Proyeksi & Posisi', v: `${ad.projection || caseObj.projection} · Posisi: ${ad.position || '-'}` },
        { k: 'Marker & Lapang Pandang (FOV)', v: ad.markerAndFov || '-' },
        { k: 'Penetrasi / Eksposi (P)', v: ad.penetration || '-' },
        { k: 'Inspirasi (I)', v: ad.inspiration || '-' },
        { k: 'Rotasi / Simetrisitas (R)', v: ad.rotation || '-' },
        { k: 'Magnifikasi & Validitas CTR (M)', v: ad.magnification || (ad.ctrValid ? 'CTR valid dievaluasi.' : ad.ctrInvalidReason || 'CTR tidak valid.') },
        { k: 'Angulasi (A)', v: ad.angulation || '-' }
      ].filter((row) => row.v && row.v !== '-');

      return `
        <section class="cs-step-card" id="cs-step-2" aria-labelledby="cs-step-title-2">
          <div class="cs-step-card-head">
            <span class="cs-step-kicker">LANGKAH 2 DARI 6 · 02 KELAYAKAN TEKNIS FOTO</span>
            <${H2} class="cs-step-heading" id="cs-step-title-2">Gerbang Kelayakan Baca (PIRA / PRIMA atau Rule of Twos)</${H2}>
            <p class="cs-step-desc">
              Lapis kelayakan menentukan item mana yang valid atau terlarang disimpulkan (misalnya larangan menggunakan CTR &gt; 50% sebagai dasar kardiomegali pada proyeksi AP). Uji pengamatan Anda pada foto di samping terlebih dahulu!
            </p>
          </div>

          <div class="cs-quiz-box">
            <fieldset class="cs-quiz-fieldset">
              <legend class="cs-quiz-legend">${escapeHtml(quiz.q1.prompt)}</legend>
              ${quiz.q1.options.map((opt) => `
                <label class="cs-quiz-opt">
                  <input type="radio" name="cs-adeq-q1" value="${escapeHtml(opt.value)}" ${ui.quizAns1 === opt.value ? 'checked' : ''} />
                  <span>${escapeHtml(opt.label)}</span>
                </label>
              `).join('')}
            </fieldset>

            ${ui.quizChecked ? `
              <div class="cs-quiz-feedback ${q1Correct ? 'is-ok' : 'is-warn'}" role="status">
                <strong>${q1Correct ? 'Jawaban Tepat:' : 'Perlu Koreksi:'}</strong> ${escapeHtml(quiz.q1.explanation)}
              </div>
            ` : ''}

            <fieldset class="cs-quiz-fieldset">
              <legend class="cs-quiz-legend">${escapeHtml(quiz.q2.prompt)}</legend>
              ${quiz.q2.options.map((opt) => `
                <label class="cs-quiz-opt">
                  <input type="radio" name="cs-adeq-q2" value="${escapeHtml(opt.value)}" ${ui.quizAns2 === opt.value ? 'checked' : ''} />
                  <span>${escapeHtml(opt.label)}</span>
                </label>
              `).join('')}
            </fieldset>

            ${ui.quizChecked ? `
              <div class="cs-quiz-feedback ${q2Correct ? 'is-ok' : 'is-warn'}" role="status">
                <strong>${q2Correct ? 'Jawaban Tepat:' : 'Perlu Koreksi:'}</strong> ${escapeHtml(quiz.q2.explanation)}
              </div>
            ` : ''}

            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
              <button type="button" class="tr-btn tr-btn-primary tr-btn-sm" id="cs-check-adeq-quiz">
                ${ICONS.check}
                <span>Periksa Jawaban Kelayakan</span>
              </button>
              ${!showBreakdown ? `
                <button type="button" class="tr-btn tr-btn-ghost tr-btn-sm" id="cs-reveal-adeq-direct">
                  <span>Langsung Tampilkan Rincian Kelayakan</span>
                </button>
              ` : ''}
            </div>
          </div>

          ${showBreakdown ? `
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem;">
              <div class="cs-card-badges">
                <span class="tr-badge ${ad.isAdequate ? 'tr-badge-ok' : 'tr-badge-warn'}">
                  Status Foto: ${escapeHtml(ad.verdict || (ad.isAdequate ? 'Layak Baca' : 'Dengan Catatan Keterbatasan'))}
                </span>
                ${caseObj.organCategory === 'toraks' ? `
                  <span class="tr-badge ${ad.ctrValid ? 'tr-badge-ok' : 'tr-badge-err'}">
                    ${ad.ctrValid ? 'CTR Valid Dievaluasi' : 'CTR Tidak Valid Dievaluasi'}
                  </span>
                ` : ''}
              </div>
              ${!ui.blindMode && caseObj.ctrMeasurement ? `
                <button type="button" class="tr-btn tr-btn-sm" id="cs-trigger-ctr-ref">
                  ${ICONS.crosshair}
                  <span>Tampilkan Garis CTR Rujukan di Iluminator</span>
                </button>
              ` : ''}
            </div>

            <dl class="cs-adeq-dl">
              ${adRows.map((row) => `
                <div class="cs-adeq-row">
                  <dt class="cs-adeq-dt">${escapeHtml(row.k)}</dt>
                  <dd class="cs-adeq-dd">${escapeHtml(row.v)}</dd>
                </div>
              `).join('')}
            </dl>

            ${ad.oralScript ? `
              <div class="cs-script-callout">
                <span class="cs-script-callout-label">KALIMAT LISAN KELAYAKAN FOTO (02 ADEQUACY)</span>
                <p class="cs-script-callout-text">"${escapeHtml(ad.oralScript)}"</p>
              </div>
            ` : ''}
          ` : ''}

          ${renderStepNavFooter(2)}
        </section>
      `;
    }

    if (stepNum === 3) {
      const rawFindings = Array.isArray(caseObj.systematicFindings) ? caseObj.systematicFindings : [];
      const abnormalCount = rawFindings.filter((f) => f.status !== 'normal').length;

      let ordered = rawFindings.map((item, idx) => ({ ...item, _origStep: idx + 1 }));
      if (caseObj.organCategory === 'toraks' && ui.thoraxOrderMode === 'abcdef') {
        ordered = [...ordered].sort((a, b) => String(a.abcdefTag || 'Z').localeCompare(String(b.abcdefTag || 'Z')));
      }
      if (ui.abnormalOnlyFilter && !ui.blindMode) {
        ordered = ordered.filter((f) => f.status !== 'normal');
      }

      const checkedCount = ui.checkedFindingIds.size;

      return `
        <section class="cs-step-card" id="cs-step-3" aria-labelledby="cs-step-title-3">
          <div class="cs-step-card-head">
            <span class="cs-step-kicker">LANGKAH 3 DARI 6 · 03 PEMBACAAN SISTEMATIS ORGAN INTI</span>
            <${H2} class="cs-step-heading" id="cs-step-title-3">Urutan Baca Sistematis (${rawFindings.length} Struktur Wajib)</${H2}>
            <p class="cs-step-desc">
              Prinsip emas OSCE FKUI: sebutkan seluruh struktur anatomi secara runtut dan bandingkan kanan-kiri, termasuk struktur yang normal (pertinent normals). Klik tombol "Sorot di Foto" untuk menandai area anatomi terkait pada iluminator.
            </p>
          </div>

          <div class="cs-sys-toolbar">
            <div class="tr-seg-group" role="group" aria-label="Pilih format teks temuan">
              <button type="button" class="tr-seg-btn" data-script-mode="visual" aria-pressed="${ui.scriptDisplayMode === 'visual'}">Apa yang Dilihat</button>
              <button type="button" class="tr-seg-btn" data-script-mode="oral" aria-pressed="${ui.scriptDisplayMode === 'oral'}">Kalimat Lisan FKUI</button>
              <button type="button" class="tr-seg-btn" data-script-mode="both" aria-pressed="${ui.scriptDisplayMode === 'both'}">Keduanya</button>
            </div>

            <div class="tr-wb-nav-group">
              ${!ui.blindMode ? `
                <button type="button" class="tr-btn tr-btn-toggle tr-btn-sm" id="cs-filter-abnormal" aria-pressed="${ui.abnormalOnlyFilter}">
                  <span>${ui.abnormalOnlyFilter ? `Hanya Abnormal (${abnormalCount})` : `Semua Struktur (${rawFindings.length})`}</span>
                </button>
              ` : ''}

              ${caseObj.organCategory === 'toraks' ? `
                <button type="button" class="tr-btn tr-btn-ghost tr-btn-sm" id="cs-toggle-thorax-order">
                  <span>Urutan: ${ui.thoraxOrderMode === 'fkui' ? 'Syair Final FKUI (1-11)' : 'A-B-C-D-E-F'}</span>
                </button>
              ` : ''}
            </div>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.82rem;color:var(--text-secondary);">
            <span>Progres sapuan sistematis: <strong class="tr-mono">${checkedCount} / ${rawFindings.length}</strong> struktur dicentang</span>
            <button type="button" class="tr-btn tr-btn-ghost tr-btn-sm" id="cs-check-all-findings" style="min-height:38px;padding:0.25rem 0.65rem;">
              Centang Semua
            </button>
          </div>

          ${ordered.length === 0 ? `
            <div class="tr-empty-state">
              <p class="tr-empty-title">Tidak Ada Temuan Abnormal pada Kasus Ini</p>
              <p class="tr-empty-desc">Seluruh ${rawFindings.length} struktur anatomi berada dalam batas normal. Tampilkan semua struktur untuk berlatih mengucapkan kalimat pertinent normal baku FKUI.</p>
              <button type="button" class="tr-btn tr-btn-primary tr-btn-sm" id="cs-reset-abnormal-filter">Tampilkan Semua Struktur</button>
            </div>
          ` : `
            <div class="cs-finding-list" id="cs-finding-list">
              ${ordered.map((item) => {
                const key = item.taxonomyId || item.label;
                const isChecked = ui.checkedFindingIds.has(key);
                const isRevealed = !ui.blindMode || ui.revealedBlindFindingIds.has(key);
                const isActiveRoi = ui.activeHighlightedTaxonomy === key;

                let statusBadge = '<span class="tr-badge">Terkunci (Mode Tebak)</span>';
                if (isRevealed) {
                  if (item.status === 'abnormal') {
                    statusBadge = '<span class="tr-badge tr-badge-warn">Temuan Abnormal</span>';
                  } else if (item.status === 'unevaluable') {
                    statusBadge = '<span class="tr-badge tr-badge-err">Tidak Dapat Dinilai</span>';
                  } else {
                    statusBadge = '<span class="tr-badge tr-badge-ok">Normal</span>';
                  }
                }

                return `
                  <div class="cs-finding-item ${isRevealed && item.status !== 'normal' ? 'is-Abnormal' : ''} ${isActiveRoi ? 'is-active-roi' : ''}" data-finding-card="${escapeHtml(key)}">
                    <div class="cs-finding-top">
                      <label class="cs-finding-check-label">
                        <input type="checkbox" data-finding-check="${escapeHtml(key)}" ${isChecked ? 'checked' : ''} />
                        <span><span class="tr-mono">${item._origStep}.</span> ${escapeHtml(item.label)}</span>
                      </label>

                      <div class="cs-card-badges" style="align-items:center;">
                        ${item.abcdefTag ? `<span class="tr-badge tr-mono">${escapeHtml(item.abcdefTag)}</span>` : ''}
                        ${statusBadge}
                        <button
                          type="button"
                          class="tr-btn tr-btn-ghost tr-btn-sm"
                          data-highlight-tax="${escapeHtml(key)}"
                          style="min-height:38px;padding:0.25rem 0.6rem;"
                        >
                          ${ICONS.crosshair}
                          <span>Sorot di Foto</span>
                        </button>
                      </div>
                    </div>

                    <div class="cs-finding-body">
                      ${isRevealed ? `
                        ${(ui.scriptDisplayMode === 'visual' || ui.scriptDisplayMode === 'both') ? `
                          <p class="cs-finding-text"><strong>Apa yang Dilihat:</strong> ${escapeHtml(item.findingText)}</p>
                        ` : ''}
                        ${(ui.scriptDisplayMode === 'oral' || ui.scriptDisplayMode === 'both') ? `
                          <p class="cs-finding-oral"><strong>Kalimat Lisan FKUI:</strong> "${escapeHtml(item.verbalScript)}"</p>
                        ` : ''}
                      ` : `
                        <div>
                          <button type="button" class="tr-btn tr-btn-sm" data-reveal-finding="${escapeHtml(key)}">
                            ${ICONS.eye}
                            <span>Ungkap Temuan Struktur Ini</span>
                          </button>
                        </div>
                      `}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `}

          ${renderStepNavFooter(3)}
        </section>
      `;
    }

    if (stepNum === 4) {
      const conds = Array.isArray(caseObj.conditionalHighlights) ? caseObj.conditionalHighlights : [];
      const contrast = getClinicalContrastGuide(caseObj);
      const lockedByBlind = ui.blindMode && !ui.step4RevealedInBlind;

      return `
        <section class="cs-step-card" id="cs-step-4" aria-labelledby="cs-step-title-4">
          <div class="cs-step-card-head">
            <span class="cs-step-kicker">LANGKAH 4 DARI 6 · LAPIS 4 SUB-ITEM KONDISIONAL PATOLOGI</span>
            <${H2} class="cs-step-heading" id="cs-step-title-4">"Jika Melihat X, Wajib Laporkan Y!" &amp; Kontras Diferensial</${H2}>
            <p class="cs-step-desc">
              Pembeda nilai Lulus Biasa dengan Superior di OSCE FKUI adalah kelengkapan menyebutkan sub-atribut wajib begitu mata menemukan lesi spesifik, termasuk tanda pendorong vs penarik.
            </p>
          </div>

          ${lockedByBlind ? `
            <div class="tr-empty-state">
              ${ICONS.eyeOff}
              <p class="tr-empty-title">Sub-Item Kondisional Disembunyikan pada Mode Tebak Dulu</p>
              <p class="tr-empty-desc">
                Karena daftar sub-item kondisional berkaitan langsung dengan lesi utama pada kasus ini, coba tentukan dulu kelainan apa yang Anda lihat pada foto. Anda dapat membuka petunjuk ini kapan saja.
              </p>
              <button type="button" class="tr-btn tr-btn-primary" id="cs-unlock-step4">
                ${ICONS.eye}
                <span>Buka Sub-Item Kondisional &amp; Tabel Pembeda</span>
              </button>
            </div>
          ` : `
            ${conds.length > 0 ? `
              <div class="cs-cond-list">
                ${conds.map((ch) => `
                  <div class="cs-cond-card">
                    <${H3} class="cs-cond-title">${escapeHtml(ch.label)}</${H3}>
                    <p class="cs-cond-val">Temuan pada Kasus Ini: ${escapeHtml(ch.expectedValue)}</p>
                    <p class="cs-cond-why"><strong>Mengapa Wajib Dilaporkan:</strong> ${escapeHtml(ch.whyMandatory)}</p>
                  </div>
                `).join('')}
              </div>
            ` : `
              <div class="cs-script-callout">
                <span class="cs-script-callout-label">KASUS TANPA LESI PATOLOGIS FOKAL: PERTINENT NORMAL VS SUB-ITEM FIKTIF</span>
                <p class="cs-script-callout-text">
                  Pada foto tanpa lesi patologis aktif, Anda cukup mengucapkan pernyataan negatif relevan pada Lapis 3 (misalnya "parenkim bersih, tidak tampak kavitas maupun konsolidasi" atau "korteks tulang kesan intak"). Jangan mengarang sub-atribut Lapis 4 seperti ketebalan dinding kavitas atau arah pergeseran fragmen fraktur, dan waspadai jebakan teknis proyeksi bila foto diambil secara AP Supine!
                </p>
              </div>
            `}

            <${H3} style="margin:0.35rem 0 0;font-size:0.96rem;">${escapeHtml(contrast.heading)}</${H3}>
            <div class="tr-table-scroll">
              <table class="tr-table">
                <thead>
                  <tr>
                    ${contrast.columns.map((col) => `<th scope="col">${escapeHtml(col)}</th>`).join('')}
                  </tr>
                </thead>
                <tbody>
                  ${contrast.rows.map((row) => `
                    <tr>
                      ${row.map((cell, cIdx) => cIdx === 0 ? `<th scope="row">${escapeHtml(cell)}</th>` : `<td>${escapeHtml(cell)}</td>`).join('')}
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          `}

          ${renderStepNavFooter(4)}
        </section>
      `;
    }

    if (stepNum === 5) {
      const zones = getFallbackHiddenZones();
      const checkedZonesCount = ui.checkedZoneIds.size;

      return `
        <section class="cs-step-card" id="cs-step-5" aria-labelledby="cs-step-title-5">
          <div class="cs-step-card-head">
            <span class="cs-step-kicker">LANGKAH 5 DARI 6 · CEK TERAKHIR PENCEGAH SATISFACTION OF SEARCH</span>
            <${H2} class="cs-step-heading" id="cs-step-title-5">Verifikasi 7 Zona Tersembunyi FKUI Sebelum Menutup Laporan</${H2}>
            <p class="cs-step-desc">
              Sesuai panduan latihan OSCE FKUI (hlm. 45), jangan langsung berhenti begitu menemukan satu lesi mencolok. Sapu cepat 7 area tersembunyi berikut selama 10-15 detik agar temuan penyerta atau alat medis tidak terlewat.
            </p>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.5rem;">
            <span style="font-size:0.85rem;color:var(--text-secondary);">
              Status Cek Terakhir: <strong class="tr-mono">${checkedZonesCount} / ${zones.length}</strong> zona telah diverifikasi
            </span>
            <button type="button" class="tr-btn tr-btn-ghost tr-btn-sm" id="cs-check-all-zones">
              ${ICONS.check}
              <span>Centang Semua 7 Zona</span>
            </button>
          </div>

          <div class="cs-zones-grid" id="cs-zones-grid">
            ${zones.map((z) => {
              const checked = ui.checkedZoneIds.has(z.id);
              return `
                <label class="cs-zone-label ${checked ? 'is-checked' : ''}">
                  <input type="checkbox" data-zone-check="${escapeHtml(z.id)}" ${checked ? 'checked' : ''} />
                  <span>
                    <span class="cs-zone-name">${escapeHtml(z.name)}</span>
                    <span class="cs-zone-pitfall">${escapeHtml(z.pitfall)}</span>
                  </span>
                </label>
              `;
            }).join('')}
          </div>

          ${checkedZonesCount === zones.length ? `
            <div class="cs-quiz-feedback is-ok" role="status">
              Seluruh 7 zona tersembunyi telah dipindai. Anda siap merumuskan Kesan Overall dan Diagnosis Banding pada Langkah 6!
            </div>
          ` : ''}

          ${renderStepNavFooter(5)}
        </section>
      `;
    }

    // Step 6: Kesan Overall, Syair Lengkap & Pertanyaan Viva Penguji
    const conc = caseObj.conclusion || {};
    const ddxList = Array.isArray(conc.differentialDiagnoses) ? conc.differentialDiagnoses : [];
    const vivaList = Array.isArray(conc.vivaQuestions) ? conc.vivaQuestions : [];

    return `
      <section class="cs-step-card" id="cs-step-6" aria-labelledby="cs-step-title-6">
        <div class="cs-step-card-head">
          <span class="cs-step-kicker">LANGKAH 6 DARI 6 · 04 KESIMPULAN, SYAIR LENGKAP &amp; VIVA PENGUJI</span>
          <${H2} class="cs-step-heading" id="cs-step-title-6">Kesan Overall Baku FKUI, Syair Final &amp; Tanya Jawab Penguji</${H2}>
          <p class="cs-step-desc">
            Tutup pelaporan dengan format baku penguji FKUI: sebutkan gambaran radiopatologis utama + lokasi/sisi anatomis + suspek diagnosis utama + diagnosis banding relevan + saran tindakan.
          </p>
        </div>

        ${ui.blindMode ? `
          <div class="cs-quiz-box">
            <div class="tr-field">
              <label class="tr-label" for="cs-blind-draft-input">
                Rumuskan Kesan Radiologis &amp; Diagnosis Banding Anda Terlebih Dahulu (Opsional sebelum membuka kunci):
              </label>
              <textarea
                id="cs-blind-draft-input"
                class="tr-textarea"
                placeholder="Contoh: Kesan gambaran perselubungan homogen di hemitoraks kanan bawah dengan meniscus sign, mengarah ke Efusi Pleura Dextra..."
              >${escapeHtml(ui.blindImpressionDraft)}</textarea>
            </div>
            <div>
              <button type="button" class="tr-btn tr-btn-primary" id="cs-unlock-final-answer">
                ${ICONS.eye}
                <span>Buka Kunci Diagnosis, Sorotan ROI &amp; Syair Lengkap</span>
              </button>
            </div>
          </div>
        ` : `
          ${ui.blindImpressionDraft.trim() ? `
            <div class="cs-req-item">
              <span class="cs-req-num">RUMUSAN KESAN MANDIRI ANDA SEBELUMNYA</span>
              <p class="cs-req-val">${escapeHtml(ui.blindImpressionDraft)}</p>
            </div>
          ` : ''}

          ${(caseObj.isEmergency || conc.immediateAction) ? `
            <div class="cs-emergency-alert" role="${caseObj.isEmergency ? 'alert' : 'status'}">
              ${ICONS.alert}
              <div>
                <p class="cs-emergency-title">
                  ${caseObj.isEmergency ? 'Tindakan Kegawatdaruratan Medis / Bedah Segera (Red Flag OSCE!)' : 'Rekomendasi Tindak Lanjut Klinis'}
                </p>
                <p class="cs-emergency-text">${escapeHtml(conc.immediateAction || 'Segera stabilisasi klinis sesuai protokol kegawatdaruratan.')}</p>
              </div>
            </div>
          ` : ''}

          <div class="cs-script-callout">
            <span class="cs-script-callout-label">DIAGNOSIS UTAMA &amp; RUMUSAN KESAN BAKU FKUI</span>
            <p class="cs-script-callout-text" style="font-weight:700;margin-bottom:0.4rem;">
              Diagnosis Utama: ${escapeHtml(conc.primaryDiagnosis || caseObj.title)}
            </p>
            <p class="cs-script-callout-text">"${escapeHtml(conc.fkuiImpression || '')}"</p>
          </div>

          <div class="cs-req-grid">
            <div class="cs-req-item">
              <span class="cs-req-num">DIAGNOSIS BANDING (DDx) RADIOLOGIS</span>
              ${ddxList.length > 0 ? `
                <ul style="margin:0.35rem 0 0;padding-left:1.15rem;font-size:0.88rem;line-height:1.5;color:var(--text-primary);">
                  ${ddxList.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}
                </ul>
              ` : `<p class="cs-req-val">Tidak diperlukan diagnosis banding patologis (gambaran dalam batas normal).</p>`}
            </div>
            <div class="cs-req-item">
              <span class="cs-req-num">CATATAN KETERBATASAN TEKNIS &amp; RUJUKAN FKUI</span>
              <p class="cs-req-val">${escapeHtml(conc.technicalLimitationNote || 'Foto adekuat tanpa keterbatasan teknis yang mengganggu kesimpulan utama.')}</p>
              ${caseObj.fkuiReferenceMatch ? `<p class="cs-req-val" style="margin-top:0.35rem;font-size:0.8rem;color:var(--text-secondary);">Rujukan: ${escapeHtml(caseObj.fkuiReferenceMatch)}</p>` : ''}
            </div>
          </div>

          <div class="cs-oral-full-box">
            <div class="cs-oral-full-head">
              <${H3} style="margin:0;font-size:0.96rem;">Syair Final Lengkap Siap Ucap ( Pembuka hingga Penutup )</${H3}>
              <button type="button" class="tr-btn tr-btn-sm" id="cs-copy-oral-script">
                ${ui.copiedScriptToast ? ICONS.check : ICONS.copy}
                <span>${ui.copiedScriptToast ? 'Tersalin ke Papan Klip' : 'Salin Syair Lengkap'}</span>
              </button>
            </div>
            <p class="cs-oral-full-text">${escapeHtml(conc.fullOralScript || '')}</p>
          </div>

          ${vivaList.length > 0 ? `
            <div style="display:flex;flex-direction:column;gap:0.55rem;">
              <${H3} style="margin:0;font-size:0.96rem;">Pertanyaan Viva Voce Penguji OSCE (Tebak Dulu, Klik untuk Kunci Jawaban)</${H3}>
              <div class="cs-viva-list">
                ${vivaList.map((vq, vIdx) => {
                  const isOpen = ui.openVivaIndices.has(vIdx);
                  return `
                    <div class="cs-viva-item">
                      <button
                        type="button"
                        class="cs-viva-trigger"
                        data-viva-toggle="${vIdx}"
                        aria-expanded="${isOpen}"
                      >
                        <span>Pertanyaan ${vIdx + 1}: ${escapeHtml(vq.question)}</span>
                        ${ICONS.chevronDown}
                      </button>
                      ${isOpen ? `
                        <div class="cs-viva-answer">
                          <strong>Kunci Jawaban Penguji:</strong> ${escapeHtml(vq.expectedAnswer)}
                        </div>
                      ` : ''}
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}

          <div style="display:flex;flex-wrap:wrap;gap:0.6rem;padding-top:0.5rem;">
            <button type="button" class="tr-btn ${studied ? 'tr-btn-toggle' : 'tr-btn-primary'}" id="cs-mark-studied" aria-pressed="${studied}">
              ${ICONS.check}
              <span>${studied ? 'Sudah Ditandai Selesai Dipelajari' : 'Tandai Selesai Dipelajari'}</span>
            </button>
            <button type="button" class="tr-btn" id="cs-jump-triage-case">
              ${ICONS.layers}
              <span>Latih Triage Item Kasus Ini</span>
            </button>
            <button type="button" class="tr-btn" id="cs-jump-osce-case">
              ${ICONS.clock}
              <span>Simulasi OSCE Kasus Ini</span>
            </button>
          </div>
        `}

        ${renderStepNavFooter(6)}
      </section>
    `;
  }

  function bindGuidedEvents(activeCase, prevCase, nextCase) {
    const btnBack = containerEl.querySelector('#cs-back-catalog');
    if (btnBack) {
      btnBack.addEventListener('click', () => {
        ui.activeCaseId = null;
        render();
      });
    }

    const btnPrev = containerEl.querySelector('#cs-prev-case');
    if (btnPrev && prevCase) {
      btnPrev.addEventListener('click', () => {
        initCaseSession(prevCase.id, ui.blindMode);
        render();
      });
    }

    const btnNext = containerEl.querySelector('#cs-next-case');
    if (btnNext && nextCase) {
      btnNext.addEventListener('click', () => {
        initCaseSession(nextCase.id, ui.blindMode);
        render();
      });
    }

    const switcher = containerEl.querySelector('#cs-case-switcher');
    if (switcher) {
      switcher.addEventListener('change', (e) => {
        const nextId = e.target.value;
        if (nextId && getCaseById(nextId)) {
          initCaseSession(nextId, ui.blindMode);
          render();
        }
      });
    }

    const btnBlind = containerEl.querySelector('#cs-mode-blind');
    const btnOpen = containerEl.querySelector('#cs-mode-open');
    if (btnBlind) {
      btnBlind.addEventListener('click', () => {
        if (!ui.blindMode) {
          ui.blindMode = true;
          ui.step4RevealedInBlind = false;
          if (pacsController) pacsController.setBlindMode(true);
          render();
        }
      });
    }
    if (btnOpen) {
      btnOpen.addEventListener('click', () => {
        if (ui.blindMode) {
          ui.blindMode = false;
          ui.adequacyRevealed = true;
          if (pacsController) {
            pacsController.setBlindMode(false);
            pacsController.toggleRois(true);
          }
          render();
        }
      });
    }

    const btnBookmark = containerEl.querySelector('#cs-wb-bookmark');
    if (btnBookmark) {
      btnBookmark.addEventListener('click', () => {
        toggleBookmark(activeCase.id);
        render();
      });
    }

    const btnDismissRoi = containerEl.querySelector('#cs-dismiss-roi-banner');
    if (btnDismissRoi) {
      btnDismissRoi.addEventListener('click', () => {
        ui.activeRoiBanner = null;
        render();
      });
    }

    const btnToggleAllSteps = containerEl.querySelector('#cs-toggle-all-steps');
    if (btnToggleAllSteps) {
      btnToggleAllSteps.addEventListener('click', () => {
        ui.showAllSteps = !ui.showAllSteps;
        render();
      });
    }

    containerEl.querySelectorAll('[data-step-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const stepNum = Number(btn.dataset.stepJump);
        ui.activeStep = stepNum;
        if (ui.showAllSteps) {
          containerEl.querySelector(`#cs-step-${stepNum}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          render();
        }
      });
    });

    containerEl.querySelectorAll('[data-step-move]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.activeStep = Number(btn.dataset.stepMove);
        render();
        containerEl.querySelector('#cs-work-pane')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    containerEl.querySelectorAll('[data-step-next]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const doneStep = Number(btn.dataset.completeStep);
        if (doneStep) ui.completedSteps.add(doneStep);
        ui.activeStep = Number(btn.dataset.stepNext);
        render();
        containerEl.querySelector('#cs-work-pane')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Step 2 quiz bindings
    containerEl.querySelectorAll('input[name="cs-adeq-q1"]').forEach((r) => {
      r.addEventListener('change', (e) => {
        ui.quizAns1 = e.target.value;
      });
    });
    containerEl.querySelectorAll('input[name="cs-adeq-q2"]').forEach((r) => {
      r.addEventListener('change', (e) => {
        ui.quizAns2 = e.target.value;
      });
    });

    const btnCheckQuiz = containerEl.querySelector('#cs-check-adeq-quiz');
    if (btnCheckQuiz) {
      btnCheckQuiz.addEventListener('click', () => {
        ui.quizChecked = true;
        ui.adequacyRevealed = true;
        ui.completedSteps.add(2);
        render();
      });
    }

    const btnRevealAdeq = containerEl.querySelector('#cs-reveal-adeq-direct');
    if (btnRevealAdeq) {
      btnRevealAdeq.addEventListener('click', () => {
        ui.adequacyRevealed = true;
        render();
      });
    }

    const btnCtrRef = containerEl.querySelector('#cs-trigger-ctr-ref');
    if (btnCtrRef) {
      btnCtrRef.addEventListener('click', () => {
        if (pacsController && typeof pacsController.toggleCtrReference === 'function') {
          pacsController.toggleCtrReference(true);
        }
        containerEl.querySelector('#cs-viewer-pane')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }

    // Step 3 systematic checklist bindings
    containerEl.querySelectorAll('[data-script-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.scriptDisplayMode = btn.dataset.scriptMode;
        render();
      });
    });

    const btnFilterAbn = containerEl.querySelector('#cs-filter-abnormal');
    if (btnFilterAbn) {
      btnFilterAbn.addEventListener('click', () => {
        ui.abnormalOnlyFilter = !ui.abnormalOnlyFilter;
        render();
      });
    }

    const btnResetAbn = containerEl.querySelector('#cs-reset-abnormal-filter');
    if (btnResetAbn) {
      btnResetAbn.addEventListener('click', () => {
        ui.abnormalOnlyFilter = false;
        render();
      });
    }

    const btnThoraxOrder = containerEl.querySelector('#cs-toggle-thorax-order');
    if (btnThoraxOrder) {
      btnThoraxOrder.addEventListener('click', () => {
        ui.thoraxOrderMode = ui.thoraxOrderMode === 'fkui' ? 'abcdef' : 'fkui';
        render();
      });
    }

    const btnCheckAllFindings = containerEl.querySelector('#cs-check-all-findings');
    if (btnCheckAllFindings) {
      btnCheckAllFindings.addEventListener('click', () => {
        const list = Array.isArray(activeCase.systematicFindings) ? activeCase.systematicFindings : [];
        list.forEach((f) => ui.checkedFindingIds.add(f.taxonomyId || f.label));
        ui.completedSteps.add(3);
        render();
      });
    }

    containerEl.querySelectorAll('input[data-finding-check]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const key = cb.dataset.findingCheck;
        if (cb.checked) {
          ui.checkedFindingIds.add(key);
        } else {
          ui.checkedFindingIds.delete(key);
        }
        const total = (activeCase.systematicFindings || []).length;
        if (total > 0 && ui.checkedFindingIds.size >= total) {
          ui.completedSteps.add(3);
        }
        render();
      });
    });

    containerEl.querySelectorAll('button[data-highlight-tax]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const taxId = btn.dataset.highlightTax;
        ui.activeHighlightedTaxonomy = taxId;
        if (pacsController) {
          if (!ui.blindMode && typeof pacsController.toggleRois === 'function') {
            pacsController.toggleRois(true);
          }
          if (typeof pacsController.highlightByTaxonomy === 'function') {
            pacsController.highlightByTaxonomy(taxId);
          }
        }
        render();
      });
    });

    containerEl.querySelectorAll('button[data-reveal-finding]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.revealedBlindFindingIds.add(btn.dataset.revealFinding);
        render();
      });
    });

    // Step 4 unlock in blind mode
    const btnUnlockStep4 = containerEl.querySelector('#cs-unlock-step4');
    if (btnUnlockStep4) {
      btnUnlockStep4.addEventListener('click', () => {
        ui.step4RevealedInBlind = true;
        ui.completedSteps.add(4);
        render();
      });
    }

    // Step 5 7 hidden zones bindings
    const zones = getFallbackHiddenZones();
    containerEl.querySelectorAll('input[data-zone-check]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const zId = cb.dataset.zoneCheck;
        if (cb.checked) {
          ui.checkedZoneIds.add(zId);
        } else {
          ui.checkedZoneIds.delete(zId);
        }
        if (ui.checkedZoneIds.size >= zones.length) {
          ui.completedSteps.add(5);
        }
        render();
      });
    });

    const btnCheckAllZones = containerEl.querySelector('#cs-check-all-zones');
    if (btnCheckAllZones) {
      btnCheckAllZones.addEventListener('click', () => {
        zones.forEach((z) => ui.checkedZoneIds.add(z.id));
        ui.completedSteps.add(5);
        render();
      });
    }

    // Step 6 blind unlock, copy script, viva accordion, studied & jump actions
    const draftTextarea = containerEl.querySelector('#cs-blind-draft-input');
    if (draftTextarea) {
      draftTextarea.addEventListener('input', (e) => {
        ui.blindImpressionDraft = e.target.value;
      });
    }

    const btnUnlockFinal = containerEl.querySelector('#cs-unlock-final-answer');
    if (btnUnlockFinal) {
      btnUnlockFinal.addEventListener('click', () => {
        ui.blindMode = false;
        ui.adequacyRevealed = true;
        ui.completedSteps.add(6);
        if (pacsController) {
          pacsController.setBlindMode(false);
          pacsController.toggleRois(true);
        }
        render();
      });
    }

    const btnCopyScript = containerEl.querySelector('#cs-copy-oral-script');
    if (btnCopyScript) {
      btnCopyScript.addEventListener('click', async () => {
        const scriptText = activeCase.conclusion?.fullOralScript || '';
        if (!scriptText) return;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(scriptText);
          } else {
            const ta = document.createElement('textarea');
            ta.value = scriptText;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
          }
          ui.copiedScriptToast = true;
          render();
          if (copyTimerId) clearTimeout(copyTimerId);
          copyTimerId = setTimeout(() => {
            ui.copiedScriptToast = false;
            render();
          }, 2200);
        } catch (_err) {
          // Clipboard permission denied fallback ignored gracefully
        }
      });
    }

    containerEl.querySelectorAll('button[data-viva-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.vivaToggle);
        if (ui.openVivaIndices.has(idx)) {
          ui.openVivaIndices.delete(idx);
        } else {
          ui.openVivaIndices.add(idx);
        }
        render();
      });
    });

    const btnMarkStudied = containerEl.querySelector('#cs-mark-studied');
    if (btnMarkStudied) {
      btnMarkStudied.addEventListener('click', () => {
        markCaseStudied(activeCase.id);
        ui.completedSteps.add(6);
        render();
      });
    }

    const btnJumpTriage = containerEl.querySelector('#cs-jump-triage-case');
    if (btnJumpTriage) {
      btnJumpTriage.addEventListener('click', () => {
        if (typeof navigate === 'function') navigate('triage', { caseId: activeCase.id });
      });
    }

    const btnJumpOsce = containerEl.querySelector('#cs-jump-osce-case');
    if (btnJumpOsce) {
      btnJumpOsce.addEventListener('click', () => {
        if (typeof navigate === 'function') navigate('simulasi', { caseId: activeCase.id });
      });
    }
  }

  // ---------- Master Render & State Subscription ----------

  function render() {
    const appState = getState ? getState() : {};
    if (ui.activeCaseId) {
      renderGuidedReaderMode(appState);
    } else {
      renderCatalogMode(appState);
    }
  }

  const unsubscribe = typeof onStateChange === 'function'
    ? onStateChange(() => {
        // Re-sync badges/counters without losing active PACS state
        render();
      })
    : null;

  render();

  return {
    destroy() {
      if (copyTimerId) clearTimeout(copyTimerId);
      if (typeof unsubscribe === 'function') unsubscribe();
      destroyPacs();
      containerEl.innerHTML = '';
    }
  };
}
