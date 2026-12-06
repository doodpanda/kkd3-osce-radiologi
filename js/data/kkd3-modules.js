/**
 * Daftar Resmi 12 Modul Keterampilan Klinik Dasar 3 (KKD 3) FKUI
 * Sumber: Notulensi Penyamaan Persepsi OSCE KKD 3 FKUI & 12 Direktori Modul Referensi S1 Pendidikan Dokter FKUI.
 * Catatan kejujuran data (DESIGN.md): Hanya modul Pemeriksaan Radiologi yang aktif pada simulator ini;
 * 11 modul keterampilan fisik/prosedural lainnya ditampilkan jujur dengan status 'coming_soon' ("Segera Hadir").
 */

export const KKD3_MODULES = [
  {
    id: 'kkd3-01-radiologi',
    number: 1,
    title: 'Pemeriksaan Radiologi (Toraks & Tulang)',
    shortTitle: 'Radiologi Toraks & Tulang',
    track: 'Station Interpretasi & Pelaporan Radiologi',
    status: 'active',
    statusLabel: 'Aktif di Simulator',
    hasRadiology: true,
    rubricPageRange: 'Hlm. 40-47',
    referenceDocs: [
      'penyamaan_persepsi_osce.pdf (hlm. 40-47)',
      'Diskusi KKD Radiologi kelas reguler 11 November 2025.pdf',
      'Notes Kuliah & Kasus Proyektor KKD Radiologi.pdf'
    ],
    summary: 'Evaluasi indikasi/kontraindikasi sinar-X, kelengkapan 6 komponen surat permintaan radiologi, pemasangan film di iluminator sesuai marker R/L, kelayakan teknis PIRA/PRIMA atau Rule of Twos, pembacaan sistematis Foto Polos Toraks (11 poin Syair Final) dan Foto Polos Tulang/Sendi (5+1 poin), serta perumusan Kesan Overall dan diagnosis banding.',
    checklistHighlights: [
      'Verifikasi 6 komponen wajib surat permintaan radiologi & skrining kehamilan',
      'Pemasangan foto di lightbox sesuai marker R/L & pengucapan kalimat pembuka baku',
      'Penilaian kelayakan baca PIRA/PRIMA (validitas CTR khusus PA erect) & Rule of Twos',
      'Pembacaan sistematis berurutan kanan-kiri serta deskripsi lesi kondisional & Kesan Overall'
    ]
  },
  {
    id: 'kkd3-02-pf-kardiovaskular',
    number: 2,
    title: 'PF Kardiovaskular / Prekordial & Bunyi Jantung',
    shortTitle: 'PF Kardiovaskular',
    track: 'Track A - Station 5 (Station PF Kardiovaskular)',
    status: 'coming_soon',
    statusLabel: 'Segera Hadir',
    hasRadiology: false,
    rubricPageRange: 'Hlm. 1-6 & Hlm. 23-26',
    referenceDocs: [
      'PF Prekordial.pdf',
      'PE precordial.pdf',
      'PE Cardiovascular.pdf'
    ],
    summary: 'Pemeriksaan fisik jantung terstruktur meliputi penilaian JVP, pulsasi iktus kordis, palpasi thrill/heaving/lifting, perkusi batas jantung kanan-kiri-pinggang jantung, serta auskultasi S1/S2 dan bising jantung pada 4 katup menggunakan manekin akustik Nasco.',
    checklistHighlights: [
      'Pengukuran tekanan vena jugularis (JVP) pada posisi 30-45 derajat',
      'Inspeksi dan palpasi iktus kordis (lokasi sela iga, diameter, kuat angkat, thrill)',
      'Perkusi batas jantung kanan, batas kiri, dan pinggang jantung',
      'Auskultasi sistematis katup aorta, pulmonal, trikuspid, dan mitral (membran & sungkup)'
    ]
  },
  {
    id: 'kkd3-03-ekg',
    number: 3,
    title: 'Pemeriksaan EKG (Pemasangan Sadapan 12 Lead)',
    shortTitle: 'Pemasangan EKG',
    track: 'Track B - Station 3 (Station Pemeriksaan EKG)',
    status: 'coming_soon',
    statusLabel: 'Segera Hadir',
    hasRadiology: false,
    rubricPageRange: 'Hlm. 7-9',
    referenceDocs: [
      'EKG checklist.pdf'
    ],
    summary: 'Prosedur persiapan pasien, pembebasan artefak logam, asepsis kulit, pemasangan 4 elektroda ekstremitas dan 6 elektroda prekordial (V1-V6) pada titik anatomis sela iga yang presisi, kalibrasi kecepatan 25 mm/dtk & voltase 10 mm/mV, serta perekaman sadapan 12 lead.',
    checklistHighlights: [
      'Informed consent, pelepasan benda logam di tubuh pasien, dan privasi pasien',
      'Pemasangan sadapan ekstremitas (RA, LA, RL, LL) sesuai kode warna standar',
      'Penempatan presisi sadapan prekordial V1-V6 mulai dari sela iga IV parasternal',
      'Kalibrasi 1 mV, kecepatan kertas 25 mm/detik, cek artefak, dan pelabelan identitas'
    ]
  },
  {
    id: 'kkd3-04-colok-dubur',
    number: 4,
    title: 'Pemeriksaan Colok Dubur (Rectal Toucher)',
    shortTitle: 'Colok Dubur (RT)',
    track: 'Track A - Station 2 (Station Pemeriksaan Colok Dubur)',
    status: 'coming_soon',
    statusLabel: 'Segera Hadir',
    hasRadiology: false,
    rubricPageRange: 'Hlm. 10-13',
    referenceDocs: [
      'Tilik Colok Dubur.pdf',
      'Kuliah Pengantar Colok Dubur.pdf'
    ],
    summary: 'Pemeriksaan anorektal dan prostat pada posisi litotomi atau left lateral decubitus meliputi inspeksi perianal, penilaian tonus sfingter ani, mukosa ampula rekti, evaluasi pole/sulkus/konsistensi prostat, nyeri tekan arah jam, serta pengamatan sarung tangan (feses, darah, lendir).',
    checklistHighlights: [
      'Penjelasan prosedur empatik, informed consent, dan pengaturan posisi pasien',
      'Inspeksi regio perianal terhadap hemoroid eksterna, fisura, fistula, atau massa',
      'Palpasi tonus sfingter ani, mukosa ampula rekti, dan karakter kelenjar prostat',
      'Evaluasi sisa feses, lendir, dan darah pada sarung tangan pasca pemeriksaan'
    ]
  },
  {
    id: 'kkd3-05-pemasangan-ngt',
    number: 5,
    title: 'Pemasangan Pipa Nasogastrik (NGT)',
    shortTitle: 'Pemasangan NGT',
    track: 'Track A - Station 4 (Station Pemasangan NGT)',
    status: 'coming_soon',
    statusLabel: 'Segera Hadir',
    hasRadiology: false,
    rubricPageRange: 'Hlm. 14-16',
    referenceDocs: [
      'NGT_2021.pdf'
    ],
    summary: 'Pemasangan selang nasogastrik untuk dekompresi lambung atau nutrisi enteral: pengukuran panjang NEX (Nose-Earlobe-Xiphoid), lubrikasi, insersi mengikuti dasar kavum nasi sambil meminta pasien menelan, verifikasi posisi intragastrik (auskultasi epigastrium & aspirasi cairan lambung), dan fiksasi.',
    checklistHighlights: [
      'Pengukuran kedalaman insersi NGT dari puncak hidung ke lobus telinga hingga prosesus xifoideus',
      'Pemeriksaan patensi lubang hidung dan posisi kepala fleksi saat melewati nasofaring',
      'Verifikasi posisi ujung NGT dengan aspirasi cairan lambung/pH dan tes insuflasi udara epigastrium',
      'Fiksasi aman di hidung tanpa menekan ala nasi serta pencatatan kedalaman selang'
    ]
  },
  {
    id: 'kkd3-06-pemasangan-kateter',
    number: 6,
    title: 'Pemasangan Kateter Uretra Menetap (Foley)',
    shortTitle: 'Kateterisasi Uretra',
    track: 'Track B - Station 5 (Station Pemasangan Kateter)',
    status: 'coming_soon',
    statusLabel: 'Segera Hadir',
    hasRadiology: false,
    rubricPageRange: 'Hlm. 17-19',
    referenceDocs: [
      'Pemasangan Kateter.pdf'
    ],
    summary: 'Tindakan kateterisasi kandung kemih dengan prinsip sterilitas ketat: asepsis meatus uretra eksterna, instilasi jeli anestesi-lubrikan intrauretra, insersi kateter Foley hingga urin mengalir dan percabangan Y mencapai meatus pada laki-laki, pengembangan balon dengan aquabides steril, serta fiksasi.',
    checklistHighlights: [
      'Prinsip cuci tangan dan pemakaian sarung tangan steril tanpa pelanggaran asepsis',
      'Asepsis glans penis/vulva dan instilasi jeli lidokain steril intrauretra',
      'Insersi kateter hingga urin keluar dilanjutkan dorongan aman sebelum mengembangkan balon',
      'Pengembangan balon dengan aquabides steril (bukan NaCl), penarikan lembut, dan fiksasi paha/inguinal'
    ]
  },
  {
    id: 'kkd3-07-intubasi-masker',
    number: 7,
    title: 'Intubasi Endotrakeal & Ventilasi Bag-Valve-Mask',
    shortTitle: 'Intubasi & BVM',
    track: 'Track B - Station 4 (Station Intubasi)',
    status: 'coming_soon',
    statusLabel: 'Segera Hadir',
    hasRadiology: false,
    rubricPageRange: 'Hlm. 20-22',
    referenceDocs: [
      'intubasi masker.pdf'
    ],
    summary: 'Manajemen jalan napas lanjut meliputi pengecekan alat STATICS, pembukaan jalan napas (head-tilt chin-lift / jaw thrust), preoksigenasi dengan teknik C-E clamp BVM, laringoskopi direk tangan kiri tanpa mengungkit gigi seri atas, insersi ETT melewati plika vokalis, dan auskultasi 5 titik.',
    checklistHighlights: [
      'Persiapan lengkap instrumen STATICS dan tes kebocoran cuff ETT',
      'Preoksigenasi adekuat menggunakan ventilasi Bag-Valve-Mask pegangan C-E',
      'Laringoskopi tangan kiri di valekula dengan angkatan anterokranial tanpa bertumpu pada gigi',
      'Konfirmasi posisi ETT melalui auskultasi epigastrium lalu apeks-basal paru bilateral & fiksasi'
    ]
  },
  {
    id: 'kkd3-08-pungsi-arteri-agd',
    number: 8,
    title: 'Pungsi Arteri Radialis & Pengambilan Sampel AGD',
    shortTitle: 'Pungsi Arteri & AGD',
    track: 'Track A - Station 3 (Station Pungsi Arteri dan AGD)',
    status: 'coming_soon',
    statusLabel: 'Segera Hadir',
    hasRadiology: false,
    rubricPageRange: 'Hlm. 27-28',
    referenceDocs: [
      'pungsi arteri dan agd.pdf'
    ],
    summary: 'Pengambilan darah arteri untuk Analisis Gas Darah (AGD) diawali Modified Allen Test untuk memastikan aliran kolateral arteri ulnaris, pembilasan spuit dengan heparin, pungsi arteri radialis sudut 30-45 derajat, pembuangan gelembung udara, penutupan kedap udara, dan penekanan 5-10 menit.',
    checklistHighlights: [
      'Pelaksanaan Modified Allen Test sebelum pungsi arteri radialis',
      'Persiapan spuit AGD berheparin dan tindakan asepsis area pergelangan tangan',
      'Penusukan sudut 30-45 derajat menghadap arah aliran darah hingga darah arteri naik spontan',
      'Kompresi langsung lokasi pungsi minimal 5 menit, pengeluaran gelembung udara, dan penyimpanan dingin'
    ]
  },
  {
    id: 'kkd3-09-basic-surgical-skills',
    number: 9,
    title: 'Basic Surgical Skills (Asepsis, Anestesi Lokal & Jahit Luka)',
    shortTitle: 'Basic Surgical Skills (BSS)',
    track: 'Track B - Station 1 (Station Basic Surgical Skills)',
    status: 'coming_soon',
    statusLabel: 'Segera Hadir',
    hasRadiology: false,
    rubricPageRange: 'Hlm. 29-33',
    referenceDocs: [
      'BSS.pdf'
    ],
    summary: 'Keterampilan bedah dasar penanganan luka robek bersih meliputi pemakaian instrumen bedah minor secara ergonomis, tindakan asepsis-antisepsis sentrifugal, infiltrasi anestesi lokal lidokain dengan aspirasi lebih dulu, pencucian luka, penjahitan terputus sederhana (simple interrupted suture), dan pembalutan.',
    checklistHighlights: [
      'Tindakan asepsis melingkar dari dalam ke luar, pemasangan duk bolong steril, dan infiltrasi anestesi dengan aspirasi',
      'Irigasi/debridemen luka dan penguasaan instrumen needle holder serta pinset anatomis/sirurgis',
      'Penjahitan simple interrupted suture dengan jarak tepi luka simetris dan eversi tepi kulit',
      'Simpul instrumen surgeon knot minimal 3 ikatan diletakkan di tepi luka & edukasi kontrol angkat jahitan'
    ]
  },
  {
    id: 'kkd3-10-pf-gastrointestinal',
    number: 10,
    title: 'Pemeriksaan Fisik Gastrointestinal (Abdomen)',
    shortTitle: 'PF Abdomen / Gastro',
    track: 'Track A - Station 1 (Station PF Gastrointestinal)',
    status: 'coming_soon',
    statusLabel: 'Segera Hadir',
    hasRadiology: false,
    rubricPageRange: 'Hlm. 34-37',
    referenceDocs: [
      'PF Gastro.pdf'
    ],
    summary: 'Pemeriksaan fisik abdomen berurutan: inspeksi kontur/venektasi/skar, auskultasi bising usus & bruit arteri sebelum perkusi-palpasi, perkusi seluruh kuadran, batas pekak hepar & ruang Traube, pemeriksaan shifting dullness asites, palpasi superfisial-dalam, hepar, limpa (garis Schuffner), dan tanda apendisitis.',
    checklistHighlights: [
      'Urutan baku abdomen: Inspeksi -> Auskultasi -> Perkusi -> Palpasi (agar tidak mengubah frekuensi bising usus)',
      'Perkusi batas paru-hepar, liver span, ruang Traube, dan manuver shifting dullness / undulasi',
      'Palpasi superfisial & dalam 9 regio, palpasi bimanual hepar, serta palpasi limpa sepanjang garis Schuffner',
      'Pemeriksaan khusus nyeri tekan/lepas McBurney, Rovsing sign, Psoas sign, Obturator sign, dan Murphy sign'
    ]
  },
  {
    id: 'kkd3-11-pf-uronefrologi',
    number: 11,
    title: 'Pemeriksaan Fisik Uronefrologi',
    shortTitle: 'PF Uronefrologi',
    track: 'Track B - Station 2 (Station PF Uronefrologi)',
    status: 'coming_soon',
    statusLabel: 'Segera Hadir',
    hasRadiology: false,
    rubricPageRange: 'Hlm. 38-39',
    referenceDocs: [
      'PF Uronefro.pdf'
    ],
    summary: 'Pemeriksaan fisik sistem ginjal dan saluran kemih meliputi penilaian tanda kelebihan cairan (edema palpebra/pretibial), palpasi bimanual balotemen ginjal kanan dan kiri, pemeriksaan nyeri ketok sudut kostovertebra (CVA) pada posisi duduk, serta inspeksi-palpasi-perkusi kandung kemih suprasimfisis.',
    checklistHighlights: [
      'Pemeriksaan tanda klinis umum sindrom nefritik/nefrotik/uremia (konjungtiva pucat, edema tungkai)',
      'Palpasi bimanual balotemen ginjal kanan dan kiri saat inspirasi dalam',
      'Pemeriksaan nyeri ketok sudut kostovertebra (costovertebral angle tenderness) kanan dan kiri',
      'Inspeksi, palpasi, dan perkusi regio suprasimfisis untuk menilai distensi vesika urinaria'
    ]
  },
  {
    id: 'kkd3-12-penulisan-resep',
    number: 12,
    title: 'Penulisan Resep Rasional',
    shortTitle: 'Penulisan Resep',
    track: 'Modul Tertulis & Post-Test Kurikulum 2024',
    status: 'coming_soon',
    statusLabel: 'Segera Hadir',
    hasRadiology: false,
    rubricPageRange: 'Panduan Tutorial & Post-Test',
    referenceDocs: [
      'Panduan Tutorial Penulisan Resep.pdf',
      'Kasus KKD Penulisan Resep.pdf'
    ],
    summary: 'Penyusunan resep obat rasional berpedoman 6 langkah P-drug WHO dan kelengkapan kaidah farmakoterapi FKUI: inscriptio (identitas dokter, SIP, tempat & tanggal), invocatio (R/), praescriptio/ordinatio (nama generik, bentuk sediaan, dosis, jumlah), signatura (aturan pakai jelas), subscriptio (paraf), dan pro (identitas, usia, BB pasien).',
    checklistHighlights: [
      'Kelengkapan Inscriptio (nama dokter, alamat, SIP, tanggal) dan Pro (nama pasien, usia, berat badan anak)',
      'Pemilihan obat rasional sesuai indikasi, bentuk sediaan, kekuatan dosis, dan perhitungan jumlah obat',
      'Penulisan Signatura Latin baku yang jelas waktu minum, takaran, dan instruksi khusus (a.c./p.c./p.r.n.)',
      'Penutupan garis tiap R/ beserta paraf/tanda tangan dokter dan edukasi kepatuhan minum obat'
    ]
  }
];
