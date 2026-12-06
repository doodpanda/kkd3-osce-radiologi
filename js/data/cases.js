/**
 * Bank Kasus Terkompilasi & Ternormalisasi - Iluminator KKD 3 (26 Kasus Radiologi OSCE FKUI)
 * Mencakup:
 * - 16 Kasus Toraks Inti FKUI (cxr-01..cxr-14, multi-15..multi-16; isEnrichment: false)
 *   termasuk foto pembanding AP Supine ICU pada cxr-10 (cxr-10b-efusi-ap-supine.jpg)
 * - 7 Kasus Tulang & Sendi / Muskuloskeletal Inti FKUI (multi-20..multi-26; isEnrichment: false)
 * - 3 Kasus Pengayaan Lintas-Organ Abdomen & Urologi (multi-17..multi-19; isEnrichment: true)
 */

export const CASES = [
  {
    "id": "cxr-01",
    "number": 1,
    "title": "Foto Toraks PA Normal Dewasa",
    "blindTitle": "Kasus #01: Foto Polos Toraks - Evaluasi Nyeri Dada Ringan Pasca Benturan",
    "subtitle": "Kontrol Pembanding Dasar Syair Final FKUI: Proyeksi PA Erect Adekuat, CTR <= 50%, dan Seluruh 11 Struktur Normal",
    "organCategory": "toraks",
    "modality": "Foto Polos Toraks",
    "projection": "PA Erect",
    "isEnrichment": false,
    "isEmergency": false,
    "difficulty": "mudah",
    "fkuiReferenceMatch": "Kontrol pembanding dasar Syair Final Foto Polos Toraks FKUI (Penyamaan Persepsi hlm. 45-46)",
    "image": {
      "localPath": "assets/cases/cxr-01-normal-pa.jpg",
      "filename": "cxr-01-normal-pa.jpg",
      "width": 1267,
      "height": 1450,
      "markerText": "Dx (Dextra/kanan pasien di kiri atas layar) dan Sin (Sinistra/kiri pasien di kanan atas layar)",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:Normal posteroanterior (PA) chest radiograph (X-ray).jpg",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ANormal_posteroanterior_%28PA%29_chest_radiograph_%28X-ray%29.jpg",
        "author": "Mikael Häggström",
        "license": "CC0",
        "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
      }
    },
    "vignette": {
      "patientName": "Nn. Nadia Putri Maharani",
      "age": 21,
      "sex": "Perempuan",
      "dob": "14-05-2004",
      "mrn": "RM-2025-10481",
      "examDate": "12-11-2025",
      "addressPhone": "Jl. Salemba Tengah No. 18, Jakarta Pusat / 0812-8834-1902",
      "referringDoctor": "dr. Pratama Adi, Sp.KP (0811-9021-331)",
      "chiefComplaint": "Medical check-up pra-kepaniteraan klinik serta evaluasi pasca benturan ringan dinding dada kiri saat olahraga 2 hari lalu tanpa sesak.",
      "historyBrief": "Tidak ada batuk, demam, maupun sesak napas. Nyeri tekan lokal ringan dinding dada mereda dengan istirahat. Pasien menyangkal kemungkinan hamil (HPHT 5 hari lalu).",
      "physicalExam": "Keadaan umum baik, kompos mentis. Gerak dada simetris, vesikuler kedua lapang paru tanpa ronki maupun mengi, krepitasi dinding dada negatif, BJ I-II reguler tanpa murmur.",
      "vitals": {
        "bp": "115/75 mmHg",
        "hr": "74 x/menit",
        "rr": "16 x/menit",
        "temp": "36,6 C",
        "spo2": "99% udara ruang"
      },
      "clinicalIndication": "Skrining kesehatan paru-jantung & eksklusi fraktur iga / pneumotoraks traumatik ringan.",
      "requestedExamPosition": "Foto Polos Toraks Proyeksi PA Posisi Berdiri (Erect)",
      "doorPrompt": "Pasien perempuan berusia 21 tahun datang dengan keluhan: Medical check-up pra-kepaniteraan klinik serta evaluasi pasca benturan ringan dinding dada kiri saat olahraga 2 hari lalu tanpa sesak. Lakukan ritual verifikasi identitas & surat pengantar, pemasangan foto sesuai marker, penilaian kelayakan PIRA/PRIMA, pembacaan sistematis 11 item, serta sampaikan Kesan Overall dan diagnosis banding kepada penguji!"
    },
    "adequacy": {
      "framework": "PIRA / PRIMA",
      "isAdequate": true,
      "ctrValid": true,
      "ctrInvalidReason": "",
      "projection": "PA (Posteroanterior)",
      "position": "Berdiri (Erect)",
      "markerAndFov": "Marker: Dx (Dextra/kanan pasien di kiri atas layar) dan Sin (Sinistra/kiri pasien di kanan atas layar). FOV: Mencakup kedua apeks paru di superior, kedua sudut kostofrenikus di inferior, serta batas lateral dinding dada kanan dan kiri.",
      "penetration": "Korpus vertebra torakal atas tampak jelas dan korpus vertebra torakal bawah samar-samar terlihat di balik bayangan jantung.",
      "inspiration": "Kubah hemidiafragma kanan memotong iga anterior ke-6 dan iga posterior ke-10.",
      "rotation": "Jarak ujung medial klavikula kanan dan kiri terhadap prosesus spinosus di garis tengah sama panjang; kedua skapula terlempar keluar lapang paru.",
      "magnification": "Proyeksi PA erect dengan inspirasi cukup sehingga ukuran bayangan jantung mendekati anatomis sebenarnya. CTR valid untuk dievaluasi.",
      "angulation": "Batang klavikula mendatar miring ke mediodistal memotong korpus vertebra torakal ke-3, tidak tampak gambaran apikolordotik.",
      "verdict": "Layak baca",
      "oralScript": "Penetrasi cukup, inspirasi cukup setinggi iga anterior ke-6 / posterior ke-10, rotasi simetris dengan skapula di luar lapang paru, proyeksi PA sehingga CTR valid, dan angulasi klavikula normal setinggi T3. Secara teknis foto layak dibaca."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_cxr_heart",
        "label": "Jantung & CTR",
        "abcdefTag": "C - Cardiac",
        "status": "normal",
        "findingText": "Jantung posisi normal, tidak membesar dengan CTR sekitar 47% (< 50%), kontur atrium kanan di batas kanan dan ventrikel kiri di batas kiri normal, pinggang jantung cekung wajar, apeks di atas hemidiafragma kiri.",
        "verbalScript": "Jantung posisi normal, kesan tidak membesar dengan nilai CTR sekitar 47% atau kurang dari 50%, pinggang dan apeks jantung normal."
      },
      {
        "taxonomyId": "core_cxr_aorta",
        "label": "Aorta",
        "abcdefTag": "C - Great Vessels",
        "status": "normal",
        "findingText": "Arkus aorta (aortic knob) ukuran dan kontur normal, tidak tampak elongasi, dilatasi, maupun kalsifikasi dinding.",
        "verbalScript": "Aorta baik, tidak tampak elongasi, dilatasi, maupun kalsifikasi."
      },
      {
        "taxonomyId": "core_cxr_trachea",
        "label": "Trakea & Bronkus Utama",
        "abcdefTag": "A - Airway",
        "status": "normal",
        "findingText": "Kolom udara trakea berada di garis tengah (midline), kaliber lumen normal, tidak tampak deviasi; sudut karina lancip normal.",
        "verbalScript": "Trakea berada di tengah, tidak tampak deviasi ke kanan maupun ke kiri."
      },
      {
        "taxonomyId": "core_cxr_mediastinum",
        "label": "Mediastinum Superior",
        "abcdefTag": "C - Mediastinum",
        "status": "normal",
        "findingText": "Mediastinum superior tidak melebar, batas paratrakeal tegas.",
        "verbalScript": "Mediastinum superior tidak melebar."
      },
      {
        "taxonomyId": "core_cxr_hila",
        "label": "Kedua Hilus",
        "abcdefTag": "B/C - Hila",
        "status": "normal",
        "findingText": "Kedua hilus kanan dan kiri ukuran serta densitas normal, tidak tampak penebalan atau limfadenopati; posisi hilus kiri normal sedikit lebih tinggi dari kanan.",
        "verbalScript": "Kedua hilus kanan dan kiri tidak menebal, tidak melebar, dan posisi normal."
      },
      {
        "taxonomyId": "core_cxr_bronchovascular",
        "label": "Corakan Bronkovaskular",
        "abcdefTag": "B/C - Vessels",
        "status": "normal",
        "findingText": "Corakan bronkovaskular kedua paru terdistribusi baik (< 2/3 medial lapang paru), meruncing ke perifer, tidak meningkat dan tidak tampak sefalisasi.",
        "verbalScript": "Corakan bronkovaskular kedua paru dalam batas normal, tidak meningkat."
      },
      {
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Parenkim Paru Kanan & Kiri",
        "abcdefTag": "B - Breathing / Lungs",
        "status": "normal",
        "findingText": "Parenkim kedua paru dari apeks, zona tengah, hingga basal bersih; tidak tampak infiltrat, konsolidasi, kavitas, garis fibrotik, kalsifikasi, nodul, maupun massa.",
        "verbalScript": "Parenkim kedua paru kanan dan kiri bersih, tidak tampak infiltrat, konsolidasi, nodul, massa, maupun kavitas."
      },
      {
        "taxonomyId": "core_cxr_diaphragm",
        "label": "Kedua Hemidiafragma",
        "abcdefTag": "D - Diaphragm",
        "status": "normal",
        "findingText": "Kedua hemidiafragma melengkung licin (dome-shaped), kubah kanan normal sedikit lebih tinggi daripada kiri, tampak udara fundus gaster di bawah hemidiafragma kiri, tidak tampak udara bebas subdiafragma.",
        "verbalScript": "Kedua hemidiafragma tampak licin dengan lengkungan normal, tidak tampak udara bebas subdiafragma."
      },
      {
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Pleura & Sinus Kostofrenikus",
        "abcdefTag": "B/D - Pleura & Angles",
        "status": "normal",
        "findingText": "Kedua sinus kostofrenikus dan kardiofrenikus kanan serta kiri lancip/tajam; ruang pleura bersih tanpa penebalan, meniscus cairan, maupun garis pleura patologis.",
        "verbalScript": "Kedua sudut kostofrenikus kanan dan kiri lancip; pleura tidak tampak efusi, penebalan, maupun pneumotoraks."
      },
      {
        "taxonomyId": "core_cxr_bones",
        "label": "Tulang Dinding Toraks",
        "abcdefTag": "E - Bones",
        "status": "normal",
        "findingText": "Klavikula, skapula, kostae anterior-posterior, humerus proksimal, dan korpus vertebra torakal yang tervisualisasi kesan intak; tidak tampak garis fraktur atau lesi litik/blastik; sela iga simetris.",
        "verbalScript": "Tulang-tulang dinding toraks yang tervisualisasi kesan intak, tidak tampak fraktur maupun lesi tulang."
      },
      {
        "taxonomyId": "core_cxr_soft_tissue_devices",
        "label": "Jaringan Lunak & Alat Medis",
        "abcdefTag": "E/F - Soft Tissue & Devices",
        "status": "normal",
        "findingText": "Jaringan lunak ekstratorakal simetris baik, tidak tampak pembengkakan maupun emfisema subkutis; tidak tampak selang atau alat medis terpasang.",
        "verbalScript": "Jaringan lunak dinding toraks kesan baik, tidak tampak emfisema subkutis maupun alat medis terpasang."
      }
    ],
    "ctrMeasurement": {
      "evaluable": true,
      "invalidReason": "",
      "midlineX": 49.5,
      "rightHeartX": 34.5,
      "leftHeartX": 71.5,
      "heartYRight": 66.0,
      "heartYLeft": 70.0,
      "innerThoraxLeftX": 11.0,
      "innerThoraxRightX": 89.0,
      "thoraxY": 78.0,
      "calculatedCtrPercent": 47.4,
      "interpretation": "Normal (CTR 47,4% <= 50% pada proyeksi PA erect adekuat)"
    },
    "rois": [
      {
        "id": "roi_marker_dx",
        "label": "Marker Dx (Dextra / Kanan)",
        "category": "anatomy",
        "taxonomyId": "adeq_cxr_marker_fov",
        "x": 9.0,
        "y": 5.0,
        "r": 6.0,
        "finding": "Penanda sisi kanan pasien (Dx = Dextra) berada di sisi kiri pemeriksa; Sin (Sinistra) di sisi kanan pemeriksa.",
        "teachingTip": "Dx dan Sin adalah singkatan Latin Dextra (kanan) dan Sinistra (kiri) yang setara dengan marker R dan L."
      },
      {
        "id": "roi_clavicle_rot",
        "label": "Simetrisitas Klavikula & Prosesus Spinosus",
        "category": "anatomy",
        "taxonomyId": "adeq_cxr_marker_fov",
        "x": 50.0,
        "y": 14.0,
        "r": 9.0,
        "finding": "Ujung medial kedua klavikula berjarak seimbang terhadap prosesus spinosus T3; tidak ada rotasi.",
        "teachingTip": "Cek huruf R dan A pada PIRA dari titik ini: jarak klavikula-spinosus seimbang & proyeksi di T3."
      },
      {
        "id": "roi_trachea",
        "label": "Kolom Udara Trakea Midline",
        "category": "anatomy",
        "taxonomyId": "core_cxr_trachea",
        "x": 49.0,
        "y": 24.0,
        "r": 7.0,
        "finding": "Kolom radiolusen trakea lurus di garis tengah menuju karina.",
        "teachingTip": "Ikuti kolom hitam trakea dari leher bawah sampai percabangan bronkus utama di karina."
      },
      {
        "id": "roi_aortic_knob",
        "label": "Aortic Knob (Arkus Aorta) Normal",
        "category": "anatomy",
        "taxonomyId": "core_cxr_aorta",
        "x": 55.0,
        "y": 34.0,
        "r": 6.0,
        "finding": "Tonjolan arkus aorta berukuran wajar di paratrakeal kiri tanpa kalsifikasi maupun elongasi.",
        "teachingTip": "Pada dewasa muda normal, jarak puncak arkus aorta ke klavikula > 2 cm dan tanpa garis putih perkapuran."
      },
      {
        "id": "roi_hila_normal",
        "label": "Hilus Kiri Sedikit Lebih Tinggi dari Hilus Kanan",
        "category": "anatomy",
        "taxonomyId": "core_cxr_hila",
        "x": 64.0,
        "y": 43.0,
        "r": 8.0,
        "finding": "Bayangan vaskular hilus kiri tampak tajam dan fisiologis berada 1-2 cm lebih tinggi daripada hilus kanan (x=35, y=48).",
        "teachingTip": "Jangan keliru menganggap hilus kiri yang sedikit lebih tinggi sebagai penarikan patologis; pada anatomi normal arteri pulmonalis kiri melengkung di atas bronkus utama kiri."
      },
      {
        "id": "roi_cp_angle_r",
        "label": "Sinus Kostofrenikus Kanan Lancip",
        "category": "anatomy",
        "taxonomyId": "core_cxr_pleura_angles",
        "x": 12.0,
        "y": 83.0,
        "r": 7.0,
        "finding": "Sudut pertemuan dinding dada kanan dan kubah hemidiafragma kanan tampak lancip/tajam.",
        "teachingTip": "Sudut kostofrenikus yang lancip menyingkirkan efusi pleura bebas >= 200-300 mL pada posisi berdiri."
      },
      {
        "id": "roi_gastric_bubble",
        "label": "Gelembung Udara Fundus Gaster (Gastric Bubble)",
        "category": "anatomy",
        "taxonomyId": "core_cxr_diaphragm",
        "x": 70.0,
        "y": 88.0,
        "r": 10.0,
        "finding": "Lusensi udara fisiologis di dalam fundus lambung tepat di bawah kubah hemidiafragma kiri.",
        "teachingTip": "Udara di bawah diafragma KIRI yang dibatasi dinding gaster adalah normal (gastric bubble); yang gawat adalah bulan sabit udara bebas di bawah diafragma KANAN (pneumoperitoneum)!"
      }
    ],
    "triageDeck": [
      {
        "cardId": "cxr-01_ritual_intro",
        "taxonomyId": "ritual_greeting_intro",
        "label": "Salam, perkenalan diri, konfirmasi nama & tanggal lahir pasien, serta cek indikasi klinis",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Protokol pembuka wajib stasiun OSCE KKD 3 FKUI (Tahap 0) sebelum menyentuh iluminator dan membaca foto."
      },
      {
        "cardId": "cxr-01_ritual_id_marker",
        "taxonomyId": "ritual_lightbox_mounting",
        "label": "Konfirmasi 6 komponen surat pengantar, identitas film, dan pasang foto sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Wajib di Awal Setiap Stasiun Radiologi FKUI: Penguji menilai ritual verifikasi 6 item surat permintaan radiologi, kesesuaian identitas film, dan orientasi marker R di sisi kiri pemeriksa. Contoh kalimat baku: \"Saya konfirmasi surat pengantar dan identitas film sesuai, lalu memasang foto di lightbox sesuai marker anatomis.\""
      },
      {
        "cardId": "cxr-01_adeq_pira",
        "taxonomyId": "adeq_cxr_verdict",
        "label": "Menilai proyeksi PA/AP, lapang pandang, serta kelayakan teknis PIRA/PRIMA (Penetrasi, Inspirasi, Rotasi, Magnifikasi, Angulasi)",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Gerbang Kelayakan PIRA/PRIMA Menentukan Validitas Interpretasi: Tanpa menilai proyeksi dan PIRA terlebih dahulu, pemeriksa berisiko terjebak pseudokardiomegali atau crowding vaskular basal. Contoh kalimat baku: \"Proyeksi dan posisi dinilai terlebih dahulu, dilanjutkan evaluasi Penetrasi, Inspirasi, Rotasi, Magnifikasi, dan Angulasi.\""
      },
      {
        "cardId": "cxr-01_core_airway_mediastinum",
        "taxonomyId": "core_cxr_trachea",
        "label": "Melaporkan posisi trakea (tengah/tertarik/terdorong) dan lebar mediastinum superior",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti Sistematis Toraks (Airway & Mediastinum): Posisi trakea dan mediastinum wajib dilaporkan baik saat di tengah maupun saat mengalami deviasi dorong/tarik. Contoh kalimat baku: \"Trakea dievaluasi terhadap garis tengah prosesus spinosus diikuti evaluasi kontur mediastinum superior.\""
      },
      {
        "cardId": "cxr-01_core_heart_aorta",
        "taxonomyId": "core_cxr_heart",
        "label": "Mengevaluasi siluet jantung (beserta validitas CTR) dan konfigurasi arkus aorta",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #1 & #2 Syair Final Toraks FKUI: Jantung dan aorta selalu dilaporkan pada pembacaan sistematis toraks (dengan CTR bila PA layak, atau catatan keterbatasan bila AP/tertutup opasitas). Contoh kalimat baku: \"Jantung dievaluasi posisi, batas kanan-kiri, dan CTR (jika PA adekuat), dilanjutkan evaluasi elongasi/kalsifikasi aorta.\""
      },
      {
        "cardId": "cxr-01_core_hila_vessels",
        "taxonomyId": "core_cxr_hila",
        "label": "Melaporkan kedua hilus kanan-kiri dan distribusi corakan bronkovaskular",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #5 & #6 Syair Final Toraks FKUI: Ketebalan/posisi hilus serta ramai atau sepinya corakan bronkovaskular merupakan bagian wajib pemeriksaan sistematis. Contoh kalimat baku: \"Kedua hilus dan corakan bronkovaskular dievaluasi secara sistematis kanan dan kiri.\""
      },
      {
        "cardId": "cxr-01_core_parenchyma_zones",
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Membandingkan parenkim paru kanan dan kiri secara zig-zag dari apeks, zona tengah, hingga basal",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #7 Parenkim Kedua Paru: Perbandingan simetris kanan-kiri per zona mencegah terlewatnya infiltrat halus, kavitas apikal, atau lesi retrokardiak. Contoh kalimat baku: \"Parenkim kedua paru dibandingkan kanan dan kiri dari lapang atas, tengah, hingga bawah.\""
      },
      {
        "cardId": "cxr-01_core_diaphragm_pleura",
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Mengevaluasi kelengkungan kedua hemidiafragma, ketajaman sinus kostofrenikus/kardiofrenikus, dan pleura",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #8 & #9 Diafragma & Sinus Kostofrenikus: Wajib disebutkan tajam/lancip saat normal atau tumpul/tertutup/mendatar saat patologis. Contoh kalimat baku: \"Kedua hemidiafragma dan kedua sudut kostofrenikus kanan-kiri dievaluasi.\""
      },
      {
        "cardId": "cxr-01_core_bones_soft_devices",
        "taxonomyId": "core_cxr_bones",
        "label": "Melaporkan keutuhan tulang dinding toraks ('kesan intak'), jaringan lunak ekstratorakal, dan selang/alat medis",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #10 & #11 Tulang ('Kesan Intak') & Soft Tissue/Alat: Penguji FKUI menekankan kata kunci 'kesan intak' bila tulang normal, serta identifikasi emfisema subkutis dan alat medis (ETT/NGT/CVC/EKG). Contoh kalimat baku: \"Tulang-tulang dinding toraks kesan intak, jaringan lunak baik, dan dievaluasi ada tidaknya alat medis terpasang.\""
      },
      {
        "cardId": "cxr-01_core_diaphragm",
        "taxonomyId": "core_cxr_diaphragm",
        "label": "Kelicinan kedua kubah hemidiafragma, udara gaster fisiologis di kiri & eksklusi udara bebas subdiafragma",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item ke-8 Syair Final Toraks FKUI; membedakan gastric bubble normal di kiri dari pneumoperitoneum patologis."
      },
      {
        "cardId": "cxr-01_wrong_organ_abd",
        "taxonomyId": "core_abd_psoas_line",
        "label": "Melaporkan ketegasan preperitoneal fat line, psoas line bilateral, dan distribusi udara usus hingga rektum",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Polos Abdomen / BNO: Preperitoneal fat line, psoas line, dan udara kavum pelvis adalah komponen sistematis Foto Polos Abdomen (BNO), bukan Foto Toraks. Contoh kalimat baku: \"Jangan sebut psoas line atau preperitoneal fat line saat membaca foto polos toraks.\""
      },
      {
        "cardId": "cxr-01_wrong_organ_msk",
        "taxonomyId": "core_msk_joint_space",
        "label": "Melaporkan penyempitan celah sendi femorotibial, sklerosis subkondral, dan derajat Kellgren-Lawrence",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Sendi / Osteoartritis Genu: Evaluasi celah sendi femorotibial dan grading Kellgren-Lawrence khusus untuk foto polos lutut (genu) muskuloskeletal. Contoh kalimat baku: \"Pada foto toraks, evaluasi tulang berfokus pada keutuhan klavikula, skapula, kostae, vertebra torakal, dan sela iga.\""
      },
      {
        "cardId": "cxr-01_fict_cavity",
        "taxonomyId": "cond_cavity_wall_thickness",
        "label": "Merinci ketebalan dinding kavitas dalam milimeter, iregularitas dinding dalam, dan tinggi air-fluid level intrakavitas",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Jangan Merinci Sub-Atribut Kavitas Bila Tidak Ada Kavitas!: Pada foto normal cukup ucapkan pertinent negative inti ('parenkim bersih, tidak tampak infiltrat maupun kavitas'); merinci ketebalan dinding kavitas hanya dilakukan bila kavitas tampak. Contoh kalimat baku: \"Parenkim kedua paru bersih, tidak tampak infiltrat, konsolidasi, nodul, massa, maupun kavitas.\""
      },
      {
        "cardId": "cxr-01_fict_cardio",
        "taxonomyId": "cond_cardio_ctr_value",
        "label": "Menyatakan kesan Kardiomegali LVH karena batas kiri jantung melebihi garis midklavikula",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "CTR Foto Ini 47,4% (<= 50%) - Jantung Normal!: Penilaian ukuran jantung pada foto PA tegak menggunakan rasio CTR = (A+B)/C <= 50%, bukan kira-kira tanpa mengukur diameter dalam rongga toraks. Contoh kalimat baku: \"Jantung kesan tidak membesar dengan CTR sekitar 47% (di bawah 50%).\""
      },
      {
        "cardId": "cxr-01_fict_gastric",
        "taxonomyId": "cond_pneumoperitoneum_sign_location",
        "label": "Mendiagnosis Pneumoperitoneum akut karena tampak bayangan udara di bawah hemidiafragma kiri",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Jebakan Anatomi: Itu Gastric Bubble Fisiologis di Fundus Lambung!: Bayangan udara bulat/oval di bawah hemidiafragma kiri pada posisi berdiri adalah udara lambung normal (gastric bubble), bukan udara bebas ekstraluminer subdiafragma kanan. Contoh kalimat baku: \"Tampak bayangan udara fundus gaster normal di bawah hemidiafragma kiri; tidak tampak udara bebas subdiafragma patologis.\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "core_cxr_heart",
        "label": "Validasi CTR <= 50% pada Proyeksi PA Erect Adekuat",
        "expectedValue": "CTR terukur 47,4% (di bawah ambang 50%) dengan inspirasi optimal 10 iga posterior.",
        "whyMandatory": "Pada foto toraks normal sekalipun, penguji FKUI menilai apakah mahasiswa menyebutkan estimasi CTR < 50% secara eksplisit, bukan sekadar berkata jantung normal."
      },
      {
        "taxonomyId": "core_cxr_diaphragm",
        "label": "Pembedaan Gastric Bubble Fisiologis vs Pneumoperitoneum",
        "expectedValue": "Bayangan udara bulat di bawah hemidiafragma kiri adalah udara fundus lambung normal, bukan udara bebas intraperitoneal.",
        "whyMandatory": "Menghindari overdiagnosis pneumoperitoneum pada pasien sehat yang difoto dalam posisi berdiri."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Foto Toraks PA Normal (Cor dan Pulmo Tidak Tampak Kelainan Radiologis)",
      "fkuiImpression": "Kesan: Cor dan pulmo dalam batas normal; tulang-tulang dinding toraks kesan intak (tidak tampak kardiomegali, kelainan parenkim paru aktif, pneumotoraks, maupun fraktur iga pada foto toraks ini).",
      "differentialDiagnoses": [
        "Kontusio dinding dada jaringan lunak ringan tanpa kelainan radiologis intratorakal (klinis)",
        "Fraktur iga okulta nondislokasi (bila nyeri fokal menetap berat secara klinis)"
      ],
      "technicalLimitationNote": "Tidak ada keterbatasan teknis; foto memenuhi seluruh kriteria kelayakan PIRA pada proyeksi PA tegak.",
      "immediateAction": "Edukasi hasil rontgen normal kepada pasien, terapi simtomatik nyeri memar otot bila perlu, dan tidak diperlukan pemeriksaan radiologi ulangan rutin.",
      "fullOralScript": "Selamat pagi Dok, perkenalkan saya mahasiswa FKUI yang bertugas. Surat pengantar radiologi 6 komponen dan identitas film telah sesuai atas nama Nn. Nadia Putri Maharani, 21 tahun, tanggal 12 November 2025. Saya pasang foto sesuai marker Dx di kanan pasien dan Sin di kiri pasien. Ini adalah foto polos toraks proyeksi PA posisi berdiri. Lapang pandang mencakup kedua apeks hingga kedua sudut kostofrenikus. Kelayakan PIRA: penetrasi cukup, inspirasi cukup setinggi iga anterior ke-6 atau posterior ke-10, rotasi simetris dengan skapula di luar lapang paru, proyeksi PA sehingga CTR valid, dan angulasi klavikula normal di T3; foto layak baca. Pembacaan sistematis: Jantung posisi normal, tidak membesar dengan CTR sekitar 47% (<50%). Aorta tidak tampak elongasi, dilatasi, maupun kalsifikasi. Trakea di tengah, mediastinum superior tidak melebar. Kedua hilus tidak menebal dengan posisi hilus kiri normal sedikit lebih tinggi dari kanan; corakan bronkovaskular kedua paru baik. Parenkim kedua paru kanan dan kiri dari apeks hingga basal bersih, tidak tampak infiltrat, konsolidasi, nodul, massa, maupun kavitas. Kedua hemidiafragma licin melengkung normal, tampak udara gaster fisiologis di kiri bawah, tanpa udara bebas subdiafragma. Kedua sinus kostofrenikus dan kardiofrenikus lancip, pleura baik. Tulang-tulang dinding toraks kesan intak, jaringan lunak ekstratorakal baik tanpa emfisema subkutis maupun alat medis. Kesan: Cor dan pulmo dalam batas normal, tulang dinding toraks kesan intak.",
      "vivaQuestions": [
        {
          "question": "Sebutkan alasan objektif mengapa Anda menyimpulkan foto ini diambil dengan proyeksi PA berdiri, bukan AP telentang!",
          "expectedAnswer": "Kedua skapula terputar keluar sehingga tidak menutupi lapangan paru, klavikula mendatar miring ke mediodistal setinggi T3, kubah diafragma rendah setinggi iga posterior ke-10 (inspirasi optimal berdiri), serta tampak udara fundus gaster di bawah hemidiafragma kiri."
        },
        {
          "question": "Apa 6 komponen wajib yang harus Anda periksa saat membuat atau memverifikasi Surat Permintaan Pemeriksaan Radiologi sesuai standar FKUI?",
          "expectedAnswer": "(1) Nama pasien, (2) Umur/tanggal lahir pasien, (3) Klinis atau indikasi pemeriksaan, (4) Alamat dan nomor telepon pasien, (5) Nama dokter pengirim dan nomor telepon dokter, serta (6) Jenis pemeriksaan radiologi dan posisi/proyeksi yang diminta."
        }
      ]
    }
  },
  {
    "id": "cxr-02",
    "number": 2,
    "title": "Foto Toraks Kurang Layak Baca (Proyeksi AP Supine, Inspirasi Kurang & Lipatan Kulit)",
    "blindTitle": "Kasus #02: Foto Polos Toraks - Lemas Umum Hari ke-2 Perawatan Bangsal",
    "subtitle": "Jebakan Klasik Proyeksi AP Supine: Skapula Overlap, Inspirasi Kurang, Magnifikasi Pseudo-Kardiomegali & Lipatan Kulit",
    "organCategory": "toraks",
    "modality": "Foto Polos Toraks",
    "projection": "AP Supine",
    "isEnrichment": false,
    "isEmergency": false,
    "difficulty": "sedang",
    "fkuiReferenceMatch": "Melatih Tabel Perbedaan PA vs AP, aturan PRIMA (CTR tidak valid pada AP!), serta artefak lipatan kulit (penyamaan_persepsi hlm. 43-46 & Notes hlm. 1)",
    "image": {
      "localPath": "assets/cases/cxr-02-ap-poor-inspiration.jpg",
      "filename": "cxr-02-ap-poor-inspiration.jpg",
      "width": 1004,
      "height": 1084,
      "markerText": "Tampak label posisi 'liegend' (telentang/supine) di sudut kanan bawah; orientasi anatomis standar (apeks gaster & arkus aorta di sisi kiri pasien / kanan layar)",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:Hautfalten in der Bettlunge.jpg",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AHautfalten_in_der_Bettlunge.jpg",
        "author": "Hellerhoff",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      }
    },
    "vignette": {
      "patientName": "Tn. Haryanto Wibowo",
      "age": 72,
      "sex": "Laki-laki",
      "dob": "03-08-1953",
      "mrn": "RM-2025-21904",
      "examDate": "14-11-2025",
      "addressPhone": "Jl. Kramat Jaya Baru No. 41, Jakarta Pusat / 0813-7712-4509",
      "referringDoctor": "dr. Sinta Maharani, Sp.PD (0812-3004-882)",
      "chiefComplaint": "Lemas umum pasca perawatan dehidrasi ringan hari ke-2 di bangsal; dilakukan foto toraks portable di tempat tidur karena pasien belum kuat berdiri lama.",
      "historyBrief": "Tidak ada sesak napas akut, nyeri dada, maupun batuk berdahak. Riwayat tekanan darah terkontrol baik, tidak ada riwayat gagal jantung.",
      "physicalExam": "Pasien berbaring telentang tenang, tidak takipnea. Bunyi napas vesikuler simetris tanpa ronki basah halus maupun wheezing; ictus cordis tidak bergeser, JVP 5-2 cmH2O normal.",
      "vitals": {
        "bp": "126/78 mmHg",
        "hr": "78 x/menit",
        "rr": "18 x/menit",
        "temp": "36,7 C",
        "spo2": "97% udara ruang"
      },
      "clinicalIndication": "Evaluasi foto toraks bedside pada pasien usia lanjut dengan imobilisasi di tempat tidur.",
      "requestedExamPosition": "Foto Polos Toraks Proyeksi AP Portable Posisi Telentang (Supine)",
      "doorPrompt": "Pasien laki-laki berusia 72 tahun datang dengan keluhan: Lemas umum pasca perawatan dehidrasi ringan hari ke-2 di bangsal; dilakukan foto toraks portable di tempat tidur karena pasien belum kuat berdiri lama. Lakukan ritual verifikasi identitas & surat pengantar, pemasangan foto sesuai marker, penilaian kelayakan PIRA/PRIMA, pembacaan sistematis 11 item, serta sampaikan Kesan Overall dan diagnosis banding kepada penguji!"
    },
    "adequacy": {
      "framework": "PIRA / PRIMA",
      "isAdequate": false,
      "ctrValid": false,
      "ctrInvalidReason": "Proyeksi AP supine + inspirasi kurang (< 8 iga posterior) menyebabkan magnifikasi geometris dan pendataran jantung (pseudo-kardiomegali ~57%)",
      "projection": "AP (Anteroposterior)",
      "position": "Telentang (Supine / Liegend)",
      "markerAndFov": "Marker: Tampak label posisi 'liegend' (telentang/supine) di sudut kanan bawah; orientasi anatomis standar (apeks gaster & arkus aorta di sisi kiri pasien / kanan layar). FOV: Kedua apeks dan kedua sudut kostofrenikus masih masuk dalam lapang pandang, namun posisi pasien sedikit miring.",
      "penetration": "Prosesus spinosus dan korpus vertebra torakal masih tervisualisasi melalui bayangan jantung.",
      "inspiration": "Inspirasi kurang optimal: kubah hemidiafragma kanan letak tinggi baru mencapai sekitar iga anterior ke-5 / iga posterior ke-7-8 akibat dorongan organ abdomen saat telentang.",
      "rotation": "Terdapat rotasi ringan pasien serta kedua skapula masuk menutupi lapangan paru kanan dan kiri.",
      "magnification": "Proyeksi AP supine + inspirasi kurang menyebabkan magnifikasi geometris dan pendataran semu siluet jantung serta arkus aorta (pseudo-kardiomegali > 50%). CTR TIDAK VALID untuk menegakkan kardiomegali!",
      "angulation": "Klavikula terproyeksi tinggi mendekati apeks paru khas foto AP berbaring.",
      "verdict": "Kurang layak baca secara ideal (proyeksi AP supine, inspirasi kurang, rotasi ringan, skapula overlap), namun tetap dibaca hingga tuntas dengan menyertakan catatan keterbatasan teknis.",
      "oralScript": "Foto diambil dengan proyeksi AP posisi telentang (supine). Penetrasi cukup, namun inspirasi kurang optimal (diafragma tinggi setinggi iga anterior ke-5 / posterior ke-7-8), tampak rotasi ringan, kedua skapula menutupi lapang paru, serta terjadi magnifikasi bayangan jantung dan mediastinum sehingga nilai CTR tidak valid. Foto kurang layak baca ideal, namun tetap saya baca dengan catatan keterbatasan evaluasi ukuran jantung dan parenkim basal."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_cxr_heart",
        "label": "Jantung & CTR",
        "abcdefTag": "C - Cardiac",
        "status": "unevaluable",
        "findingText": "Bayangan jantung tampak melebar semu (rasio tampak ~57%) akibat kombinasi proyeksi AP supine dan kurang inspirasi (pseudo-kardiomegali); ukuran jantung/CTR tidak dapat dievaluasi secara akurat.",
        "verbalScript": "Jantung tampak mengalami magnifikasi akibat proyeksi AP telentang dan kurang inspirasi sehingga nilai CTR tidak valid untuk menegakkan kardiomegali."
      },
      {
        "taxonomyId": "core_cxr_aorta",
        "label": "Aorta",
        "abcdefTag": "C - Great Vessels",
        "status": "normal",
        "findingText": "Aortic knob tampak menonjol karena usia lanjut dan magnifikasi proyeksi AP supine (unfolding/elongasi ringan sesuai usia).",
        "verbalScript": "Arkus aorta tampak menonjol dipengaruhi faktor usia dan magnifikasi proyeksi AP."
      },
      {
        "taxonomyId": "core_cxr_trachea",
        "label": "Trakea & Bronkus Utama",
        "abcdefTag": "A - Airway",
        "status": "normal",
        "findingText": "Kolom udara trakea berada di garis tengah (midline), kaliber lumen normal, tidak tampak deviasi; sudut karina lancip normal.",
        "verbalScript": "Trakea berada di tengah, tidak tampak deviasi ke kanan maupun ke kiri."
      },
      {
        "taxonomyId": "core_cxr_mediastinum",
        "label": "Mediastinum Superior",
        "abcdefTag": "C - Mediastinum",
        "status": "normal",
        "findingText": "Mediastinum superior tidak melebar, batas paratrakeal tegas.",
        "verbalScript": "Mediastinum superior tidak melebar."
      },
      {
        "taxonomyId": "core_cxr_hila",
        "label": "Kedua Hilus",
        "abcdefTag": "B/C - Hila",
        "status": "normal",
        "findingText": "Kedua hilus kanan dan kiri ukuran serta densitas normal, tidak tampak penebalan atau limfadenopati; posisi hilus kiri normal sedikit lebih tinggi dari kanan.",
        "verbalScript": "Kedua hilus kanan dan kiri tidak menebal, tidak melebar, dan posisi normal."
      },
      {
        "taxonomyId": "core_cxr_bronchovascular",
        "label": "Corakan Bronkovaskular",
        "abcdefTag": "B/C - Vessels",
        "status": "normal",
        "findingText": "Corakan bronkovaskular tampak agak merata/ramai di basal akibat posisi telentang dan hipoinspirasi (vascular crowding fisiologis), tanpa infiltrat alveolar sejati.",
        "verbalScript": "Corakan bronkovaskular tampak lebih ramai di basal dipengaruhi posisi telentang dan kurang inspirasi."
      },
      {
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Parenkim Paru Kanan & Kiri",
        "abcdefTag": "B - Breathing / Lungs",
        "status": "normal",
        "findingText": "Parenkim kedua paru dari apeks, zona tengah, hingga basal bersih; tidak tampak infiltrat, konsolidasi, kavitas, garis fibrotik, kalsifikasi, nodul, maupun massa.",
        "verbalScript": "Parenkim kedua paru kanan dan kiri bersih, tidak tampak infiltrat, konsolidasi, nodul, massa, maupun kavitas."
      },
      {
        "taxonomyId": "core_cxr_diaphragm",
        "label": "Kedua Hemidiafragma",
        "abcdefTag": "D - Diaphragm",
        "status": "normal",
        "findingText": "Kedua hemidiafragma licin namun letak tinggi karena inspirasi kurang pada posisi telentang; tidak tampak udara bebas subdiafragma.",
        "verbalScript": "Kedua hemidiafragma kontur licin dengan letak tinggi sesuai posisi telentang dan kurang inspirasi."
      },
      {
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Pleura & Sinus Kostofrenikus",
        "abcdefTag": "B/D - Pleura & Angles",
        "status": "normal",
        "findingText": "Kedua sinus kostofrenikus dan kardiofrenikus kanan serta kiri lancip/tajam; ruang pleura bersih tanpa penebalan, meniscus cairan, maupun garis pleura patologis.",
        "verbalScript": "Kedua sudut kostofrenikus kanan dan kiri lancip; pleura tidak tampak efusi, penebalan, maupun pneumotoraks."
      },
      {
        "taxonomyId": "core_cxr_bones",
        "label": "Tulang Dinding Toraks",
        "abcdefTag": "E - Bones",
        "status": "normal",
        "findingText": "Klavikula, skapula, kostae anterior-posterior, humerus proksimal, dan korpus vertebra torakal yang tervisualisasi kesan intak; tidak tampak garis fraktur atau lesi litik/blastik; sela iga simetris.",
        "verbalScript": "Tulang-tulang dinding toraks yang tervisualisasi kesan intak, tidak tampak fraktur maupun lesi tulang."
      },
      {
        "taxonomyId": "core_cxr_soft_tissue_devices",
        "label": "Jaringan Lunak & Alat Medis",
        "abcdefTag": "E/F - Soft Tissue & Devices",
        "status": "normal",
        "findingText": "Tampak garis artefak lipatan kulit punggung (skin fold) berjalan miring melewati batas dinding dada superolateral kiri-kanan (bukan garis pleura pneumotoraks karena corakan paru masih tampak dan arahnya keluar batas rongga pleura).",
        "verbalScript": "Pada jaringan lunak tampak bayangan garis lipatan kulit punggung akibat posisi berbaring di atas kaset, bukan pneumotoraks; tidak tampak emfisema subkutis."
      }
    ],
    "ctrMeasurement": {
      "evaluable": false,
      "invalidReason": "Proyeksi AP supine + inspirasi kurang (< 8 iga posterior) menyebabkan magnifikasi geometris dan pendataran jantung (pseudo-kardiomegali ~57%)",
      "midlineX": 49.0,
      "rightHeartX": 41.0,
      "leftHeartX": 89.0,
      "heartYRight": 63.0,
      "heartYLeft": 69.0,
      "innerThoraxLeftX": 9.0,
      "innerThoraxRightX": 93.0,
      "thoraxY": 73.0,
      "calculatedCtrPercent": 57.1,
      "interpretation": "TIDAK VALID - Tampak semu 57,1% (Pseudo-kardiomegali karena AP Supine & kurang inspirasi; JANGAN didiagnosis kardiomegali dari CTR ini!)"
    },
    "rois": [
      {
        "id": "roi_scapula_r",
        "label": "Tepi Medial Skapula Kanan Menutupi Lapang Paru",
        "category": "anatomy",
        "taxonomyId": "adeq_cxr_marker_fov",
        "x": 25.0,
        "y": 42.0,
        "r": 10.0,
        "finding": "Bayangan pita radioopak vertikal-miring tepi medial skapula kanan memotong lapang tengah paru kanan.",
        "teachingTip": "Bukti utama proyeksi AP: pasien berbaring di atas kaset sehingga bahu tidak dapat diputar ke depan untuk mengeluarkan skapula dari lapang paru."
      },
      {
        "id": "roi_scapula_l",
        "label": "Skapula & Lipatan Kulit (Skin Fold) Kiri",
        "category": "trap",
        "taxonomyId": "adeq_cxr_marker_fov",
        "x": 88.0,
        "y": 42.0,
        "r": 10.0,
        "finding": "Bayangan skapula kiri overlap dengan garis lipatan kulit punggung (skin fold) pada pasien telentang.",
        "teachingTip": "Bedakan lipatan kulit (skin fold) dari pneumotoraks: lipatan kulit membentuk tepi gelap/terang yang menyilang keluar dari kavum toraks ke jaringan lunak aksila dan masih ada vaskular paru di perifernya!"
      },
      {
        "id": "roi_high_diaphragm",
        "label": "Hemidiafragma Kanan Letak Tinggi (Inspirasi Kurang)",
        "category": "anatomy",
        "taxonomyId": "core_cxr_diaphragm",
        "x": 24.0,
        "y": 68.0,
        "r": 11.0,
        "finding": "Kubah diafragma kanan terdorong ke kranial, hanya ~5 iga anterior / ~7-8 iga posterior yang tampak di atasnya.",
        "teachingTip": "Kurang inspirasi memadatkan pembuluh darah basal paru (crowding) sehingga sering disalahartikan sebagai infiltrat bronkopneumonia."
      },
      {
        "id": "roi_pseudo_cardio",
        "label": "Magnifikasi Siluet Jantung (Pseudo-Kardiomegali)",
        "category": "trap",
        "taxonomyId": "core_cxr_heart",
        "x": 66.0,
        "y": 58.0,
        "r": 16.0,
        "finding": "Bayangan jantung tampak melebar >50% semata-mata karena posisi jantung di anterior jauh dari kaset AP dan diafragma tinggi.",
        "teachingTip": "Jebakan nomor 1 ujian OSCE FKUI: menyebut kardiomegali dari CTR pada foto AP supine langsung mengurangi nilai kelayakan!"
      },
      {
        "id": "roi_aortic_unfolding",
        "label": "Magnifikasi & Unfolding Arkus Aorta",
        "category": "anatomy",
        "taxonomyId": "core_cxr_aorta",
        "x": 63.0,
        "y": 24.0,
        "r": 9.0,
        "finding": "Aortic knob tampak besar dan menonjol ke kiri atas karena magnifikasi AP dan usia lanjut.",
        "teachingTip": "Evaluasi kembali pada proyeksi PA berdiri bila klinis memerlukan konfirmasi ukuran jantung dan aorta."
      },
      {
        "id": "roi_clavicle_rot2",
        "label": "Klavikula Tinggi & Rotasi Ringan",
        "category": "anatomy",
        "taxonomyId": "adeq_cxr_marker_fov",
        "x": 49.0,
        "y": 11.0,
        "r": 9.0,
        "finding": "Klavikula terletak tinggi di apeks dengan jarak ujung medial ke prosesus spinosus sedikit tidak simetris.",
        "teachingTip": "Rotasi kecil pun pada foto portable dapat membuat kontur mediastinum tampak melebar ke satu sisi."
      }
    ],
    "triageDeck": [
      {
        "cardId": "cxr-02_ritual_id_marker",
        "taxonomyId": "ritual_lightbox_mounting",
        "label": "Konfirmasi 6 komponen surat pengantar, identitas film, dan pasang foto sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Wajib di Awal Setiap Stasiun Radiologi FKUI: Penguji menilai ritual verifikasi 6 item surat permintaan radiologi, kesesuaian identitas film, dan orientasi marker R di sisi kiri pemeriksa. Contoh kalimat baku: \"Saya konfirmasi surat pengantar dan identitas film sesuai, lalu memasang foto di lightbox sesuai marker anatomis.\""
      },
      {
        "cardId": "cxr-02_adeq_pira",
        "taxonomyId": "adeq_cxr_verdict",
        "label": "Menilai proyeksi PA/AP, lapang pandang, serta kelayakan teknis PIRA/PRIMA (Penetrasi, Inspirasi, Rotasi, Magnifikasi, Angulasi)",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Gerbang Kelayakan PIRA/PRIMA Menentukan Validitas Interpretasi: Tanpa menilai proyeksi dan PIRA terlebih dahulu, pemeriksa berisiko terjebak pseudokardiomegali atau crowding vaskular basal. Contoh kalimat baku: \"Proyeksi dan posisi dinilai terlebih dahulu, dilanjutkan evaluasi Penetrasi, Inspirasi, Rotasi, Magnifikasi, dan Angulasi.\""
      },
      {
        "cardId": "cxr-02_core_airway_mediastinum",
        "taxonomyId": "core_cxr_trachea",
        "label": "Melaporkan posisi trakea (tengah/tertarik/terdorong) dan lebar mediastinum superior",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti Sistematis Toraks (Airway & Mediastinum): Posisi trakea dan mediastinum wajib dilaporkan baik saat di tengah maupun saat mengalami deviasi dorong/tarik. Contoh kalimat baku: \"Trakea dievaluasi terhadap garis tengah prosesus spinosus diikuti evaluasi kontur mediastinum superior.\""
      },
      {
        "cardId": "cxr-02_core_heart_aorta",
        "taxonomyId": "core_cxr_heart",
        "label": "Mengevaluasi siluet jantung (beserta validitas CTR) dan konfigurasi arkus aorta",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #1 & #2 Syair Final Toraks FKUI: Jantung dan aorta selalu dilaporkan pada pembacaan sistematis toraks (dengan CTR bila PA layak, atau catatan keterbatasan bila AP/tertutup opasitas). Contoh kalimat baku: \"Jantung dievaluasi posisi, batas kanan-kiri, dan CTR (jika PA adekuat), dilanjutkan evaluasi elongasi/kalsifikasi aorta.\""
      },
      {
        "cardId": "cxr-02_core_hila_vessels",
        "taxonomyId": "core_cxr_hila",
        "label": "Melaporkan kedua hilus kanan-kiri dan distribusi corakan bronkovaskular",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #5 & #6 Syair Final Toraks FKUI: Ketebalan/posisi hilus serta ramai atau sepinya corakan bronkovaskular merupakan bagian wajib pemeriksaan sistematis. Contoh kalimat baku: \"Kedua hilus dan corakan bronkovaskular dievaluasi secara sistematis kanan dan kiri.\""
      },
      {
        "cardId": "cxr-02_core_parenchyma_zones",
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Membandingkan parenkim paru kanan dan kiri secara zig-zag dari apeks, zona tengah, hingga basal",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #7 Parenkim Kedua Paru: Perbandingan simetris kanan-kiri per zona mencegah terlewatnya infiltrat halus, kavitas apikal, atau lesi retrokardiak. Contoh kalimat baku: \"Parenkim kedua paru dibandingkan kanan dan kiri dari lapang atas, tengah, hingga bawah.\""
      },
      {
        "cardId": "cxr-02_core_diaphragm_pleura",
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Mengevaluasi kelengkungan kedua hemidiafragma, ketajaman sinus kostofrenikus/kardiofrenikus, dan pleura",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #8 & #9 Diafragma & Sinus Kostofrenikus: Wajib disebutkan tajam/lancip saat normal atau tumpul/tertutup/mendatar saat patologis. Contoh kalimat baku: \"Kedua hemidiafragma dan kedua sudut kostofrenikus kanan-kiri dievaluasi.\""
      },
      {
        "cardId": "cxr-02_core_bones_soft_devices",
        "taxonomyId": "core_cxr_bones",
        "label": "Melaporkan keutuhan tulang dinding toraks ('kesan intak'), jaringan lunak ekstratorakal, dan selang/alat medis",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #10 & #11 Tulang ('Kesan Intak') & Soft Tissue/Alat: Penguji FKUI menekankan kata kunci 'kesan intak' bila tulang normal, serta identifikasi emfisema subkutis dan alat medis (ETT/NGT/CVC/EKG). Contoh kalimat baku: \"Tulang-tulang dinding toraks kesan intak, jaringan lunak baik, dan dievaluasi ada tidaknya alat medis terpasang.\""
      },
      {
        "cardId": "cxr-02_wrong_organ_abd",
        "taxonomyId": "core_abd_psoas_line",
        "label": "Melaporkan ketegasan preperitoneal fat line, psoas line bilateral, dan distribusi udara usus hingga rektum",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Polos Abdomen / BNO: Preperitoneal fat line, psoas line, dan udara kavum pelvis adalah komponen sistematis Foto Polos Abdomen (BNO), bukan Foto Toraks. Contoh kalimat baku: \"Jangan sebut psoas line atau preperitoneal fat line saat membaca foto polos toraks.\""
      },
      {
        "cardId": "cxr-02_wrong_organ_msk",
        "taxonomyId": "core_msk_joint_space",
        "label": "Melaporkan penyempitan celah sendi femorotibial, sklerosis subkondral, dan derajat Kellgren-Lawrence",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Sendi / Osteoartritis Genu: Evaluasi celah sendi femorotibial dan grading Kellgren-Lawrence khusus untuk foto polos lutut (genu) muskuloskeletal. Contoh kalimat baku: \"Pada foto toraks, evaluasi tulang berfokus pada keutuhan klavikula, skapula, kostae, vertebra torakal, dan sela iga.\""
      },
      {
        "cardId": "cxr-02_trap_ap_ctr",
        "taxonomyId": "adeq_cxr_magnification",
        "label": "Menghitung rumus CTR > 50% sebagai dasar pasti menegakkan diagnosis Kardiomegali pada foto ini",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "JEBAKAN FATAL OSCE FKUI: CTR Tidak Valid pada Kondisi Ini!: Pada foto proyeksi AP (terutama supine/portable), jantung berada jauh dari kaset dan jarak fokus-film pendek sehingga mengalami magnifikasi semu. Contoh kalimat baku: \"Ukuran jantung tidak dapat dievaluasi menggunakan CTR karena keterbatasan proyeksi AP / tertutupnya batas siluet jantung.\""
      },
      {
        "cardId": "cxr-02_adeq_limitation_note",
        "taxonomyId": "adeq_cxr_inspiration",
        "label": "Menyebutkan secara eksplisit bahwa inspirasi kurang (<8 iga posterior) dan skapula menutupi lapang paru, lalu tetap melanjutkan pembacaan sistematis dengan catatan keterbatasan",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Sikap Tepat OSCE: Sebut Keterbatasan Teknis namun Jangan Berhenti Membaca!: Di stasiun OSCE semua foto harus tetap dibaca tuntas dari jantung hingga jaringan lunak sambil menyebutkan dampak keterbatasan teknisnya. Contoh kalimat baku: \"Foto kurang layak ideal karena proyeksi AP supine dan inspirasi kurang, namun tetap dibaca dengan catatan keterbatasan evaluasi ukuran jantung dan vaskular basal.\""
      },
      {
        "cardId": "cxr-02_fict_pneumo_skinfold",
        "taxonomyId": "cond_pneumothorax_pleural_line",
        "label": "Mendiagnosis Pneumotoraks Bilateral karena tampak garis tepi di superolateral kedua dinding dada",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Jebakan Foto Bedside: Itu Tepi Medial Skapula & Lipatan Kulit (Skin Fold)!: Pada foto AP telentang, tepi skapula dan lipatan kulit punggung terhadap kaset sering meniru pleural line, tetapi corakan paru tetap tampak hingga perifer dan garis berlanjut keluar rongga dada. Contoh kalimat baku: \"Tampak bayangan skapula yang overlap dan artefak lipatan kulit punggung pada posisi telentang, tidak tampak garis pleura viseralis pneumotoraks.\""
      },
      {
        "cardId": "cxr-02_fict_stop_reading",
        "taxonomyId": "adeq_cxr_verdict",
        "label": "Menolak membaca parenkim paru, trakea, diafragma, dan tulang karena foto dinyatakan tidak layak baca",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Kesalahan Fatal Strategi OSCE: Jangan Pernah Berhenti Membaca!: Jika Anda berhenti setelah menyebut 'tidak layak baca', Anda kehilangan seluruh bobot pembacaan sistematis (11 item) dan kesimpulan. Contoh kalimat baku: \"Tetap laporkan 11 struktur toraks secara sistematis disertai catatan keterbatasan proyeksi AP supine.\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "adeq_cxr_magnification",
        "label": "Larangan Menegakkan Kardiomegali dari CTR pada Proyeksi AP Supine",
        "expectedValue": "Siluet jantung tampak ~57% semata akibat magnifikasi AP dan pendataran diafragma (inspirasi baru 7-8 iga posterior).",
        "whyMandatory": "Aturan emas Penyamaan Persepsi OSCE FKUI: klaim kardiomegali dari CTR pada foto AP Supine bernilai kesalahan konsep fatal."
      },
      {
        "taxonomyId": "core_cxr_soft_tissue_devices",
        "label": "Identifikasi Artefak Lipatan Kulit (Skin Fold) vs Garis Pleura Pneumotoraks",
        "expectedValue": "Garis kurvilinier di hemitoraks kiri masih ditembus corakan vaskular hingga ke perifer dan berjalan melewati batas rongga dada.",
        "whyMandatory": "Mencegah kesalahan fatal pemasangan chest tube/dekompresi pada pasien berbaring dengan lipatan kulit punggung."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Foto Toraks AP Supine dengan Keterbatasan Teknis (Inspirasi Kurang, Magnifikasi Jantung Semu / Pseudo-Kardiomegali, & Artefak Lipatan Kulit) - Tanpa Kelainan Paru Akut",
      "fkuiImpression": "Kesan: Tidak tampak konsolidasi paru aktif, efusi pleura, maupun pneumotoraks pada foto toraks proyeksi AP telentang ini; ukuran jantung (CTR) tidak dapat dievaluasi secara akurat karena faktor magnifikasi proyeksi AP supine dan inspirasi yang kurang (pseudo-kardiomegali). Tulang dinding toraks kesan intak.",
      "differentialDiagnoses": [
        "Kardiomegali sejati (hanya dapat dikonfirmasi bila dilakukan foto ulang proyeksi PA berdiri inspirasi cukup atau ekokardiografi)",
        "Atelektasis subsegmental basal minimal akibat hipoinspirasi (crowding vaskular)"
      ],
      "technicalLimitationNote": "Proyeksi AP supine + inspirasi kurang (~7-8 iga posterior) menyebabkan magnifikasi jantung/mediastinum dan crowding vaskular basal; sarankan foto toraks PA erect ulang bila kondisi klinis pasien sudah memungkinkan berdiri.",
      "immediateAction": "Korelasikan dengan pemeriksaan fisik prekordial/JVP (normal); tidak perlu terapi diuretik/gagal jantung hanya berdasarkan siluet jantung pada foto AP kurang inspirasi!",
      "fullOralScript": "Selamat pagi Dok, izin membaca foto rontgen atas nama Tn. Haryanto Wibowo, 72 tahun, tanggal 14 November 2025. Foto polos toraks ini diambil dengan proyeksi AP posisi telentang (supine/liegend). Evaluasi kelayakan PRIMA: penetrasi cukup, namun inspirasi kurang optimal baru mencapai sekitar iga anterior ke-5 atau posterior ke-7 sampai 8, tampak rotasi ringan, kedua skapula masuk menutupi lapangan paru, klavikula terproyeksi tinggi, serta terjadi magnifikasi bayangan jantung sehingga CTR tidak valid. Foto kurang layak ideal, namun tetap saya baca dengan catatan keterbatasan evaluasi ukuran jantung dan parenkim basal. Pembacaan sistematis: Jantung tampak melebar semu akibat magnifikasi AP supine dan kurang inspirasi (pseudo-kardiomegali), sehingga CTR tidak digunakan untuk mendiagnosis kardiomegali. Arkus aorta tampak unfolding sesuai usia dan proyeksi AP. Trakea relatif di tengah, mediastinum superior tampak lebar dipengaruhi posisi telentang. Kedua hilus tidak tampak massa; corakan bronkovaskular basal tampak agak rapat akibat hipoinspirasi. Parenkim kedua paru tidak tampak konsolidasi lobaris, kavitas, maupun nodul/massa nyata. Kedua hemidiafragma licin letak tinggi, kedua sudut kostofrenikus masih tampak lancip tanpa efusi pleura. Pleura tidak tampak garis pleura viseralis avaskular. Tulang dinding toraks kesan intak. Pada jaringan lunak tampak artefak lipatan kulit punggung akibat posisi telentang, tanpa emfisema subkutis. Kesan: Tidak tampak kelainan radiologis paru dan pleura akut; ukuran jantung tidak dapat dievaluasi dengan CTR karena proyeksi AP supine dan inspirasi kurang. Bila klinis memerlukan evaluasi ukuran jantung akurat, disarankan foto toraks PA erect saat pasien sudah dapat berdiri.",
      "vivaQuestions": [
        {
          "question": "Sebutkan minimal 5 perbedaan gambaran radiologis antara foto toraks proyeksi PA berdiri dan proyeksi AP telentang!",
          "expectedAnswer": "(1) Skapula: PA di luar lapang paru vs AP menutupi lapang paru; (2) Klavikula: PA mendatar miring di T3-T4 vs AP tinggi/bentuk V dekat apeks; (3) Jantung: PA ukuran sesuai anatomis (CTR valid) vs AP termagnifikasi (CTR tidak valid); (4) Diafragma: PA letak normal rendah (iga post 9-10) vs AP letak tinggi; (5) Corakan bronkovaskular & iga: PA basal > apeks & iga posterior jelas vs AP redistribusi merata & iga anterior lebih jelas."
        },
        {
          "question": "Mengapa garis miring di tepi superolateral dinding dada pada pasien berbaring ini bukan pneumotoraks?",
          "expectedAnswer": "Garis tersebut merupakan lipatan kulit punggung (skin fold) dan tepi medial skapula karena tertekan kaset saat telentang: garis melintas keluar batas kavum pleura menuju jaringan lunak aksila dan corakan vaskular paru masih terlihat di sebelah lateralnya."
        }
      ]
    }
  },
  {
    "id": "cxr-03",
    "number": 3,
    "title": "Tuberkulosis (TB) Paru Aktif Lesi Luas Berkavitas",
    "blindTitle": "Kasus #03: Foto Polos Toraks - Batuk Berdahak & Bercak Darah 6 Minggu",
    "subtitle": "Rujukan Kasus Kelas FKUI-REF-1: Kavitas Berdinding Tebal Lapang Atas Kanan Tanpa Air-Fluid Level & Fibroinfiltrat Bilateral",
    "organCategory": "toraks",
    "modality": "Foto Polos Toraks",
    "projection": "PA Erect",
    "isEnrichment": false,
    "isEmergency": false,
    "difficulty": "mudah",
    "fkuiReferenceMatch": "Setara langsung dengan FKUI-REF-1 (Diskusi KKD Radiologi Kelas Reguler 11 Nov 2025 Slide 3 - Case #1: TB Paru Aktif Berkavitas di Lapang Atas + Infiltrat Bilateral)",
    "image": {
      "localPath": "assets/cases/cxr-03-tb-paru-aktif.jpg",
      "filename": "cxr-03-tb-paru-aktif.jpg",
      "width": 991,
      "height": 1085,
      "markerText": "Orientasi standar PA digital (arkus aorta, apeks jantung, dan gelembung udara gaster di sisi kiri pasien / kanan layar)",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:Floride kavernisierende Tuberkulose 27M - CR pa - 001.jpg",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AFloride_kavernisierende_Tuberkulose_27M_-_CR_pa_-_001.jpg",
        "author": "Hellerhoff",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "vignette": {
      "patientName": "Tn. Rizky Ramadhan",
      "age": 27,
      "sex": "Laki-laki",
      "dob": "19-02-1998",
      "mrn": "RM-2025-30812",
      "examDate": "11-11-2025",
      "addressPhone": "Jl. Johar Baru Utara IV No. 9, Jakarta Pusat / 0857-1129-6401",
      "referringDoctor": "dr. Aulia Rahman, Sp.P (0812-8890-114)",
      "chiefComplaint": "Batuk berdahak kuning kehijauan bercampur bercak darah sejak 6 minggu yang lalu disertai demam sumeng malam hari dan penurunan berat badan 7 kg.",
      "historyBrief": "Pasien mengeluh keringat malam tanpa aktivitas fisik dan nafsu makan menurun. Tinggal serumah dengan paman yang pernah putus obat paru. Belum pernah mendapat OAT sebelumnya.",
      "physicalExam": "Tampak kurus (IMT 17,4 kg/m2), konjungtiva agak pucat. Auskultasi paru: suara napas bronkial/amforik dan ronki basah kasar nyaring di apeks-lapang atas paru kanan serta lapang atas-tengah paru kiri.",
      "vitals": {
        "bp": "110/70 mmHg",
        "hr": "96 x/menit",
        "rr": "22 x/menit",
        "temp": "37,9 C",
        "spo2": "96% udara ruang"
      },
      "clinicalIndication": "Batuk kronis > 2 minggu + hemoptisis ringan + penurunan BB; kecurigaan TB paru aktif.",
      "requestedExamPosition": "Foto Polos Toraks Proyeksi PA Posisi Berdiri (Erect)",
      "doorPrompt": "Pasien laki-laki berusia 27 tahun datang dengan keluhan: Batuk berdahak kuning kehijauan bercampur bercak darah sejak 6 minggu yang lalu disertai demam sumeng malam hari dan penurunan berat badan 7 kg. Lakukan ritual verifikasi identitas & surat pengantar, pemasangan foto sesuai marker, penilaian kelayakan PIRA/PRIMA, pembacaan sistematis 11 item, serta sampaikan Kesan Overall dan diagnosis banding kepada penguji!"
    },
    "adequacy": {
      "framework": "PIRA / PRIMA",
      "isAdequate": true,
      "ctrValid": true,
      "ctrInvalidReason": "",
      "projection": "PA (Posteroanterior)",
      "position": "Berdiri (Erect)",
      "markerAndFov": "Marker: Orientasi standar PA digital (arkus aorta, apeks jantung, dan gelembung udara gaster di sisi kiri pasien / kanan layar). FOV: Mencakup kedua apeks paru hingga kedua sudut kostofrenikus dan dinding lateral toraks.",
      "penetration": "Korpus vertebra torakal tampak samar di balik bayangan jantung.",
      "inspiration": "Kubah diafragma kanan berada setinggi iga anterior ke-6 / iga posterior ke-10.",
      "rotation": "Jarak ujung medial kedua klavikula ke prosesus spinosus simetris; kedua skapula di luar lapang paru.",
      "magnification": "Proyeksi PA berdiri adekuat. CTR valid dievaluasi.",
      "angulation": "Klavikula mendatar menyilang setinggi korpus vertebra torakal ke-3.",
      "verdict": "Layak baca",
      "oralScript": "Proyeksi PA posisi berdiri, penetrasi cukup, inspirasi cukup setinggi iga posterior ke-10, posisi simetris tanpa rotasi dengan skapula di luar lapang paru, dan angulasi normal di T3. Foto layak baca."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_cxr_heart",
        "label": "Jantung & CTR",
        "abcdefTag": "C - Cardiac",
        "status": "normal",
        "findingText": "Jantung bentuk ramping (tear-drop ringan pada habitus astenikus), posisi normal, tidak membesar dengan CTR sekitar 44% (< 50%).",
        "verbalScript": "Jantung posisi normal, tidak membesar dengan CTR sekitar 44% (kurang dari 50%)."
      },
      {
        "taxonomyId": "core_cxr_aorta",
        "label": "Aorta",
        "abcdefTag": "C - Great Vessels",
        "status": "normal",
        "findingText": "Arkus aorta (aortic knob) ukuran dan kontur normal, tidak tampak elongasi, dilatasi, maupun kalsifikasi dinding.",
        "verbalScript": "Aorta baik, tidak tampak elongasi, dilatasi, maupun kalsifikasi."
      },
      {
        "taxonomyId": "core_cxr_trachea",
        "label": "Trakea & Bronkus Utama",
        "abcdefTag": "A - Airway",
        "status": "normal",
        "findingText": "Kolom udara trakea berada di garis tengah (midline), kaliber lumen normal, tidak tampak deviasi; sudut karina lancip normal.",
        "verbalScript": "Trakea berada di tengah, tidak tampak deviasi ke kanan maupun ke kiri."
      },
      {
        "taxonomyId": "core_cxr_mediastinum",
        "label": "Mediastinum Superior",
        "abcdefTag": "C - Mediastinum",
        "status": "normal",
        "findingText": "Mediastinum superior tidak melebar, batas paratrakeal tegas.",
        "verbalScript": "Mediastinum superior tidak melebar."
      },
      {
        "taxonomyId": "core_cxr_hila",
        "label": "Kedua Hilus",
        "abcdefTag": "B/C - Hila",
        "status": "abnormal",
        "findingText": "Hilus kanan tampak menebal dan sedikit tertarik ke arah superomedial mengikuti proses fibroeksudatif lobus atas kanan.",
        "verbalScript": "Hilus kanan tampak menebal dan sedikit tertarik ke kranial; hilus kiri relatif baik."
      },
      {
        "taxonomyId": "core_cxr_bronchovascular",
        "label": "Corakan Bronkovaskular",
        "abcdefTag": "B/C - Vessels",
        "status": "abnormal",
        "findingText": "Corakan bronkovaskular kasar dan meningkat terutama menuju zona atas-tengah kedua paru.",
        "verbalScript": "Corakan bronkovaskular tampak kasar terutama di kedua lapang atas dan tengah paru."
      },
      {
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Parenkim Paru Kanan & Kiri",
        "abcdefTag": "B - Breathing / Lungs",
        "status": "abnormal",
        "findingText": "Pada apeks dan lapang atas-tengah paru kanan tampak konsolidasi bercak fibroeksudatif/retikulonodular kasar konfluens disertai kavitas lusen berdinding cukup tebal berukuran +/- 3,5 cm di infraklavikula kanan (tanpa air-fluid level). Tampak pula bercak infiltrat patchy inhomogen dan lusensi kavitas lebih kecil di lapang atas-tengah paru kiri (penyebaran bronkogenik bilateral).",
        "verbalScript": "Pada parenkim paru tampak bercak infiltrat fibroeksudatif inhomogen luas di apeks hingga lapang tengah paru kanan disertai lesi kavitas berdinding tebal ukuran sekitar 3,5 cm di subklavikula kanan tanpa air-fluid level, serta bercak infiltrat retikulonodular disertai kavitas kecil di lapang atas-tengah paru kiri."
      },
      {
        "taxonomyId": "core_cxr_diaphragm",
        "label": "Kedua Hemidiafragma",
        "abcdefTag": "D - Diaphragm",
        "status": "normal",
        "findingText": "Kedua hemidiafragma melengkung licin (dome-shaped), kubah kanan normal sedikit lebih tinggi daripada kiri, tampak udara fundus gaster di bawah hemidiafragma kiri, tidak tampak udara bebas subdiafragma.",
        "verbalScript": "Kedua hemidiafragma tampak licin dengan lengkungan normal, tidak tampak udara bebas subdiafragma."
      },
      {
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Pleura & Sinus Kostofrenikus",
        "abcdefTag": "B/D - Pleura & Angles",
        "status": "normal",
        "findingText": "Kedua sinus kostofrenikus dan kardiofrenikus kanan serta kiri lancip/tajam; ruang pleura bersih tanpa penebalan, meniscus cairan, maupun garis pleura patologis.",
        "verbalScript": "Kedua sudut kostofrenikus kanan dan kiri lancip; pleura tidak tampak efusi, penebalan, maupun pneumotoraks."
      },
      {
        "taxonomyId": "core_cxr_bones",
        "label": "Tulang Dinding Toraks",
        "abcdefTag": "E - Bones",
        "status": "normal",
        "findingText": "Klavikula, skapula, kostae anterior-posterior, humerus proksimal, dan korpus vertebra torakal yang tervisualisasi kesan intak; tidak tampak garis fraktur atau lesi litik/blastik; sela iga simetris.",
        "verbalScript": "Tulang-tulang dinding toraks yang tervisualisasi kesan intak, tidak tampak fraktur maupun lesi tulang."
      },
      {
        "taxonomyId": "core_cxr_soft_tissue_devices",
        "label": "Jaringan Lunak & Alat Medis",
        "abcdefTag": "E/F - Soft Tissue & Devices",
        "status": "normal",
        "findingText": "Jaringan lunak ekstratorakal simetris baik, tidak tampak pembengkakan maupun emfisema subkutis; tidak tampak selang atau alat medis terpasang.",
        "verbalScript": "Jaringan lunak dinding toraks kesan baik, tidak tampak emfisema subkutis maupun alat medis terpasang."
      }
    ],
    "ctrMeasurement": {
      "evaluable": true,
      "invalidReason": "",
      "midlineX": 49.0,
      "rightHeartX": 33.5,
      "leftHeartX": 70.5,
      "heartYRight": 61.0,
      "heartYLeft": 64.0,
      "innerThoraxLeftX": 8.5,
      "innerThoraxRightX": 92.5,
      "thoraxY": 74.0,
      "calculatedCtrPercent": 44.0,
      "interpretation": "Normal (CTR 44,0% <= 50%)"
    },
    "rois": [
      {
        "id": "roi_tb_cavity_rul",
        "label": "Kavitas TB Aktif di Subklavikula / Lapang Atas Kanan",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 28.0,
        "y": 25.0,
        "r": 10.0,
        "finding": "Ruang radiolusen bulat-oval (~3,5 cm) berdinding cukup tebal dengan tepi dalam relatif rata, tanpa air-fluid level, dikelilingi konsolidasi fibroeksudatif.",
        "teachingTip": "Segmen apikal dan posterior lobus atas memiliki tekanan oksigen (PO2) tertinggi sehingga menjadi lokasi favorit reaktivasi Mycobacterium tuberculosis obligat aerob!"
      },
      {
        "id": "roi_tb_infiltrate_r",
        "label": "Infiltrat Fibroeksudatif & Nodul Satelit Paru Kanan",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 25.0,
        "y": 41.0,
        "r": 14.0,
        "finding": "Bercak konsolidasi patchy inhomogen dan retikulonodular meluas dari apeks hingga zona tengah-parahiler kanan.",
        "teachingTip": "Kombinasi kavitas + bercak infiltrat halus/fluffy ('cotton-wool') sekitarnya menandakan proses infeksi TB AKTIF, berbeda dengan garis kaku tajam pada TB lama."
      },
      {
        "id": "roi_tb_spread_l",
        "label": "Penyebaran Bronkogenik & Kavitas Kecil Lapang Atas-Tengah Kiri",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 74.0,
        "y": 34.0,
        "r": 13.0,
        "finding": "Bercak infiltrat patchy dan area lusen kavitas multipel di zona atas-tengah paru kiri.",
        "teachingTip": "Sekret kaseosa dari kavitas kanan yang dibatukkan dapat menyebar melalui percabangan bronkus ke paru kontralateral (bronchogenic spread) - klasifikasi TB Paru Lesi Luas!"
      },
      {
        "id": "roi_tb_hilum_r",
        "label": "Penebalan & Retraksi Ringan Hilus Kanan",
        "category": "pathology",
        "taxonomyId": "core_cxr_hila",
        "x": 36.0,
        "y": 48.0,
        "r": 9.0,
        "finding": "Hilus kanan tampak padat dan sedikit terangkat ke arah lobus atas kanan.",
        "teachingTip": "Selalu evaluasi posisi kedua hilus saat menemukan lesi di lobus atas paru."
      },
      {
        "id": "roi_tb_cp_sharp",
        "label": "Sinus Kostofrenikus Kanan & Kiri Tetap Lancip",
        "category": "anatomy",
        "taxonomyId": "core_cxr_pleura_angles",
        "x": 8.0,
        "y": 76.0,
        "r": 6.0,
        "finding": "Sudut kostofrenikus kanan (dan kiri di x=93, y=81) tetap tajam, menyingkirkan efusi pleura penyerta.",
        "teachingTip": "Cek sudut kostofrenikus pada setiap pasien TB untuk memastikan tidak ada pleuritis eksudativa TB atau empiema."
      }
    ],
    "triageDeck": [
      {
        "cardId": "cxr-03_ritual_id_marker",
        "taxonomyId": "ritual_lightbox_mounting",
        "label": "Konfirmasi 6 komponen surat pengantar, identitas film, dan pasang foto sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Wajib di Awal Setiap Stasiun Radiologi FKUI: Penguji menilai ritual verifikasi 6 item surat permintaan radiologi, kesesuaian identitas film, dan orientasi marker R di sisi kiri pemeriksa. Contoh kalimat baku: \"Saya konfirmasi surat pengantar dan identitas film sesuai, lalu memasang foto di lightbox sesuai marker anatomis.\""
      },
      {
        "cardId": "cxr-03_adeq_pira",
        "taxonomyId": "adeq_cxr_verdict",
        "label": "Menilai proyeksi PA/AP, lapang pandang, serta kelayakan teknis PIRA/PRIMA (Penetrasi, Inspirasi, Rotasi, Magnifikasi, Angulasi)",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Gerbang Kelayakan PIRA/PRIMA Menentukan Validitas Interpretasi: Tanpa menilai proyeksi dan PIRA terlebih dahulu, pemeriksa berisiko terjebak pseudokardiomegali atau crowding vaskular basal. Contoh kalimat baku: \"Proyeksi dan posisi dinilai terlebih dahulu, dilanjutkan evaluasi Penetrasi, Inspirasi, Rotasi, Magnifikasi, dan Angulasi.\""
      },
      {
        "cardId": "cxr-03_core_airway_mediastinum",
        "taxonomyId": "core_cxr_trachea",
        "label": "Melaporkan posisi trakea (tengah/tertarik/terdorong) dan lebar mediastinum superior",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti Sistematis Toraks (Airway & Mediastinum): Posisi trakea dan mediastinum wajib dilaporkan baik saat di tengah maupun saat mengalami deviasi dorong/tarik. Contoh kalimat baku: \"Trakea dievaluasi terhadap garis tengah prosesus spinosus diikuti evaluasi kontur mediastinum superior.\""
      },
      {
        "cardId": "cxr-03_core_heart_aorta",
        "taxonomyId": "core_cxr_heart",
        "label": "Mengevaluasi siluet jantung (beserta validitas CTR) dan konfigurasi arkus aorta",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #1 & #2 Syair Final Toraks FKUI: Jantung dan aorta selalu dilaporkan pada pembacaan sistematis toraks (dengan CTR bila PA layak, atau catatan keterbatasan bila AP/tertutup opasitas). Contoh kalimat baku: \"Jantung dievaluasi posisi, batas kanan-kiri, dan CTR (jika PA adekuat), dilanjutkan evaluasi elongasi/kalsifikasi aorta.\""
      },
      {
        "cardId": "cxr-03_core_hila_vessels",
        "taxonomyId": "core_cxr_hila",
        "label": "Melaporkan kedua hilus kanan-kiri dan distribusi corakan bronkovaskular",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #5 & #6 Syair Final Toraks FKUI: Ketebalan/posisi hilus serta ramai atau sepinya corakan bronkovaskular merupakan bagian wajib pemeriksaan sistematis. Contoh kalimat baku: \"Kedua hilus dan corakan bronkovaskular dievaluasi secara sistematis kanan dan kiri.\""
      },
      {
        "cardId": "cxr-03_core_parenchyma_zones",
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Membandingkan parenkim paru kanan dan kiri secara zig-zag dari apeks, zona tengah, hingga basal",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #7 Parenkim Kedua Paru: Perbandingan simetris kanan-kiri per zona mencegah terlewatnya infiltrat halus, kavitas apikal, atau lesi retrokardiak. Contoh kalimat baku: \"Parenkim kedua paru dibandingkan kanan dan kiri dari lapang atas, tengah, hingga bawah.\""
      },
      {
        "cardId": "cxr-03_core_diaphragm_pleura",
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Mengevaluasi kelengkungan kedua hemidiafragma, ketajaman sinus kostofrenikus/kardiofrenikus, dan pleura",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #8 & #9 Diafragma & Sinus Kostofrenikus: Wajib disebutkan tajam/lancip saat normal atau tumpul/tertutup/mendatar saat patologis. Contoh kalimat baku: \"Kedua hemidiafragma dan kedua sudut kostofrenikus kanan-kiri dievaluasi.\""
      },
      {
        "cardId": "cxr-03_core_bones_soft_devices",
        "taxonomyId": "core_cxr_bones",
        "label": "Melaporkan keutuhan tulang dinding toraks ('kesan intak'), jaringan lunak ekstratorakal, dan selang/alat medis",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #10 & #11 Tulang ('Kesan Intak') & Soft Tissue/Alat: Penguji FKUI menekankan kata kunci 'kesan intak' bila tulang normal, serta identifikasi emfisema subkutis dan alat medis (ETT/NGT/CVC/EKG). Contoh kalimat baku: \"Tulang-tulang dinding toraks kesan intak, jaringan lunak baik, dan dievaluasi ada tidaknya alat medis terpasang.\""
      },
      {
        "cardId": "cxr-03_wrong_organ_abd",
        "taxonomyId": "core_abd_psoas_line",
        "label": "Melaporkan ketegasan preperitoneal fat line, psoas line bilateral, dan distribusi udara usus hingga rektum",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Polos Abdomen / BNO: Preperitoneal fat line, psoas line, dan udara kavum pelvis adalah komponen sistematis Foto Polos Abdomen (BNO), bukan Foto Toraks. Contoh kalimat baku: \"Jangan sebut psoas line atau preperitoneal fat line saat membaca foto polos toraks.\""
      },
      {
        "cardId": "cxr-03_wrong_organ_msk",
        "taxonomyId": "core_msk_joint_space",
        "label": "Melaporkan penyempitan celah sendi femorotibial, sklerosis subkondral, dan derajat Kellgren-Lawrence",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Sendi / Osteoartritis Genu: Evaluasi celah sendi femorotibial dan grading Kellgren-Lawrence khusus untuk foto polos lutut (genu) muskuloskeletal. Contoh kalimat baku: \"Pada foto toraks, evaluasi tulang berfokus pada keutuhan klavikula, skapula, kostae, vertebra torakal, dan sela iga.\""
      },
      {
        "cardId": "cxr-03_cond_cav_loc_wall",
        "taxonomyId": "cond_cavity_wall_thickness",
        "label": "Melaporkan lokasi kavitas di apeks/lapang atas, ukuran, ketebalan dinding, dan karakter tepi dinding dalam",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Sub-Item Wajib Ketika Melihat Kavitas Paru!: Setiap kavitas wajib dideskripsikan lokasi zona, ukuran, tebal dinding, dan rata/tidaknya dinding bagian dalam. Contoh kalimat baku: \"Tampak kavitas di subklavikula kanan ukuran +/-3,5 cm berdinding cukup tebal dengan tepi dalam relatif rata.\""
      },
      {
        "cardId": "cxr-03_cond_cav_no_afl",
        "taxonomyId": "cond_cavity_afl",
        "label": "Melaporkan ada atau tidaknya gambaran air-fluid level di dalam kavitas serta infiltrat satelit/bronkogenik di sekitarnya",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Pembeda Kunci TB Paru Berkavitas vs Abses Paru!: Kavitas TB paru umumnya kosong udara tanpa air-fluid level dan disertai infiltrat fibroeksudatif/nodul satelit di apeks. Contoh kalimat baku: \"Tidak tampak air-fluid level di dalam kavitas, disertai bercak infiltrat fibroeksudatif bilateral di sekitarnya.\""
      },
      {
        "cardId": "cxr-03_fict_meniscus",
        "taxonomyId": "cond_effusion_upper_border",
        "label": "Melaporkan adanya meniscus sign cekung di basal hemitoraks kanan dengan pendorongan trakea ke kiri",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Kedua Sinus Kostofrenikus Lancip - Tidak Ada Efusi Pleura!: Meniscus sign hanya dilaporkan bila tampak akumulasi cairan bebas di rongga pleura yang menumpulkan sudut kostofrenikus. Contoh kalimat baku: \"Kedua sudut kostofrenikus kanan dan kiri lancip, tidak tampak efusi pleura.\""
      },
      {
        "cardId": "cxr-03_fict_old_tb_only",
        "taxonomyId": "cond_fibro_components",
        "label": "Menyimpulkan lesi murni bekas TB lama inaktif (fibrokalsifikasi tenang) tanpa proses aktif",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Bahaya Klinis: Ini TB Paru AKTif Lesi Luas yang Sangat Menular!: Adanya kavitas terbuka dan bercak infiltrat eksudatif halus/patchy ('cloudy/fluffy') menunjukkan aktivitas bakteri tinggi, bukan sekadar jaringan parut kalsifikasi tenang. Contoh kalimat baku: \"Kesan mengarah ke Tuberkulosis Paru Aktif Lesi Luas dengan kavitas.\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "cond_cavity_location",
        "label": "Lokasi zona/lobus kavitas (apeks/subklavikula kanan & lapang atas-tengah kiri)",
        "expectedValue": "Predominan di segmen apikal-posterior lapang atas paru kanan disertai penyebaran ke lapang atas-tengah kiri.",
        "whyMandatory": "Lokasi apeks/lapang atas merupakan ciri kardinal TB paru pascaprimer dewasa."
      },
      {
        "taxonomyId": "cond_cavity_count_size",
        "label": "Jumlah dan estimasi ukuran diameter kavitas",
        "expectedValue": "Kavitas utama di subklavikula kanan berdiameter +/- 3,5 cm disertai kavitas lebih kecil multipel.",
        "whyMandatory": "Menentukan luas kerusakan parenkim (TB lesi minimal vs lesi luas)."
      },
      {
        "taxonomyId": "cond_cavity_wall_thickness",
        "label": "Ketebalan dinding kavitas dan karakter tepi dalam",
        "expectedValue": "Dinding kavitas sedang-tebal dengan tepi dalam relatif rata.",
        "whyMandatory": "Membedakan kavitas infeksi TB dari bula emfisema berdinding setipis rambut atau karsinoma skuamosa nekrotik berdinding noduler ireguler."
      },
      {
        "taxonomyId": "cond_cavity_afl",
        "label": "Ada/tidaknya air-fluid level di dalam kavitas (pertinent negative penting!)",
        "expectedValue": "Tidak tampak air-fluid level di dalam kavitas.",
        "whyMandatory": "Ketiadaan air-fluid level membedakan kavitas TB paru klasik dari abses paru piogenik akut."
      },
      {
        "taxonomyId": "cond_cavity_surrounding",
        "label": "Gambaran infiltrat fibroeksudatif & lesi satelit di parenkim sekitarnya",
        "expectedValue": "Dikelilingi bercak infiltrat fibroeksudatif inhomogen dan penyebaran bronkogenik kontralateral.",
        "whyMandatory": "Membuktikan aktivitas proses inflamasi eksudatif aktif."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Tuberkulosis (TB) Paru Aktif Lesi Luas Berkavitas",
      "fkuiImpression": "Kesan: Gambaran kavitas berdinding tebal di lapang atas/subklavikula paru kanan disertai bercak infiltrat fibroeksudatif inhomogen bilateral di kedua lapang atas-tengah paru, mengarah ke Tuberkulosis (TB) Paru Aktif Lesi Luas.",
      "differentialDiagnoses": [
        "Infeksi jamur paru kronis / Aspergillosis pulmonal kronis berkavitas",
        "Pneumonia nekrotikans / Abses paru multipel",
        "Infeksi mikobakterium nontuberkulosis (NTM)"
      ],
      "technicalLimitationNote": "Tidak ada keterbatasan teknis; foto PA erect memenuhi seluruh kriteria PIRA.",
      "immediateAction": "Konfirmasi bakteriologis segera dengan pemeriksaan Tes Cepat Molekuler (TCM / GeneXpert MTB/RIF) sputum, edukasi etika batuk & isolasi respirasi, serta inisiasi regimen OAT lini pertama sesuai pedoman nasional.",
      "fullOralScript": "Selamat pagi Dok, izin membaca foto polos toraks proyeksi PA posisi berdiri atas nama Tn. Rizky Ramadhan, 27 tahun, tanggal 11 November 2025. Identitas dan marker telah sesuai, lapang pandang mencakup kedua apeks hingga kedua sudut kostofrenikus. Kelayakan PIRA: penetrasi cukup, inspirasi cukup setinggi iga posterior ke-10, rotasi simetris dengan skapula di luar lapang paru, proyeksi PA sehingga CTR valid, angulasi klavikula normal di T3; foto layak baca. Pembacaan sistematis: Jantung posisi normal, tidak membesar dengan CTR sekitar 44%. Aorta normal. Trakea relatif di tengah, mediastinum superior tidak melebar. Hilus kanan tampak menebal dan sedikit tertarik ke kranial; corakan bronkovaskular kasar di kedua lapang atas-tengah. Pada parenkim paru tampak bercak infiltrat fibroeksudatif inhomogen luas di apeks hingga lapang tengah paru kanan disertai lesi kavitas ukuran sekitar 3,5 cm di subklavikula kanan berdinding cukup tebal dengan tepi dalam rata tanpa air-fluid level, serta tampak pula bercak infiltrat dan kavitas lebih kecil di lapang atas-tengah paru kiri. Kedua hemidiafragma licin normal, kedua sinus kostofrenikus kanan dan kiri lancip, tidak tampak efusi maupun pneumotoraks. Tulang-tulang dinding toraks kesan intak, jaringan lunak ekstratorakal baik. Kesan: Gambaran kavitas di lapang atas paru kanan disertai infiltrat fibroeksudatif bilateral kedua lapang atas-tengah paru, mengarah ke TB Paru Aktif Lesi Luas, DD/ infeksi jamur paru kronis atau pneumonia nekrotikans. Saran pemeriksaan TCM sputum.",
      "vivaQuestions": [
        {
          "question": "Bagaimana cara Anda membedakan gambaran radiologis TB Paru Aktif dengan Bekas TB / TB Paru Lama pada foto toraks?",
          "expectedAnswer": "TB Paru Aktif ditandai oleh bercak infiltrat eksudatif berbatas kabur ('berawan/fluffy'), konsolidasi patchy, nodul satelit/tree-in-bud, dan/atau kavitas terbuka (terutama di apeks/lapang atas). Sebaliknya, TB Lama (inaktif) ditandai oleh garis-garis fibrotik tajam kaku, bintik kalsifikasi berdensitas sangat putih tegas, penebalan/kalsifikasi pleura (schwarte), serta tanda kehilangan volume kronis (penarikan trakea, elevasi hilus, tenting diafragma) tanpa bercak infiltrat lunak baru."
        },
        {
          "question": "Mengapa lesi TB paru pascaprimer dewasa paling sering ditemukan di segmen apikal dan posterior lobus superior?",
          "expectedAnswer": "Karena Mycobacterium tuberculosis bersifat aerob obligat; pada posisi tegak, rasio ventilasi terhadap perfusi (V/Q) tertinggi berada di apeks paru sehingga tekanan parsial oksigen alveolar paling tinggi dan aliran limfatik lebih lambat, sangat mendukung replikasi basil TB."
        }
      ]
    }
  },
  {
    "id": "cxr-04",
    "number": 4,
    "title": "Bekas TB / Sekuele TB Paru Lama (Fibrokalsifikasi, Schwarte Pleura Kalsifikasi & Penarikan Trakea)",
    "blindTitle": "Kasus #04: Foto Polos Toraks - Skrining Pra-Operasi Elektif Hernia Inguinalis",
    "subtitle": "Kontras Kronisitas TB: Garis Fibrotik Kasar, Kalsifikasi Pleura Tebal (Schwarte), Sela Iga Menyempit & Penarikan Trakea Ipsilateral",
    "organCategory": "toraks",
    "modality": "Foto Polos Toraks",
    "projection": "PA Erect",
    "isEnrichment": false,
    "isEmergency": false,
    "difficulty": "sedang",
    "fkuiReferenceMatch": "Melatih identifikasi pola fibrotik/kalsifikasi kronis, kehilangan volume hemitoraks, & penarikan trakea ipsilateral (penyamaan_persepsi hlm. 42 & 46)",
    "image": {
      "localPath": "assets/cases/cxr-04-tb-paru-lama.jpg",
      "filename": "cxr-04-tb-paru-lama.jpg",
      "width": 1007,
      "height": 1109,
      "markerText": "Orientasi standar PA digital (arkus aorta, apeks jantung, dan udara kolon fleksura lienalis/gaster di sisi kiri pasien / kanan layar)",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:Pleurosis calcarea nach Tuberculose 001.jpg",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3APleurosis_calcarea_nach_Tuberculose_001.jpg",
        "author": "Hellerhoff",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      }
    },
    "vignette": {
      "patientName": "Tn. Slamet Rahardjo",
      "age": 61,
      "sex": "Laki-laki",
      "dob": "22-04-1964",
      "mrn": "RM-2025-41209",
      "examDate": "13-11-2025",
      "addressPhone": "Jl. Matraman Dalam II No. 7, Jakarta Pusat / 0815-9940-2218",
      "referringDoctor": "dr. Hendri Kusuma, Sp.An (0811-8432-090)",
      "chiefComplaint": "Evaluasi rontgen toraks pra-operasi elektif hernia inguinalis; pasien memiliki riwayat pengobatan TB paru dan cairan pleura kanan tuntas 18 tahun silam.",
      "historyBrief": "Saat ini tidak ada demam, tidak ada batuk berdahak maupun batuk darah, berat badan stabil. Hanya merasa napas sedikit terbatas bila naik tangga cepat sejak belasan tahun lalu.",
      "physicalExam": "Inspeksi dada asimetris: hemitoraks kanan tampak lebih pipih dan tertinggal saat inspirasi dengan sela iga kanan menyempit. Trakea teraba agak bergeser ke kanan. Perkusi redup di hemitoraks kanan lateral-bawah, suara napas melemah tanpa ronki basah.",
      "vitals": {
        "bp": "130/80 mmHg",
        "hr": "76 x/menit",
        "rr": "18 x/menit",
        "temp": "36,5 C",
        "spo2": "96% udara ruang"
      },
      "clinicalIndication": "Evaluasi pra-anestesi pada pasien dengan riwayat TB paru dan pleuritis TB tuntas pengobatan 18 tahun lalu.",
      "requestedExamPosition": "Foto Polos Toraks Proyeksi PA Posisi Berdiri (Erect)",
      "doorPrompt": "Pasien laki-laki berusia 61 tahun datang dengan keluhan: Evaluasi rontgen toraks pra-operasi elektif hernia inguinalis; pasien memiliki riwayat pengobatan TB paru dan cairan pleura kanan tuntas 18 tahun silam. Lakukan ritual verifikasi identitas & surat pengantar, pemasangan foto sesuai marker, penilaian kelayakan PIRA/PRIMA, pembacaan sistematis 11 item, serta sampaikan Kesan Overall dan diagnosis banding kepada penguji!"
    },
    "adequacy": {
      "framework": "PIRA / PRIMA",
      "isAdequate": true,
      "ctrValid": false,
      "ctrInvalidReason": "Deformitas retraksi fibrotoraks kanan menarik jantung/mediastinum ke kanan serta batas pleura-mediastinum kanan mengalami kalsifikasi tebal",
      "projection": "PA (Posteroanterior)",
      "position": "Berdiri (Erect)",
      "markerAndFov": "Marker: Orientasi standar PA digital (arkus aorta, apeks jantung, dan udara kolon fleksura lienalis/gaster di sisi kiri pasien / kanan layar). FOV: Mencakup kedua apeks hingga kedua sudut kostofrenikus.",
      "penetration": "Korpus vertebra torakal dan densitas kalsium plak pleura tervisualisasi tajam.",
      "inspiration": "Paru kiri mengembang optimal hingga iga posterior ke-10; hemitoraks kanan mengalami restriksi volume kronis.",
      "rotation": "Posisi pasien tegak lurus kaset dengan kedua skapula di luar lapangan paru.",
      "magnification": "Retraksi volume hemitoraks kanan berat dan schwarte/kalsifikasi pleura menggeser serta mengaburkan batas kanan mediastinum. Pengukuran CTR konvensional terdistorsi oleh retraksi fibrotoraks kanan.",
      "angulation": "Klavikula mendatar namun klavikula kanan sedikit lebih rendah akibat penciutan volume hemitoraks kanan.",
      "verdict": "Layak baca",
      "oralScript": "Proyeksi PA berdiri, penetrasi cukup, inspirasi paru sehat cukup setinggi iga posterior ke-10, skapula di luar lapang paru, tidak tampak rotasi teknis; foto layak baca."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_cxr_heart",
        "label": "Jantung & CTR",
        "abcdefTag": "C - Cardiac",
        "status": "abnormal",
        "findingText": "Siluet jantung dan mediastinum tertarik bergeser ringan ke arah kanan (ipsilateral lesi); kontur ventrikel kiri baik tanpa tanda kardiomegali ruang jantung.",
        "verbalScript": "Jantung tampak sedikit tertarik ke arah kanan mengikuti penciutan volume hemitoraks kanan, kesan tidak tampak pembesaran ruang jantung."
      },
      {
        "taxonomyId": "core_cxr_aorta",
        "label": "Aorta",
        "abcdefTag": "C - Great Vessels",
        "status": "normal",
        "findingText": "Arkus aorta tampak sedikit elongasi ringan sesuai usia tanpa dilatasi aneurismatik.",
        "verbalScript": "Arkus aorta tampak sedikit elongasi sesuai usia."
      },
      {
        "taxonomyId": "core_cxr_trachea",
        "label": "Trakea & Bronkus Utama",
        "abcdefTag": "A - Airway",
        "status": "abnormal",
        "findingText": "Kolom udara trakea tampak jelas TERTARIK deviasi melengkung ke arah KANAN (ipsilateral hemitoraks yang menyusut).",
        "verbalScript": "Trakea tampak mengalami deviasi tertarik ke arah kanan."
      },
      {
        "taxonomyId": "core_cxr_mediastinum",
        "label": "Mediastinum Superior",
        "abcdefTag": "C - Mediastinum",
        "status": "normal",
        "findingText": "Mediastinum superior tidak melebar, batas paratrakeal tegas.",
        "verbalScript": "Mediastinum superior tidak melebar."
      },
      {
        "taxonomyId": "core_cxr_hila",
        "label": "Kedua Hilus",
        "abcdefTag": "B/C - Hila",
        "status": "abnormal",
        "findingText": "Hilus kanan tertarik ke arah superolateral/ipsilateral; hilus kiri dalam batas normal.",
        "verbalScript": "Hilus kanan tertarik ke arah ipsilateral, sedangkan hilus kiri normal."
      },
      {
        "taxonomyId": "core_cxr_bronchovascular",
        "label": "Corakan Bronkovaskular",
        "abcdefTag": "B/C - Vessels",
        "status": "normal",
        "findingText": "Corakan bronkovaskular kedua paru terdistribusi baik (< 2/3 medial lapang paru), meruncing ke perifer, tidak meningkat dan tidak tampak sefalisasi.",
        "verbalScript": "Corakan bronkovaskular kedua paru dalam batas normal, tidak meningkat."
      },
      {
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Parenkim Paru Kanan & Kiri",
        "abcdefTag": "B - Breathing / Lungs",
        "status": "abnormal",
        "findingText": "Hemitoraks kanan mengalami kehilangan volume nyata (volume loss) disertai garis-garis fibrotik kasar di lapang atas-tengah kanan tanpa bercak konsolidasi eksudatif lunak maupun kavitas aktif. Paru kiri tampak bersih dengan hiperinflasi kompensatoar.",
        "verbalScript": "Pada paru kanan tampak penyusutan volume disertai pita-pita fibrotik kronis tanpa infiltrat eksudatif baru maupun kavitas; paru kiri bersih dengan hiperinflasi kompensatoar."
      },
      {
        "taxonomyId": "core_cxr_diaphragm",
        "label": "Kedua Hemidiafragma",
        "abcdefTag": "D - Diaphragm",
        "status": "abnormal",
        "findingText": "Hemidiafragma kanan tampak terangkat (elevasi) dan kaku mendatar/tenting akibat perlengketan pleura fibrokalsifikasi; hemidiafragma kiri melengkung licin normal.",
        "verbalScript": "Hemidiafragma kanan tampak terangkat dan kaku akibat perlengketan pleura, sedangkan hemidiafragma kiri licin normal."
      },
      {
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Pleura & Sinus Kostofrenikus",
        "abcdefTag": "B/D - Pleura & Angles",
        "status": "abnormal",
        "findingText": "Tampak penebalan pleura masif disertai plak kalsifikasi berdensitas sangat tinggi (pleurosis calcarea / calcified fibrothorax / schwarte pleura) yang membungkus apeks, dinding lateral, hingga basal paru kanan serta menumpulkan sudut kostofrenikus kanan. Sinus kostofrenikus kiri lancip.",
        "verbalScript": "Pada pleura kanan tampak penebalan pleura tebal disertai kalsifikasi padat (schwarte kalsifikasi) dari apeks hingga basal yang menumpulkan sudut kostofrenikus kanan; sudut kostofrenikus kiri lancip."
      },
      {
        "taxonomyId": "core_cxr_bones",
        "label": "Tulang Dinding Toraks",
        "abcdefTag": "E - Bones",
        "status": "abnormal",
        "findingText": "Tulang-tulang dinding toraks kesan intak tanpa garis fraktur, namun tampak penyempitan sela-sela iga (rib crowding) pada seluruh hemitoraks kanan akibat fibrotoraks kronis.",
        "verbalScript": "Tulang dinding toraks kesan intak tanpa fraktur, namun sela-sela iga kanan tampak menyempit dibandingkan sisi kiri."
      },
      {
        "taxonomyId": "core_cxr_soft_tissue_devices",
        "label": "Jaringan Lunak & Alat Medis",
        "abcdefTag": "E/F - Soft Tissue & Devices",
        "status": "normal",
        "findingText": "Jaringan lunak ekstratorakal simetris baik, tidak tampak pembengkakan maupun emfisema subkutis; tidak tampak selang atau alat medis terpasang.",
        "verbalScript": "Jaringan lunak dinding toraks kesan baik, tidak tampak emfisema subkutis maupun alat medis terpasang."
      }
    ],
    "ctrMeasurement": {
      "evaluable": false,
      "invalidReason": "Deformitas retraksi fibrotoraks kanan menarik jantung/mediastinum ke kanan serta batas pleura-mediastinum kanan mengalami kalsifikasi tebal",
      "midlineX": 49.0,
      "rightHeartX": 38.0,
      "leftHeartX": 79.0,
      "heartYRight": 63.0,
      "heartYLeft": 71.0,
      "innerThoraxLeftX": 14.0,
      "innerThoraxRightX": 90.0,
      "thoraxY": 76.0,
      "calculatedCtrPercent": 53.9,
      "interpretation": "Tidak valid untuk kardiomegali karena penyempitan diameter hemitoraks kanan (fibrotoraks) mengecilkan penyebut C secara mekanik."
    },
    "rois": [
      {
        "id": "roi_calcified_pleura",
        "label": "Schwarte & Kalsifikasi Pleura Tebal Kanan (Pleurosis Calcarea)",
        "category": "pathology",
        "taxonomyId": "core_cxr_pleura_angles",
        "x": 16.0,
        "y": 48.0,
        "r": 16.0,
        "finding": "Lapisan radioopak seputih tulang/kalsium yang membungkus pleura lateral hingga basal paru kanan.",
        "teachingTip": "Densitas seputih korteks tulang pada tepi pleura menandakan kalsifikasi kronis pasca pleuritis eksudativa TB / empiema lama (fibrotoraks kalsifikasi)."
      },
      {
        "id": "roi_apical_cap",
        "label": "Apical Pleural Cap Kalsifikasi & Fibrosis Apeks Kanan",
        "category": "pathology",
        "taxonomyId": "core_cxr_pleura_angles",
        "x": 31.0,
        "y": 20.0,
        "r": 11.0,
        "finding": "Tudung kalsifikasi tegas di apeks paru kanan disertai garis-garis fibrotik dan penyusutan apeks.",
        "teachingTip": "Batas lesi yang sangat tajam dan padat kalsium menunjukkan proses penyembuhan kronis (sekuele TB lama)."
      },
      {
        "id": "roi_trachea_pull_r",
        "label": "Penarikan Trakea ke Kanan (Ipsilateral Retraction)",
        "category": "pathology",
        "taxonomyId": "core_cxr_trachea",
        "x": 46.0,
        "y": 20.0,
        "r": 7.0,
        "finding": "Kolom udara trakea melengkung tertarik ke sisi kanan mendekati lesi fibrotik.",
        "teachingTip": "Hukum ruang rongga dada: Fibrosis & Atelektasis MENARIK trakea ke ipsilateral; Efusi masif & Tension pneumotoraks MENDORONG trakea ke kontralateral!"
      },
      {
        "id": "roi_elevated_diaph_r",
        "label": "Elevasi/Perlengketan Diafragma & Tumpulnya Sinus Kanan",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 24.0,
        "y": 78.0,
        "r": 12.0,
        "finding": "Hemidiafragma kanan terangkat rata/kaku dan sudut kostofrenikus kanan tertutup schwarte kalsifikasi.",
        "teachingTip": "Sudut kostofrenikus tumpul tidak selalu cairan bebas akut; bila disertai kalsifikasi dan penarikan sela iga, penyebabnya adalah penebalan/perlengketan pleura kronis (schwarte)!"
      },
      {
        "id": "roi_hyperinflation_l",
        "label": "Hiperinflasi Kompensatoar Paru Kiri Sehat",
        "category": "anatomy",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 70.0,
        "y": 42.0,
        "r": 16.0,
        "finding": "Hemitoraks kiri tampak lebih lebar dan radiolusen bersih dengan sela iga normal-lebar untuk mengompensasi restriksi paru kanan.",
        "teachingTip": "Selalu bandingkan lebar hemitoraks kanan vs kiri dari garis tengah vertebra untuk mengenali kehilangan volume kronis."
      }
    ],
    "triageDeck": [
      {
        "cardId": "cxr-04_ritual_id_marker",
        "taxonomyId": "ritual_lightbox_mounting",
        "label": "Konfirmasi 6 komponen surat pengantar, identitas film, dan pasang foto sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Wajib di Awal Setiap Stasiun Radiologi FKUI: Penguji menilai ritual verifikasi 6 item surat permintaan radiologi, kesesuaian identitas film, dan orientasi marker R di sisi kiri pemeriksa. Contoh kalimat baku: \"Saya konfirmasi surat pengantar dan identitas film sesuai, lalu memasang foto di lightbox sesuai marker anatomis.\""
      },
      {
        "cardId": "cxr-04_adeq_pira",
        "taxonomyId": "adeq_cxr_verdict",
        "label": "Menilai proyeksi PA/AP, lapang pandang, serta kelayakan teknis PIRA/PRIMA (Penetrasi, Inspirasi, Rotasi, Magnifikasi, Angulasi)",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Gerbang Kelayakan PIRA/PRIMA Menentukan Validitas Interpretasi: Tanpa menilai proyeksi dan PIRA terlebih dahulu, pemeriksa berisiko terjebak pseudokardiomegali atau crowding vaskular basal. Contoh kalimat baku: \"Proyeksi dan posisi dinilai terlebih dahulu, dilanjutkan evaluasi Penetrasi, Inspirasi, Rotasi, Magnifikasi, dan Angulasi.\""
      },
      {
        "cardId": "cxr-04_core_airway_mediastinum",
        "taxonomyId": "core_cxr_trachea",
        "label": "Melaporkan posisi trakea (tengah/tertarik/terdorong) dan lebar mediastinum superior",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti Sistematis Toraks (Airway & Mediastinum): Posisi trakea dan mediastinum wajib dilaporkan baik saat di tengah maupun saat mengalami deviasi dorong/tarik. Contoh kalimat baku: \"Trakea dievaluasi terhadap garis tengah prosesus spinosus diikuti evaluasi kontur mediastinum superior.\""
      },
      {
        "cardId": "cxr-04_core_heart_aorta",
        "taxonomyId": "core_cxr_heart",
        "label": "Mengevaluasi siluet jantung (beserta validitas CTR) dan konfigurasi arkus aorta",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #1 & #2 Syair Final Toraks FKUI: Jantung dan aorta selalu dilaporkan pada pembacaan sistematis toraks (dengan CTR bila PA layak, atau catatan keterbatasan bila AP/tertutup opasitas). Contoh kalimat baku: \"Jantung dievaluasi posisi, batas kanan-kiri, dan CTR (jika PA adekuat), dilanjutkan evaluasi elongasi/kalsifikasi aorta.\""
      },
      {
        "cardId": "cxr-04_core_hila_vessels",
        "taxonomyId": "core_cxr_hila",
        "label": "Melaporkan kedua hilus kanan-kiri dan distribusi corakan bronkovaskular",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #5 & #6 Syair Final Toraks FKUI: Ketebalan/posisi hilus serta ramai atau sepinya corakan bronkovaskular merupakan bagian wajib pemeriksaan sistematis. Contoh kalimat baku: \"Kedua hilus dan corakan bronkovaskular dievaluasi secara sistematis kanan dan kiri.\""
      },
      {
        "cardId": "cxr-04_core_parenchyma_zones",
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Membandingkan parenkim paru kanan dan kiri secara zig-zag dari apeks, zona tengah, hingga basal",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #7 Parenkim Kedua Paru: Perbandingan simetris kanan-kiri per zona mencegah terlewatnya infiltrat halus, kavitas apikal, atau lesi retrokardiak. Contoh kalimat baku: \"Parenkim kedua paru dibandingkan kanan dan kiri dari lapang atas, tengah, hingga bawah.\""
      },
      {
        "cardId": "cxr-04_core_diaphragm_pleura",
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Mengevaluasi kelengkungan kedua hemidiafragma, ketajaman sinus kostofrenikus/kardiofrenikus, dan pleura",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #8 & #9 Diafragma & Sinus Kostofrenikus: Wajib disebutkan tajam/lancip saat normal atau tumpul/tertutup/mendatar saat patologis. Contoh kalimat baku: \"Kedua hemidiafragma dan kedua sudut kostofrenikus kanan-kiri dievaluasi.\""
      },
      {
        "cardId": "cxr-04_core_bones_soft_devices",
        "taxonomyId": "core_cxr_bones",
        "label": "Melaporkan keutuhan tulang dinding toraks ('kesan intak'), jaringan lunak ekstratorakal, dan selang/alat medis",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #10 & #11 Tulang ('Kesan Intak') & Soft Tissue/Alat: Penguji FKUI menekankan kata kunci 'kesan intak' bila tulang normal, serta identifikasi emfisema subkutis dan alat medis (ETT/NGT/CVC/EKG). Contoh kalimat baku: \"Tulang-tulang dinding toraks kesan intak, jaringan lunak baik, dan dievaluasi ada tidaknya alat medis terpasang.\""
      },
      {
        "cardId": "cxr-04_wrong_organ_abd",
        "taxonomyId": "core_abd_psoas_line",
        "label": "Melaporkan ketegasan preperitoneal fat line, psoas line bilateral, dan distribusi udara usus hingga rektum",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Polos Abdomen / BNO: Preperitoneal fat line, psoas line, dan udara kavum pelvis adalah komponen sistematis Foto Polos Abdomen (BNO), bukan Foto Toraks. Contoh kalimat baku: \"Jangan sebut psoas line atau preperitoneal fat line saat membaca foto polos toraks.\""
      },
      {
        "cardId": "cxr-04_wrong_organ_msk",
        "taxonomyId": "core_msk_joint_space",
        "label": "Melaporkan penyempitan celah sendi femorotibial, sklerosis subkondral, dan derajat Kellgren-Lawrence",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Sendi / Osteoartritis Genu: Evaluasi celah sendi femorotibial dan grading Kellgren-Lawrence khusus untuk foto polos lutut (genu) muskuloskeletal. Contoh kalimat baku: \"Pada foto toraks, evaluasi tulang berfokus pada keutuhan klavikula, skapula, kostae, vertebra torakal, dan sela iga.\""
      },
      {
        "cardId": "cxr-04_trap_ap_ctr",
        "taxonomyId": "adeq_cxr_magnification",
        "label": "Menghitung rumus CTR > 50% sebagai dasar pasti menegakkan diagnosis Kardiomegali pada foto ini",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "JEBAKAN FATAL OSCE FKUI: CTR Tidak Valid pada Kondisi Ini!: Batas jantung tertutup seluruhnya oleh perselubungan masif (silhouette sign) sehingga diameter transversal jantung tidak dapat diukur. Contoh kalimat baku: \"Ukuran jantung tidak dapat dievaluasi menggunakan CTR karena keterbatasan proyeksi AP / tertutupnya batas siluet jantung.\""
      },
      {
        "cardId": "cxr-04_cond_fibro_retract",
        "taxonomyId": "cond_fibro_retraction",
        "label": "Melaporkan tanda retraksi volume ipsilateral: penarikan trakea ke kanan, penyempitan sela iga kanan, dan elevasi diafragma kanan",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Tanda Kardinal Fibrosis / Bekas TB Lama!: Jaringan parut fibrotik menyusut sehingga menarik struktur trakea, hilus, diafragma, dan iga ke arah lesi. Contoh kalimat baku: \"Tampak kehilangan volume hemitoraks kanan ditandai penarikan trakea ke kanan, penyempitan sela iga kanan, dan elevasi hemidiafragma kanan.\""
      },
      {
        "cardId": "cxr-04_cond_pleural_calc",
        "taxonomyId": "cond_fibro_pleural_cap",
        "label": "Melaporkan penebalan dan plak kalsifikasi pleura padat (schwarte / fibrotoraks kalsifikasi) serta ketiadaan infiltrat lunak baru",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Densitas Kalsium Tegas Menunjukkan Sekuele Pleuritis TB Lama: Plak kalsifikasi pleura yang mengelilingi paru kanan merupakan sekuele khas pleuritis eksudativa TB atau empiema lama. Contoh kalimat baku: \"Tampak penebalan disertai kalsifikasi pleura tebal di sepanjang dinding hemitoraks kanan tanpa infiltrat eksudatif aktif.\""
      },
      {
        "cardId": "cxr-04_fict_push_contra",
        "taxonomyId": "cond_effusion_mass_effect",
        "label": "Melaporkan pendorongan trakea dan mediastinum jauh ke sisi kiri (kontralateral) akibat desakan cairan bebas akut",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Terbalik Arah! Trakea TERTARIK ke Kanan, Bukan Terdorong ke Kiri!: Fibrotoraks/sekuele TB lama menyebabkan penyusutan volume (tarikan ipsilateral), kebalikan dari efusi pleura masif akut yang mendorong ke kontralateral. Contoh kalimat baku: \"Trakea tampak tertarik ke arah kanan (ipsilateral lesi).\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "cond_fibro_components",
        "label": "Garis-garis fibrotik & kalsifikasi padat tanpa infiltrat eksudatif halus baru atau kavitas aktif",
        "expectedValue": "Pita fibrotik dan kalsifikasi tebal tegas di hemitoraks kanan tanpa infiltrat berawan baru.",
        "whyMandatory": "Memastikan lesi bersifat sekuele kronis, bukan reaktivasi akut."
      },
      {
        "taxonomyId": "cond_fibro_retraction",
        "label": "Tanda kehilangan volume / retraksi kronis ipsilateral (penarikan trakea, penyempitan sela iga, elevasi diafragma)",
        "expectedValue": "Trakea tertarik ke kanan, sela iga kanan menyempit, hemidiafragma kanan terangkat.",
        "whyMandatory": "Membuktikan mekanisme retraksi jaringan parut."
      },
      {
        "taxonomyId": "cond_fibro_pleural_cap",
        "label": "Penebalan & kalsifikasi pleura (apical cap / schwarte / fibrotoraks)",
        "expectedValue": "Schwarte pleura berkalsifikasi luas membungkus paru kanan.",
        "whyMandatory": "Menjelaskan restriksi pengembangan paru kanan dan tumpulnya sudut kostofrenikus kronis."
      },
      {
        "taxonomyId": "cond_fibro_compensatory",
        "label": "Hiperinflasi kompensatoar pada paru kontralateral",
        "expectedValue": "Paru kiri mengembang kompensatoar dengan parenkim bersih.",
        "whyMandatory": "Melengkapi evaluasi keseimbangan volume kedua paru."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Bekas TB Paru & Fibrotoraks Kalsifikasi Kanan (Pleurosis Calcarea Post-TB)",
      "fkuiImpression": "Kesan: Gambaran penebalan dan kalsifikasi pleura luas (pleurosis calcarea / fibrotoraks kalsifikasi) di hemitoraks kanan disertai garis fibrotik dan tanda kehilangan volume kronis (penarikan trakea ke kanan, penyempitan sela iga kanan, elevasi diafragma kanan) tanpa infiltrat eksudatif aktif, sesuai dengan Sekuele TB Paru & Pleuritis TB Lama (Bekas TB).",
      "differentialDiagnoses": [
        "Fibrotoraks kalsifikasi pasca empiema bakterial non-TB atau hemotoraks traumatik lama",
        "Plak pleura kalsifikasi luas terkait pajanan asbes (asbestosis pleura - biasanya bilateral diaphragmatic)",
        "TB paru relaps (tetap disingkirkan secara klinis/bakteriologis bila muncul batuk baru)"
      ],
      "technicalLimitationNote": "Rasio CTR tidak dapat digunakan untuk menilai kardiomegali karena penciutan mekanis diameter transversal hemitoraks kanan.",
      "immediateAction": "Lakukan spirometri pra-operasi untuk menilai derajat gangguan ventilasi restriktif akibat fibrotoraks kanan; tidak diberikan terapi OAT ulang selama pasien asimtomatik tanpa bukti TB aktif.",
      "fullOralScript": "Selamat pagi Dok, izin membaca foto polos toraks proyeksi PA berdiri atas nama Tn. Slamet Rahardjo, 61 tahun, tanggal 13 November 2025. Identitas dan marker sesuai, lapang pandang adekuat, penetrasi cukup, inspirasi paru sehat cukup setinggi iga posterior ke-10, skapula di luar lapang paru; foto layak baca. Pembacaan sistematis: Jantung tampak tertarik ringan ke kanan mengikuti penciutan volume hemitoraks kanan, kesan ruang jantung tidak membesar namun CTR tidak valid dihitung karena penyempitan rongga toraks kanan. Aorta elongasi ringan sesuai usia. Trakea tampak jelas tertarik deviasi ke arah kanan; mediastinum ikut bergeser ke kanan. Hilus kanan tertarik ke ipsilateral, hilus kiri normal. Pada pleura dan parenkim kanan tampak penebalan pleura masif disertai kalsifikasi padat (pleurosis calcarea / schwarte) yang membungkus apeks, dinding lateral, hingga basal kanan dan menumpulkan sudut kostofrenikus kanan, disertai garis fibrotik tanpa infiltrat eksudatif baru maupun kavitas. Paru kiri bersih dengan hiperinflasi kompensatoar dan sudut kostofrenikus kiri lancip. Hemidiafragma kanan terangkat kaku, kiri licin normal. Tulang dinding toraks kesan intak tanpa fraktur, namun sela iga kanan menyempit. Jaringan lunak baik. Kesan: Fibrotoraks kalsifikasi kanan disertai garis fibrotik dan retraksi volume hemitoraks kanan tanpa tanda proses aktif, mengarah ke sekuele TB paru dan pleuritis TB lama.",
      "vivaQuestions": [
        {
          "question": "Mengapa pada pasien ini sudut kostofrenikus kanan tampak tumpul namun Anda tidak mendiagnosisnya sebagai efusi pleura akut?",
          "expectedAnswer": "Karena opasitas di tepi pleura berdensitas kalsium sangat tinggi (kalsifikasi tegas), disertai tanda penciutan volume kronis hemitoraks kanan berupa penyempitan sela iga dan penarikan trakea ke kanan (ipsilateral), serta anamnesis riwayat TB 18 tahun lalu tanpa keluhan akut - khas schwarte / fibrotoraks kalsifikasi."
        },
        {
          "question": "Dari 5 tingkatan densitas dasar sinar-X yang diajarkan di FKUI, berada di tingkat manakah lesi pleura pada kasus ini?",
          "expectedAnswer": "Berada pada tingkat paling radioopak alami tubuh yaitu densitas Tulang / Kalsium (urutan dari paling radiolusen ke radioopak: 1. Udara, 2. Lemak, 3. Cairan, 4. Jaringan Lunak, 5. Tulang/Kalsium, diikuti logam)."
        }
      ]
    }
  },
  {
    "id": "cxr-05",
    "number": 5,
    "title": "Pneumonia Lobaris Lobus Superior Paru Kanan (Air Bronchogram & Batas Fisura Tegas)",
    "blindTitle": "Kasus #05: Foto Polos Toraks - Demam Tinggi Menggigil & Batuk Produktif 4 Hari",
    "subtitle": "Konsolidasi Alveolar Homogen Lobus Atas Kanan Berbatas Tegas Fisura Horizontalis, Air Bronchogram (+) & Trakea Tetap Midline",
    "organCategory": "toraks",
    "modality": "Foto Polos Toraks",
    "projection": "PA Erect",
    "isEnrichment": false,
    "isEmergency": false,
    "difficulty": "mudah",
    "fkuiReferenceMatch": "Pohon Diagnosis Parenkim FKUI #1: Konsolidasi Homogen + Air Bronchogram -> Pneumonia Lobaris (penyamaan_persepsi hlm. 42 & 46)",
    "image": {
      "localPath": "assets/cases/cxr-05-pneumonia-lobaris.jpg",
      "filename": "cxr-05-pneumonia-lobaris.jpg",
      "width": 1438,
      "height": 1403,
      "markerText": "Orientasi standar PA digital (arkus aorta berkalsifikasi di sisi kiri pasien / kanan layar)",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:Lobaerpneumonie rechter Oberlappen 89W - CR pa - 001.jpg",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ALobaerpneumonie_rechter_Oberlappen_89W_-_CR_pa_-_001.jpg",
        "author": "Hellerhoff",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "vignette": {
      "patientName": "Ny. Sumiyati Kartono",
      "age": 78,
      "sex": "Perempuan",
      "dob": "08-09-1947",
      "mrn": "RM-2025-50922",
      "examDate": "15-11-2025",
      "addressPhone": "Jl. Cempaka Putih Barat No. 12, Jakarta Pusat / 0812-6650-9811",
      "referringDoctor": "dr. Rina Permatasari, Sp.PD-KP (0816-7731-405)",
      "chiefComplaint": "Demam tinggi menggigil mendadak sejak 4 hari yang lalu disertai batuk produktif dahak berwarna karat (rusty sputum) dan nyeri dada kanan saat menarik napas dalam.",
      "historyBrief": "Keluhan diawali ISPA ringan seminggu lalu kemudian memburuk cepat disertai sesak napas saat berjalan ke kamar mandi. Riwayat hipertensi lama.",
      "physicalExam": "Tampak sakit sedang, takipnea ringan. Fremitus taktil meningkat di dada kanan atas, perkusi redup di dada kanan atas sampai sela iga IV, auskultasi terdengar suara napas bronkial dan ronki basah halus krepitasi inspirasi akhir di lapang atas kanan.",
      "vitals": {
        "bp": "142/84 mmHg",
        "hr": "104 x/menit",
        "rr": "26 x/menit",
        "temp": "39,1 C",
        "spo2": "93% udara ruang"
      },
      "clinicalIndication": "Demam akut + batuk produktif + ronki/suara bronkial lobus atas kanan; suspek pneumonia komunitas (CAP).",
      "requestedExamPosition": "Foto Polos Toraks Proyeksi PA Posisi Berdiri (Erect)",
      "doorPrompt": "Pasien perempuan berusia 78 tahun datang dengan keluhan: Demam tinggi menggigil mendadak sejak 4 hari yang lalu disertai batuk produktif dahak berwarna karat (rusty sputum) dan nyeri dada kanan saat menarik napas dalam. Lakukan ritual verifikasi identitas & surat pengantar, pemasangan foto sesuai marker, penilaian kelayakan PIRA/PRIMA, pembacaan sistematis 11 item, serta sampaikan Kesan Overall dan diagnosis banding kepada penguji!"
    },
    "adequacy": {
      "framework": "PIRA / PRIMA",
      "isAdequate": true,
      "ctrValid": true,
      "ctrInvalidReason": "",
      "projection": "PA (Posteroanterior)",
      "position": "Berdiri (Erect)",
      "markerAndFov": "Marker: Orientasi standar PA digital (arkus aorta berkalsifikasi di sisi kiri pasien / kanan layar). FOV: Mencakup kedua apeks hingga kedua sudut kostofrenikus dan batas lateral dinding toraks.",
      "penetration": "Korpus vertebra torakal atas tampak jelas dan di balik jantung tampak samar.",
      "inspiration": "Kubah diafragma kanan berada setinggi sekitar iga anterior ke-6 / iga posterior ke-9.",
      "rotation": "Jarak ujung medial kedua klavikula terhadap prosesus spinosus relatif seimbang; skapula terlempar ke lateral.",
      "magnification": "Proyeksi PA berdiri sehingga evaluasi CTR dan arkus aorta valid. CTR valid dievaluasi.",
      "angulation": "Klavikula menyilang setinggi VTh 3.",
      "verdict": "Layak baca",
      "oralScript": "Proyeksi PA posisi berdiri, penetrasi cukup, inspirasi cukup setinggi iga posterior ke-9, rotasi simetris dengan skapula di luar lapang paru, angulasi normal. Foto layak baca."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_cxr_heart",
        "label": "Jantung & CTR",
        "abcdefTag": "C - Cardiac",
        "status": "abnormal",
        "findingText": "Jantung tampak membesar ringan-sedang sesuai usia lanjut/riwayat hipertensi dengan CTR sekitar 58% (> 50%), apeks bergeser ke laterokaudal.",
        "verbalScript": "Jantung tampak kardiomegali ringan-sedang dengan CTR sekitar 58%."
      },
      {
        "taxonomyId": "core_cxr_aorta",
        "label": "Aorta",
        "abcdefTag": "C - Great Vessels",
        "status": "abnormal",
        "findingText": "Arkus aorta tampak melebar/elongasi disertai plak kalsifikasi linier melengkung di dinding aortic knob (aterosklerosis aorta usia lanjut).",
        "verbalScript": "Aorta tampak elongasi disertai kalsifikasi pada dinding arkus aorta."
      },
      {
        "taxonomyId": "core_cxr_trachea",
        "label": "Trakea & Bronkus Utama",
        "abcdefTag": "A - Airway",
        "status": "normal",
        "findingText": "Kolom udara trakea berada di garis tengah (midline), kaliber lumen normal, tidak tampak deviasi; sudut karina lancip normal.",
        "verbalScript": "Trakea berada di tengah, tidak tampak deviasi ke kanan maupun ke kiri."
      },
      {
        "taxonomyId": "core_cxr_mediastinum",
        "label": "Mediastinum Superior",
        "abcdefTag": "C - Mediastinum",
        "status": "normal",
        "findingText": "Mediastinum superior tidak melebar, batas paratrakeal tegas.",
        "verbalScript": "Mediastinum superior tidak melebar."
      },
      {
        "taxonomyId": "core_cxr_hila",
        "label": "Kedua Hilus",
        "abcdefTag": "B/C - Hila",
        "status": "normal",
        "findingText": "Kedua hilus kanan dan kiri ukuran serta densitas normal, tidak tampak penebalan atau limfadenopati; posisi hilus kiri normal sedikit lebih tinggi dari kanan.",
        "verbalScript": "Kedua hilus kanan dan kiri tidak menebal, tidak melebar, dan posisi normal."
      },
      {
        "taxonomyId": "core_cxr_bronchovascular",
        "label": "Corakan Bronkovaskular",
        "abcdefTag": "B/C - Vessels",
        "status": "normal",
        "findingText": "Corakan bronkovaskular kedua paru terdistribusi baik (< 2/3 medial lapang paru), meruncing ke perifer, tidak meningkat dan tidak tampak sefalisasi.",
        "verbalScript": "Corakan bronkovaskular kedua paru dalam batas normal, tidak meningkat."
      },
      {
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Parenkim Paru Kanan & Kiri",
        "abcdefTag": "B - Breathing / Lungs",
        "status": "abnormal",
        "findingText": "Pada lobus superior paru kanan tampak perselubungan radioopak (konsolidasi) homogen yang dibatasi sangat tegas di tepi inferiornya oleh garis horizontal fisura minor (fissura horizontalis), disertai gambaran percabangan lusen air bronchogram di bagian medial-sentral konsolidasi. Tidak tampak kehilangan volume lobus (fisura tidak tertarik ke kranial, trakea tetap di tengah). Lapang tengah-bawah kanan dan seluruh paru kiri bersih.",
        "verbalScript": "Pada parenkim lobus atas paru kanan tampak konsolidasi radioopak homogen berbatas tegas di bagian inferior oleh fisura horizontalis, disertai gambaran air bronchogram positif tanpa tanda penarikan volume. Paru kanan bawah dan paru kiri bersih."
      },
      {
        "taxonomyId": "core_cxr_diaphragm",
        "label": "Kedua Hemidiafragma",
        "abcdefTag": "D - Diaphragm",
        "status": "normal",
        "findingText": "Kedua hemidiafragma melengkung licin (dome-shaped), kubah kanan normal sedikit lebih tinggi daripada kiri, tampak udara fundus gaster di bawah hemidiafragma kiri, tidak tampak udara bebas subdiafragma.",
        "verbalScript": "Kedua hemidiafragma tampak licin dengan lengkungan normal, tidak tampak udara bebas subdiafragma."
      },
      {
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Pleura & Sinus Kostofrenikus",
        "abcdefTag": "B/D - Pleura & Angles",
        "status": "normal",
        "findingText": "Kedua sinus kostofrenikus dan kardiofrenikus kanan serta kiri lancip/tajam; ruang pleura bersih tanpa penebalan, meniscus cairan, maupun garis pleura patologis.",
        "verbalScript": "Kedua sudut kostofrenikus kanan dan kiri lancip; pleura tidak tampak efusi, penebalan, maupun pneumotoraks."
      },
      {
        "taxonomyId": "core_cxr_bones",
        "label": "Tulang Dinding Toraks",
        "abcdefTag": "E - Bones",
        "status": "normal",
        "findingText": "Klavikula, skapula, kostae anterior-posterior, humerus proksimal, dan korpus vertebra torakal yang tervisualisasi kesan intak; tidak tampak garis fraktur atau lesi litik/blastik; sela iga simetris.",
        "verbalScript": "Tulang-tulang dinding toraks yang tervisualisasi kesan intak, tidak tampak fraktur maupun lesi tulang."
      },
      {
        "taxonomyId": "core_cxr_soft_tissue_devices",
        "label": "Jaringan Lunak & Alat Medis",
        "abcdefTag": "E/F - Soft Tissue & Devices",
        "status": "normal",
        "findingText": "Jaringan lunak ekstratorakal simetris baik, tidak tampak pembengkakan maupun emfisema subkutis; tidak tampak selang atau alat medis terpasang.",
        "verbalScript": "Jaringan lunak dinding toraks kesan baik, tidak tampak emfisema subkutis maupun alat medis terpasang."
      }
    ],
    "ctrMeasurement": {
      "evaluable": true,
      "invalidReason": "",
      "midlineX": 50.0,
      "rightHeartX": 33.0,
      "leftHeartX": 82.5,
      "heartYRight": 68.0,
      "heartYLeft": 72.0,
      "innerThoraxLeftX": 8.0,
      "innerThoraxRightX": 93.0,
      "thoraxY": 76.0,
      "calculatedCtrPercent": 58.2,
      "interpretation": "Kardiomegali komorbid usia lanjut/hipertensi (CTR 58,2% > 50%)"
    },
    "rois": [
      {
        "id": "roi_rul_consolidation",
        "label": "Konsolidasi Homogen Lobus Superior Paru Kanan",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 24.0,
        "y": 33.0,
        "r": 14.0,
        "finding": "Opasitas homogen mengisi ruang alveolar lobus atas kanan tanpa merusak volume lobus.",
        "teachingTip": "Eksudat radang menyebar antar-alveolus melalui pori-pori Kohn dan kanal Lambert hingga berhenti tepat di batas pleura viseralis fisura interlobaris."
      },
      {
        "id": "roi_horizontal_fissure",
        "label": "Batas Inferior Tegas Fisura Horizontalis (Minor)",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 21.0,
        "y": 47.0,
        "r": 11.0,
        "finding": "Garis batas mendatar sangat tajam setinggi iga anterior ke-4 yang memisahkan konsolidasi lobus atas kanan dari lobus medius/inferior yang masih berudara.",
        "teachingTip": "Fisura horizontalis yang tetap mendatar (tidak melengkung tertarik ke atas membentuk huruf S) membuktikan ini Pneumonia Lobaris, BUKAN Atelektasis lobus atas kanan!"
      },
      {
        "id": "roi_air_bronchogram",
        "label": "Air Bronchogram Sign Positif",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 34.0,
        "y": 34.0,
        "r": 8.0,
        "finding": "Percabangan silinder radiolusen gelap bronkus berisi udara yang dikelilingi alveolus putih berisi eksudat.",
        "teachingTip": "Air bronchogram positif memastikan lesi berada di parenkim alveolar (bukan di rongga pleura) dan bronkus proksimalnya paten (tidak tersumbat total oleh tumor/mucus plug)."
      },
      {
        "id": "roi_aortic_calc_05",
        "label": "Elongasi & Kalsifikasi Arkus Aorta (Cek Terakhir!)",
        "category": "pathology",
        "taxonomyId": "core_cxr_aorta",
        "x": 58.0,
        "y": 29.0,
        "r": 9.0,
        "finding": "Tonjolan arkus aorta membesar dengan garis kalsifikasi tipis melengkung di tepinya.",
        "teachingTip": "Cegah Satisfaction of Search! Meski konsolidasi lobus atas kanan sangat mencolok, tetap laporkan kalsifikasi arkus aorta dan CTR jantung seperti yang ditekankan penguji FKUI."
      },
      {
        "id": "roi_midline_trachea_05",
        "label": "Trakea Tetap di Tengah (Tanpa Pergeseran Volume)",
        "category": "anatomy",
        "taxonomyId": "core_cxr_trachea",
        "x": 48.0,
        "y": 17.0,
        "r": 6.0,
        "finding": "Kolom udara trakea tetap lurus di garis tengah.",
        "teachingTip": "Pertinent negative penting: trakea di tengah membedakan konsolidasi pneumonia dari atelektasis lobaris (menarik trakea) maupun efusi masif (mendorong trakea)."
      }
    ],
    "triageDeck": [
      {
        "cardId": "cxr-05_ritual_intro",
        "taxonomyId": "ritual_greeting_intro",
        "label": "Salam, perkenalan, konfirmasi identitas pasien & verifikasi klinis demam akut pada surat rontgen",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Korelasi klinis demam menggigil dan batuk produktif mengarahkan diferensial konsolidasi ke pneumonia lobaris akut."
      },
      {
        "cardId": "cxr-05_ritual_id_marker",
        "taxonomyId": "ritual_lightbox_mounting",
        "label": "Konfirmasi 6 komponen surat pengantar, identitas film, dan pasang foto sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Wajib di Awal Setiap Stasiun Radiologi FKUI: Penguji menilai ritual verifikasi 6 item surat permintaan radiologi, kesesuaian identitas film, dan orientasi marker R di sisi kiri pemeriksa. Contoh kalimat baku: \"Saya konfirmasi surat pengantar dan identitas film sesuai, lalu memasang foto di lightbox sesuai marker anatomis.\""
      },
      {
        "cardId": "cxr-05_adeq_pira",
        "taxonomyId": "adeq_cxr_verdict",
        "label": "Menilai proyeksi PA/AP, lapang pandang, serta kelayakan teknis PIRA/PRIMA (Penetrasi, Inspirasi, Rotasi, Magnifikasi, Angulasi)",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Gerbang Kelayakan PIRA/PRIMA Menentukan Validitas Interpretasi: Tanpa menilai proyeksi dan PIRA terlebih dahulu, pemeriksa berisiko terjebak pseudokardiomegali atau crowding vaskular basal. Contoh kalimat baku: \"Proyeksi dan posisi dinilai terlebih dahulu, dilanjutkan evaluasi Penetrasi, Inspirasi, Rotasi, Magnifikasi, dan Angulasi.\""
      },
      {
        "cardId": "cxr-05_core_airway_mediastinum",
        "taxonomyId": "core_cxr_trachea",
        "label": "Melaporkan posisi trakea (tengah/tertarik/terdorong) dan lebar mediastinum superior",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti Sistematis Toraks (Airway & Mediastinum): Posisi trakea dan mediastinum wajib dilaporkan baik saat di tengah maupun saat mengalami deviasi dorong/tarik. Contoh kalimat baku: \"Trakea dievaluasi terhadap garis tengah prosesus spinosus diikuti evaluasi kontur mediastinum superior.\""
      },
      {
        "cardId": "cxr-05_core_heart_aorta",
        "taxonomyId": "core_cxr_heart",
        "label": "Mengevaluasi siluet jantung (beserta validitas CTR) dan konfigurasi arkus aorta",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #1 & #2 Syair Final Toraks FKUI: Jantung dan aorta selalu dilaporkan pada pembacaan sistematis toraks (dengan CTR bila PA layak, atau catatan keterbatasan bila AP/tertutup opasitas). Contoh kalimat baku: \"Jantung dievaluasi posisi, batas kanan-kiri, dan CTR (jika PA adekuat), dilanjutkan evaluasi elongasi/kalsifikasi aorta.\""
      },
      {
        "cardId": "cxr-05_core_hila_vessels",
        "taxonomyId": "core_cxr_hila",
        "label": "Melaporkan kedua hilus kanan-kiri dan distribusi corakan bronkovaskular",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #5 & #6 Syair Final Toraks FKUI: Ketebalan/posisi hilus serta ramai atau sepinya corakan bronkovaskular merupakan bagian wajib pemeriksaan sistematis. Contoh kalimat baku: \"Kedua hilus dan corakan bronkovaskular dievaluasi secara sistematis kanan dan kiri.\""
      },
      {
        "cardId": "cxr-05_core_parenchyma_zones",
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Membandingkan parenkim paru kanan dan kiri secara zig-zag dari apeks, zona tengah, hingga basal",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #7 Parenkim Kedua Paru: Perbandingan simetris kanan-kiri per zona mencegah terlewatnya infiltrat halus, kavitas apikal, atau lesi retrokardiak. Contoh kalimat baku: \"Parenkim kedua paru dibandingkan kanan dan kiri dari lapang atas, tengah, hingga bawah.\""
      },
      {
        "cardId": "cxr-05_core_diaphragm_pleura",
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Mengevaluasi kelengkungan kedua hemidiafragma, ketajaman sinus kostofrenikus/kardiofrenikus, dan pleura",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #8 & #9 Diafragma & Sinus Kostofrenikus: Wajib disebutkan tajam/lancip saat normal atau tumpul/tertutup/mendatar saat patologis. Contoh kalimat baku: \"Kedua hemidiafragma dan kedua sudut kostofrenikus kanan-kiri dievaluasi.\""
      },
      {
        "cardId": "cxr-05_core_bones_soft_devices",
        "taxonomyId": "core_cxr_bones",
        "label": "Melaporkan keutuhan tulang dinding toraks ('kesan intak'), jaringan lunak ekstratorakal, dan selang/alat medis",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #10 & #11 Tulang ('Kesan Intak') & Soft Tissue/Alat: Penguji FKUI menekankan kata kunci 'kesan intak' bila tulang normal, serta identifikasi emfisema subkutis dan alat medis (ETT/NGT/CVC/EKG). Contoh kalimat baku: \"Tulang-tulang dinding toraks kesan intak, jaringan lunak baik, dan dievaluasi ada tidaknya alat medis terpasang.\""
      },
      {
        "cardId": "cxr-05_cond_fissure_abg",
        "taxonomyId": "cond_consolidation_air_bronchogram",
        "label": "Melaporkan konsolidasi homogen lobus atas kanan berbatas tegas fisura horizontalis disertai gambaran air bronchogram positif",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Deskripsi Emas Pneumonia Lobaris!: Kombinasi opasitas homogen lobaris + batas fisura tegas + air bronchogram positif adalah trias radiologis pneumonia lobaris. Contoh kalimat baku: \"Tampak konsolidasi homogen di lobus atas kanan berbatas tegas di inferior oleh fisura horizontalis dengan air bronchogram positif.\""
      },
      {
        "cardId": "cxr-05_cond_no_shift",
        "taxonomyId": "cond_consolidation_no_volume_loss",
        "label": "Melaporkan bahwa trakea tetap di tengah dan fisura tidak tertarik ke kranial (tidak ada volume loss)",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Pertinent Negative Kunci Pembeda dari Atelektasis Lobus Atas!: Pada pneumonia lobaris volume alveolus diisi eksudat sehingga volume lobus tetap normal (trakea tetap di tengah). Contoh kalimat baku: \"Trakea dan mediastinum tetap di tengah serta fisura horizontalis tidak tertarik ke atas.\""
      },
      {
        "cardId": "cxr-05_cond_fissure",
        "taxonomyId": "cond_consolidation_border",
        "label": "Batas inferior perselubungan yang tegas dibatasi oleh garis fisura horizontalis (fisura minor)",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Ciri anatomis khas konsolidasi Pneumonia Lobaris lobus superior kanan yang berhenti tajam di fisura minor."
      },
      {
        "cardId": "cxr-05_wrong_organ_abd",
        "taxonomyId": "core_abd_psoas_line",
        "label": "Melaporkan ketegasan preperitoneal fat line, psoas line bilateral, dan distribusi udara usus hingga rektum",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Polos Abdomen / BNO: Preperitoneal fat line, psoas line, dan udara kavum pelvis adalah komponen sistematis Foto Polos Abdomen (BNO), bukan Foto Toraks. Contoh kalimat baku: \"Jangan sebut psoas line atau preperitoneal fat line saat membaca foto polos toraks.\""
      },
      {
        "cardId": "cxr-05_wrong_organ_msk",
        "taxonomyId": "core_msk_joint_space",
        "label": "Melaporkan penyempitan celah sendi femorotibial, sklerosis subkondral, dan derajat Kellgren-Lawrence",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Sendi / Osteoartritis Genu: Evaluasi celah sendi femorotibial dan grading Kellgren-Lawrence khusus untuk foto polos lutut (genu) muskuloskeletal. Contoh kalimat baku: \"Pada foto toraks, evaluasi tulang berfokus pada keutuhan klavikula, skapula, kostae, vertebra torakal, dan sela iga.\""
      },
      {
        "cardId": "cxr-05_fict_atelectasis_pull",
        "taxonomyId": "cond_atelectasis_trachea_pull",
        "label": "Melaporkan penarikan trakea hebat ke kanan, elevasi diafragma kanan, dan penyempitan sela iga kanan",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Keliru! Itu Tanda Atelektasis, Bukan Pneumonia Lobaris!: Pada foto ini trakea berada di tengah, sela iga simetris, dan fisura horizontalis berada pada posisi mendatar normal. Contoh kalimat baku: \"Tidak tampak tanda penarikan trakea maupun penyempitan sela iga.\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "cond_consolidation_distribution",
        "label": "Distribusi anatomis lobaris unilateral (lobus superior paru kanan)",
        "expectedValue": "Terlokalisir tegas pada lobus superior paru kanan.",
        "whyMandatory": "Membedakan pneumonia lobaris klasik (umumnya S. pneumoniae) dari bronkopneumonia multifokal."
      },
      {
        "taxonomyId": "cond_consolidation_homogeneity",
        "label": "Karakter konsolidasi homogen",
        "expectedValue": "Perselubungan radioopak cenderung homogen mengisi ruang alveolar.",
        "whyMandatory": "Mencerminkan eksudat intra-alveolar konfluens."
      },
      {
        "taxonomyId": "cond_consolidation_border",
        "label": "Batas lesi tegas mengikuti garis fisura interlobaris (fisura minor/horizontalis)",
        "expectedValue": "Batas kaudal sangat tegas mendatar sesuai fisura horizontalis.",
        "whyMandatory": "Tanda khas pneumonia lobaris lobus atas kanan."
      },
      {
        "taxonomyId": "cond_consolidation_air_bronchogram",
        "label": "Air bronchogram sign positif",
        "expectedValue": "Tampak percabangan lusen bronkus di dalam area konsolidasi.",
        "whyMandatory": "Tanda patognomonik konsolidasi parenkim alveolar dengan bronkus paten."
      },
      {
        "taxonomyId": "cond_consolidation_no_volume_loss",
        "label": "Tidak adanya tanda kehilangan volume (trakea di tengah & fisura tidak tertarik)",
        "expectedValue": "Trakea tetap di tengah dan fisura horizontalis tidak terangkat.",
        "whyMandatory": "Menyingkirkan atelektasis lobus superior kanan."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Pneumonia Lobaris (Lobus Superior Paru Kanan) + Aortosklerosis & Kardiomegali Komorbid",
      "fkuiImpression": "Kesan: Gambaran konsolidasi homogen di lobus superior paru kanan berbatas tegas fisura horizontalis disertai air bronchogram positif, mengarah ke Pneumonia Lobaris Lobus Superior Paru Kanan; disertai kardiomegali ringan-sedang (CTR +/-58%) dan elongasi serta kalsifikasi arkus aorta.",
      "differentialDiagnoses": [
        "Pneumonia tuberkulosis lobaris akut (bila tidak membaik dengan antibiotik empiris CAP)",
        "Karsinoma bronkogenik sentral dengan konsolidasi/pneumonitis pasca-obstruktif (Golden S sign bila disertai kolaps)",
        "Adenokarsinoma invasif musinosa pola pneumonik"
      ],
      "technicalLimitationNote": "Tidak ada keterbatasan teknis.",
      "immediateAction": "Hitung skor keparahan CAP (CURB-65 >= 2 mengingat usia 78 tahun -> indikasi rawat inap), suplementasi oksigen target SpO2 >= 95%, ambil kultur sputum/darah, dan mulai antibiotik empiris CAP rawat inap segera.",
      "fullOralScript": "Selamat pagi Dok, izin membaca foto polos toraks proyeksi PA berdiri atas nama Ny. Sumiyati Kartono, 78 tahun, tanggal 15 November 2025. Identitas dan marker sesuai, lapang pandang adekuat, penetrasi cukup, inspirasi cukup setinggi iga posterior ke-9, rotasi simetris dengan skapula di luar lapang paru; foto layak baca. Pembacaan sistematis: Jantung tampak kardiomegali ringan-sedang dengan CTR sekitar 58%. Aorta tampak elongasi disertai kalsifikasi pada arkus aorta. Trakea berada di tengah tanpa deviasi, mediastinum superior tidak tampak massa. Kedua hilus dan corakan bronkovaskular luar lesi dalam batas wajar. Pada parenkim lobus superior paru kanan tampak konsolidasi radioopak homogen berbatas sangat tegas di inferior oleh fisura horizontalis disertai gambaran air bronchogram positif, tanpa tanda kehilangan volume lobus. Lapang bawah paru kanan dan seluruh paru kiri bersih. Kedua hemidiafragma licin dan kedua sudut kostofrenikus lancip, pleura tidak tampak efusi maupun pneumotoraks. Tulang dinding toraks kesan intak, jaringan lunak baik. Kesan: Konsolidasi homogen lobus superior paru kanan dengan air bronchogram positif mengarah ke Pneumonia Lobaris Kanan, disertai kardiomegali dan kalsifikasi-elongasi arkus aorta.",
      "vivaQuestions": [
        {
          "question": "Apa arti temuan Air Bronchogram Sign dan mengapa tanda ini penting untuk membedakan konsolidasi paru dari efusi pleura?",
          "expectedAnswer": "Air bronchogram adalah tampaknya lumen bronkus yang masih terisi udara (radiolusen) kontras di tengah alveolus sekitarnya yang terisi cairan/eksudat radang (radioopak). Tanda ini membuktikan kelainan berada di dalam parenkim paru (intrapulmonal) dengan jalan napas proksimal terbuka, bukan cairan bebas di rongga pleura."
        },
        {
          "question": "Bagaimana Anda membedakan Pneumonia Lobus Atas Kanan dari Atelektasis Lobus Atas Kanan pada foto PA?",
          "expectedAnswer": "Pada Pneumonia Lobaris, fisura horizontalis tetap pada letak anatomis mendatar dan trakea/hilus tetap di tengah karena volume lobus terjaga oleh eksudat. Pada Atelektasis Lobus Atas Kanan, volume lobus menyusut sehingga fisura horizontalis melengkung tertarik ke kranial-medial, hilus kanan terangkat, dan trakea tertarik ke kanan."
        }
      ]
    }
  },
  {
    "id": "cxr-06",
    "number": 6,
    "title": "Bronkopneumonia Bilateral (Bercak Infiltrat Patchy Inhomogen Parakardial & Basal)",
    "blindTitle": "Kasus #06: Foto Polos Toraks - Batuk Berdahak Kental & Sesak Napas 5 Hari",
    "subtitle": "Bercak Infiltrat Patchy Inhomogen Multifokal Parakardial-Basal Bilateral dengan Ukuran Jantung Normal (CTR <= 50%)",
    "organCategory": "toraks",
    "modality": "Foto Polos Toraks",
    "projection": "PA Erect",
    "isEnrichment": false,
    "isEmergency": false,
    "difficulty": "mudah",
    "fkuiReferenceMatch": "Kontras morfologis langsung terhadap Pneumonia Lobaris pada Pohon Konsolidasi Parenkim FKUI (penyamaan_persepsi hlm. 42 & 46)",
    "image": {
      "localPath": "assets/cases/cxr-06-bronkopneumonia.jpg",
      "filename": "cxr-06-bronkopneumonia.jpg",
      "width": 1022,
      "height": 938,
      "markerText": "Orientasi standar PA (arkus aorta, apeks jantung, dan udara fundus gaster di sisi kiri pasien / kanan layar; huruf kecil 'a' adalah label panel jurnal asli)",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:X-ray of bronchopneumonia.png",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AX-ray_of_bronchopneumonia.png",
        "author": "Franquet T., Chung J.H.",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
      }
    },
    "vignette": {
      "patientName": "Tn. Dedi Kurniawan",
      "age": 54,
      "sex": "Laki-laki",
      "dob": "17-01-1971",
      "mrn": "RM-2025-60344",
      "examDate": "16-11-2025",
      "addressPhone": "Jl. Paseban Raya No. 55, Jakarta Pusat / 0818-0712-3390",
      "referringDoctor": "dr. Fajar Nugroho, Sp.P (0812-1945-772)",
      "chiefComplaint": "Batuk berdahak kental kekuningan disertai demam dan sesak napas memberat sejak 5 hari yang lalu.",
      "historyBrief": "Pasien perokok lama dengan riwayat diabetes melitus tipe 2 kurang terkontrol. Batuk makin sering terutama malam hari disertai nyeri otot dan napas terasa berat.",
      "physicalExam": "Tampak sakit sedang, frekuensi napas meningkat. Pada auskultasi kedua paru terdengar ronki basah halus hingga sedang tersebar di lapang tengah-bawah dan parakardial kanan maupun kiri, tanpa mengi.",
      "vitals": {
        "bp": "128/82 mmHg",
        "hr": "102 x/menit",
        "rr": "25 x/menit",
        "temp": "38,6 C",
        "spo2": "94% udara ruang"
      },
      "clinicalIndication": "Demam + batuk purulen + ronki basah bilateral basal/parakardial; kecurigaan bronkopneumonia.",
      "requestedExamPosition": "Foto Polos Toraks Proyeksi PA Posisi Berdiri (Erect)",
      "doorPrompt": "Pasien laki-laki berusia 54 tahun datang dengan keluhan: Batuk berdahak kental kekuningan disertai demam dan sesak napas memberat sejak 5 hari yang lalu. Lakukan ritual verifikasi identitas & surat pengantar, pemasangan foto sesuai marker, penilaian kelayakan PIRA/PRIMA, pembacaan sistematis 11 item, serta sampaikan Kesan Overall dan diagnosis banding kepada penguji!"
    },
    "adequacy": {
      "framework": "PIRA / PRIMA",
      "isAdequate": true,
      "ctrValid": true,
      "ctrInvalidReason": "",
      "projection": "PA (Posteroanterior)",
      "position": "Berdiri (Erect)",
      "markerAndFov": "Marker: Orientasi standar PA (arkus aorta, apeks jantung, dan udara fundus gaster di sisi kiri pasien / kanan layar; huruf kecil 'a' adalah label panel jurnal asli). FOV: Mencakup kedua apeks paru hingga kedua sudut kostofrenikus dan batas lateral dinding toraks.",
      "penetration": "Korpus vertebra torakal atas jelas dan di balik jantung masih tampak samar.",
      "inspiration": "Kubah diafragma kanan berada setinggi iga anterior ke-6 / iga posterior ke-10.",
      "rotation": "Jarak ujung medial kedua klavikula terhadap prosesus spinosus simetris; kedua skapula di luar lapang paru.",
      "magnification": "Proyeksi PA berdiri adekuat. CTR valid dievaluasi.",
      "angulation": "Klavikula mendatar menyilang VTh 3.",
      "verdict": "Layak baca",
      "oralScript": "Proyeksi PA berdiri, penetrasi cukup, inspirasi cukup setinggi iga posterior ke-10, rotasi simetris dengan skapula di luar lapang paru, angulasi normal. Foto layak baca."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_cxr_heart",
        "label": "Jantung & CTR",
        "abcdefTag": "C - Cardiac",
        "status": "normal",
        "findingText": "Jantung posisi normal, ukuran tidak membesar dengan CTR sekitar 46% (< 50%), walaupun sebagian tepi parakardial bersinggungan dengan bercak infiltrat.",
        "verbalScript": "Jantung posisi normal, kesan tidak membesar dengan nilai CTR sekitar 46% (< 50%)."
      },
      {
        "taxonomyId": "core_cxr_aorta",
        "label": "Aorta",
        "abcdefTag": "C - Great Vessels",
        "status": "normal",
        "findingText": "Arkus aorta (aortic knob) ukuran dan kontur normal, tidak tampak elongasi, dilatasi, maupun kalsifikasi dinding.",
        "verbalScript": "Aorta baik, tidak tampak elongasi, dilatasi, maupun kalsifikasi."
      },
      {
        "taxonomyId": "core_cxr_trachea",
        "label": "Trakea & Bronkus Utama",
        "abcdefTag": "A - Airway",
        "status": "normal",
        "findingText": "Kolom udara trakea berada di garis tengah (midline), kaliber lumen normal, tidak tampak deviasi; sudut karina lancip normal.",
        "verbalScript": "Trakea berada di tengah, tidak tampak deviasi ke kanan maupun ke kiri."
      },
      {
        "taxonomyId": "core_cxr_mediastinum",
        "label": "Mediastinum Superior",
        "abcdefTag": "C - Mediastinum",
        "status": "normal",
        "findingText": "Mediastinum superior tidak melebar, batas paratrakeal tegas.",
        "verbalScript": "Mediastinum superior tidak melebar."
      },
      {
        "taxonomyId": "core_cxr_hila",
        "label": "Kedua Hilus",
        "abcdefTag": "B/C - Hila",
        "status": "abnormal",
        "findingText": "Kedua regio perihiler tampak agak kasar/ramai menyatu dengan bercak peribronkial.",
        "verbalScript": "Kedua hilus tampak agak kasar disertai peningkatan corakan peribronkial."
      },
      {
        "taxonomyId": "core_cxr_bronchovascular",
        "label": "Corakan Bronkovaskular",
        "abcdefTag": "B/C - Vessels",
        "status": "abnormal",
        "findingText": "Corakan bronkovaskular kedua paru meningkat kasar melampaui 2/3 medial menuju zona tengah dan basal bilateral.",
        "verbalScript": "Corakan bronkovaskular kedua paru tampak meningkat dan kasar."
      },
      {
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Parenkim Paru Kanan & Kiri",
        "abcdefTag": "B - Breathing / Lungs",
        "status": "abnormal",
        "findingText": "Pada zona tengah, parakardial, dan basal kedua paru kanan maupun kiri tampak bercak-bercak infiltrat/konsolidasi multifokal inhomogen (patchy consolidation) berbatas tidak tegas (fluffy/ill-defined margins) mengikuti distribusi peribronkial-lobular, tanpa dibatasi garis fisura dan tanpa kavitas. Apeks kiri tampak relatif lebih bersih.",
        "verbalScript": "Pada parenkim zona tengah, parakardial, dan basal kedua paru tampak bercak-bercak infiltrat patchy inhomogen berbatas tidak tegas secara bilateral, tanpa kavitas maupun massa."
      },
      {
        "taxonomyId": "core_cxr_diaphragm",
        "label": "Kedua Hemidiafragma",
        "abcdefTag": "D - Diaphragm",
        "status": "normal",
        "findingText": "Kedua hemidiafragma melengkung licin (dome-shaped), kubah kanan normal sedikit lebih tinggi daripada kiri, tampak udara fundus gaster di bawah hemidiafragma kiri, tidak tampak udara bebas subdiafragma.",
        "verbalScript": "Kedua hemidiafragma tampak licin dengan lengkungan normal, tidak tampak udara bebas subdiafragma."
      },
      {
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Pleura & Sinus Kostofrenikus",
        "abcdefTag": "B/D - Pleura & Angles",
        "status": "normal",
        "findingText": "Kedua sinus kostofrenikus dan kardiofrenikus kanan serta kiri lancip/tajam; ruang pleura bersih tanpa penebalan, meniscus cairan, maupun garis pleura patologis.",
        "verbalScript": "Kedua sudut kostofrenikus kanan dan kiri lancip; pleura tidak tampak efusi, penebalan, maupun pneumotoraks."
      },
      {
        "taxonomyId": "core_cxr_bones",
        "label": "Tulang Dinding Toraks",
        "abcdefTag": "E - Bones",
        "status": "normal",
        "findingText": "Klavikula, skapula, kostae anterior-posterior, humerus proksimal, dan korpus vertebra torakal yang tervisualisasi kesan intak; tidak tampak garis fraktur atau lesi litik/blastik; sela iga simetris.",
        "verbalScript": "Tulang-tulang dinding toraks yang tervisualisasi kesan intak, tidak tampak fraktur maupun lesi tulang."
      },
      {
        "taxonomyId": "core_cxr_soft_tissue_devices",
        "label": "Jaringan Lunak & Alat Medis",
        "abcdefTag": "E/F - Soft Tissue & Devices",
        "status": "normal",
        "findingText": "Jaringan lunak ekstratorakal simetris baik, tidak tampak pembengkakan maupun emfisema subkutis; tidak tampak selang atau alat medis terpasang.",
        "verbalScript": "Jaringan lunak dinding toraks kesan baik, tidak tampak emfisema subkutis maupun alat medis terpasang."
      }
    ],
    "ctrMeasurement": {
      "evaluable": true,
      "invalidReason": "",
      "midlineX": 52.0,
      "rightHeartX": 38.0,
      "leftHeartX": 78.0,
      "heartYRight": 68.0,
      "heartYLeft": 73.0,
      "innerThoraxLeftX": 8.0,
      "innerThoraxRightX": 95.0,
      "thoraxY": 82.0,
      "calculatedCtrPercent": 46.0,
      "interpretation": "Normal (CTR 46,0% <= 50% - membuktikan infiltrat bilateral bukan edema paru kardiogenik karena jantung tidak membesar!)"
    },
    "rois": [
      {
        "id": "roi_bp_right",
        "label": "Bercak Infiltrat Patchy Inhomogen Tengah-Basal Kanan",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 24.0,
        "y": 55.0,
        "r": 16.0,
        "finding": "Opasitas bercak-bercak multifokal berbatas kabur (fluffy) tersebar di zona tengah hingga basal paru kanan.",
        "teachingTip": "Bronkopneumonia berawal dari radang mukosa bronkiolus terminalis/respiratorius yang menyebar ke lobulus sekitarnya sehingga menghasilkan pola bercak patchy multifokal, bukan satu blok lobus utuh."
      },
      {
        "id": "roi_bp_left",
        "label": "Bercak Infiltrat Patchy Parakardial & Basal Kiri",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 79.0,
        "y": 62.0,
        "r": 16.0,
        "finding": "Konsolidasi bercak inhomogen konfluens di lapang tengah-bawah dan parakardial paru kiri.",
        "teachingTip": "Distribusi bilateral basal/parakardial dengan CTR jantung normal (<50%) dan demam akut mengarahkan diagnosis ke Bronkopneumonia, bukan Edema Paru Kardiogenik."
      },
      {
        "id": "roi_bp_spared_apex",
        "label": "Apeks Paru Kiri Relatif Bersih",
        "category": "anatomy",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 73.0,
        "y": 23.0,
        "r": 10.0,
        "finding": "Zona apikal-subklavikula kiri masih tampak radiolusen bersih tanpa kavitas.",
        "teachingTip": "Kontras dengan TB paru pascaprimer yang justru dominan merusak apeks/subklavikula."
      },
      {
        "id": "roi_bp_trachea",
        "label": "Trakea di Garis Tengah",
        "category": "anatomy",
        "taxonomyId": "core_cxr_trachea",
        "x": 52.0,
        "y": 16.0,
        "r": 6.0,
        "finding": "Kolom udara trakea lurus di garis tengah tanpa pendorongan maupun penarikan.",
        "teachingTip": "Tidak ada perubahan volume paru pada bronkopneumonia tanpa komplikasi atelektasis."
      },
      {
        "id": "roi_bp_cp_r",
        "label": "Sinus Kostofrenikus Kanan Lancip",
        "category": "anatomy",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 10.0,
        "y": 86.0,
        "r": 7.0,
        "finding": "Sudut kostofrenikus kanan masih tajam, belum tampak efusi parapneumonik bebas.",
        "teachingTip": "Selalu evaluasi sudut kostofrenikus pada setiap kasus pneumonia untuk menyingkirkan komplikasi efusi parapneumonik / empiema!"
      }
    ],
    "triageDeck": [
      {
        "cardId": "cxr-06_ritual_intro",
        "taxonomyId": "ritual_greeting_intro",
        "label": "Salam, perkenalan, konfirmasi identitas pasien & verifikasi 6 komponen surat permintaan radiologi",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Langkah pembuka standar OSCE KKD 3 FKUI untuk memastikan keselamatan pasien dan kesesuaian indikasi."
      },
      {
        "cardId": "cxr-06_ritual_id_marker",
        "taxonomyId": "ritual_lightbox_mounting",
        "label": "Konfirmasi 6 komponen surat pengantar, identitas film, dan pasang foto sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Wajib di Awal Setiap Stasiun Radiologi FKUI: Penguji menilai ritual verifikasi 6 item surat permintaan radiologi, kesesuaian identitas film, dan orientasi marker R di sisi kiri pemeriksa. Contoh kalimat baku: \"Saya konfirmasi surat pengantar dan identitas film sesuai, lalu memasang foto di lightbox sesuai marker anatomis.\""
      },
      {
        "cardId": "cxr-06_adeq_pira",
        "taxonomyId": "adeq_cxr_verdict",
        "label": "Menilai proyeksi PA/AP, lapang pandang, serta kelayakan teknis PIRA/PRIMA (Penetrasi, Inspirasi, Rotasi, Magnifikasi, Angulasi)",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Gerbang Kelayakan PIRA/PRIMA Menentukan Validitas Interpretasi: Tanpa menilai proyeksi dan PIRA terlebih dahulu, pemeriksa berisiko terjebak pseudokardiomegali atau crowding vaskular basal. Contoh kalimat baku: \"Proyeksi dan posisi dinilai terlebih dahulu, dilanjutkan evaluasi Penetrasi, Inspirasi, Rotasi, Magnifikasi, dan Angulasi.\""
      },
      {
        "cardId": "cxr-06_core_airway_mediastinum",
        "taxonomyId": "core_cxr_trachea",
        "label": "Melaporkan posisi trakea (tengah/tertarik/terdorong) dan lebar mediastinum superior",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti Sistematis Toraks (Airway & Mediastinum): Posisi trakea dan mediastinum wajib dilaporkan baik saat di tengah maupun saat mengalami deviasi dorong/tarik. Contoh kalimat baku: \"Trakea dievaluasi terhadap garis tengah prosesus spinosus diikuti evaluasi kontur mediastinum superior.\""
      },
      {
        "cardId": "cxr-06_core_heart_aorta",
        "taxonomyId": "core_cxr_heart",
        "label": "Mengevaluasi siluet jantung (beserta validitas CTR) dan konfigurasi arkus aorta",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #1 & #2 Syair Final Toraks FKUI: Jantung dan aorta selalu dilaporkan pada pembacaan sistematis toraks (dengan CTR bila PA layak, atau catatan keterbatasan bila AP/tertutup opasitas). Contoh kalimat baku: \"Jantung dievaluasi posisi, batas kanan-kiri, dan CTR (jika PA adekuat), dilanjutkan evaluasi elongasi/kalsifikasi aorta.\""
      },
      {
        "cardId": "cxr-06_core_hila_vessels",
        "taxonomyId": "core_cxr_hila",
        "label": "Melaporkan kedua hilus kanan-kiri dan distribusi corakan bronkovaskular",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #5 & #6 Syair Final Toraks FKUI: Ketebalan/posisi hilus serta ramai atau sepinya corakan bronkovaskular merupakan bagian wajib pemeriksaan sistematis. Contoh kalimat baku: \"Kedua hilus dan corakan bronkovaskular dievaluasi secara sistematis kanan dan kiri.\""
      },
      {
        "cardId": "cxr-06_core_parenchyma_zones",
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Membandingkan parenkim paru kanan dan kiri secara zig-zag dari apeks, zona tengah, hingga basal",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #7 Parenkim Kedua Paru: Perbandingan simetris kanan-kiri per zona mencegah terlewatnya infiltrat halus, kavitas apikal, atau lesi retrokardiak. Contoh kalimat baku: \"Parenkim kedua paru dibandingkan kanan dan kiri dari lapang atas, tengah, hingga bawah.\""
      },
      {
        "cardId": "cxr-06_core_diaphragm_pleura",
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Mengevaluasi kelengkungan kedua hemidiafragma, ketajaman sinus kostofrenikus/kardiofrenikus, dan pleura",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #8 & #9 Diafragma & Sinus Kostofrenikus: Wajib disebutkan tajam/lancip saat normal atau tumpul/tertutup/mendatar saat patologis. Contoh kalimat baku: \"Kedua hemidiafragma dan kedua sudut kostofrenikus kanan-kiri dievaluasi.\""
      },
      {
        "cardId": "cxr-06_core_bones_soft_devices",
        "taxonomyId": "core_cxr_bones",
        "label": "Melaporkan keutuhan tulang dinding toraks ('kesan intak'), jaringan lunak ekstratorakal, dan selang/alat medis",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #10 & #11 Tulang ('Kesan Intak') & Soft Tissue/Alat: Penguji FKUI menekankan kata kunci 'kesan intak' bila tulang normal, serta identifikasi emfisema subkutis dan alat medis (ETT/NGT/CVC/EKG). Contoh kalimat baku: \"Tulang-tulang dinding toraks kesan intak, jaringan lunak baik, dan dievaluasi ada tidaknya alat medis terpasang.\""
      },
      {
        "cardId": "cxr-06_cond_patchy_bilat",
        "taxonomyId": "cond_consolidation_homogeneity",
        "label": "Melaporkan bercak infiltrat patchy inhomogen berbatas tidak tegas di zona tengah, parakardial, dan basal kedua paru",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Deskripsi Tepat Bronkopneumonia!: Kata kunci radiopatologis bronkopneumonia adalah bercak infiltrat patchy inhomogen berbatas kabur multifokal/bilateral. Contoh kalimat baku: \"Tampak bercak-bercak infiltrat inhomogen berbatas tidak tegas di parakardial dan lapang tengah-bawah kedua paru.\""
      },
      {
        "cardId": "cxr-06_cond_normal_ctr_diff",
        "taxonomyId": "cond_consolidation_no_volume_loss",
        "label": "Memastikan ukuran jantung normal (CTR < 50%) dan sinus kostofrenikus tetap tajam untuk membedakan dari edema paru kardiogenik & efusi parapneumonik",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Korelasi Penting Paru-Jantung!: Opasitas bilateral di lapang paru selalu wajib dikorelasikan dengan CTR jantung untuk membedakan infeksi primer paru dari gagal jantung kiri akut. Contoh kalimat baku: \"Jantung tidak membesar dengan CTR 46% dan kedua sinus kostofrenikus masih lancip.\""
      },
      {
        "cardId": "cxr-06_cond_distrib",
        "taxonomyId": "cond_consolidation_distribution",
        "label": "Distribusi bercak infiltrat multifokal bilateral predominan di zona parakardial dan basal kedua paru",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Pola sebaran peribronkial/parakardial bilateral membedakan bronkopneumonia dari pneumonia lobaris unifokal."
      },
      {
        "cardId": "cxr-06_wrong_organ_abd",
        "taxonomyId": "core_abd_psoas_line",
        "label": "Melaporkan ketegasan preperitoneal fat line, psoas line bilateral, dan distribusi udara usus hingga rektum",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Polos Abdomen / BNO: Preperitoneal fat line, psoas line, dan udara kavum pelvis adalah komponen sistematis Foto Polos Abdomen (BNO), bukan Foto Toraks. Contoh kalimat baku: \"Jangan sebut psoas line atau preperitoneal fat line saat membaca foto polos toraks.\""
      },
      {
        "cardId": "cxr-06_wrong_organ_msk",
        "taxonomyId": "core_msk_joint_space",
        "label": "Melaporkan penyempitan celah sendi femorotibial, sklerosis subkondral, dan derajat Kellgren-Lawrence",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Sendi / Osteoartritis Genu: Evaluasi celah sendi femorotibial dan grading Kellgren-Lawrence khusus untuk foto polos lutut (genu) muskuloskeletal. Contoh kalimat baku: \"Pada foto toraks, evaluasi tulang berfokus pada keutuhan klavikula, skapula, kostae, vertebra torakal, dan sela iga.\""
      },
      {
        "cardId": "cxr-06_fict_single_lobe",
        "taxonomyId": "cond_consolidation_border",
        "label": "Melaporkan konsolidasi homogen soliter terbatas pada satu lobus dengan batas fisura minor yang tajam",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Itu Deskripsi Pneumonia Lobaris, Bukan Bronkopneumonia!: Pada foto ini infiltrat berupa bercak patchy inhomogen yang tersebar multifokal di kedua paru tanpa batas fisura tegas. Contoh kalimat baku: \"Bercak infiltrat bersifat inhomogen multifokal bilateral.\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "cond_consolidation_distribution",
        "label": "Distribusi multifokal peribronkial/parakardial/basal bilateral",
        "expectedValue": "Tersebar bilateral di zona tengah, parakardial, dan basal kanan-kiri.",
        "whyMandatory": "Ciri distribusi anatomis khas bronkopneumonia."
      },
      {
        "taxonomyId": "cond_consolidation_homogeneity",
        "label": "Karakter bercak infiltrat inhomogen (patchy)",
        "expectedValue": "Inhomogen bercak-bercak diselingi lobulus berudara.",
        "whyMandatory": "Membedakannya dari konsolidasi homogen padat pneumonia lobaris."
      },
      {
        "taxonomyId": "cond_consolidation_border",
        "label": "Batas lesi tidak tegas / kabur (ill-defined / fluffy)",
        "expectedValue": "Tepi bercak kabur tidak dibatasi fisura.",
        "whyMandatory": "Menunjukkan proses eksudatif lobular aktif."
      },
      {
        "taxonomyId": "cond_consolidation_no_volume_loss",
        "label": "Trakea dan mediastinum tetap di tengah serta jantung tidak membesar (CTR <= 50%)",
        "expectedValue": "Trakea di tengah dan CTR 46% normal.",
        "whyMandatory": "Membedakan dari atelektasis maupun edema paru kardiogenik."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Bronkopneumonia Bilateral",
      "fkuiImpression": "Kesan: Gambaran bercak-bercak infiltrat patchy inhomogen bilateral di lapang tengah, parakardial, dan basal kedua paru dengan ukuran jantung normal (CTR +/-46%), mengarah ke Bronkopneumonia Bilateral.",
      "differentialDiagnoses": [
        "Pneumonia viral / atipikal berat bilateral",
        "Edema paru non-kardiogenik (ARDS awal - korelasikan rasio PaO2/FiO2 klinis)",
        "TB paru diseminata / penyebaran bronkogenik"
      ],
      "technicalLimitationNote": "Tidak ada keterbatasan teknis.",
      "immediateAction": "Terapi antibiotik empiris sesuai pedoman pneumonia komunitas dengan komorbid DM, kontrol glikemik ketat, hidrasi, mukolitik, dan pemantauan saturasi oksigen.",
      "fullOralScript": "Selamat pagi Dok, izin membaca foto polos toraks proyeksi PA berdiri atas nama Tn. Dedi Kurniawan, 54 tahun, tanggal 16 November 2025. Identitas dan marker sesuai, lapang pandang adekuat, penetrasi cukup, inspirasi cukup setinggi iga posterior ke-10, rotasi simetris dengan skapula di luar lapang paru; foto layak baca. Pembacaan sistematis: Jantung posisi normal, tidak membesar dengan CTR sekitar 46% (<50%). Aorta normal. Trakea berada di tengah, mediastinum superior tidak melebar. Kedua hilus tampak agak kasar dengan corakan bronkovaskular meningkat bilateral. Pada parenkim kedua paru tampak bercak-bercak infiltrat patchy inhomogen berbatas tidak tegas tersebar bilateral di zona tengah, parakardial, dan basal kanan maupun kiri, tanpa kavitas maupun massa. Kedua hemidiafragma licin dan kedua sudut kostofrenikus masih lancip, tidak tampak efusi maupun pneumotoraks. Tulang dinding toraks kesan intak, jaringan lunak baik. Kesan: Gambaran bercak infiltrat inhomogen bilateral di parakardial dan lapang tengah-bawah kedua paru mengarah ke Bronkopneumonia Bilateral.",
      "vivaQuestions": [
        {
          "question": "Apa perbedaan utama antara Pneumonia Lobaris dan Bronkopneumonia pada foto polos toraks?",
          "expectedAnswer": "Pneumonia lobaris tampak sebagai konsolidasi radioopak homogen yang mengisi satu lobus/segmen secara konfluens, sering berbatas tegas pada fisura interlobaris dengan air bronchogram jelas. Bronkopneumonia tampak sebagai bercak-bercak (patchy) infiltrat inhomogen berbatas kabur mengikuti percabangan peribronkial, umumnya multifokal dan bilateral di parakardial/basal."
        },
        {
          "question": "Mengapa ukuran jantung (CTR) penting diperhatikan ketika melihat opasitas bilateral di kedua lapang paru?",
          "expectedAnswer": "Untuk membedakan proses infeksi parenkim/non-kardiogenik (di mana CTR umumnya normal <= 50%) dari edema paru akut kardiogenik akibat gagal jantung kiri (di mana hampir selalu disertai kardiomegali CTR > 50%, sefalisasi vaskular, dan garis Kerley B)."
        }
      ]
    }
  },
  {
    "id": "cxr-07",
    "number": 7,
    "title": "Abses Paru Kanan (Kavitas Soliter Berdinding Tebal dengan Air-Fluid Level Tegas)",
    "blindTitle": "Kasus #07: Foto Polos Toraks - Demam Naik-Turun 2 Minggu & Dahak Berbau",
    "subtitle": "Kavitas Soliter Berdinding Tebal dengan Batas Udara-Cairan (Air-Fluid Level) Horizontal Tegas Intrakavitas & Konsolidasi Sekitar",
    "organCategory": "toraks",
    "modality": "Foto Polos Toraks",
    "projection": "PA / Erect",
    "isEnrichment": false,
    "isEmergency": false,
    "difficulty": "sedang",
    "fkuiReferenceMatch": "Pohon Diagnosis Parenkim FKUI #6: Kavitas + Air-Fluid Level -> Abses Paru (penyamaan_persepsi hlm. 42 & 46)",
    "image": {
      "localPath": "assets/cases/cxr-07-abses-paru.jpg",
      "filename": "cxr-07-abses-paru.jpg",
      "width": 873,
      "height": 804,
      "markerText": "Marker 'L' tampak jelas di sudut kiri atas pasien (kanan atas layar)",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:PulmonaryabsCXRNo.png",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3APulmonaryabsCXRNo.png",
        "author": "James Heilman, MD",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "vignette": {
      "patientName": "Tn. Agus Setiawan",
      "age": 49,
      "sex": "Laki-laki",
      "dob": "11-06-1976",
      "mrn": "RM-2025-70118",
      "examDate": "15-11-2025",
      "addressPhone": "Jl. Tanah Tinggi IV No. 23, Jakarta Pusat / 0813-8099-1244",
      "referringDoctor": "dr. Bima Sakti, Sp.P (0811-2208-901)",
      "chiefComplaint": "Demam naik-turun sejak 2 minggu disertai batuk produktif dahak purulen banyak berbau busuk (fetid sputum) dan nyeri dada kanan.",
      "historyBrief": "Tiga minggu lalu pasien sempat mengalami penurunan kesadaran dan muntah akibat intoksikasi alkohol; karies gigi multipel tidak terawat. Sejak 4 hari terakhir batuk mengeluarkan dahak kental kuning kecokelatan berbau menyengat.",
      "physicalExam": "Higiene oral buruk (periodontitis & karies multipel). Auskultasi paru kanan tengah-bawah terdengar suara napas amforik/bronkial dan ronki basah kasar; paru kiri vesikuler normal. Terpasang elektroda monitor EKG.",
      "vitals": {
        "bp": "118/74 mmHg",
        "hr": "106 x/menit",
        "rr": "24 x/menit",
        "temp": "38,8 C",
        "spo2": "95% udara ruang"
      },
      "clinicalIndication": "Demam subakut + dahak purulen berbau busuk pasca riwayat aspirasi; suspek abses paru.",
      "requestedExamPosition": "Foto Polos Toraks Posisi Tegak (Erect)",
      "doorPrompt": "Pasien laki-laki berusia 49 tahun datang dengan keluhan: Demam naik-turun sejak 2 minggu disertai batuk produktif dahak purulen banyak berbau busuk (fetid sputum) dan nyeri dada kanan. Lakukan ritual verifikasi identitas & surat pengantar, pemasangan foto sesuai marker, penilaian kelayakan PIRA/PRIMA, pembacaan sistematis 11 item, serta sampaikan Kesan Overall dan diagnosis banding kepada penguji!"
    },
    "adequacy": {
      "framework": "PIRA / PRIMA",
      "isAdequate": true,
      "ctrValid": true,
      "ctrInvalidReason": "",
      "projection": "PA Tegak (dengan sadapan monitor EKG)",
      "position": "Berdiri / Tegak (Erect - terbukti dari batas udara-cairan horizontal tegas)",
      "markerAndFov": "Marker: Marker 'L' tampak jelas di sudut kiri atas pasien (kanan atas layar). FOV: Marker L jelas di kiri atas pasien; mencakup kedua apeks hingga kedua sudut kostofrenikus.",
      "penetration": "Korpus vertebra torakal tampak samar di balik bayangan jantung.",
      "inspiration": "Kubah diafragma kanan berada setinggi iga anterior ke-6 / iga posterior ke-10.",
      "rotation": "Kedua skapula di luar lapang paru, jarak klavikula-spinosus relatif seimbang.",
      "magnification": "Posisi tegak inspirasi cukup dengan skapula di luar lapang paru. CTR valid dievaluasi.",
      "angulation": "Klavikula menyilang VTh 3.",
      "verdict": "Layak baca",
      "oralScript": "Marker L terpasang sesuai di sisi kiri pasien, posisi tegak (erect), penetrasi cukup, inspirasi cukup setinggi iga posterior ke-10, simetris dengan skapula di luar lapang paru. Foto layak baca."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_cxr_heart",
        "label": "Jantung & CTR",
        "abcdefTag": "C - Cardiac",
        "status": "normal",
        "findingText": "Jantung posisi normal, tidak membesar dengan CTR sekitar 49,7% (<= 50%).",
        "verbalScript": "Jantung posisi normal, kesan tidak membesar dengan CTR sekitar 49% (<= 50%)."
      },
      {
        "taxonomyId": "core_cxr_aorta",
        "label": "Aorta",
        "abcdefTag": "C - Great Vessels",
        "status": "normal",
        "findingText": "Arkus aorta (aortic knob) ukuran dan kontur normal, tidak tampak elongasi, dilatasi, maupun kalsifikasi dinding.",
        "verbalScript": "Aorta baik, tidak tampak elongasi, dilatasi, maupun kalsifikasi."
      },
      {
        "taxonomyId": "core_cxr_trachea",
        "label": "Trakea & Bronkus Utama",
        "abcdefTag": "A - Airway",
        "status": "normal",
        "findingText": "Kolom udara trakea berada di garis tengah (midline), kaliber lumen normal, tidak tampak deviasi; sudut karina lancip normal.",
        "verbalScript": "Trakea berada di tengah, tidak tampak deviasi ke kanan maupun ke kiri."
      },
      {
        "taxonomyId": "core_cxr_mediastinum",
        "label": "Mediastinum Superior",
        "abcdefTag": "C - Mediastinum",
        "status": "normal",
        "findingText": "Mediastinum superior tidak melebar, batas paratrakeal tegas.",
        "verbalScript": "Mediastinum superior tidak melebar."
      },
      {
        "taxonomyId": "core_cxr_hila",
        "label": "Kedua Hilus",
        "abcdefTag": "B/C - Hila",
        "status": "abnormal",
        "findingText": "Hilus kanan tampak menebal reaktif di dekat zona konsolidasi abses; hilus kiri normal.",
        "verbalScript": "Hilus kanan tampak menebal reaktif, hilus kiri normal."
      },
      {
        "taxonomyId": "core_cxr_bronchovascular",
        "label": "Corakan Bronkovaskular",
        "abcdefTag": "B/C - Vessels",
        "status": "normal",
        "findingText": "Corakan bronkovaskular kedua paru terdistribusi baik (< 2/3 medial lapang paru), meruncing ke perifer, tidak meningkat dan tidak tampak sefalisasi.",
        "verbalScript": "Corakan bronkovaskular kedua paru dalam batas normal, tidak meningkat."
      },
      {
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Parenkim Paru Kanan & Kiri",
        "abcdefTag": "B - Breathing / Lungs",
        "status": "abnormal",
        "findingText": "Pada zona tengah-bawah paru kanan (segmen superior lobus inferior / subfisura kanan) tampak lesi kavitas soliter berukuran besar (+/- 5,5 cm) berdinding tebal dengan tepi dinding dalam agak ireguler, dan di dalamnya tampak batas mendatar udara-cairan (air-fluid level) horizontal tegas, dikelilingi area konsolidasi pneumonik perifokal yang dibatasi fisura di superior. Paru kiri bersih.",
        "verbalScript": "Pada zona tengah-bawah paru kanan tampak kavitas soliter ukuran sekitar 5,5 cm berdinding tebal dengan tepi dalam agak ireguler dan tampak gambaran air-fluid level horizontal tegas di dalamnya, dikelilingi konsolidasi perifokal. Paru kiri bersih."
      },
      {
        "taxonomyId": "core_cxr_diaphragm",
        "label": "Kedua Hemidiafragma",
        "abcdefTag": "D - Diaphragm",
        "status": "normal",
        "findingText": "Kedua hemidiafragma melengkung licin (dome-shaped), kubah kanan normal sedikit lebih tinggi daripada kiri, tampak udara fundus gaster di bawah hemidiafragma kiri, tidak tampak udara bebas subdiafragma.",
        "verbalScript": "Kedua hemidiafragma tampak licin dengan lengkungan normal, tidak tampak udara bebas subdiafragma."
      },
      {
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Pleura & Sinus Kostofrenikus",
        "abcdefTag": "B/D - Pleura & Angles",
        "status": "normal",
        "findingText": "Kedua sinus kostofrenikus dan kardiofrenikus kanan serta kiri lancip/tajam; ruang pleura bersih tanpa penebalan, meniscus cairan, maupun garis pleura patologis.",
        "verbalScript": "Kedua sudut kostofrenikus kanan dan kiri lancip; pleura tidak tampak efusi, penebalan, maupun pneumotoraks."
      },
      {
        "taxonomyId": "core_cxr_bones",
        "label": "Tulang Dinding Toraks",
        "abcdefTag": "E - Bones",
        "status": "normal",
        "findingText": "Klavikula, skapula, kostae anterior-posterior, humerus proksimal, dan korpus vertebra torakal yang tervisualisasi kesan intak; tidak tampak garis fraktur atau lesi litik/blastik; sela iga simetris.",
        "verbalScript": "Tulang-tulang dinding toraks yang tervisualisasi kesan intak, tidak tampak fraktur maupun lesi tulang."
      },
      {
        "taxonomyId": "core_cxr_soft_tissue_devices",
        "label": "Jaringan Lunak & Alat Medis",
        "abcdefTag": "E/F - Soft Tissue & Devices",
        "status": "normal",
        "findingText": "Jaringan lunak dinding toraks baik tanpa emfisema subkutis; tampak beberapa kancing elektroda dan kabel sadapan EKG di dinding dada anterior.",
        "verbalScript": "Jaringan lunak baik tanpa emfisema subkutis; tampak artefak elektroda dan kabel sadapan EKG eksternal."
      }
    ],
    "ctrMeasurement": {
      "evaluable": true,
      "invalidReason": "",
      "midlineX": 50.0,
      "rightHeartX": 39.0,
      "leftHeartX": 80.5,
      "heartYRight": 71.0,
      "heartYLeft": 77.0,
      "innerThoraxLeftX": 9.0,
      "innerThoraxRightX": 92.5,
      "thoraxY": 84.0,
      "calculatedCtrPercent": 49.7,
      "interpretation": "Batas atas normal (CTR 49,7% <= 50%)"
    },
    "rois": [
      {
        "id": "roi_abscess_cavity",
        "label": "Kavitas Abses Paru Berdinding Tebal",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 29.0,
        "y": 64.0,
        "r": 13.0,
        "finding": "Lesi kavitas soliter besar (+/-5,5 cm) di zona tengah-bawah kanan dengan dinding radioopak tebal.",
        "teachingTip": "Segmen superior lobus inferior kanan adalah lokasi tersering abses paru aspirasi pada pasien yang berbaring telentang saat aspirasi!"
      },
      {
        "id": "roi_abscess_afl",
        "label": "Air-Fluid Level Horizontal Tegas Intrakavitas",
        "category": "pathology",
        "taxonomyId": "core_cxr_pleura_angles",
        "x": 28.0,
        "y": 64.0,
        "r": 8.0,
        "finding": "Garis batas mendatar lurus antara udara hitam di superior kavitas dan cairan pus radioopak di inferior kavitas.",
        "teachingTip": "Batas air-fluid level yang terbatas di dalam dinding bulat kavitas parenkim membedakan Abses Paru dari Hidropneumotoraks (yang merentang di seluruh lebar rongga pleura sampai dinding dada)."
      },
      {
        "id": "roi_perifocal_consol",
        "label": "Konsolidasi Pneumonik Perifokal Sekitar Abses",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 21.0,
        "y": 59.0,
        "r": 11.0,
        "finding": "Perselubungan inflamasi pneumonik di sekeliling kavitas abses dengan batas kranial tegas pada fisura.",
        "teachingTip": "Abses paru primer umumnya berkembang dari pneumonia aspirasi nekrotikans bakterial campuran anaerob."
      },
      {
        "id": "roi_marker_l_07",
        "label": "Marker L (Sinistra) Kiri Atas Pasien",
        "category": "anatomy",
        "taxonomyId": "adeq_cxr_marker_fov",
        "x": 92.0,
        "y": 5.0,
        "r": 6.0,
        "finding": "Penanda logam L di sudut kanan atas layar memastikan lesi kavitas di sebelah kiri layar berada di paru KANAN (dextra).",
        "teachingTip": "Selalu baca sisi kelainan mengacu pada marker anatomis pasien!"
      },
      {
        "id": "roi_ecg_leads_07",
        "label": "Elektroda & Kabel Sadapan EKG (Cek Terakhir!)",
        "category": "device",
        "taxonomyId": "core_cxr_soft_tissue_devices",
        "x": 54.0,
        "y": 57.0,
        "r": 6.0,
        "finding": "Kancing logam radioopak elektroda EKG proyeksi di atas garis tengah dada.",
        "teachingTip": "Termasuk poin Cek Terakhir #6 FKUI: sebutkan adanya sadapan EKG eksternal agar tidak disangka benda asing intratorakal."
      }
    ],
    "triageDeck": [
      {
        "cardId": "cxr-07_ritual_intro",
        "taxonomyId": "ritual_greeting_intro",
        "label": "Salam, perkenalan, konfirmasi identitas pasien & anamnesis singkat dahak purulen pada surat pengantar",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Ritual pembuka wajib OSCE KKD 3 FKUI sebelum memasang film sesuai marker L di kanan pemeriksa."
      },
      {
        "cardId": "cxr-07_ritual_id_marker",
        "taxonomyId": "ritual_lightbox_mounting",
        "label": "Konfirmasi 6 komponen surat pengantar, identitas film, dan pasang foto sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Wajib di Awal Setiap Stasiun Radiologi FKUI: Penguji menilai ritual verifikasi 6 item surat permintaan radiologi, kesesuaian identitas film, dan orientasi marker R di sisi kiri pemeriksa. Contoh kalimat baku: \"Saya konfirmasi surat pengantar dan identitas film sesuai, lalu memasang foto di lightbox sesuai marker anatomis.\""
      },
      {
        "cardId": "cxr-07_adeq_pira",
        "taxonomyId": "adeq_cxr_verdict",
        "label": "Menilai proyeksi PA/AP, lapang pandang, serta kelayakan teknis PIRA/PRIMA (Penetrasi, Inspirasi, Rotasi, Magnifikasi, Angulasi)",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Gerbang Kelayakan PIRA/PRIMA Menentukan Validitas Interpretasi: Tanpa menilai proyeksi dan PIRA terlebih dahulu, pemeriksa berisiko terjebak pseudokardiomegali atau crowding vaskular basal. Contoh kalimat baku: \"Proyeksi dan posisi dinilai terlebih dahulu, dilanjutkan evaluasi Penetrasi, Inspirasi, Rotasi, Magnifikasi, dan Angulasi.\""
      },
      {
        "cardId": "cxr-07_core_airway_mediastinum",
        "taxonomyId": "core_cxr_trachea",
        "label": "Melaporkan posisi trakea (tengah/tertarik/terdorong) dan lebar mediastinum superior",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti Sistematis Toraks (Airway & Mediastinum): Posisi trakea dan mediastinum wajib dilaporkan baik saat di tengah maupun saat mengalami deviasi dorong/tarik. Contoh kalimat baku: \"Trakea dievaluasi terhadap garis tengah prosesus spinosus diikuti evaluasi kontur mediastinum superior.\""
      },
      {
        "cardId": "cxr-07_core_heart_aorta",
        "taxonomyId": "core_cxr_heart",
        "label": "Mengevaluasi siluet jantung (beserta validitas CTR) dan konfigurasi arkus aorta",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #1 & #2 Syair Final Toraks FKUI: Jantung dan aorta selalu dilaporkan pada pembacaan sistematis toraks (dengan CTR bila PA layak, atau catatan keterbatasan bila AP/tertutup opasitas). Contoh kalimat baku: \"Jantung dievaluasi posisi, batas kanan-kiri, dan CTR (jika PA adekuat), dilanjutkan evaluasi elongasi/kalsifikasi aorta.\""
      },
      {
        "cardId": "cxr-07_core_hila_vessels",
        "taxonomyId": "core_cxr_hila",
        "label": "Melaporkan kedua hilus kanan-kiri dan distribusi corakan bronkovaskular",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #5 & #6 Syair Final Toraks FKUI: Ketebalan/posisi hilus serta ramai atau sepinya corakan bronkovaskular merupakan bagian wajib pemeriksaan sistematis. Contoh kalimat baku: \"Kedua hilus dan corakan bronkovaskular dievaluasi secara sistematis kanan dan kiri.\""
      },
      {
        "cardId": "cxr-07_core_parenchyma_zones",
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Membandingkan parenkim paru kanan dan kiri secara zig-zag dari apeks, zona tengah, hingga basal",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #7 Parenkim Kedua Paru: Perbandingan simetris kanan-kiri per zona mencegah terlewatnya infiltrat halus, kavitas apikal, atau lesi retrokardiak. Contoh kalimat baku: \"Parenkim kedua paru dibandingkan kanan dan kiri dari lapang atas, tengah, hingga bawah.\""
      },
      {
        "cardId": "cxr-07_core_diaphragm_pleura",
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Mengevaluasi kelengkungan kedua hemidiafragma, ketajaman sinus kostofrenikus/kardiofrenikus, dan pleura",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #8 & #9 Diafragma & Sinus Kostofrenikus: Wajib disebutkan tajam/lancip saat normal atau tumpul/tertutup/mendatar saat patologis. Contoh kalimat baku: \"Kedua hemidiafragma dan kedua sudut kostofrenikus kanan-kiri dievaluasi.\""
      },
      {
        "cardId": "cxr-07_core_bones_soft_devices",
        "taxonomyId": "core_cxr_bones",
        "label": "Melaporkan keutuhan tulang dinding toraks ('kesan intak'), jaringan lunak ekstratorakal, dan selang/alat medis",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #10 & #11 Tulang ('Kesan Intak') & Soft Tissue/Alat: Penguji FKUI menekankan kata kunci 'kesan intak' bila tulang normal, serta identifikasi emfisema subkutis dan alat medis (ETT/NGT/CVC/EKG). Contoh kalimat baku: \"Tulang-tulang dinding toraks kesan intak, jaringan lunak baik, dan dievaluasi ada tidaknya alat medis terpasang.\""
      },
      {
        "cardId": "cxr-07_cond_afl_wall",
        "taxonomyId": "cond_cavity_afl",
        "label": "Melaporkan kavitas soliter berdinding tebal disertai air-fluid level horizontal tegas di dalamnya dan konsolidasi perifokal",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Tanda Patognomonik Abses Paru!: Kavitas berdinding tebal dengan air-fluid level horizontal intrakavitas dan konsolidasi sekitar adalah gambaran klasik abses paru. Contoh kalimat baku: \"Tampak kavitas soliter berdinding tebal dengan air-fluid level horizontal tegas di dalamnya di zona tengah-bawah paru kanan.\""
      },
      {
        "cardId": "cxr-07_cond_wall",
        "taxonomyId": "cond_cavity_wall_thickness",
        "label": "Ketebalan dinding kavitas, karakter tepi dalam, serta zona konsolidasi pneumonik di sekeliling kavitas",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Setiap melihat kavitas wajib merinci ketebalan dinding dan reaksi inflamasi parenkim sekitarnya untuk membedakan abses dari bula atau keganasan."
      },
      {
        "cardId": "cxr-07_wrong_organ_abd",
        "taxonomyId": "core_abd_psoas_line",
        "label": "Melaporkan ketegasan preperitoneal fat line, psoas line bilateral, dan distribusi udara usus hingga rektum",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Polos Abdomen / BNO: Preperitoneal fat line, psoas line, dan udara kavum pelvis adalah komponen sistematis Foto Polos Abdomen (BNO), bukan Foto Toraks. Contoh kalimat baku: \"Jangan sebut psoas line atau preperitoneal fat line saat membaca foto polos toraks.\""
      },
      {
        "cardId": "cxr-07_wrong_organ_msk",
        "taxonomyId": "core_msk_joint_space",
        "label": "Melaporkan penyempitan celah sendi femorotibial, sklerosis subkondral, dan derajat Kellgren-Lawrence",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Sendi / Osteoartritis Genu: Evaluasi celah sendi femorotibial dan grading Kellgren-Lawrence khusus untuk foto polos lutut (genu) muskuloskeletal. Contoh kalimat baku: \"Pada foto toraks, evaluasi tulang berfokus pada keutuhan klavikula, skapula, kostae, vertebra torakal, dan sela iga.\""
      },
      {
        "cardId": "cxr-07_fict_hydropneumo",
        "taxonomyId": "cond_effusion_upper_border",
        "label": "Mendiagnosis Hidropneumotoraks Masif Kanan dengan kolaps seluruh paru kanan ke arah hilus",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Jangan Tertukar: Abses Paru Intraparenkim vs Hidropneumotoraks Pleura!: Pada foto ini air-fluid level terkurung di dalam dinding kavitas bulat di tengah parenkim dan sudut kostofrenikus kanan di bawahnya masih terisi jaringan paru berudara! Contoh kalimat baku: \"Air-fluid level berada di dalam kavitas parenkim paru kanan, sedangkan sudut kostofrenikus kanan tetap lancip.\""
      },
      {
        "cardId": "cxr-07_fict_bone_fx",
        "taxonomyId": "cond_fx_displacement_angulation",
        "label": "Melaporkan fraktur komplit metafisis distal radius dengan angulasi dorsal (dinner-fork deformity)",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Fraktur Pergelangan Tangan: Dinner-fork deformity adalah item pelaporan Fraktur Colles pada foto rontgen wrist/antebrachii. Contoh kalimat baku: \"Pada foto toraks cukup laporkan tulang-tulang dinding toraks kesan intak.\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "cond_cavity_location",
        "label": "Lokasi kavitas (zona tengah-bawah paru kanan / segmen superior lobus inferior)",
        "expectedValue": "Zona tengah-bawah paru kanan.",
        "whyMandatory": "Predileksi anatomis khas aspirasi ke bronkus kanan."
      },
      {
        "taxonomyId": "cond_cavity_count_size",
        "label": "Jumlah (soliter) dan estimasi diameter ukuran kavitas",
        "expectedValue": "Kavitas soliter +/- 5,5 cm.",
        "whyMandatory": "Menentukan ukuran abses dan respons terapi."
      },
      {
        "taxonomyId": "cond_cavity_wall_thickness",
        "label": "Dinding kavitas tebal dengan tepi dalam agak ireguler",
        "expectedValue": "Dinding tebal (> 5 mm), tepi dalam agak ireguler.",
        "whyMandatory": "Membedakan abses akut/keganasan nekrotik dari bula terinfeksi berdinding tipis."
      },
      {
        "taxonomyId": "cond_cavity_afl",
        "label": "Tampak gambaran air-fluid level horizontal tegas di dalam kavitas",
        "expectedValue": "Air-fluid level horizontal intrakavitas positif tegas.",
        "whyMandatory": "Tanda kardinal utama abses paru yang sudah berhubungan dengan bronkus drainase."
      },
      {
        "taxonomyId": "cond_cavity_surrounding",
        "label": "Konsolidasi pneumonik perifokal di sekeliling kavitas",
        "expectedValue": "Tampak konsolidasi di parenkim sekitar abses.",
        "whyMandatory": "Menunjukkan pneumonia nekrotikans yang mendasari abses."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Abses Paru Kanan (ec. Suspek Pneumonia Aspirasi Anaerob)",
      "fkuiImpression": "Kesan: Gambaran kavitas soliter berdinding tebal disertai air-fluid level horizontal tegas di dalamnya dan konsolidasi perifokal pada zona tengah-bawah paru kanan, mengarah ke Abses Paru Kanan.",
      "differentialDiagnoses": [
        "Karsinoma paru sel skuamosa dengan nekrosis/kavitasi sentral (terutama pada perokok usia paruh baya/lanjut)",
        "Tuberkulosis paru berkavitas dengan infeksi sekunder bakterial",
        "Bula emfisema terinfeksi (infected bulla - biasanya berdinding jauh lebih tipis)"
      ],
      "technicalLimitationNote": "Tampak artefak sadapan elektroda EKG eksternal yang tidak mengganggu visualisasi lesi utama.",
      "immediateAction": "Kultur sputum & darah, terapi antibiotik empiris cakupan bakteri anaerob dan aerob (mis. ampisilin-sulbaktam atau klindamisin), fisioterapi dada / postural drainage, dan tatalaksana sumber infeksi odontogenik; hindari pemasangan chest tube perkutan membabi-buta ke dalam abses parenkim karena risiko fistula bronkopleura!",
      "fullOralScript": "Selamat pagi Dok, izin membaca foto polos toraks posisi tegak atas nama Tn. Agus Setiawan, 49 tahun, tanggal 15 November 2025. Identitas dan marker L di kiri atas pasien telah sesuai, lapang pandang adekuat, penetrasi cukup, inspirasi cukup setinggi iga posterior ke-10, skapula di luar lapang paru; foto layak baca. Pembacaan sistematis: Jantung posisi normal, tidak membesar dengan CTR sekitar 49% (<=50%). Aorta baik. Trakea berada di tengah, mediastinum superior tidak melebar. Hilus kanan tampak menebal reaktif, hilus kiri normal. Pada parenkim zona tengah-bawah paru kanan tampak lesi kavitas soliter ukuran sekitar 5,5 cm berdinding tebal dengan tepi dalam agak ireguler dan tampak gambaran air-fluid level horizontal tegas di dalamnya, dikelilingi konsolidasi pneumonik perifokal. Paru kiri bersih. Kedua hemidiafragma licin dan kedua sudut kostofrenikus kanan maupun kiri masih lancip, tidak tampak pneumotoraks. Tulang dinding toraks kesan intak. Jaringan lunak baik, tampak elektroda dan kabel sadapan EKG eksternal. Kesan: Kavitas soliter berdinding tebal dengan air-fluid level di zona tengah-bawah paru kanan mengarah ke Abses Paru Kanan, DD/ karsinoma paru berkavitas atau TB paru dengan infeksi sekunder.",
      "vivaQuestions": [
        {
          "question": "Bagaimana cara membedakan Abses Paru dengan Empiema Lokulata / Hidropneumotoraks pada pemeriksaan radiologi?",
          "expectedAnswer": "Abses paru berbentuk bulat/sferis di dalam parenkim paru, membentuk sudut lancip (acute angle) bila bersinggungan dengan dinding dada, panjang air-fluid level relatif sama pada proyeksi PA dan Lateral, serta dikelilingi konsolidasi paru. Empiema/hidropneumotoraks berada di rongga pleura, berbentuk lentikular/bikonveks yang menekan paru, membentuk sudut tumpul (obtuse angle) dengan dinding dada, dan panjang air-fluid level berbeda antara proyeksi PA dan Lateral."
        },
        {
          "question": "Mengapa karsinoma sel skuamosa paru selalu masuk ke dalam diagnosis banding kavitas berdinding tebal pada orang dewasa?",
          "expectedAnswer": "Karena karsinoma bronkogenik tipe sel skuamosa sering mengalami nekrosis iskemik sentral yang membentuk kavitas berdinding tebal (>15 mm) dengan tepi dinding bagian dalam yang berbenjol-benjol/noduler ireguler."
        }
      ]
    }
  },
  {
    "id": "cxr-08",
    "number": 8,
    "title": "Massa / Tumor Ganas Paru Kanan (Opasitas Lobulated Berbatas Tegas > 3 cm)",
    "blindTitle": "Kasus #08: Foto Polos Toraks - Batuk Kering 3 Bulan & Penurunan Berat Badan",
    "subtitle": "Opasitas Lobulated Diameter > 3 cm (Klasifikasi Massa Paru FKUI) Disertai Evaluasi Penebalan Hilus & Keutuhan Iga",
    "organCategory": "toraks",
    "modality": "Foto Polos Toraks",
    "projection": "PA Erect",
    "isEnrichment": false,
    "isEmergency": false,
    "difficulty": "sedang",
    "fkuiReferenceMatch": "Pohon Diagnosis Parenkim FKUI #4: Massa > 3 cm -> Suspek Kanker Paru vs Nodul < 3 cm (penyamaan_persepsi hlm. 42 & 46)",
    "image": {
      "localPath": "assets/cases/cxr-08-massa-paru.jpg",
      "filename": "cxr-08-massa-paru.jpg",
      "width": 887,
      "height": 817,
      "markerText": "Orientasi standar PA digital (arkus aorta, apeks jantung, dan udara kolon/gaster di sisi kiri pasien / kanan layar)",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:LungCa.png",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ALungCa.png",
        "author": "James Heilman, MD",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "vignette": {
      "patientName": "Tn. Bambang Suryono",
      "age": 63,
      "sex": "Laki-laki",
      "dob": "25-10-1962",
      "mrn": "RM-2025-80415",
      "examDate": "14-11-2025",
      "addressPhone": "Jl. Kemayoran Gempol No. 31, Jakarta Pusat / 0812-9011-7723",
      "referringDoctor": "dr. Ratih Kusumawati, Sp.P(K)-Onk (0811-7720-412)",
      "chiefComplaint": "Batuk kering menetap sejak 3 bulan yang lalu disertai batuk bercak darah berulang (hemoptisis) dan penurunan berat badan 9 kg tanpa diet.",
      "historyBrief": "Riwayat merokok kretek 2 bungkus per hari selama 40 tahun (Indeks Brinkman berat / 80 pack-years). Mengeluh nyeri tumpul menetap di dada kanan atas dan mudah lelah, tanpa demam.",
      "physicalExam": "Tampak kurus, jari tabuh (clubbing finger) positif pada kedua tangan, teraba pembesaran KGB supraklavikula kanan keras terfiksir ukuran 1,5 cm. Suara napas melemah fokal di lapang atas-lateral kanan.",
      "vitals": {
        "bp": "134/82 mmHg",
        "hr": "88 x/menit",
        "rr": "20 x/menit",
        "temp": "36,7 C",
        "spo2": "95% udara ruang"
      },
      "clinicalIndication": "Hemoptisis kronis + penurunan BB + perokok berat; kecurigaan keganasan paru primer.",
      "requestedExamPosition": "Foto Polos Toraks Proyeksi PA Posisi Berdiri (Erect)",
      "doorPrompt": "Pasien laki-laki berusia 63 tahun datang dengan keluhan: Batuk kering menetap sejak 3 bulan yang lalu disertai batuk bercak darah berulang (hemoptisis) dan penurunan berat badan 9 kg tanpa diet. Lakukan ritual verifikasi identitas & surat pengantar, pemasangan foto sesuai marker, penilaian kelayakan PIRA/PRIMA, pembacaan sistematis 11 item, serta sampaikan Kesan Overall dan diagnosis banding kepada penguji!"
    },
    "adequacy": {
      "framework": "PIRA / PRIMA",
      "isAdequate": true,
      "ctrValid": true,
      "ctrInvalidReason": "",
      "projection": "PA (Posteroanterior)",
      "position": "Berdiri (Erect)",
      "markerAndFov": "Marker: Orientasi standar PA digital (arkus aorta, apeks jantung, dan udara kolon/gaster di sisi kiri pasien / kanan layar). FOV: Mencakup kedua apeks paru hingga kedua sudut kostofrenikus dan batas lateral dinding toraks.",
      "penetration": "Korpus vertebra torakal tampak samar di balik bayangan jantung.",
      "inspiration": "Diafragma berada setinggi iga posterior ke-9-10.",
      "rotation": "Kedua klavikula simetris terhadap prosesus spinosus; kedua skapula terlempar keluar lapangan paru.",
      "magnification": "Proyeksi PA berdiri adekuat. CTR valid dievaluasi.",
      "angulation": "Klavikula mendatar menyilang setinggi VTh 3.",
      "verdict": "Layak baca",
      "oralScript": "Proyeksi PA berdiri, penetrasi cukup, inspirasi cukup setinggi iga posterior ke-9-10, simetris dengan skapula di luar lapang paru, angulasi normal. Foto layak baca."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_cxr_heart",
        "label": "Jantung & CTR",
        "abcdefTag": "C - Cardiac",
        "status": "normal",
        "findingText": "Jantung posisi normal, ukuran batas atas normal / kardiomegali sangat ringan dengan CTR sekitar 52%.",
        "verbalScript": "Jantung posisi normal dengan CTR sekitar 52%."
      },
      {
        "taxonomyId": "core_cxr_aorta",
        "label": "Aorta",
        "abcdefTag": "C - Great Vessels",
        "status": "normal",
        "findingText": "Arkus aorta tampak sedikit elongasi sesuai usia tanpa kalsifikasi berat.",
        "verbalScript": "Aorta elongasi ringan sesuai usia."
      },
      {
        "taxonomyId": "core_cxr_trachea",
        "label": "Trakea & Bronkus Utama",
        "abcdefTag": "A - Airway",
        "status": "normal",
        "findingText": "Kolom udara trakea berada di garis tengah (midline), kaliber lumen normal, tidak tampak deviasi; sudut karina lancip normal.",
        "verbalScript": "Trakea berada di tengah, tidak tampak deviasi ke kanan maupun ke kiri."
      },
      {
        "taxonomyId": "core_cxr_mediastinum",
        "label": "Mediastinum Superior",
        "abcdefTag": "C - Mediastinum",
        "status": "normal",
        "findingText": "Mediastinum superior tidak melebar, batas paratrakeal tegas.",
        "verbalScript": "Mediastinum superior tidak melebar."
      },
      {
        "taxonomyId": "core_cxr_hila",
        "label": "Kedua Hilus",
        "abcdefTag": "B/C - Hila",
        "status": "abnormal",
        "findingText": "Hilus kanan tampak menebal dan prominen (kecurigaan limfadenopati hilus ipsilateral metastasis); hilus kiri dalam batas normal.",
        "verbalScript": "Hilus kanan tampak menebal mencurigakan pembesaran KGB hilus ipsilateral; hilus kiri normal."
      },
      {
        "taxonomyId": "core_cxr_bronchovascular",
        "label": "Corakan Bronkovaskular",
        "abcdefTag": "B/C - Vessels",
        "status": "normal",
        "findingText": "Corakan bronkovaskular kedua paru terdistribusi baik (< 2/3 medial lapang paru), meruncing ke perifer, tidak meningkat dan tidak tampak sefalisasi.",
        "verbalScript": "Corakan bronkovaskular kedua paru dalam batas normal, tidak meningkat."
      },
      {
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Parenkim Paru Kanan & Kiri",
        "abcdefTag": "B - Breathing / Lungs",
        "status": "abnormal",
        "findingText": "Pada zona atas-tengah perifer paru kanan tampak opasitas homogen soliter berbentuk bulat-lobulated berukuran besar +/- 6 cm (diameter >= 3 cm = Massa Paru) dengan batas inferior-medial tegas berlekuk (lobulated) dan tepi superolateral menempel pleura dinding dada kanan, tanpa air bronchogram maupun kalsifikasi jinak. Paru kiri bersih.",
        "verbalScript": "Pada lapang atas-tengah perifer paru kanan tampak opasitas homogen soliter berbentuk bulat-lobulated berdiameter sekitar 6 cm atau lebih dari 3 cm sehingga dikategorikan sebagai Massa Paru, tanpa air bronchogram. Paru kiri bersih."
      },
      {
        "taxonomyId": "core_cxr_diaphragm",
        "label": "Kedua Hemidiafragma",
        "abcdefTag": "D - Diaphragm",
        "status": "abnormal",
        "findingText": "Hemidiafragma kanan tampak sedikit lebih tinggi dan mendatar di aspek medial-lateral (waspada keterlibatan pleura basal atau nervus frenikus awal); hemidiafragma kiri normal.",
        "verbalScript": "Hemidiafragma kanan tampak sedikit terangkat dibanding normal; hemidiafragma kiri licin normal."
      },
      {
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Pleura & Sinus Kostofrenikus",
        "abcdefTag": "B/D - Pleura & Angles",
        "status": "abnormal",
        "findingText": "Sudut kostofrenikus kanan tampak sedikit tumpul/reaksi pleura minimal di basal kanan; sudut kostofrenikus kiri lancip.",
        "verbalScript": "Sudut kostofrenikus kanan tampak sedikit tumpul mencurigakan reaksi/efusi pleura minimal; sudut kostofrenikus kiri lancip."
      },
      {
        "taxonomyId": "core_cxr_bones",
        "label": "Tulang Dinding Toraks",
        "abcdefTag": "E - Bones",
        "status": "normal",
        "findingText": "Klavikula, skapula, dan kostae yang tervisualisasi kesan masih intak pada foto polos, namun evaluasi destruksi korteks iga posterolateral kanan di dekat massa wajib dikonfirmasi dengan CT scan toraks kontras.",
        "verbalScript": "Tulang-tulang dinding toraks yang tervisualisasi kesan masih intak pada foto polos, namun perlu evaluasi lanjut potensi erosi iga di dekat massa."
      },
      {
        "taxonomyId": "core_cxr_soft_tissue_devices",
        "label": "Jaringan Lunak & Alat Medis",
        "abcdefTag": "E/F - Soft Tissue & Devices",
        "status": "normal",
        "findingText": "Jaringan lunak ekstratorakal simetris baik, tidak tampak pembengkakan maupun emfisema subkutis; tidak tampak selang atau alat medis terpasang.",
        "verbalScript": "Jaringan lunak dinding toraks kesan baik, tidak tampak emfisema subkutis maupun alat medis terpasang."
      }
    ],
    "ctrMeasurement": {
      "evaluable": true,
      "invalidReason": "",
      "midlineX": 51.0,
      "rightHeartX": 37.5,
      "leftHeartX": 80.0,
      "heartYRight": 68.0,
      "heartYLeft": 75.0,
      "innerThoraxLeftX": 11.0,
      "innerThoraxRightX": 92.0,
      "thoraxY": 79.0,
      "calculatedCtrPercent": 52.5,
      "interpretation": "Prominen / kardiomegali sangat ringan sesuai usia (CTR 52,5%)"
    },
    "rois": [
      {
        "id": "roi_lung_mass",
        "label": "Massa Paru Perifer Kanan (> 3 cm, Lobulated)",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 22.0,
        "y": 28.0,
        "r": 13.0,
        "finding": "Opasitas padat bulat-lobulated berdiameter +/- 6 cm di zona atas-tengah perifer paru kanan.",
        "teachingTip": "Aturan ukuran mutlak FKUI: lesi bulat fokal < 3 cm disebut NODUL, sedangkan >= 3 cm WAJIB disebut MASSA dan dianggap keganasan paru primer sampai terbukti sebaliknya!"
      },
      {
        "id": "roi_right_hilar_ln",
        "label": "Penebalan Hilus Kanan (Suspek Limfadenopati N1)",
        "category": "pathology",
        "taxonomyId": "core_cxr_hila",
        "x": 35.0,
        "y": 51.0,
        "r": 9.0,
        "finding": "Bayangan hilus kanan tampak padat membesar dibandingkan hilus kiri.",
        "teachingTip": "Setiap kali menemukan massa paru, wajib periksa hilus ipsilateral dan mediastinum untuk mencari penyebaran KGB regional!"
      },
      {
        "id": "roi_right_base_react",
        "label": "Elevasi Ringan Diafragma & Penumpulan Minimal Sinus Kanan",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 24.0,
        "y": 77.0,
        "r": 11.0,
        "finding": "Hemidiafragma kanan sedikit terangkat dengan sudut kostofrenikus kanan agak tumpul.",
        "teachingTip": "Cek tanda penyerta kanker paru: efusi pleura maligna, elevasi diafragma (invasi n. frenikus), dan destruksi iga di sebelahnya."
      },
      {
        "id": "roi_adjacent_ribs",
        "label": "Evaluasi Iga ke-2 & ke-3 Lateral Kanan Dekat Massa",
        "category": "anatomy",
        "taxonomyId": "core_cxr_bones",
        "x": 14.0,
        "y": 27.0,
        "r": 8.0,
        "finding": "Massa menempel langsung ke dinding dada lateral kanan atas; wajib amati keutuhan korteks iga di sekitarnya.",
        "teachingTip": "Tumor apeks/perifer atas (termasuk tumor Pancoast) dapat mengerosi iga 1-3 dan pleksus brakialis."
      },
      {
        "id": "roi_left_lung_clean",
        "label": "Paru Kontralateral Bersih Tanpa Nodul Metastasis",
        "category": "anatomy",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 73.0,
        "y": 42.0,
        "r": 15.0,
        "finding": "Parenkim paru kiri bersih tanpa nodul multipel (cannonball metastasis).",
        "teachingTip": "Massa besar soliter cenderung karsinoma bronkogenik primer, sedangkan nodul bulat multipel berbagai ukuran di kedua paru khas metastasis hematogen."
      }
    ],
    "triageDeck": [
      {
        "cardId": "cxr-08_ritual_intro",
        "taxonomyId": "ritual_greeting_intro",
        "label": "Salam, perkenalan, konfirmasi nama & tanggal lahir pasien, serta cek 6 item surat permintaan radiologi",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Langkah wajib Tahap 0 rubrik OSCE FKUI sebelum memulai pembacaan sistematis."
      },
      {
        "cardId": "cxr-08_ritual_id_marker",
        "taxonomyId": "ritual_lightbox_mounting",
        "label": "Konfirmasi 6 komponen surat pengantar, identitas film, dan pasang foto sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Wajib di Awal Setiap Stasiun Radiologi FKUI: Penguji menilai ritual verifikasi 6 item surat permintaan radiologi, kesesuaian identitas film, dan orientasi marker R di sisi kiri pemeriksa. Contoh kalimat baku: \"Saya konfirmasi surat pengantar dan identitas film sesuai, lalu memasang foto di lightbox sesuai marker anatomis.\""
      },
      {
        "cardId": "cxr-08_adeq_pira",
        "taxonomyId": "adeq_cxr_verdict",
        "label": "Menilai proyeksi PA/AP, lapang pandang, serta kelayakan teknis PIRA/PRIMA (Penetrasi, Inspirasi, Rotasi, Magnifikasi, Angulasi)",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Gerbang Kelayakan PIRA/PRIMA Menentukan Validitas Interpretasi: Tanpa menilai proyeksi dan PIRA terlebih dahulu, pemeriksa berisiko terjebak pseudokardiomegali atau crowding vaskular basal. Contoh kalimat baku: \"Proyeksi dan posisi dinilai terlebih dahulu, dilanjutkan evaluasi Penetrasi, Inspirasi, Rotasi, Magnifikasi, dan Angulasi.\""
      },
      {
        "cardId": "cxr-08_core_airway_mediastinum",
        "taxonomyId": "core_cxr_trachea",
        "label": "Melaporkan posisi trakea (tengah/tertarik/terdorong) dan lebar mediastinum superior",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti Sistematis Toraks (Airway & Mediastinum): Posisi trakea dan mediastinum wajib dilaporkan baik saat di tengah maupun saat mengalami deviasi dorong/tarik. Contoh kalimat baku: \"Trakea dievaluasi terhadap garis tengah prosesus spinosus diikuti evaluasi kontur mediastinum superior.\""
      },
      {
        "cardId": "cxr-08_core_heart_aorta",
        "taxonomyId": "core_cxr_heart",
        "label": "Mengevaluasi siluet jantung (beserta validitas CTR) dan konfigurasi arkus aorta",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #1 & #2 Syair Final Toraks FKUI: Jantung dan aorta selalu dilaporkan pada pembacaan sistematis toraks (dengan CTR bila PA layak, atau catatan keterbatasan bila AP/tertutup opasitas). Contoh kalimat baku: \"Jantung dievaluasi posisi, batas kanan-kiri, dan CTR (jika PA adekuat), dilanjutkan evaluasi elongasi/kalsifikasi aorta.\""
      },
      {
        "cardId": "cxr-08_core_hila_vessels",
        "taxonomyId": "core_cxr_hila",
        "label": "Melaporkan kedua hilus kanan-kiri dan distribusi corakan bronkovaskular",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #5 & #6 Syair Final Toraks FKUI: Ketebalan/posisi hilus serta ramai atau sepinya corakan bronkovaskular merupakan bagian wajib pemeriksaan sistematis. Contoh kalimat baku: \"Kedua hilus dan corakan bronkovaskular dievaluasi secara sistematis kanan dan kiri.\""
      },
      {
        "cardId": "cxr-08_core_parenchyma_zones",
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Membandingkan parenkim paru kanan dan kiri secara zig-zag dari apeks, zona tengah, hingga basal",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #7 Parenkim Kedua Paru: Perbandingan simetris kanan-kiri per zona mencegah terlewatnya infiltrat halus, kavitas apikal, atau lesi retrokardiak. Contoh kalimat baku: \"Parenkim kedua paru dibandingkan kanan dan kiri dari lapang atas, tengah, hingga bawah.\""
      },
      {
        "cardId": "cxr-08_core_diaphragm_pleura",
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Mengevaluasi kelengkungan kedua hemidiafragma, ketajaman sinus kostofrenikus/kardiofrenikus, dan pleura",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #8 & #9 Diafragma & Sinus Kostofrenikus: Wajib disebutkan tajam/lancip saat normal atau tumpul/tertutup/mendatar saat patologis. Contoh kalimat baku: \"Kedua hemidiafragma dan kedua sudut kostofrenikus kanan-kiri dievaluasi.\""
      },
      {
        "cardId": "cxr-08_core_bones_soft_devices",
        "taxonomyId": "core_cxr_bones",
        "label": "Melaporkan keutuhan tulang dinding toraks ('kesan intak'), jaringan lunak ekstratorakal, dan selang/alat medis",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #10 & #11 Tulang ('Kesan Intak') & Soft Tissue/Alat: Penguji FKUI menekankan kata kunci 'kesan intak' bila tulang normal, serta identifikasi emfisema subkutis dan alat medis (ETT/NGT/CVC/EKG). Contoh kalimat baku: \"Tulang-tulang dinding toraks kesan intak, jaringan lunak baik, dan dievaluasi ada tidaknya alat medis terpasang.\""
      },
      {
        "cardId": "cxr-08_cond_mass_3cm",
        "taxonomyId": "cond_mass_size_cutoff",
        "label": "Melaporkan opasitas bulat-lobulated soliter berdiameter >= 3 cm (+/-6 cm) sebagai Massa Paru di zona atas-tengah kanan",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Terminologi Baku FKUI: Diameter > 3 cm Wajib Disebut MASSA!: Sesuai pohon diagnosis penyamaan persepsi FKUI, lesi < 3 cm adalah nodul sedangkan > 3 cm adalah massa (suspek kanker paru). Contoh kalimat baku: \"Tampak opasitas soliter bulat-lobulated berdiameter sekitar 6 cm (> 3 cm, massa paru) di lapang atas-tengah perifer kanan.\""
      },
      {
        "cardId": "cxr-08_cond_staging_check",
        "taxonomyId": "cond_mass_invasion",
        "label": "Mengevaluasi tanda sekunder keganasan: penebalan KGB hilus/mediastinum, destruksi iga sekitar, elevasi diafragma, dan efusi pleura",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Cek Komprehensif Keganasan Toraks!: Penguji menilai ketelitian mencari tanda penyebaran lokal (limfadenopati hilus kanan, reaksi pleura, dan erosi iga). Contoh kalimat baku: \"Disertai penebalan hilus kanan dan penumpulan minimal sudut kostofrenikus kanan; korteks iga sekitar kesan belum tampak destruksi nyata.\""
      },
      {
        "cardId": "cxr-08_cond_margin",
        "taxonomyId": "cond_mass_margin",
        "label": "Karakteristik tepi massa yang lobulated berbatas tegas-ireguler serta evaluasi penebalan hilus kanan",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Morfologi tepi lobulated disertai penebalan hilus ipsilateral mendukung kecurigaan tumor ganas paru primer dengan keterlibatan KGB hilus."
      },
      {
        "cardId": "cxr-08_wrong_organ_abd",
        "taxonomyId": "core_abd_psoas_line",
        "label": "Melaporkan ketegasan preperitoneal fat line, psoas line bilateral, dan distribusi udara usus hingga rektum",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Polos Abdomen / BNO: Preperitoneal fat line, psoas line, dan udara kavum pelvis adalah komponen sistematis Foto Polos Abdomen (BNO), bukan Foto Toraks. Contoh kalimat baku: \"Jangan sebut psoas line atau preperitoneal fat line saat membaca foto polos toraks.\""
      },
      {
        "cardId": "cxr-08_wrong_organ_msk",
        "taxonomyId": "core_msk_joint_space",
        "label": "Melaporkan penyempitan celah sendi femorotibial, sklerosis subkondral, dan derajat Kellgren-Lawrence",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Sendi / Osteoartritis Genu: Evaluasi celah sendi femorotibial dan grading Kellgren-Lawrence khusus untuk foto polos lutut (genu) muskuloskeletal. Contoh kalimat baku: \"Pada foto toraks, evaluasi tulang berfokus pada keutuhan klavikula, skapula, kostae, vertebra torakal, dan sela iga.\""
      },
      {
        "cardId": "cxr-08_fict_miliary",
        "taxonomyId": "cond_miliary_pattern",
        "label": "Melaporkan bercak mikronoduler 1-3 mm tersebar merata difus (snowstorm appearance) di kedua paru",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Bukan Pola Milier! Ini Massa Fokal Soliter Besar!: Snowstorm appearance 1-3 mm adalah gambaran TB milier difus, bukan massa tumor paru soliter 6 cm. Contoh kalimat baku: \"Lesi berupa massa soliter berdiameter sekitar 6 cm di paru kanan dengan paru kiri bersih.\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "cond_mass_size_cutoff",
        "label": "Klasifikasi ukuran >= 3 cm sebagai Massa Paru (bukan nodul kecil)",
        "expectedValue": "Diameter lesi +/- 6 cm (>= 3 cm = Massa Paru).",
        "whyMandatory": "Cut-off 3 cm adalah batas resmi pohon diagnosis FKUI antara nodul dan massa kanker paru."
      },
      {
        "taxonomyId": "cond_mass_location_count",
        "label": "Lokasi anatomis (perifer zona atas-tengah kanan) dan jumlah (soliter)",
        "expectedValue": "Soliter di lapang atas-tengah perifer paru kanan.",
        "whyMandatory": "Membedakan tumor primer paru soliter dari metastasis multipel."
      },
      {
        "taxonomyId": "cond_mass_margin",
        "label": "Bentuk bulat-lobulated dan karakteristik batas tepi",
        "expectedValue": "Tepi inferior-medial tegas berlekuk (lobulated), lateral menempel pleura.",
        "whyMandatory": "Kontur lobulated/spikulasi khas pertumbuhan tidak merata tumor ganas."
      },
      {
        "taxonomyId": "cond_mass_invasion",
        "label": "Evaluasi tanda invasi/metastasis lokal: KGB hilus/mediastinum, destruksi tulang iga, elevasi diafragma, dan efusi pleura",
        "expectedValue": "Hilus kanan menebal, diafragma kanan sedikit naik dengan penumpulan minimal sinus kanan; iga tampak belum destruksi nyata di foto polos.",
        "whyMandatory": "Menentukan kecurigaan staging klinis-radiologis awal."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Suspek Karsinoma Paru Primer Kanan (Massa Paru Kanan > 3 cm + Limfadenopati Hilus Kanan)",
      "fkuiImpression": "Kesan: Gambaran massa radioopak soliter bulat-lobulated berdiameter +/- 6 cm (> 3 cm) di lapang atas-tengah perifer paru kanan disertai penebalan hilus kanan dan penumpulan minimal sudut kostofrenikus kanan, sangat mengarah ke Tumor Ganas Paru Primer (Suspek Karsinoma Bronkogenik Kanan).",
      "differentialDiagnoses": [
        "Tuberkuloma besar / Round pneumonia (jarang sebesar 6 cm pada usia lanjut perokok berat)",
        "Metastasis paru soliter besar dari keganasan ekstrapulmonal (mis. karsinoma sel ginjal / kolon / sarkoma)",
        "Tumor pleura terlokalisir (Solitary Fibrous Tumor of the Pleura)"
      ],
      "technicalLimitationNote": "Evaluasi keterlibatan dinding dada/korteks iga dan staging KGB mediastinum memerlukan CT scan toraks dengan kontras intravena.",
      "immediateAction": "Rujuk untuk CT scan toraks kontras staging TNM, biopsi jaringan (TTB dipandu CT atau bronkoskopi/biopsi KGB supraklavikula) untuk konfirmasi histopatologi dan profil molekuler.",
      "fullOralScript": "Selamat pagi Dok, izin membaca foto polos toraks proyeksi PA berdiri atas nama Tn. Bambang Suryono, 63 tahun, tanggal 14 November 2025. Identitas dan marker sesuai, lapang pandang adekuat, penetrasi cukup, inspirasi cukup, skapula di luar lapang paru; foto layak baca. Pembacaan sistematis: Jantung posisi normal dengan CTR sekitar 52%, aorta elongasi ringan sesuai usia. Trakea berada di tengah, mediastinum superior tidak melebar. Hilus kanan tampak menebal mencurigakan pembesaran KGB hilus ipsilateral, hilus kiri normal. Pada parenkim lapang atas-tengah perifer paru kanan tampak opasitas homogen soliter berbentuk bulat-lobulated berdiameter sekitar 6 cm (>3 cm, massa paru) tanpa air bronchogram; paru kiri bersih. Hemidiafragma kanan sedikit terangkat dengan sudut kostofrenikus kanan tampak agak tumpul minimal; sudut kostofrenikus kiri lancip. Tulang-tulang dinding toraks yang tervisualisasi kesan masih intak pada foto polos, jaringan lunak baik. Kesan: Massa paru perifer kanan berdiameter sekitar 6 cm disertai penebalan hilus kanan, sangat mengarah ke keganasan paru primer (suspek karsinoma bronkogenik kanan), DD/ metastasis soliter atau round pneumonia. Saran CT scan toraks kontras dan biopsi.",
      "vivaQuestions": [
        {
          "question": "Berapa batas ukuran diameter pada foto toraks yang membedakan istilah 'Nodul Paru' dan 'Massa Paru', dan apa implikasi diagnosisnya?",
          "expectedAnswer": "Batas ukurannya adalah 3 cm: lesi fokal bulat < 3 cm disebut nodul paru (bisa granuloma TB, hamartoma jinak, atau kanker stadium awal), sedangkan lesi >= 3 cm disebut massa paru yang memiliki probabilitas keganasan (karsinoma bronkogenik) sangat tinggi."
        },
        {
          "question": "Struktur apa saja pada foto toraks yang wajib Anda periksa lebih lanjut begitu menemukan massa paru?",
          "expectedAnswer": "(1) Tulang iga dan vertebra di dekat massa (destruksi/lesi litik), (2) Hilus dan mediastinum (pelebaran akibat metastasis KGB), (3) Sudut kostofrenikus (efusi pleura maligna), (4) Kubah hemidiafragma (elevasi akibat paralisis nervus frenikus), dan (5) Paru kontralateral (nodul metastasis)."
        }
      ]
    }
  },
  {
    "id": "cxr-09",
    "number": 9,
    "title": "Atelektasis Masif / Subtotal Paru Kiri (Perselubungan Homogen + Penarikan Trakea & Jantung Ipsilateral)",
    "blindTitle": "Kasus #09: Foto Polos Toraks - Desaturasi Mendadak Pasca Intubasi di ICU",
    "subtitle": "Hemitoraks Kiri Opak dengan Tanda Kehilangan Volume: Penarikan Trakea, ETT & Jantung ke Ipsilateral serta Hiperinflasi Kanan",
    "organCategory": "toraks",
    "modality": "Foto Polos Toraks",
    "projection": "AP Supine / ICU Portable",
    "isEnrichment": false,
    "isEmergency": true,
    "difficulty": "sulit",
    "fkuiReferenceMatch": "Pasangan kontras langsung FKUI White Hemithorax: Perselubungan Homogen + Penarikan Ipsilateral + Evaluasi ETT/NGT/EKG (penyamaan_persepsi hlm. 42, 45, 46)",
    "image": {
      "localPath": "assets/cases/cxr-09-atelektasis.jpg",
      "filename": "cxr-09-atelektasis.jpg",
      "width": 1420,
      "height": 1334,
      "markerText": "Penanda PACS kotak hitam-putih kecil di tepi kanan atas pasien (kiri atas layar); orientasi anatomis standar AP ICU (gelembung gaster & NGT di kiri bawah pasien / kanan bawah layar)",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:Subtotale Atelektase der linken Lunge 66M - CR ap - 001.jpg",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ASubtotale_Atelektase_der_linken_Lunge_66M_-_CR_ap_-_001.jpg",
        "author": "Hellerhoff",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "vignette": {
      "patientName": "Tn. Wahyu Hidayat",
      "age": 66,
      "sex": "Laki-laki",
      "dob": "04-03-1959",
      "mrn": "RM-2025-90751",
      "examDate": "16-11-2025",
      "addressPhone": "Jl. Percetakan Negara V No. 14, Jakarta Pusat / 0812-5541-9908",
      "referringDoctor": "dr. Kevin Pratama, Sp.An-TI (0811-9981-204)",
      "chiefComplaint": "Penurunan saturasi oksigen mendadak (SpO2 turun ke 86%) dan peningkatan tekanan puncak jalan napas pada pasien terintubasi di ICU akibat sumbatan sekret kental (mucus plug).",
      "historyBrief": "Pasien dirawat hari ke-3 pasca operasi laparotomi dengan ventilasi mekanik. Satu jam lalu produksi slym sangat kental diikuti desaturasi akut.",
      "physicalExam": "Inspeksi dada: gerak dinding dada kiri sangat tertinggal dan tampak lebih cekung dengan sela iga kiri menyempit. Trakea teraba bergeser ke kiri di suprasternal notch. Perkusi pekak di seluruh hemitoraks kiri, suara napas menghilang di paru kiri, paru kanan vesikuler keras.",
      "vitals": {
        "bp": "108/68 mmHg",
        "hr": "116 x/menit",
        "rr": "28 x/menit (ventilator/takipnea)",
        "temp": "37,4 C",
        "spo2": "88% dengan FiO2 60%"
      },
      "clinicalIndication": "Desaturasi akut + hilangnya suara napas paru kiri pada pasien terintubasi; evaluasi posisi ETT dan kecurigaan atelektasis masif vs pneumotoraks/efusi.",
      "requestedExamPosition": "Foto Polos Toraks Proyeksi AP Portable Cito di ICU",
      "doorPrompt": "Pasien laki-laki berusia 66 tahun datang dengan keluhan: Penurunan saturasi oksigen mendadak (SpO2 turun ke 86%) dan peningkatan tekanan puncak jalan napas pada pasien terintubasi di ICU akibat sumbatan sekret kental (mucus plug). Lakukan ritual verifikasi identitas & surat pengantar, pemasangan foto sesuai marker, penilaian kelayakan PIRA/PRIMA, pembacaan sistematis 11 item, serta sampaikan Kesan Overall dan diagnosis banding kepada penguji!"
    },
    "adequacy": {
      "framework": "PIRA / PRIMA",
      "isAdequate": true,
      "ctrValid": false,
      "ctrInvalidReason": "Proyeksi AP portable + batas kiri jantung tertutup perselubungan atelektasis masif kiri serta jantung tertarik jauh ke kiri melewati vertebra",
      "projection": "AP Portable (ICU)",
      "position": "Telentang / Setengah Duduk (Supine)",
      "markerAndFov": "Marker: Penanda PACS kotak hitam-putih kecil di tepi kanan atas pasien (kiri atas layar); orientasi anatomis standar AP ICU (gelembung gaster & NGT di kiri bawah pasien / kanan bawah layar). FOV: Mencakup kedua apeks hingga hemidiafragma; tampak alat medis ICU lengkap.",
      "penetration": "Korpus vertebra torakal, lumen trakea, dan pipa ETT masih tampak jelas di balik opasitas.",
      "inspiration": "Paru kanan mengalami hiperinflasi kompensatoar hingga iga posterior ke-10, sedangkan paru kiri kolaps.",
      "rotation": "Skapula masuk lapang paru sesuai proyeksi AP portable; pergeseran struktur garis tengah murni akibat tarikan patologis kolaps paru kiri.",
      "magnification": "Proyeksi AP portable + batas kiri jantung menyatu dengan perselubungan atelektasis kiri serta seluruh jantung tertarik ke kiri. CTR TIDAK DAPAT dievaluasi!",
      "angulation": "Klavikula relatif mendatar sesuai AP.",
      "verdict": "Layak baca untuk kegawatdaruratan ICU (dengan keterbatasan proyeksi AP portable pada ukuran jantung).",
      "oralScript": "Foto polos toraks proyeksi AP portable posisi berbaring di ICU; penetrasi cukup memperlihatkan trakea dan selang medis, skapula overlap sesuai proyeksi AP, ukuran jantung tidak dapat dinilai dengan CTR karena proyeksi AP dan tertutup perselubungan kiri. Foto layak dibaca untuk evaluasi akut."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_cxr_heart",
        "label": "Jantung & CTR",
        "abcdefTag": "C - Cardiac",
        "status": "abnormal",
        "findingText": "Ukuran jantung (CTR) tidak dapat dievaluasi karena batas kiri jantung menyatu dengan perselubungan opak hemitoraks kiri (silhouette sign), namun tampak jelas seluruh bayangan jantung TERTARIK jauh ke arah KIRI sehingga batas kanan jantung berpindah melewati tulang belakang ke sisi kiri!",
        "verbalScript": "Ukuran jantung tidak dapat dievaluasi dengan CTR karena proyeksi AP dan batas kiri tertutup perselubungan, namun tampak jelas bayangan jantung tertarik bergeser jauh ke arah kiri."
      },
      {
        "taxonomyId": "core_cxr_aorta",
        "label": "Aorta",
        "abcdefTag": "C - Great Vessels",
        "status": "normal",
        "findingText": "Arkus aorta (aortic knob) ukuran dan kontur normal, tidak tampak elongasi, dilatasi, maupun kalsifikasi dinding.",
        "verbalScript": "Aorta baik, tidak tampak elongasi, dilatasi, maupun kalsifikasi."
      },
      {
        "taxonomyId": "core_cxr_trachea",
        "label": "Trakea & Bronkus Utama",
        "abcdefTag": "A - Airway",
        "status": "abnormal",
        "findingText": "Kolom udara trakea beserta pipa endotrakeal (ETT) di dalamnya tampak TERTARIK deviasi tegas ke arah KIRI (ipsilateral hemitoraks yang opak).",
        "verbalScript": "Trakea dan pipa ETT tampak tertarik mengalami deviasi ke sisi kiri (ipsilateral lesi)."
      },
      {
        "taxonomyId": "core_cxr_mediastinum",
        "label": "Mediastinum Superior",
        "abcdefTag": "C - Mediastinum",
        "status": "abnormal",
        "findingText": "Seluruh struktur mediastinum mengalami pergeseran (mediastinal shift) tertarik ke arah kiri disertai herniasi paru kanan melintasi garis tengah.",
        "verbalScript": "Mediastinum tertarik bergeser ke arah hemitoraks kiri."
      },
      {
        "taxonomyId": "core_cxr_hila",
        "label": "Kedua Hilus",
        "abcdefTag": "B/C - Hila",
        "status": "abnormal",
        "findingText": "Hilus kiri tertarik dan tertutup perselubungan kolaps paru kiri; hilus kanan tampak jelas.",
        "verbalScript": "Hilus kiri tertutup perselubungan kolaps paru kiri, hilus kanan tampak baik."
      },
      {
        "taxonomyId": "core_cxr_bronchovascular",
        "label": "Corakan Bronkovaskular",
        "abcdefTag": "B/C - Vessels",
        "status": "normal",
        "findingText": "Corakan bronkovaskular kedua paru terdistribusi baik (< 2/3 medial lapang paru), meruncing ke perifer, tidak meningkat dan tidak tampak sefalisasi.",
        "verbalScript": "Corakan bronkovaskular kedua paru dalam batas normal, tidak meningkat."
      },
      {
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Parenkim Paru Kanan & Kiri",
        "abcdefTag": "B - Breathing / Lungs",
        "status": "abnormal",
        "findingText": "Tampak perselubungan radioopak homogen hampir di seluruh lapang paru kiri akibat kolaps/atelektasis subtotal paru kiri tanpa air bronchogram (obstruksi mukus bronkus utama kiri). Paru kanan tampak sangat radiolusen dan membesar melintasi garis tengah vertebra (hiperinflasi kompensatoar).",
        "verbalScript": "Tampak perselubungan homogen di hampir seluruh hemitoraks kiri disertai tanda kehilangan volume paru kiri, sedangkan paru kanan bersih dan mengalami hiperinflasi kompensatoar melintasi garis tengah."
      },
      {
        "taxonomyId": "core_cxr_diaphragm",
        "label": "Kedua Hemidiafragma",
        "abcdefTag": "D - Diaphragm",
        "status": "abnormal",
        "findingText": "Hemidiafragma kiri tertutup perselubungan namun tampak elevasi gelembung udara gaster ke arah kranial; hemidiafragma kanan licin letak rendah karena hiperinflasi kanan.",
        "verbalScript": "Hemidiafragma kiri terangkat ditandai naiknya bayangan udara gaster ke kranial; hemidiafragma kanan licin."
      },
      {
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Pleura & Sinus Kostofrenikus",
        "abcdefTag": "B/D - Pleura & Angles",
        "status": "abnormal",
        "findingText": "Sudut kostofrenikus kiri tertutup perselubungan kolaps paru kiri; sudut kostofrenikus kanan lancip, tidak tampak pneumotoraks.",
        "verbalScript": "Sudut kostofrenikus kiri tertutup perselubungan, sudut kostofrenikus kanan lancip, tidak tampak pneumotoraks."
      },
      {
        "taxonomyId": "core_cxr_bones",
        "label": "Tulang Dinding Toraks",
        "abcdefTag": "E - Bones",
        "status": "abnormal",
        "findingText": "Tulang-tulang dinding toraks kesan intak tanpa fraktur, namun tampak penyempitan sela-sela iga (rib crowding) pada hemitoraks kiri dibandingkan kanan.",
        "verbalScript": "Tulang dinding toraks kesan intak, disertai penyempitan sela iga pada hemitoraks kiri."
      },
      {
        "taxonomyId": "core_cxr_soft_tissue_devices",
        "label": "Jaringan Lunak & Alat Medis",
        "abcdefTag": "E/F - Soft Tissue & Devices",
        "status": "abnormal",
        "findingText": "Jaringan lunak baik tanpa emfisema subkutis. Tampak terpasang: (1) Pipa endotrakeal (ETT) dengan ujung di trakea di atas karina (tidak masuk bronkus utama kanan!), (2) Selang nasogastrik/gastrik di dalam lumen gaster kiri bawah, serta (3) Elektroda dan kabel monitor EKG.",
        "verbalScript": "Pada evaluasi alat medis tampak terpasang pipa ETT di trakea di atas karina, selang NGT dengan ujung di gaster kiri bawah, serta sadapan kabel EKG."
      }
    ],
    "ctrMeasurement": {
      "evaluable": false,
      "invalidReason": "Proyeksi AP portable + batas kiri jantung tertutup perselubungan atelektasis masif kiri serta jantung tertarik jauh ke kiri melewati vertebra",
      "midlineX": 45.0,
      "rightHeartX": 48.0,
      "leftHeartX": 82.0,
      "heartYRight": 58.0,
      "heartYLeft": 66.0,
      "innerThoraxLeftX": 8.0,
      "innerThoraxRightX": 91.0,
      "thoraxY": 80.0,
      "calculatedCtrPercent": null,
      "interpretation": "TIDAK DAPAT DIEVALUASI - Batas kanan jantung bahkan sudah tertarik melewati garis tengah vertebra ke sisi kiri!"
    },
    "rois": [
      {
        "id": "roi_collapsed_left_lung",
        "label": "Perselubungan Homogen Atelektasis Subtotal Paru Kiri",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 70.0,
        "y": 52.0,
        "r": 20.0,
        "finding": "Opasitas homogen memenuhi hampir seluruh hemitoraks kiri akibat resorpsi udara distal dari sumbatan bronkus utama kiri.",
        "teachingTip": "Ketika seluruh satu sisi dada tampak putih ('opaque hemithorax'), langkah pertama penentu diagnosis adalah melihat ke mana arah pergeseran TRAKEA & JANTUNG!"
      },
      {
        "id": "roi_trachea_ett_pull",
        "label": "Penarikan Trakea & Pipa ETT ke Kiri (Ipsilateral Shift!)",
        "category": "pathology",
        "taxonomyId": "core_cxr_soft_tissue_devices",
        "x": 53.0,
        "y": 14.0,
        "r": 8.0,
        "finding": "Trakea dan pipa ETT tertarik miring ke arah kiri mendekati paru yang kolaps; ujung ETT berada di atas karina.",
        "teachingTip": "Pengecekan ETT wajib pada pasien intubasi: bila ETT masuk terlalu dalam ke bronkus utama kanan juga bisa menyebabkan atelektasis kiri! Di sini ujung ETT berada di atas karina sehingga penyebabnya adalah mucus plug bronkus kiri."
      },
      {
        "id": "roi_spine_bare",
        "label": "Korpus Vertebra Terbuka ('Bare Spine') karena Jantung Tertarik ke Kiri",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 45.0,
        "y": 58.0,
        "r": 11.0,
        "finding": "Batas kanan jantung yang normalnya di sebelah kanan tulang belakang telah tertarik seluruhnya ke sebelah kiri tulang belakang!",
        "teachingTip": "Tanda paling dramatis atelektasis masif paru kiri: korpus vertebra torakal bawah tampak 'telanjang' tanpa bayangan atrium kanan di sisi kanannya."
      },
      {
        "id": "roi_comp_hyper_r",
        "label": "Hiperinflasi Kompensatoar Paru Kanan Melintasi Midline",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 28.0,
        "y": 46.0,
        "r": 18.0,
        "finding": "Paru kanan mengembang sangat besar dan radiolusen hingga herniasi melewati garis tengah vertebra ke kiri atas.",
        "teachingTip": "Jangan keliru mengira paru kanan yang sangat hitam ini sebagai pneumotoraks kanan - perhatikan corakan vaskular paru kanan masih lengkap sampai ke tepi!"
      },
      {
        "id": "roi_elev_stomach_ngt",
        "label": "Elevasi Udara Gaster & Ujung Selang NGT di Bawah Diafragma Kiri",
        "category": "device",
        "taxonomyId": "core_cxr_soft_tissue_devices",
        "x": 76.0,
        "y": 84.0,
        "r": 11.0,
        "finding": "Gelembung gaster beserta gulungan selang lambung terangkat tinggi mengikuti tarikan hemidiafragma kiri.",
        "teachingTip": "Cek Terakhir FKUI #5 & #6: bawah diafragma dan ujung seluruh selang medis wajib disebutkan!"
      }
    ],
    "triageDeck": [
      {
        "cardId": "cxr-09_ritual_id_marker",
        "taxonomyId": "ritual_lightbox_mounting",
        "label": "Konfirmasi 6 komponen surat pengantar, identitas film, dan pasang foto sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Wajib di Awal Setiap Stasiun Radiologi FKUI: Penguji menilai ritual verifikasi 6 item surat permintaan radiologi, kesesuaian identitas film, dan orientasi marker R di sisi kiri pemeriksa. Contoh kalimat baku: \"Saya konfirmasi surat pengantar dan identitas film sesuai, lalu memasang foto di lightbox sesuai marker anatomis.\""
      },
      {
        "cardId": "cxr-09_adeq_pira",
        "taxonomyId": "adeq_cxr_verdict",
        "label": "Menilai proyeksi PA/AP, lapang pandang, serta kelayakan teknis PIRA/PRIMA (Penetrasi, Inspirasi, Rotasi, Magnifikasi, Angulasi)",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Gerbang Kelayakan PIRA/PRIMA Menentukan Validitas Interpretasi: Tanpa menilai proyeksi dan PIRA terlebih dahulu, pemeriksa berisiko terjebak pseudokardiomegali atau crowding vaskular basal. Contoh kalimat baku: \"Proyeksi dan posisi dinilai terlebih dahulu, dilanjutkan evaluasi Penetrasi, Inspirasi, Rotasi, Magnifikasi, dan Angulasi.\""
      },
      {
        "cardId": "cxr-09_core_airway_mediastinum",
        "taxonomyId": "core_cxr_trachea",
        "label": "Melaporkan posisi trakea (tengah/tertarik/terdorong) dan lebar mediastinum superior",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti Sistematis Toraks (Airway & Mediastinum): Posisi trakea dan mediastinum wajib dilaporkan baik saat di tengah maupun saat mengalami deviasi dorong/tarik. Contoh kalimat baku: \"Trakea dievaluasi terhadap garis tengah prosesus spinosus diikuti evaluasi kontur mediastinum superior.\""
      },
      {
        "cardId": "cxr-09_core_heart_aorta",
        "taxonomyId": "core_cxr_heart",
        "label": "Mengevaluasi siluet jantung (beserta validitas CTR) dan konfigurasi arkus aorta",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #1 & #2 Syair Final Toraks FKUI: Jantung dan aorta selalu dilaporkan pada pembacaan sistematis toraks (dengan CTR bila PA layak, atau catatan keterbatasan bila AP/tertutup opasitas). Contoh kalimat baku: \"Jantung dievaluasi posisi, batas kanan-kiri, dan CTR (jika PA adekuat), dilanjutkan evaluasi elongasi/kalsifikasi aorta.\""
      },
      {
        "cardId": "cxr-09_core_hila_vessels",
        "taxonomyId": "core_cxr_hila",
        "label": "Melaporkan kedua hilus kanan-kiri dan distribusi corakan bronkovaskular",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #5 & #6 Syair Final Toraks FKUI: Ketebalan/posisi hilus serta ramai atau sepinya corakan bronkovaskular merupakan bagian wajib pemeriksaan sistematis. Contoh kalimat baku: \"Kedua hilus dan corakan bronkovaskular dievaluasi secara sistematis kanan dan kiri.\""
      },
      {
        "cardId": "cxr-09_core_parenchyma_zones",
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Membandingkan parenkim paru kanan dan kiri secara zig-zag dari apeks, zona tengah, hingga basal",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #7 Parenkim Kedua Paru: Perbandingan simetris kanan-kiri per zona mencegah terlewatnya infiltrat halus, kavitas apikal, atau lesi retrokardiak. Contoh kalimat baku: \"Parenkim kedua paru dibandingkan kanan dan kiri dari lapang atas, tengah, hingga bawah.\""
      },
      {
        "cardId": "cxr-09_core_diaphragm_pleura",
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Mengevaluasi kelengkungan kedua hemidiafragma, ketajaman sinus kostofrenikus/kardiofrenikus, dan pleura",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #8 & #9 Diafragma & Sinus Kostofrenikus: Wajib disebutkan tajam/lancip saat normal atau tumpul/tertutup/mendatar saat patologis. Contoh kalimat baku: \"Kedua hemidiafragma dan kedua sudut kostofrenikus kanan-kiri dievaluasi.\""
      },
      {
        "cardId": "cxr-09_core_bones_soft_devices",
        "taxonomyId": "core_cxr_bones",
        "label": "Melaporkan keutuhan tulang dinding toraks ('kesan intak'), jaringan lunak ekstratorakal, dan selang/alat medis",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #10 & #11 Tulang ('Kesan Intak') & Soft Tissue/Alat: Penguji FKUI menekankan kata kunci 'kesan intak' bila tulang normal, serta identifikasi emfisema subkutis dan alat medis (ETT/NGT/CVC/EKG). Contoh kalimat baku: \"Tulang-tulang dinding toraks kesan intak, jaringan lunak baik, dan dievaluasi ada tidaknya alat medis terpasang.\""
      },
      {
        "cardId": "cxr-09_wrong_organ_abd",
        "taxonomyId": "core_abd_psoas_line",
        "label": "Melaporkan ketegasan preperitoneal fat line, psoas line bilateral, dan distribusi udara usus hingga rektum",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Polos Abdomen / BNO: Preperitoneal fat line, psoas line, dan udara kavum pelvis adalah komponen sistematis Foto Polos Abdomen (BNO), bukan Foto Toraks. Contoh kalimat baku: \"Jangan sebut psoas line atau preperitoneal fat line saat membaca foto polos toraks.\""
      },
      {
        "cardId": "cxr-09_wrong_organ_msk",
        "taxonomyId": "core_msk_joint_space",
        "label": "Melaporkan penyempitan celah sendi femorotibial, sklerosis subkondral, dan derajat Kellgren-Lawrence",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Sendi / Osteoartritis Genu: Evaluasi celah sendi femorotibial dan grading Kellgren-Lawrence khusus untuk foto polos lutut (genu) muskuloskeletal. Contoh kalimat baku: \"Pada foto toraks, evaluasi tulang berfokus pada keutuhan klavikula, skapula, kostae, vertebra torakal, dan sela iga.\""
      },
      {
        "cardId": "cxr-09_trap_ap_ctr",
        "taxonomyId": "adeq_cxr_magnification",
        "label": "Menghitung rumus CTR > 50% sebagai dasar pasti menegakkan diagnosis Kardiomegali pada foto ini",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "JEBAKAN FATAL OSCE FKUI: CTR Tidak Valid pada Kondisi Ini!: Pada foto proyeksi AP (terutama telentang/supine) terjadi magnifikasi geometris jantung, dan bila batas jantung tertutup opasitas masif maka siluet jantung tidak dapat diukur. Contoh kalimat baku: \"Ukuran jantung tidak dapat dievaluasi menggunakan CTR karena keterbatasan proyeksi AP / tertutupnya batas siluet jantung.\""
      },
      {
        "cardId": "cxr-09_cond_pull_ipsi",
        "taxonomyId": "cond_atelectasis_trachea_pull",
        "label": "Melaporkan perselubungan homogen hemitoraks kiri disertai PENARIKAN trakea dan jantung ke sisi IPSILATERAL (kiri), penyempitan sela iga kiri, dan elevasi gaster/diafragma kiri",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Kunci Diagnosis Atelektasis Masif!: Hemitoraks putih yang MENARIK trakea dan mediastinum ke sisi putih itu sendiri (ipsilateral) adalah Atelektasis! Contoh kalimat baku: \"Tampak perselubungan homogen hemitoraks kiri disertai penarikan trakea dan jantung ke arah kiri serta penyempitan sela iga kiri.\""
      },
      {
        "cardId": "cxr-09_cond_devices_ett",
        "taxonomyId": "core_cxr_soft_tissue_devices",
        "label": "Mengevaluasi posisi ujung pipa endotrakeal (ETT) terhadap karina serta posisi selang NGT dan sadapan EKG",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib pada Setiap Foto Toraks ICU (Cek Terakhir #6 FKUI)!: Pada atelektasis paru kiri pasien terintubasi, wajib cek apakah ETT masuk terlalu dalam ke bronkus kanan atau berada tepat di trakea. Contoh kalimat baku: \"Tampak terpasang ETT di trakea dengan ujung di atas karina, selang NGT di gaster, dan sadapan EKG.\""
      },
      {
        "cardId": "cxr-09_fict_effusion_push",
        "taxonomyId": "cond_effusion_mass_effect",
        "label": "Mendiagnosis Efusi Pleura Kiri Masif dengan pendorongan trakea dan jantung ke sisi kanan (kontralateral)",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "JEBAKAN KLASIK 'WHITE HEMITHORAX': Trakea Tertarik ke Kiri, Bukan Terdorong ke Kanan!: Jika ini efusi pleura masif kiri, jantung dan trakea pasti terdorong ke kanan; di foto ini justru seluruh jantung tertarik habis ke kiri! Contoh kalimat baku: \"Kesan mengarah ke Atelektasis Masif/Subtotal Paru Kiri, bukan efusi pleura masif.\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "cond_atelectasis_opacity_fissure",
        "label": "Perselubungan radioopak homogen hemitoraks kiri tanpa air bronchogram",
        "expectedValue": "Perselubungan homogen subtotal paru kiri.",
        "whyMandatory": "Menunjukkan resorpsi udara alveolar akibat obstruksi bronkus utama."
      },
      {
        "taxonomyId": "cond_atelectasis_trachea_pull",
        "label": "Penarikan trakea dan jantung/mediastinum ke arah IPSILATERAL (kiri)",
        "expectedValue": "Trakea, ETT, dan seluruh bayangan jantung tertarik tegas ke sisi kiri.",
        "whyMandatory": "Pembeda mutlak Atelektasis Masif dari Efusi Pleura Masif!"
      },
      {
        "taxonomyId": "cond_atelectasis_hilus_diaphragm",
        "label": "Elevasi hemidiafragma / bayangan udara gaster ipsilateral",
        "expectedValue": "Gelembung udara gaster kiri terangkat tinggi.",
        "whyMandatory": "Tanda sekunder kehilangan volume hemitoraks kiri."
      },
      {
        "taxonomyId": "cond_atelectasis_rib_crowding",
        "label": "Penyempitan sela-sela iga (rib crowding) ipsilateral",
        "expectedValue": "Sela iga kiri lebih sempit dibanding kanan.",
        "whyMandatory": "Bukti kolaps volume rongga dada kiri."
      },
      {
        "taxonomyId": "cond_atelectasis_hyperinflation",
        "label": "Hiperinflasi kompensatoar paru kanan kontralateral + evaluasi posisi ETT/NGT/EKG",
        "expectedValue": "Paru kanan hiperinflasi melintasi midline; ujung ETT di trakea di atas karina, NGT di gaster.",
        "whyMandatory": "Menyingkirkan malposisi ETT ke bronkus kanan sebagai kausa iatrogenik."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Atelektasis Masif / Subtotal Paru Kiri (ec. Suspek Mucus Plug Bronkus Utama Kiri)",
      "fkuiImpression": "Kesan: Gambaran perselubungan radioopak homogen di hampir seluruh hemitoraks kiri disertai tanda kehilangan volume masif (penarikan trakea dan jantung jauh ke kiri/ipsilateral, penyempitan sela iga kiri, elevasi udara gaster/diafragma kiri, serta hiperinflasi kompensatoar paru kanan), sesuai dengan Atelektasis Subtotal / Masif Paru Kiri (suspek ec. mucus plug bronkus utama kiri). Terpasang ETT di trakea di atas karina dan NGT di gaster.",
      "differentialDiagnoses": [
        "Obstruksi bronkus utama kiri oleh massa tumor endobronkial atau benda asing",
        "Agenesia / pasca pneumonektomi kiri (disingkirkan dari anamnesis akut)",
        "Kombinasi atelektasis obstruktif + efusi pleura kiri"
      ],
      "technicalLimitationNote": "Ukuran jantung (CTR) tidak dapat dievaluasi karena proyeksi AP portable serta tertutup dan tertariknya siluet jantung ke hemitoraks kiri.",
      "immediateAction": "Fisioterapi dada intensif, suctioning endotrakeal terarah / bronkoskopi terapeutik cito untuk evakuasi sumbatan mukus bronkus utama kiri, dan nebulisasi mukolitik.",
      "fullOralScript": "Selamat pagi Dok, izin membaca foto polos toraks proyeksi AP portable di ICU atas nama Tn. Wahyu Hidayat, 66 tahun, tanggal 16 November 2025. Identitas dan orientasi sesuai, penetrasi cukup, proyeksi AP dengan batas kiri jantung tertutup perselubungan sehingga CTR tidak dapat dievaluasi; foto layak dibaca untuk evaluasi cito. Pembacaan sistematis: Bayangan jantung tidak dapat diukur CTR-nya namun tampak jelas tertarik jauh ke sisi kiri melewati vertebra. Aorta tertutup opasitas kiri. Trakea beserta pipa ETT di dalamnya tertarik deviasi tegas ke arah kiri; seluruh mediastinum bergeser ke kiri. Hilus kiri tertutup perselubungan, hilus kanan baik. Tampak perselubungan radioopak homogen hampir di seluruh hemitoraks kiri tanpa air bronchogram, disertai hiperinflasi kompensatoar paru kanan melintasi garis tengah. Gelembung udara gaster di bawah diafragma kiri tampak terangkat; sudut kostofrenikus kanan lancip. Tulang dinding toraks kesan intak dengan penyempitan sela iga kiri. Jaringan lunak tanpa emfisema subkutis; tampak ETT dengan ujung di trakea di atas karina, selang NGT di gaster, dan sadapan EKG. Kesan: Atelektasis subtotal/masif paru kiri dengan penarikan trakea dan mediastinum ke ipsilateral, suspek akibat sumbatan mukus bronkus utama kiri; posisi ujung ETT baik di atas karina.",
      "vivaQuestions": [
        {
          "question": "Bandingkan 3 penyebab 'Hemitoraks Putih' (Efusi Pleura Masif, Atelektasis Masif, dan Pneumonia Lobaris Besar) berdasarkan posisi trakea dan sela iga!",
          "expectedAnswer": "(1) Efusi Pleura Masif: MENDORONG trakea/mediastinum ke kontralateral dan melebarkan sela iga; (2) Atelektasis Masif: MENARIK trakea/mediastinum ke ipsilateral dan menyempitkan sela iga; (3) Pneumonia Lobaris Besar: trakea/mediastinum TETAP DI TENGAH, sela iga simetris, dan tampak air bronchogram positif."
        },
        {
          "question": "Mengapa posisi ujung ETT harus selalu diperiksa pertama kali bila pasien baru diintubasi mengalami atelektasis seluruh paru kiri?",
          "expectedAnswer": "Karena bronkus utama kanan lebih lebar, pendek, dan lebih vertikal dibanding kiri; bila ETT terdorong terlalu dalam masuk ke bronkus utama kanan (right mainstem intubation), ventilasi ke paru kiri terputus total sehingga paru kiri kolaps dalam hitungan menit-jam."
        }
      ]
    }
  },
  {
    "id": "cxr-10",
    "number": 10,
    "title": "Efusi Pleura Kiri Masif (Perselubungan Homogen, Meniscus Sign, Batas Jantung Tak Terevaluasi & Pendorongan Mediastinum Kontralateral)",
    "blindTitle": "Kasus #10: Foto Polos Toraks - Sesak Napas Memberat Progresif 2 Minggu",
    "subtitle": "Rujukan FKUI-REF-2/4/5: Perselubungan Homogen Masif, Meniscus Sign, Pendorongan Mediastinum Kontralateral + Varian AP Supine ICU",
    "organCategory": "toraks",
    "modality": "Foto Polos Toraks",
    "projection": "PA / Erect",
    "isEnrichment": false,
    "isEmergency": true,
    "difficulty": "mudah",
    "fkuiReferenceMatch": "Mencakup langsung FKUI-REF-2, FKUI-REF-4, & FKUI-REF-5 (Meniscus Sign + Batas Jantung Tak Terevaluasi + Pendorongan Jantung/Trakea Kontralateral; dilengkapi foto pembanding AP Supine ICU dengan CVC `cxr-10b-efusi-ap-supine.jpg`!)",
    "image": {
      "localPath": "assets/cases/cxr-10-efusi-pleura.jpg",
      "filename": "cxr-10-efusi-pleura.jpg",
      "width": 1450,
      "height": 1188,
      "markerText": "Marker 'L' melingkar putih tegas di bahu kiri pasien (kanan atas layar)",
      "companionImage": {
        "localPath": "assets/cases/cxr-10b-efusi-ap-supine.jpg",
        "filename": "cxr-10b-efusi-ap-supine.jpg",
        "width": 1450,
        "height": 1019,
        "label": "Pembanding Kritis ICU: Proyeksi AP Supine + CVC (FKUI-REF-4)",
        "description": "Varian AP Supine Kritis (Setara FKUI-REF-4 Notes hlm. 2: pasien syok/sesak berat tidak mampu berdiri -> cairan menyebar difus tanpa meniscus tajam, jantung tidak dapat dievaluasi, trakea & jantung terdorong ke kontralateral, tampak selang CVC di vena kava superior).",
        "projection": "AP Supine",
        "markerText": "Proyeksi AP Supine ICU dengan kateter vena sentral (CVC) kanan",
        "attribution": {
          "sourceTitle": "File:Mediastinalshift nach rechts bei grossem Pleuraerguss links 77W - CR ap - 001.jpg",
          "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AMediastinalshift_nach_rechts_bei_grossem_Pleuraerguss_links_77W_-_CR_ap_-_001.jpg",
          "author": "Hellerhoff",
          "license": "CC BY-SA 4.0",
          "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
        }
      },
      "attribution": {
        "sourceTitle": "File:Pleural effusion - Left lung (7471755836).jpg",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3APleural_effusion_-_Left_lung_%287471755836%29.jpg",
        "author": "Yale Rosen from USA",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0"
      }
    },
    "vignette": {
      "patientName": "Ny. Sri Wahyuni",
      "age": 56,
      "sex": "Perempuan",
      "dob": "12-07-1969",
      "mrn": "RM-2025-10028",
      "examDate": "11-11-2025",
      "addressPhone": "Jl. Salemba Bluntas No. 8, Jakarta Pusat / 0812-3409-8871",
      "referringDoctor": "dr. Nadia Larasati, Sp.P (0811-6002-519)",
      "chiefComplaint": "Sesak napas memberat progresif sejak 2 minggu dan makin berat dalam 2 hari terakhir, lebih nyaman bila berbaring miring ke sisi kiri.",
      "historyBrief": "Disertai batuk kering dan penurunan berat badan 6 kg dalam 2 bulan. Tidak ada demam tinggi menggigil.",
      "physicalExam": "Tampak sesak sedang-berat, menggunakan otot bantu napas. Hemitoraks kiri tampak lebih cembung dan tertinggal saat bernapas dengan sela iga kiri melebar. Trakea teraba terdorong ke kanan. Fremitus taktil kiri menghilang, perkusi pekak absolut (stony dullness) dari basal hingga subapikal kiri, suara napas kiri menghilang.",
      "vitals": {
        "bp": "112/72 mmHg",
        "hr": "112 x/menit",
        "rr": "30 x/menit",
        "temp": "36,8 C",
        "spo2": "90% udara ruang"
      },
      "clinicalIndication": "Sesak napas progresif + pekak absolut hemitoraks kiri + deviasi trakea ke kanan; suspek efusi pleura kiri masif.",
      "requestedExamPosition": "Foto Polos Toraks Proyeksi PA Posisi Berdiri (Erect)",
      "doorPrompt": "Pasien perempuan berusia 56 tahun datang dengan keluhan: Sesak napas memberat progresif sejak 2 minggu dan makin berat dalam 2 hari terakhir, lebih nyaman bila berbaring miring ke sisi kiri. Lakukan ritual verifikasi identitas & surat pengantar, pemasangan foto sesuai marker, penilaian kelayakan PIRA/PRIMA, pembacaan sistematis 11 item, serta sampaikan Kesan Overall dan diagnosis banding kepada penguji!"
    },
    "adequacy": {
      "framework": "PIRA / PRIMA",
      "isAdequate": true,
      "ctrValid": false,
      "ctrInvalidReason": "Batas kiri jantung tertutup seluruhnya oleh perselubungan efusi pleura kiri masif (silhouette sign), namun tampak jelas batas kanan jantung terdorong jauh ke hemitoraks kanan",
      "projection": "PA (Posteroanterior)",
      "position": "Berdiri / Tegak (Erect)",
      "markerAndFov": "Marker: Marker 'L' melingkar putih tegas di bahu kiri pasien (kanan atas layar). FOV: Marker L melingkar tampak jelas di kiri atas pasien; mencakup kedua apeks hingga basal.",
      "penetration": "Korpus vertebra torakal tampak jelas menembus bayangan mediastinum.",
      "inspiration": "Paru kanan tampak mengembang baik hingga iga posterior ke-9-10.",
      "rotation": "Ujung medial kedua klavikula terhadap prosesus spinosus vertebra torakal atas simetris; skapula di luar lapang paru.",
      "magnification": "Meskipun proyeksi PA, batas kiri jantung TERTUTUP SELURUHNYA oleh perselubungan cairan efusi pleura kiri masif (silhouette sign) sehingga nilai CTR TIDAK DAPAT diukur! Aturan FKUI: Jantung tidak dapat dievaluasi ukurannya, hanya dapat dilaporkan terdorong ke kanan!",
      "angulation": "Klavikula mendatar menyilang setinggi VTh 3.",
      "verdict": "Layak baca (dengan catatan ukuran jantung/CTR tidak dapat dievaluasi karena batas kiri jantung tertutup efusi masif).",
      "oralScript": "Marker L sesuai di kiri atas pasien, proyeksi PA berdiri, penetrasi cukup, inspirasi paru kanan cukup setinggi iga posterior ke-9-10, rotasi simetris dengan skapula di luar lapang paru; foto layak baca, namun ukuran CTR jantung tidak dapat dievaluasi karena batas kiri jantung tertutup perselubungan."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_cxr_heart",
        "label": "Jantung & CTR",
        "abcdefTag": "C - Cardiac",
        "status": "unevaluable",
        "findingText": "Ukuran jantung / CTR tidak dapat dievaluasi karena batas kiri jantung hilang tertutup perselubungan efusi masif (silhouette sign positif), namun tampak jelas batas kanan jantung TERDORONG jauh ke arah KANAN (kontralateral).",
        "verbalScript": "Ukuran jantung tidak dapat dievaluasi karena batas kiri jantung tertutup perselubungan, namun tampak bayangan jantung terdorong tegas ke arah kanan."
      },
      {
        "taxonomyId": "core_cxr_aorta",
        "label": "Aorta",
        "abcdefTag": "C - Great Vessels",
        "status": "unevaluable",
        "findingText": "Kontur arkus aorta sebagian besar tertutup perselubungan di hemitoraks kiri atas-tengah.",
        "verbalScript": "Kontur aorta sebagian tertutup perselubungan hemitoraks kiri."
      },
      {
        "taxonomyId": "core_cxr_trachea",
        "label": "Trakea & Bronkus Utama",
        "abcdefTag": "A - Airway",
        "status": "abnormal",
        "findingText": "Kolom udara trakea dan bronkus utama tampak TERDORONG deviasi tegas ke arah KANAN (kontralateral perselubungan!).",
        "verbalScript": "Trakea dan bronkus utama tampak terdorong mengalami deviasi ke sisi kanan (kontralateral)."
      },
      {
        "taxonomyId": "core_cxr_mediastinum",
        "label": "Mediastinum Superior",
        "abcdefTag": "C - Mediastinum",
        "status": "abnormal",
        "findingText": "Mediastinum terdorong bergeser ke arah hemitoraks kanan akibat efek desak ruang cairan pleura masif kiri.",
        "verbalScript": "Mediastinum tampak terdorong ke arah kanan."
      },
      {
        "taxonomyId": "core_cxr_hila",
        "label": "Kedua Hilus",
        "abcdefTag": "B/C - Hila",
        "status": "abnormal",
        "findingText": "Hilus kiri tertutup perselubungan cairan masif; hilus kanan tampak terdesak ke kanan.",
        "verbalScript": "Hilus kiri tertutup perselubungan, hilus kanan tampak terdesak ke kanan."
      },
      {
        "taxonomyId": "core_cxr_bronchovascular",
        "label": "Corakan Bronkovaskular",
        "abcdefTag": "B/C - Vessels",
        "status": "normal",
        "findingText": "Corakan bronkovaskular kedua paru terdistribusi baik (< 2/3 medial lapang paru), meruncing ke perifer, tidak meningkat dan tidak tampak sefalisasi.",
        "verbalScript": "Corakan bronkovaskular kedua paru dalam batas normal, tidak meningkat."
      },
      {
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Parenkim Paru Kanan & Kiri",
        "abcdefTag": "B - Breathing / Lungs",
        "status": "abnormal",
        "findingText": "Parenkim paru kiri terkompresi dan tertutup perselubungan cairan masif dengan hanya menyisakan sedikit aerasi di apeks paling atas kiri (atelekasis kompresif di balik cairan tidak dapat disingkirkan). Parenkim paru kanan tidak tampak kavitas maupun konsolidasi lobaris.",
        "verbalScript": "Parenkim paru kiri tertutup perselubungan masif kecuali sedikit di puncak apeks kiri; parenkim paru kanan bersih."
      },
      {
        "taxonomyId": "core_cxr_diaphragm",
        "label": "Kedua Hemidiafragma",
        "abcdefTag": "D - Diaphragm",
        "status": "abnormal",
        "findingText": "Kubah hemidiafragma kiri tertutup total oleh perselubungan cairan (silhouette sign positif); hemidiafragma kanan melengkung licin normal.",
        "verbalScript": "Hemidiafragma kiri tertutup perselubungan cairan; hemidiafragma kanan licin normal."
      },
      {
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Pleura & Sinus Kostofrenikus",
        "abcdefTag": "B/D - Pleura & Angles",
        "status": "abnormal",
        "findingText": "Tampak perselubungan radioopak homogen masif di hemitoraks kiri dari basal hingga subapikal yang menumpulkan/menutupi total sinus kostofrenikus dan kardiofrenikus kiri, dengan batas atas melengkung cekung menghadap kranial dan naik ke aksila lateral (Meniscus Sign positif). Sinus kostofrenikus kanan lancip.",
        "verbalScript": "Pada rongga pleura kiri tampak perselubungan homogen masif dari basal hingga subapikal yang menutupi sinus kostofrenikus kiri disertai gambaran meniscus sign cekung di bagian atasnya; sinus kostofrenikus kanan lancip."
      },
      {
        "taxonomyId": "core_cxr_bones",
        "label": "Tulang Dinding Toraks",
        "abcdefTag": "E - Bones",
        "status": "abnormal",
        "findingText": "Tulang-tulang dinding toraks kesan intak tanpa garis fraktur, dengan sela-sela iga hemitoraks kiri tampak sedikit lebih lebar akibat desakan cairan masif.",
        "verbalScript": "Tulang dinding toraks kesan intak, dengan sela iga kiri tampak agak melebar."
      },
      {
        "taxonomyId": "core_cxr_soft_tissue_devices",
        "label": "Jaringan Lunak & Alat Medis",
        "abcdefTag": "E/F - Soft Tissue & Devices",
        "status": "normal",
        "findingText": "Jaringan lunak ekstratorakal simetris baik, tidak tampak pembengkakan maupun emfisema subkutis; tidak tampak selang atau alat medis terpasang.",
        "verbalScript": "Jaringan lunak dinding toraks kesan baik, tidak tampak emfisema subkutis maupun alat medis terpasang."
      }
    ],
    "ctrMeasurement": {
      "evaluable": false,
      "invalidReason": "Batas kiri jantung tertutup seluruhnya oleh perselubungan efusi pleura kiri masif (silhouette sign), namun tampak jelas batas kanan jantung terdorong jauh ke hemitoraks kanan",
      "midlineX": 39.5,
      "rightHeartX": 16.5,
      "leftHeartX": 78.0,
      "heartYRight": 68.0,
      "heartYLeft": 72.0,
      "innerThoraxLeftX": 7.5,
      "innerThoraxRightX": 81.0,
      "thoraxY": 80.0,
      "calculatedCtrPercent": null,
      "interpretation": "TIDAK DAPAT DIEVALUASI (Jantung tidak dapat dievaluasi ukurannya karena batas kiri tertutup efusi; laporkan jantung terdorong ke kanan!)"
    },
    "rois": [
      {
        "id": "roi_massive_eff_l",
        "label": "Perselubungan Homogen Efusi Pleura Kiri Masif",
        "category": "pathology",
        "taxonomyId": "core_cxr_pleura_angles",
        "x": 62.0,
        "y": 66.0,
        "r": 22.0,
        "finding": "Opasitas berdensitas cairan homogen tanpa air bronchogram memenuhi lebih dari 2/3 hemitoraks kiri.",
        "teachingTip": "Densitas cairan di kavum pleura sama dengan densitas jaringan lunak jantung dan diafragma sehingga batas kiri jantung & diafragma kiri lenyap menyatu (Silhouette Sign +)."
      },
      {
        "id": "roi_meniscus_sign",
        "label": "Meniscus Sign / Garis Ellis-Damoiseau",
        "category": "pathology",
        "taxonomyId": "core_cxr_pleura_angles",
        "x": 60.0,
        "y": 38.0,
        "r": 10.0,
        "finding": "Batas atas cairan tampak melengkung cekung (konkaf) ke arah kranial dan merambat lebih tinggi di tepi lateral aksila kiri.",
        "teachingTip": "Meniscus sign terjadi karena elastisitas rekoil paru dan tekanan negatif kapiler pleura; jika batas atasnya lurus horizontal seperti penggaris, itu Hidropneumotoraks!"
      },
      {
        "id": "roi_trachea_push_r",
        "label": "Pendorongan Trakea & Bronkus ke Kanan (Contralateral Shift!)",
        "category": "pathology",
        "taxonomyId": "core_cxr_trachea",
        "x": 32.0,
        "y": 27.0,
        "r": 8.0,
        "finding": "Kolom udara trakea terdorong melengkung jauh ke sisi kanan menjauhi perselubungan kiri.",
        "teachingTip": "Bukti efek desak ruang (mass effect) positif: cairan masif MENDORONG trakea ke kontralateral, kebalikan dari atelektasis yang menarik ke ipsilateral!"
      },
      {
        "id": "roi_heart_push_r",
        "label": "Batas Kanan Jantung Terdorong Jauh ke Hemitoraks Kanan",
        "category": "pathology",
        "taxonomyId": "core_cxr_heart",
        "x": 20.0,
        "y": 68.0,
        "r": 11.0,
        "finding": "Kontur atrium kanan bergeser jauh ke lateral kanan akibat dorongan cairan pleura kiri masif.",
        "teachingTip": "Ingat kalimat kunci catatan dosen FKUI: 'Jantung tidak dapat dievaluasi ukurannya, namun tampak terdorong ke sisi kontralateral!'"
      },
      {
        "id": "roi_marker_l_10",
        "label": "Marker L (Sinistra) Melingkar Tegas",
        "category": "anatomy",
        "taxonomyId": "adeq_cxr_marker_fov",
        "x": 80.0,
        "y": 20.0,
        "r": 5.0,
        "finding": "Penanda L memastikan sisi opasitas masif adalah hemitoraks KIRI (sinistra).",
        "teachingTip": "Selalu cek marker terlebih dahulu sebelum menyebutkan dextra atau sinistra."
      }
    ],
    "triageDeck": [
      {
        "cardId": "cxr-10_ritual_id_marker",
        "taxonomyId": "ritual_lightbox_mounting",
        "label": "Konfirmasi 6 komponen surat pengantar, identitas film, dan pasang foto sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Wajib di Awal Setiap Stasiun Radiologi FKUI: Penguji menilai ritual verifikasi 6 item surat permintaan radiologi, kesesuaian identitas film, dan orientasi marker R di sisi kiri pemeriksa. Contoh kalimat baku: \"Saya konfirmasi surat pengantar dan identitas film sesuai, lalu memasang foto di lightbox sesuai marker anatomis.\""
      },
      {
        "cardId": "cxr-10_adeq_pira",
        "taxonomyId": "adeq_cxr_verdict",
        "label": "Menilai proyeksi PA/AP, lapang pandang, serta kelayakan teknis PIRA/PRIMA (Penetrasi, Inspirasi, Rotasi, Magnifikasi, Angulasi)",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Gerbang Kelayakan PIRA/PRIMA Menentukan Validitas Interpretasi: Tanpa menilai proyeksi dan PIRA terlebih dahulu, pemeriksa berisiko terjebak pseudokardiomegali atau crowding vaskular basal. Contoh kalimat baku: \"Proyeksi dan posisi dinilai terlebih dahulu, dilanjutkan evaluasi Penetrasi, Inspirasi, Rotasi, Magnifikasi, dan Angulasi.\""
      },
      {
        "cardId": "cxr-10_core_airway_mediastinum",
        "taxonomyId": "core_cxr_trachea",
        "label": "Melaporkan posisi trakea (tengah/tertarik/terdorong) dan lebar mediastinum superior",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti Sistematis Toraks (Airway & Mediastinum): Posisi trakea dan mediastinum wajib dilaporkan baik saat di tengah maupun saat mengalami deviasi dorong/tarik. Contoh kalimat baku: \"Trakea dievaluasi terhadap garis tengah prosesus spinosus diikuti evaluasi kontur mediastinum superior.\""
      },
      {
        "cardId": "cxr-10_core_heart_aorta",
        "taxonomyId": "core_cxr_heart",
        "label": "Mengevaluasi siluet jantung (beserta validitas CTR) dan konfigurasi arkus aorta",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #1 & #2 Syair Final Toraks FKUI: Jantung dan aorta selalu dilaporkan pada pembacaan sistematis toraks (dengan CTR bila PA layak, atau catatan keterbatasan bila AP/tertutup opasitas). Contoh kalimat baku: \"Jantung dievaluasi posisi, batas kanan-kiri, dan CTR (jika PA adekuat), dilanjutkan evaluasi elongasi/kalsifikasi aorta.\""
      },
      {
        "cardId": "cxr-10_core_hila_vessels",
        "taxonomyId": "core_cxr_hila",
        "label": "Melaporkan kedua hilus kanan-kiri dan distribusi corakan bronkovaskular",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #5 & #6 Syair Final Toraks FKUI: Ketebalan/posisi hilus serta ramai atau sepinya corakan bronkovaskular merupakan bagian wajib pemeriksaan sistematis. Contoh kalimat baku: \"Kedua hilus dan corakan bronkovaskular dievaluasi secara sistematis kanan dan kiri.\""
      },
      {
        "cardId": "cxr-10_core_parenchyma_zones",
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Membandingkan parenkim paru kanan dan kiri secara zig-zag dari apeks, zona tengah, hingga basal",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #7 Parenkim Kedua Paru: Perbandingan simetris kanan-kiri per zona mencegah terlewatnya infiltrat halus, kavitas apikal, atau lesi retrokardiak. Contoh kalimat baku: \"Parenkim kedua paru dibandingkan kanan dan kiri dari lapang atas, tengah, hingga bawah.\""
      },
      {
        "cardId": "cxr-10_core_diaphragm_pleura",
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Mengevaluasi kelengkungan kedua hemidiafragma, ketajaman sinus kostofrenikus/kardiofrenikus, dan pleura",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #8 & #9 Diafragma & Sinus Kostofrenikus: Wajib disebutkan tajam/lancip saat normal atau tumpul/tertutup/mendatar saat patologis. Contoh kalimat baku: \"Kedua hemidiafragma dan kedua sudut kostofrenikus kanan-kiri dievaluasi.\""
      },
      {
        "cardId": "cxr-10_core_bones_soft_devices",
        "taxonomyId": "core_cxr_bones",
        "label": "Melaporkan keutuhan tulang dinding toraks ('kesan intak'), jaringan lunak ekstratorakal, dan selang/alat medis",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #10 & #11 Tulang ('Kesan Intak') & Soft Tissue/Alat: Penguji FKUI menekankan kata kunci 'kesan intak' bila tulang normal, serta identifikasi emfisema subkutis dan alat medis (ETT/NGT/CVC/EKG). Contoh kalimat baku: \"Tulang-tulang dinding toraks kesan intak, jaringan lunak baik, dan dievaluasi ada tidaknya alat medis terpasang.\""
      },
      {
        "cardId": "cxr-10_wrong_organ_abd",
        "taxonomyId": "core_abd_psoas_line",
        "label": "Melaporkan ketegasan preperitoneal fat line, psoas line bilateral, dan distribusi udara usus hingga rektum",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Polos Abdomen / BNO: Preperitoneal fat line, psoas line, dan udara kavum pelvis adalah komponen sistematis Foto Polos Abdomen (BNO), bukan Foto Toraks. Contoh kalimat baku: \"Jangan sebut psoas line atau preperitoneal fat line saat membaca foto polos toraks.\""
      },
      {
        "cardId": "cxr-10_wrong_organ_msk",
        "taxonomyId": "core_msk_joint_space",
        "label": "Melaporkan penyempitan celah sendi femorotibial, sklerosis subkondral, dan derajat Kellgren-Lawrence",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Sendi / Osteoartritis Genu: Evaluasi celah sendi femorotibial dan grading Kellgren-Lawrence khusus untuk foto polos lutut (genu) muskuloskeletal. Contoh kalimat baku: \"Pada foto toraks, evaluasi tulang berfokus pada keutuhan klavikula, skapula, kostae, vertebra torakal, dan sela iga.\""
      },
      {
        "cardId": "cxr-10_trap_ap_ctr",
        "taxonomyId": "adeq_cxr_magnification",
        "label": "Menghitung rumus CTR > 50% sebagai dasar pasti menegakkan diagnosis Kardiomegali pada foto ini",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "JEBAKAN FATAL OSCE FKUI: CTR Tidak Valid pada Kondisi Ini!: Batas jantung tertutup seluruhnya oleh perselubungan masif (silhouette sign) sehingga diameter transversal jantung tidak dapat diukur. Contoh kalimat baku: \"Ukuran jantung tidak dapat dievaluasi menggunakan CTR karena keterbatasan proyeksi AP / tertutupnya batas siluet jantung.\""
      },
      {
        "cardId": "cxr-10_cond_meniscus",
        "taxonomyId": "cond_effusion_upper_border",
        "label": "Melaporkan perselubungan homogen hemitoraks kiri yang menutupi sinus kostofrenikus dan diafragma kiri disertai gambaran meniscus sign cekung di batas atasnya",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Tanda Klasik Efusi Pleura pada Posisi Tegak!: Perselubungan homogen basal + tumpulnya sudut kostofrenikus + meniscus sign adalah trias utama efusi pleura. Contoh kalimat baku: \"Tampak perselubungan homogen di hemitoraks kiri yang menutupi sinus kostofrenikus kiri disertai meniscus sign di batas atasnya.\""
      },
      {
        "cardId": "cxr-10_cond_push_heart_uneval",
        "taxonomyId": "cond_effusion_mass_effect",
        "label": "Melaporkan bahwa ukuran jantung tidak dapat dievaluasi karena batas kiri tertutup efusi, disertai pendorongan tegas trakea dan jantung ke sisi kanan (kontralateral)",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Poin Emas Penyamaan Persepsi FKUI!: Batas kiri jantung hilang karena silhouette sign cairan pleura, sedangkan batas kanan jantung dan trakea terdorong ke kontralateral. Contoh kalimat baku: \"Ukuran jantung tidak dapat dievaluasi, namun tampak jantung dan trakea terdorong jauh ke arah kanan.\""
      },
      {
        "cardId": "cxr-10_fict_straight_level",
        "taxonomyId": "cond_effusion_upper_border",
        "label": "Melaporkan batas udara-cairan mendatar lurus tegas (straight horizontal air-fluid level) disertai visceral pleural line di apeks kiri",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Itu Hidropneumotoraks, Bukan Efusi Pleura Murni!: Pada efusi pleura murni tanpa udara bebas di kavum pleura, batas atas cairan melengkung cekung (meniscus sign), bukan lurus mendatar. Contoh kalimat baku: \"Batas atas perselubungan berbentuk cekung (meniscus sign), tanpa udara bebas pleura.\""
      },
      {
        "cardId": "cxr-10_fict_ipsi_pull",
        "taxonomyId": "cond_atelectasis_trachea_pull",
        "label": "Melaporkan penarikan trakea ke arah kiri (ipsilateral) dan penyempitan sela-sela iga kiri",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Terbalik! Trakea & Jantung TERDORONG ke Kanan!: Akumulasi cairan masif menambah volume di hemitoraks kiri sehingga mendorong mediastinum ke kanan, bukan menarik ke kiri. Contoh kalimat baku: \"Trakea dan mediastinum terdorong ke sisi kontralateral (kanan).\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "cond_effusion_opacity_angle",
        "label": "Perselubungan radioopak homogen basal-subapikal yang menutupi sinus kostofrenikus, diafragma, dan batas jantung",
        "expectedValue": "Perselubungan homogen masif hemitoraks kiri menutupi sinus kostofrenikus & hemidiafragma kiri.",
        "whyMandatory": "Deskripsi morfologi dasar akumulasi cairan pleura."
      },
      {
        "taxonomyId": "cond_effusion_upper_border",
        "label": "Bentuk batas atas cekung menghadap ke atas (Meniscus Sign positif, bukan garis lurus horizontal)",
        "expectedValue": "Meniscus sign positif di subapikal kiri.",
        "whyMandatory": "Membedakan efusi pleura murni dari hidropneumotoraks."
      },
      {
        "taxonomyId": "cond_effusion_severity",
        "label": "Estimasi derajat luas efusi (masif, > 2/3 hemitoraks)",
        "expectedValue": "Efusi pleura kiri derajat masif.",
        "whyMandatory": "Menentukan urgensi torakosentesis terapeutik bertahap."
      },
      {
        "taxonomyId": "cond_effusion_mass_effect",
        "label": "Efek pendorongan trakea, jantung, dan mediastinum ke arah KONTRALATERAL (kanan)",
        "expectedValue": "Trakea dan batas kanan jantung terdorong jauh ke kanan.",
        "whyMandatory": "Membedakan efusi pleura masif dari atelektasis masif paru kiri."
      },
      {
        "taxonomyId": "cond_effusion_supine_obscured_heart",
        "label": "Menyatakan ukuran jantung / CTR tidak dapat dievaluasi karena batas jantung tertutup perselubungan efusi",
        "expectedValue": "Batas kiri jantung menyatu dengan opasitas efusi (silhouette sign).",
        "whyMandatory": "Ekspektasi eksplisit penguji FKUI (Notes Case #2: 'jantung tidak dievaluasi')."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Efusi Pleura Kiri Masif dengan Pergeseran Mediastinum ke Kontralateral",
      "fkuiImpression": "Kesan: Gambaran perselubungan radioopak homogen masif di hemitoraks kiri yang menutupi sinus kostofrenikus serta hemidiafragma kiri disertai meniscus sign dan pendorongan tegas trakea serta jantung ke arah kanan (kontralateral), sesuai dengan Efusi Pleura Kiri Masif.",
      "differentialDiagnoses": [
        "Efusi pleura maligna kiri (ec. adenokarsinoma paru / metastasis pleura - kausa tersering efusi masif dewasa/lansia)",
        "Pleuritis eksudativa tuberkulosis masif / Empiema toraks kiri",
        "Hemotoraks masif kiri (bila terdapat riwayat trauma dada)"
      ],
      "technicalLimitationNote": "Ukuran jantung (CTR) dan parenkim paru kiri di balik cairan tidak dapat dievaluasi pada foto ini karena tertutup perselubungan efusi masif; evaluasi ulang foto toraks pasca drainase cairan pleura.",
      "immediateAction": "Oksigenasi segera dan tindakan torakosentesis terapeutik / pemasangan kateter pleura (pigtail/WSD) terkontrol bertahap (hindari evakuasi > 1-1,5 liter sekaligus secara mendadak untuk mencegah re-expansion pulmonary edema!) serta analisis cairan pleura (kriteria Light, sitologi, ADA/kultur).",
      "fullOralScript": "Selamat pagi Dok, izin membaca foto polos toraks proyeksi PA berdiri atas nama Ny. Sri Wahyuni, 56 tahun, tanggal 11 November 2025. Identitas dan marker L di kiri atas pasien telah sesuai, penetrasi cukup, inspirasi paru kanan cukup, skapula di luar lapang paru; foto layak baca dengan catatan ukuran CTR jantung tidak dapat dievaluasi karena batas kiri jantung tertutup perselubungan. Pembacaan sistematis: Ukuran jantung tidak dapat diukur namun tampak jelas batas kanan jantung terdorong jauh ke arah kanan; kontur aorta sebagian tertutup opasitas kiri. Trakea dan bronkus utama tampak terdorong tegas ke arah kanan, mediastinum bergeser ke kanan. Hilus kiri tertutup perselubungan, hilus kanan terdesak ke kanan. Pada rongga pleura dan hemitoraks kiri tampak perselubungan radioopak homogen masif dari basal hingga subapikal yang menutupi sinus kostofrenikus dan hemidiafragma kiri disertai gambaran meniscus sign cekung di batas atasnya; parenkim paru kanan bersih dengan sudut kostofrenikus kanan lancip dan hemidiafragma kanan licin. Tulang dinding toraks kesan intak dengan sela iga kiri tampak agak melebar; jaringan lunak baik. Kesan: Efusi pleura kiri masif dengan pendorongan trakea dan mediastinum ke kontralateral, DD/ efusi pleura maligna atau pleuritis eksudativa TB. Saran oksigenasi dan torakosentesis terapeutik serta diagnostik bertahap.",
      "vivaQuestions": [
        {
          "question": "Apa yang berubah pada gambaran radiologis efusi pleura masif ini seandainya pasien dalam kondisi syok septik sehingga hanya bisa difoto proyeksi AP Supine di tempat tidur?",
          "expectedAnswer": "Pada posisi AP Supine, cairan mengalir merata ke bagian posterior kavum pleura sehingga tampak peningkatan opasitas/kesuraman homogen difus seluruh hemitoraks tanpa garis meniscus klasik di lateral, kubah diafragma tertutup, ukuran jantung makin tidak dapat dievaluasi (karena magnifikasi AP + tertutup cairan), namun pendorongan trakea dan jantung ke kontralateral tetap terlihat jelas."
        },
        {
          "question": "Jika Anda melihat hemitoraks kiri putih masif tetapi trakea TIDAK terdorong ke kanan (tetap di tengah atau justru tertarik ke kiri), kemungkinan patologi apa yang harus Anda curigai?",
          "expectedAnswer": "Harus dicurigai Atelektasis Masif paru kiri murni (bila tertarik ke kiri), ATAU kombinasi Efusi Pleura Masif + Atelektasis Obstruktif lobus/paru kiri akibat sumbatan bronkus utama kiri oleh karsinoma bronkogenik sentral (di mana gaya dorong cairan dan gaya tarik kolaps saling meniadakan sehingga trakea tampak tetap di tengah!)."
        }
      ]
    }
  },
  {
    "id": "cxr-11",
    "number": 11,
    "title": "Pneumotoraks Simpleks Kanan (Area Hiperlusen Avaskular & Garis Pleura Viseralis Tanpa Tanda Tension)",
    "blindTitle": "Kasus #11: Foto Polos Toraks - Nyeri Dada Kanan Tajam Mendadak Saat Inspirasi",
    "subtitle": "Area Hiperlusen Avaskular Perifer & Garis Pleura Viseralis Tegas Tanpa Pendorongan Mediastinum (Eksklusi Tanda Tension)",
    "organCategory": "toraks",
    "modality": "Foto Polos Toraks",
    "projection": "PA Erect",
    "isEnrichment": false,
    "isEmergency": false,
    "difficulty": "mudah",
    "fkuiReferenceMatch": "Evaluasi Pleura & Corakan Vaskular FKUI: Hiperlusen Avaskular Perifer + Visceral Pleural Line + Eksklusi Tension (penyamaan_persepsi hlm. 42 & 46)",
    "image": {
      "localPath": "assets/cases/cxr-11-pneumotoraks-simpleks.jpg",
      "filename": "cxr-11-pneumotoraks-simpleks.jpg",
      "width": 1150,
      "height": 1425,
      "markerText": "Orientasi standar PA digital (arkus aorta dan apeks jantung di sisi kiri pasien / kanan layar)",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:Pneumothorax rechts nach Sturz 30W - CR pa - 001.jpg",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3APneumothorax_rechts_nach_Sturz_30W_-_CR_pa_-_001.jpg",
        "author": "Hellerhoff",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "vignette": {
      "patientName": "Nn. Clara Kusuma",
      "age": 30,
      "sex": "Perempuan",
      "dob": "29-05-1995",
      "mrn": "RM-2025-11083",
      "examDate": "15-11-2025",
      "addressPhone": "Jl. Cikini Raya No. 48, Jakarta Pusat / 0811-8823-0944",
      "referringDoctor": "dr. Yoga Pratama, Sp.BTKV (0812-7741-553)",
      "chiefComplaint": "Nyeri dada kanan tajam mendadak yang bertambah saat menarik napas dalam disertai sesak napas ringan sejak 3 jam yang lalu.",
      "historyBrief": "Keluhan muncul setelah terjatuh ringan mengenai sisi kanan tubuh tanpa luka terbuka. Pasien berpostur tinggi kurus, tidak ada demam maupun batuk sebelumnya.",
      "physicalExam": "Keadaan umum sadar penuh, hemodinamik stabil, JVP tidak meningkat. Trakea teraba di tengah. Gerak dada kanan sedikit tertinggal, perkusi hipersonor di hemitoraks kanan lateral-atas, suara napas vesikuler kanan melemah dibanding kiri, tidak teraba krepitasi subkutis.",
      "vitals": {
        "bp": "118/76 mmHg",
        "hr": "92 x/menit",
        "rr": "22 x/menit",
        "temp": "36,6 C",
        "spo2": "96% udara ruang"
      },
      "clinicalIndication": "Nyeri dada pleuritik akut + hipersonor & penurunan suara napas kanan; suspek pneumotoraks kanan.",
      "requestedExamPosition": "Foto Polos Toraks Proyeksi PA Posisi Berdiri (Erect)",
      "doorPrompt": "Pasien perempuan berusia 30 tahun datang dengan keluhan: Nyeri dada kanan tajam mendadak yang bertambah saat menarik napas dalam disertai sesak napas ringan sejak 3 jam yang lalu. Lakukan ritual verifikasi identitas & surat pengantar, pemasangan foto sesuai marker, penilaian kelayakan PIRA/PRIMA, pembacaan sistematis 11 item, serta sampaikan Kesan Overall dan diagnosis banding kepada penguji!"
    },
    "adequacy": {
      "framework": "PIRA / PRIMA",
      "isAdequate": true,
      "ctrValid": true,
      "ctrInvalidReason": "",
      "projection": "PA (Posteroanterior)",
      "position": "Berdiri (Erect)",
      "markerAndFov": "Marker: Orientasi standar PA digital (arkus aorta dan apeks jantung di sisi kiri pasien / kanan layar). FOV: Mencakup kedua apeks hingga kedua sudut kostofrenikus.",
      "penetration": "Garis tipis pleura viseralis dan korpus vertebra torakal tampak sangat tajam.",
      "inspiration": "Kubah diafragma berada setinggi iga posterior ke-10.",
      "rotation": "Jarak ujung medial kedua klavikula ke prosesus spinosus simetris; kedua skapula di luar lapang paru.",
      "magnification": "Proyeksi PA berdiri adekuat. CTR valid dievaluasi.",
      "angulation": "Klavikula mendatar menyilang VTh 3.",
      "verdict": "Layak baca",
      "oralScript": "Proyeksi PA berdiri, penetrasi sangat baik, inspirasi cukup setinggi iga posterior ke-10, simetris dengan skapula di luar lapang paru. Foto layak baca."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_cxr_heart",
        "label": "Jantung & CTR",
        "abcdefTag": "C - Cardiac",
        "status": "normal",
        "findingText": "Jantung posisi normal di tengah-kiri, tidak terdorong ke kontralateral, ukuran tidak membesar dengan CTR sekitar 42% (< 50%).",
        "verbalScript": "Jantung posisi normal tidak terdorong, ukuran tidak membesar dengan CTR sekitar 42%."
      },
      {
        "taxonomyId": "core_cxr_aorta",
        "label": "Aorta",
        "abcdefTag": "C - Great Vessels",
        "status": "normal",
        "findingText": "Arkus aorta (aortic knob) ukuran dan kontur normal, tidak tampak elongasi, dilatasi, maupun kalsifikasi dinding.",
        "verbalScript": "Aorta baik, tidak tampak elongasi, dilatasi, maupun kalsifikasi."
      },
      {
        "taxonomyId": "core_cxr_trachea",
        "label": "Trakea & Bronkus Utama",
        "abcdefTag": "A - Airway",
        "status": "normal",
        "findingText": "Kolom udara trakea tetap berada lurus di garis tengah, TIDAK tampak deviasi pendorongan ke kiri (bukan tension pneumothorax!).",
        "verbalScript": "Trakea berada tetap di tengah, tidak tampak pendorongan ke sisi kontralateral."
      },
      {
        "taxonomyId": "core_cxr_mediastinum",
        "label": "Mediastinum Superior",
        "abcdefTag": "C - Mediastinum",
        "status": "normal",
        "findingText": "Mediastinum superior tidak melebar, batas paratrakeal tegas.",
        "verbalScript": "Mediastinum superior tidak melebar."
      },
      {
        "taxonomyId": "core_cxr_hila",
        "label": "Kedua Hilus",
        "abcdefTag": "B/C - Hila",
        "status": "normal",
        "findingText": "Kedua hilus kanan dan kiri ukuran serta densitas normal, tidak tampak penebalan atau limfadenopati; posisi hilus kiri normal sedikit lebih tinggi dari kanan.",
        "verbalScript": "Kedua hilus kanan dan kiri tidak menebal, tidak melebar, dan posisi normal."
      },
      {
        "taxonomyId": "core_cxr_bronchovascular",
        "label": "Corakan Bronkovaskular",
        "abcdefTag": "B/C - Vessels",
        "status": "abnormal",
        "findingText": "Corakan bronkovaskular di perifer hemitoraks kanan MENGHILANG total (avaskular) di sebelah lateral garis pleura viseralis; corakan paru kiri normal.",
        "verbalScript": "Corakan bronkovaskular menghilang (avaskular) pada bagian perifer hemitoraks kanan di sebelah luar garis pleura; corakan paru kiri baik."
      },
      {
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Parenkim Paru Kanan & Kiri",
        "abcdefTag": "B - Breathing / Lungs",
        "status": "abnormal",
        "findingText": "Paru kanan tampak mengalami kolaps parsial (+/- 30-35%) ke arah medial dengan densitas parenkim yang sedikit meningkat karena berkurangnya udara intraalveolar, tanpa konsolidasi fokal. Paru kiri bersih.",
        "verbalScript": "Paru kanan mengalami kolaps parsial ke arah medial tanpa infiltrat fokal; parenkim paru kiri bersih."
      },
      {
        "taxonomyId": "core_cxr_diaphragm",
        "label": "Kedua Hemidiafragma",
        "abcdefTag": "D - Diaphragm",
        "status": "normal",
        "findingText": "Kedua hemidiafragma melengkung licin, hemidiafragma kanan TIDAK mendatar maupun terbalik (tidak ada depresi diafragma tanda tension).",
        "verbalScript": "Kedua hemidiafragma masih melengkung licin normal, tidak tampak pendataran maupun inversi hemidiafragma kanan."
      },
      {
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Pleura & Sinus Kostofrenikus",
        "abcdefTag": "B/D - Pleura & Angles",
        "status": "abnormal",
        "findingText": "Pada rongga pleura kanan dari apeks hingga basal lateral tampak area hiperradiolusen avaskular yang dibatasi tegas di sisi medial oleh garis putih tipis tajam pleura viseralis (visceral pleural line). Kedua sudut kostofrenikus lancip tanpa air-fluid level (bukan hidropneumotoraks).",
        "verbalScript": "Pada pleura kanan tampak area hiperlusen avaskular perifer dari apeks hingga lateral bawah dengan garis pleura viseralis yang tegas; sudut kostofrenikus kanan dan kiri lancip tanpa cairan."
      },
      {
        "taxonomyId": "core_cxr_bones",
        "label": "Tulang Dinding Toraks",
        "abcdefTag": "E - Bones",
        "status": "normal",
        "findingText": "Klavikula, skapula, dan kostae kanan-kiri yang tervisualisasi kesan intak, tidak tampak garis fraktur iga displaced.",
        "verbalScript": "Tulang-tulang dinding toraks termasuk iga kanan-kiri yang tervisualisasi kesan intak."
      },
      {
        "taxonomyId": "core_cxr_soft_tissue_devices",
        "label": "Jaringan Lunak & Alat Medis",
        "abcdefTag": "E/F - Soft Tissue & Devices",
        "status": "normal",
        "findingText": "Jaringan lunak dinding dada baik, tampak bayangan mammae bilateral fisiologis, tidak tampak lusensi emfisema subkutis di dinding dada maupun leher.",
        "verbalScript": "Jaringan lunak dinding toraks baik dengan bayangan mammae fisiologis, tidak tampak emfisema subkutis."
      }
    ],
    "ctrMeasurement": {
      "evaluable": true,
      "invalidReason": "",
      "midlineX": 52.0,
      "rightHeartX": 41.0,
      "leftHeartX": 76.0,
      "heartYRight": 66.0,
      "heartYLeft": 68.0,
      "innerThoraxLeftX": 8.0,
      "innerThoraxRightX": 91.5,
      "thoraxY": 78.0,
      "calculatedCtrPercent": 41.9,
      "interpretation": "Normal (CTR 41,9% <= 50%, posisi jantung tidak terdorong)"
    },
    "rois": [
      {
        "id": "roi_pleural_line_upper",
        "label": "Garis Pleura Viseralis Kanan Tegas (Visceral Pleural Line)",
        "category": "pathology",
        "taxonomyId": "core_cxr_pleura_angles",
        "x": 20.0,
        "y": 48.0,
        "r": 10.0,
        "finding": "Garis putih setipis pensil yang memisahkan tepi luar paru kanan yang kolaps dari udara bebas di kavum pleura.",
        "teachingTip": "Garis pleura viseralis berjalan sejajar kontur dinding dada bagian dalam dan melengkung ke apeks - berbeda dari tepi medial skapula atau lipatan kulit!"
      },
      {
        "id": "roi_avascular_zone",
        "label": "Area Hiperlusen Avaskular Perifer Kanan",
        "category": "pathology",
        "taxonomyId": "core_cxr_bronchovascular",
        "x": 13.0,
        "y": 36.0,
        "r": 11.0,
        "finding": "Zona hitam pekat di perifer hemitoraks kanan tanpa satu pun cabang pembuluh darah paru.",
        "teachingTip": "Dua syarat wajib mendiagnosis pneumotoraks: (1) Area hiperlusen AVASKULAR di perifer + (2) Tampak garis pleura viseralis!"
      },
      {
        "id": "roi_collapsed_lung_edge",
        "label": "Parenkim Paru Kanan Kolaps Parsial",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 30.0,
        "y": 50.0,
        "r": 12.0,
        "finding": "Paru kanan mengempis parsial ke arah hilus namun masih berudara.",
        "teachingTip": "Perkirakan ukuran pneumotoraks (jarak interpleura setinggi hilus > 2 cm pada pedoman BTS dikategorikan pneumotoraks besar)."
      },
      {
        "id": "roi_no_tension_trachea",
        "label": "Trakea Tetap di Tengah (Eksklusi Tanda Tension!)",
        "category": "anatomy",
        "taxonomyId": "core_cxr_trachea",
        "x": 52.0,
        "y": 20.0,
        "r": 6.0,
        "finding": "Trakea tetap lurus di tengah dan hemidiafragma kanan tetap melengkung kubah.",
        "teachingTip": "Setiap menemukan pneumotoraks, WAJIB laporkan ada/tidaknya 3 tanda tension: (1) dorongan trakea/mediastinum kontralateral, (2) depresi diafragma, (3) pelebaran sela iga."
      },
      {
        "id": "roi_sharp_sulcus_11",
        "label": "Sinus Kostofrenikus Kanan Tajam Tanpa Cairan",
        "category": "anatomy",
        "taxonomyId": "core_cxr_pleura_angles",
        "x": 10.0,
        "y": 88.0,
        "r": 7.0,
        "finding": "Tidak tampak batas cairan horizontal di dasar kavum pleura kanan.",
        "teachingTip": "Menyingkirkan hidropneumotoraks / hemopneumotoraks traumatik."
      }
    ],
    "triageDeck": [
      {
        "cardId": "cxr-11_ritual_intro",
        "taxonomyId": "ritual_greeting_intro",
        "label": "Salam, perkenalan, konfirmasi identitas pasien & cek tanda vital stabil pada surat pengantar",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Menghubungkan stabilitas hemodinamik pasien dengan temuan radiologis pneumotoraks simpleks tanpa tanda tension."
      },
      {
        "cardId": "cxr-11_ritual_id_marker",
        "taxonomyId": "ritual_lightbox_mounting",
        "label": "Konfirmasi 6 komponen surat pengantar, identitas film, dan pasang foto sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Wajib di Awal Setiap Stasiun Radiologi FKUI: Penguji menilai ritual verifikasi 6 item surat permintaan radiologi, kesesuaian identitas film, dan orientasi marker R di sisi kiri pemeriksa. Contoh kalimat baku: \"Saya konfirmasi surat pengantar dan identitas film sesuai, lalu memasang foto di lightbox sesuai marker anatomis.\""
      },
      {
        "cardId": "cxr-11_adeq_pira",
        "taxonomyId": "adeq_cxr_verdict",
        "label": "Menilai proyeksi PA/AP, lapang pandang, serta kelayakan teknis PIRA/PRIMA (Penetrasi, Inspirasi, Rotasi, Magnifikasi, Angulasi)",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Gerbang Kelayakan PIRA/PRIMA Menentukan Validitas Interpretasi: Tanpa menilai proyeksi dan PIRA terlebih dahulu, pemeriksa berisiko terjebak pseudokardiomegali atau crowding vaskular basal. Contoh kalimat baku: \"Proyeksi dan posisi dinilai terlebih dahulu, dilanjutkan evaluasi Penetrasi, Inspirasi, Rotasi, Magnifikasi, dan Angulasi.\""
      },
      {
        "cardId": "cxr-11_core_airway_mediastinum",
        "taxonomyId": "core_cxr_trachea",
        "label": "Melaporkan posisi trakea (tengah/tertarik/terdorong) dan lebar mediastinum superior",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti Sistematis Toraks (Airway & Mediastinum): Posisi trakea dan mediastinum wajib dilaporkan baik saat di tengah maupun saat mengalami deviasi dorong/tarik. Contoh kalimat baku: \"Trakea dievaluasi terhadap garis tengah prosesus spinosus diikuti evaluasi kontur mediastinum superior.\""
      },
      {
        "cardId": "cxr-11_core_heart_aorta",
        "taxonomyId": "core_cxr_heart",
        "label": "Mengevaluasi siluet jantung (beserta validitas CTR) dan konfigurasi arkus aorta",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #1 & #2 Syair Final Toraks FKUI: Jantung dan aorta selalu dilaporkan pada pembacaan sistematis toraks (dengan CTR bila PA layak, atau catatan keterbatasan bila AP/tertutup opasitas). Contoh kalimat baku: \"Jantung dievaluasi posisi, batas kanan-kiri, dan CTR (jika PA adekuat), dilanjutkan evaluasi elongasi/kalsifikasi aorta.\""
      },
      {
        "cardId": "cxr-11_core_hila_vessels",
        "taxonomyId": "core_cxr_hila",
        "label": "Melaporkan kedua hilus kanan-kiri dan distribusi corakan bronkovaskular",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #5 & #6 Syair Final Toraks FKUI: Ketebalan/posisi hilus serta ramai atau sepinya corakan bronkovaskular merupakan bagian wajib pemeriksaan sistematis. Contoh kalimat baku: \"Kedua hilus dan corakan bronkovaskular dievaluasi secara sistematis kanan dan kiri.\""
      },
      {
        "cardId": "cxr-11_core_parenchyma_zones",
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Membandingkan parenkim paru kanan dan kiri secara zig-zag dari apeks, zona tengah, hingga basal",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #7 Parenkim Kedua Paru: Perbandingan simetris kanan-kiri per zona mencegah terlewatnya infiltrat halus, kavitas apikal, atau lesi retrokardiak. Contoh kalimat baku: \"Parenkim kedua paru dibandingkan kanan dan kiri dari lapang atas, tengah, hingga bawah.\""
      },
      {
        "cardId": "cxr-11_core_diaphragm_pleura",
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Mengevaluasi kelengkungan kedua hemidiafragma, ketajaman sinus kostofrenikus/kardiofrenikus, dan pleura",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #8 & #9 Diafragma & Sinus Kostofrenikus: Wajib disebutkan tajam/lancip saat normal atau tumpul/tertutup/mendatar saat patologis. Contoh kalimat baku: \"Kedua hemidiafragma dan kedua sudut kostofrenikus kanan-kiri dievaluasi.\""
      },
      {
        "cardId": "cxr-11_core_bones_soft_devices",
        "taxonomyId": "core_cxr_bones",
        "label": "Melaporkan keutuhan tulang dinding toraks ('kesan intak'), jaringan lunak ekstratorakal, dan selang/alat medis",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #10 & #11 Tulang ('Kesan Intak') & Soft Tissue/Alat: Penguji FKUI menekankan kata kunci 'kesan intak' bila tulang normal, serta identifikasi emfisema subkutis dan alat medis (ETT/NGT/CVC/EKG). Contoh kalimat baku: \"Tulang-tulang dinding toraks kesan intak, jaringan lunak baik, dan dievaluasi ada tidaknya alat medis terpasang.\""
      },
      {
        "cardId": "cxr-11_cond_pleural_avasc",
        "taxonomyId": "cond_pneumothorax_pleural_line",
        "label": "Melaporkan area hiperlusen avaskular di perifer hemitoraks kanan yang dibatasi garis tegas visceral pleural line disertai kolaps parsial paru kanan",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Dua Tanda Utama Pneumotoraks!: Area hiperlusen avaskular + visceral pleural line adalah kriteria diagnosis radiologis pasti pneumotoraks. Contoh kalimat baku: \"Tampak area hiperlusen avaskular di perifer hemitoraks kanan dibatasi tegas oleh garis pleura viseralis.\""
      },
      {
        "cardId": "cxr-11_cond_no_tension",
        "taxonomyId": "cond_pneumothorax_tension_shift",
        "label": "Melaporkan secara eksplisit ketiadaan tanda tension (trakea dan jantung tetap di tengah, diafragma kanan tidak tertekan mendatar) serta ketiadaan emfisema subkutis",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Skrining Keselamatan Wajib pada Setiap Pneumotoraks!: Penguji OSCE menilai apakah mahasiswa selalu memeriksa ada/tidaknya tanda tension pneumothorax. Contoh kalimat baku: \"Tidak tampak tanda tension pneumothorax: trakea dan mediastinum tetap di tengah serta hemidiafragma kanan tidak mendatar.\""
      },
      {
        "cardId": "cxr-11_cond_avasc",
        "taxonomyId": "cond_pneumothorax_avascular_lucency",
        "label": "Area hiperlusen avaskular di perifer apikolateral hemitoraks kanan tanpa corakan bronkovaskular",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Hilangnya corakan vaskular di sebelah lateral garis pleura viseralis adalah tanda langsung udara bebas di kavum pleura."
      },
      {
        "cardId": "cxr-11_wrong_organ_abd",
        "taxonomyId": "core_abd_psoas_line",
        "label": "Melaporkan ketegasan preperitoneal fat line, psoas line bilateral, dan distribusi udara usus hingga rektum",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Polos Abdomen / BNO: Preperitoneal fat line, psoas line, dan udara kavum pelvis adalah komponen sistematis Foto Polos Abdomen (BNO), bukan Foto Toraks. Contoh kalimat baku: \"Jangan sebut psoas line atau preperitoneal fat line saat membaca foto polos toraks.\""
      },
      {
        "cardId": "cxr-11_wrong_organ_msk",
        "taxonomyId": "core_msk_joint_space",
        "label": "Melaporkan penyempitan celah sendi femorotibial, sklerosis subkondral, dan derajat Kellgren-Lawrence",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Sendi / Osteoartritis Genu: Evaluasi celah sendi femorotibial dan grading Kellgren-Lawrence khusus untuk foto polos lutut (genu) muskuloskeletal. Contoh kalimat baku: \"Pada foto toraks, evaluasi tulang berfokus pada keutuhan klavikula, skapula, kostae, vertebra torakal, dan sela iga.\""
      },
      {
        "cardId": "cxr-11_fict_tension_claim",
        "taxonomyId": "cond_pneumothorax_tension_diaphragm_ribs",
        "label": "Melaporkan pendorongan ekstrem jantung ke hemitoraks kiri dan inversi cekung hemidiafragma kanan",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Jangan Overcall! Ini Pneumotoraks Simpleks Tanpa Tanda Tension!: Pada foto ini trakea tepat di garis tengah (x=52%) dan kubah diafragma kanan masih melengkung normal ke atas. Contoh kalimat baku: \"Pneumotoraks kanan simpleks tanpa tanda pergeseran mediastinum.\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "cond_pneumothorax_avascular_lucency",
        "label": "Area hiperlusen avaskular di perifer/apikolateral hemitoraks kanan",
        "expectedValue": "Hiperlusen tanpa corakan vaskular di sepanjang apeks hingga lateral bawah kanan.",
        "whyMandatory": "Tanda dasar udara bebas di rongga pleura."
      },
      {
        "taxonomyId": "cond_pneumothorax_pleural_line",
        "label": "Tampak garis putih tipis tegas visceral pleural line",
        "expectedValue": "Visceral pleural line kanan tampak jelas dari apeks hingga basal.",
        "whyMandatory": "Memastikan diagnosis pneumotoraks dan menyingkirkan bula emfisema/artefak."
      },
      {
        "taxonomyId": "cond_pneumothorax_collapse_degree",
        "label": "Derajat kolaps paru kanan (kolaps parsial)",
        "expectedValue": "Kolaps parsial paru kanan (+/- 30-35%).",
        "whyMandatory": "Menentukan pilihan terapi (observasi/aspirasi vs WSD)."
      },
      {
        "taxonomyId": "cond_pneumothorax_tension_shift",
        "label": "Pertinent negative wajib: TIDAK tampak pendorongan trakea/mediastinum ke kontralateral maupun depresi diafragma (bukan tension!)",
        "expectedValue": "Trakea dan jantung di posisi normal, kubah diafragma kanan utuh.",
        "whyMandatory": "Memastikan bukan kegawatdaruratan tension pneumothorax."
      },
      {
        "taxonomyId": "cond_pneumothorax_subcut_emphysema",
        "label": "Evaluasi keutuhan iga, ketiadaan air-fluid level pleura, dan ketiadaan emfisema subkutis",
        "expectedValue": "Iga intak, tidak ada cairan pleura maupun emfisema subkutis.",
        "whyMandatory": "Menyingkirkan komplikasi traumatik penyerta."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Pneumotoraks Simpleks Kanan (Tanpa Tanda Tension)",
      "fkuiImpression": "Kesan: Gambaran area hiperlusen avaskular di perifer hemitoraks kanan disertai garis pleura viseralis tegas dan kolaps parsial paru kanan tanpa pergeseran trakea/mediastinum maupun depresi diafragma, sesuai dengan Pneumotoraks Simpleks Kanan.",
      "differentialDiagnoses": [
        "Pneumotoraks traumatik tertutup sederhana vs Pneumotoraks spontan primer",
        "Bula subpleura raksasa (giant emphysematous bulla - dinding bula cekung menghadap dinding dada, bukan sejajar cembung seperti visceral pleural line)",
        "Artefak lipatan kulit (skin fold - disingkirkan karena di sini benar-benar avaskular di perifer)"
      ],
      "technicalLimitationNote": "Fraktur iga halus nondislokasi pasca jatuh tetap perlu dievaluasi klinis palpasi lokal walaupun korteks iga pada foto toraks PA tampak intak.",
      "immediateAction": "Suplementasi oksigen aliran tinggi (mempercepat resorpsi nitrogen pleura hingga 4x lipat) dan aspirasi jarum sederhana / pemasangan kateter pleura kecil atau WSD sesuai ukuran celah interpleura (>2 cm setinggi hilus) dan gejala sesak pasien.",
      "fullOralScript": "Selamat pagi Dok, izin membaca foto polos toraks proyeksi PA berdiri atas nama Nn. Clara Kusuma, 30 tahun, tanggal 15 November 2025. Identitas dan orientasi sesuai, penetrasi dan inspirasi cukup, rotasi simetris dengan skapula di luar lapang paru; foto layak baca. Pembacaan sistematis: Jantung posisi normal tidak terdorong, ukuran tidak membesar dengan CTR sekitar 42%. Aorta baik. Trakea berada tetap di tengah tanpa deviasi, mediastinum superior tidak melebar. Kedua hilus posisi wajar. Corakan bronkovaskular menghilang (avaskular) di bagian perifer hemitoraks kanan di sebelah lateral garis pleura. Pada rongga pleura kanan dari apeks hingga basal lateral tampak area hiperlusen avaskular yang dibatasi tegas oleh garis putih tipis pleura viseralis dengan kolaps parsial paru kanan; paru kiri bersih. Kedua hemidiafragma melengkung licin normal tanpa pendataran, kedua sudut kostofrenikus lancip tanpa air-fluid level. Tulang dinding toraks kesan intak, jaringan lunak baik tanpa emfisema subkutis. Kesan: Pneumotoraks simpleks kanan dengan kolaps parsial paru kanan tanpa tanda tension pneumothorax.",
      "vivaQuestions": [
        {
          "question": "Apa perbedaan mekanisme dan gambaran radiologis antara Pneumotoraks Simpleks dan Tension Pneumothorax?",
          "expectedAnswer": "Pada pneumotoraks simpleks tidak terbentuk mekanisme katup satu arah (one-way valve) sehingga tekanan intrapleura tidak melebihi tekanan atmosfer secara progresif: trakea dan mediastinum tetap di tengah serta kubah diafragma normal. Pada tension pneumothorax, mekanisme pentil/katup satu arah menjebak udara setiap inspirasi sehingga tekanan positif tinggi mengolapskan paru total, mendorong trakea dan jantung jauh ke kontralateral, menekan diafragma mendatar/terbalik, dan menghambat venous return jantung (syok obstruktif)."
        },
        {
          "question": "Tanda radiologis apa yang harus dicari jika pasien trauma dicurigai mengalami pneumotoraks tetapi hanya bisa difoto dalam posisi telentang (AP Supine)?",
          "expectedAnswer": "Pada posisi telentang udara bebas mengumpul di anteromedial dan subpulmonal basal sehingga visceral pleural line di apeks sering tidak terlihat; carilah Deep Sulcus Sign, yaitu sudut kostofrenikus lateral yang tampak sangat dalam, tajam, dan hiperradiolusen dibanding sisi sebelahnya!"
        }
      ]
    }
  },
  {
    "id": "cxr-12",
    "number": 12,
    "title": "Tension Pneumothorax Kiri (Kegawatdaruratan: Kolaps Paru Total, Pendorongan Trakea/Jantung Jauh ke Kanan & Depresi Diafragma)",
    "blindTitle": "Kasus #12: Foto Polos Toraks - Sesak Napas Sangat Berat & Hipotensi di IGD",
    "subtitle": "Kegawatdaruratan Pengancam Nyawa: Kolaps Paru Total, Pendorongan Trakea & Jantung Jauh Kontralateral, Depresi Diafragma & Dekompresi Jarum",
    "organCategory": "toraks",
    "modality": "Foto Polos Toraks",
    "projection": "AP Supine / Semi-Erect Emergency",
    "isEnrichment": false,
    "isEmergency": true,
    "difficulty": "sulit",
    "fkuiReferenceMatch": "Kasus Kegawatdaruratan Kritis Toraks: Hiperlusen Avaskular + Kolaps Total + Mediastinal Shift Kontralateral + Depresi Diafragma -> Dekompresi Jarum Segera!",
    "image": {
      "localPath": "assets/cases/cxr-12-tension-pneumothorax.jpg",
      "filename": "cxr-12-tension-pneumothorax.jpg",
      "width": 1450,
      "height": 1445,
      "markerText": "Orientasi standar AP IGD/ICU dengan klip sadapan EKG bilateral (kolaps paru & hiperlusensi masif berada di hemitoraks kiri pasien / sisi kanan layar)",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:Spannungspneumothorax links 76W - CR ap - 001.jpg",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ASpannungspneumothorax_links_76W_-_CR_ap_-_001.jpg",
        "author": "Hellerhoff",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    },
    "vignette": {
      "patientName": "Ny. Kartini Susilo",
      "age": 76,
      "sex": "Perempuan",
      "dob": "02-01-1949",
      "mrn": "RM-2025-12009",
      "examDate": "16-11-2025",
      "addressPhone": "Jl. Gunung Sahari Raya No. 62, Jakarta Pusat / 0811-1029-4480",
      "referringDoctor": "dr. Reza Mahendra, Sp.EM (0812-9983-112)",
      "chiefComplaint": "Sesak napas sangat berat mendadak disertai gelisah, keringat dingin, dan penurunan tekanan darah di ruang resusitasi IGD!",
      "historyBrief": "Pasien riwayat PPOK emfisematosa bullosa berat mengalami serangan batuk keras diikuti nyeri dada kiri hebat dan sesak progresif cepat dalam 30 menit. (Foto diambil sesaat di ranjang resusitasi; ingat secara klinis tension pneumothorax seharusnya didekompresi tanpa menunggu rontgen!).",
      "physicalExam": "Tampak sianosis perifer, distensi vena jugularis (JVP meningkat nyata), takikardia & hipotensi (syok obstruktif). Trakea teraba terdorong jauh ke kanan. Hemitoraks kiri mengembang kaku tertinggal, perkusi hipersonor timpani di kiri, suara napas kiri hilang total.",
      "vitals": {
        "bp": "82/50 mmHg",
        "hr": "134 x/menit",
        "rr": "36 x/menit",
        "temp": "36,4 C",
        "spo2": "81% dengan NRM 15 L/menit"
      },
      "clinicalIndication": "Gagal napas akut + syok obstruktif + hilangnya suara napas kiri; konfirmasi kegawatdaruratan toraks.",
      "requestedExamPosition": "Foto Polos Toraks Proyeksi AP Portable Cito Resusitasi",
      "doorPrompt": "Pasien perempuan berusia 76 tahun datang dengan keluhan: Sesak napas sangat berat mendadak disertai gelisah, keringat dingin, dan penurunan tekanan darah di ruang resusitasi IGD! Lakukan ritual verifikasi identitas & surat pengantar, pemasangan foto sesuai marker, penilaian kelayakan PIRA/PRIMA, pembacaan sistematis 11 item, serta sampaikan Kesan Overall dan diagnosis banding kepada penguji!"
    },
    "adequacy": {
      "framework": "PIRA / PRIMA",
      "isAdequate": true,
      "ctrValid": false,
      "ctrInvalidReason": "Pergeseran kompresif ekstrem mediastinum dan jantung ke hemitoraks kanan akibat tension pneumothorax kiri pada foto AP resusitasi",
      "projection": "AP Portable (Resusitasi IGD)",
      "position": "Setengah Duduk / Telentang",
      "markerAndFov": "Marker: Orientasi standar AP IGD/ICU dengan klip sadapan EKG bilateral (kolaps paru & hiperlusensi masif berada di hemitoraks kiri pasien / sisi kanan layar). FOV: Mencakup kedua apeks hingga hemidiafragma; tampak sadapan monitor EKG.",
      "penetration": "Trakea, tunggul paru kiri yang kolaps, dan batas mediastinum tervisualisasi jelas.",
      "inspiration": "Hemitoraks kiri mengembang ekstrem akibat tekanan positif udara intrapleura.",
      "rotation": "Pergeseran ekstrem trakea dan jantung bukan karena rotasi, melainkan pendorongan tekanan intrapleura kiri.",
      "magnification": "Proyeksi AP gawat darurat disertai pergeseran kompresif ekstrem jantung ke hemitoraks kanan. CTR tidak relevan/tidak valid; fokus utama adalah syok kompresi mediastinum!",
      "angulation": "Sesuai foto AP resusitasi.",
      "verdict": "Layak baca (kegawatdaruratan mengancam nyawa - wajib segera sampaikan tindakan cito!).",
      "oralScript": "Foto polos toraks proyeksi AP portable resusitasi; penetrasi cukup, lapang pandang adekuat, tampak alat sadapan EKG; foto layak dibaca dan menunjukkan tanda kegawatdaruratan mengancam nyawa!"
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_cxr_heart",
        "label": "Jantung & CTR",
        "abcdefTag": "C - Cardiac",
        "status": "abnormal",
        "findingText": "Seluruh bayangan jantung TERDORONG jauh ke arah KANAN masuk ke dalam hemitoraks kanan akibat desakan tekanan tinggi di rongga pleura kiri (menyebabkan tertekuknya vena kava / gangguan venous return).",
        "verbalScript": "Jantung tampak terdorong ekstrem ke sisi kanan masuk ke hemitoraks kanan."
      },
      {
        "taxonomyId": "core_cxr_aorta",
        "label": "Aorta",
        "abcdefTag": "C - Great Vessels",
        "status": "abnormal",
        "findingText": "Arkus aorta ikut terdorong bergeser ke arah kanan bersama mediastinum.",
        "verbalScript": "Arkus aorta ikut terdorong ke arah kanan."
      },
      {
        "taxonomyId": "core_cxr_trachea",
        "label": "Trakea & Bronkus Utama",
        "abcdefTag": "A - Airway",
        "status": "abnormal",
        "findingText": "Kolom udara trakea tampak TERDORONG deviasi berat ke arah KANAN (kontralateral pneumotoraks!).",
        "verbalScript": "Trakea tampak terdorong deviasi jauh ke arah kanan (kontralateral)."
      },
      {
        "taxonomyId": "core_cxr_mediastinum",
        "label": "Mediastinum Superior",
        "abcdefTag": "C - Mediastinum",
        "status": "abnormal",
        "findingText": "Seluruh struktur mediastinum mengalami tension shift berat ke sisi kanan hingga menekan paru kanan sehat.",
        "verbalScript": "Seluruh mediastinum terdorong jauh ke arah kanan."
      },
      {
        "taxonomyId": "core_cxr_hila",
        "label": "Kedua Hilus",
        "abcdefTag": "B/C - Hila",
        "status": "abnormal",
        "findingText": "Di regio hilus kiri tampak gumpalan massa jaringan paru kiri yang kolaps total; hilus kanan terdesak ke kanan.",
        "verbalScript": "Pada regio hilus kiri tampak gumpalan paru kiri yang mengalami kolaps total."
      },
      {
        "taxonomyId": "core_cxr_bronchovascular",
        "label": "Corakan Bronkovaskular",
        "abcdefTag": "B/C - Vessels",
        "status": "abnormal",
        "findingText": "Seluruh hemitoraks kiri tampak hiperradiolusen AVASKULAR total di luar gumpalan paru yang kolaps; corakan vaskular paru kanan tampak padat terkompresi.",
        "verbalScript": "Hemitoraks kiri tampak hiperlusen avaskular luas, sedangkan paru kanan mengalami kompresi sekunder."
      },
      {
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Parenkim Paru Kanan & Kiri",
        "abcdefTag": "B - Breathing / Lungs",
        "status": "abnormal",
        "findingText": "Paru kiri mengalami KOLAPS TOTAL menguncup menjadi bayangan padat berbatas pleura viseralis di perihiler kiri. Paru kanan terdesak oleh pergeseran mediastinum.",
        "verbalScript": "Parenkim paru kiri mengalami kolaps total menggumpal ke arah hilus kiri."
      },
      {
        "taxonomyId": "core_cxr_diaphragm",
        "label": "Kedua Hemidiafragma",
        "abcdefTag": "D - Diaphragm",
        "status": "abnormal",
        "findingText": "Hemidiafragma kiri tampak TERTEKAN MENDATAR dan turun jauh ke kaudal (depresi hemidiafragma kiri) disertai deep sulcus sign; hemidiafragma kanan posisi lebih tinggi.",
        "verbalScript": "Hemidiafragma kiri tampak tertekan mendatar jauh ke arah kaudal (depresi diafragma)."
      },
      {
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Pleura & Sinus Kostofrenikus",
        "abcdefTag": "B/D - Pleura & Angles",
        "status": "abnormal",
        "findingText": "Rongga pleura kiri mengembang masif oleh udara bebas bertekanan tinggi dengan tepi pleura viseralis membungkus paru kiri yang kolaps total dan sudut kostofrenikus kiri sangat dalam (deep sulcus). Sudut kostofrenikus kanan lancip.",
        "verbalScript": "Rongga pleura kiri dipenuhi udara bebas bertekanan tinggi dengan garis pleura viseralis membungkus paru kolaps dan sudut kostofrenikus kiri terdorong dalam ke bawah."
      },
      {
        "taxonomyId": "core_cxr_bones",
        "label": "Tulang Dinding Toraks",
        "abcdefTag": "E - Bones",
        "status": "abnormal",
        "findingText": "Tulang-tulang dinding toraks kesan intak tanpa garis fraktur iga displaced, namun tampak PELEBARAN nyata sela-sela iga hemitoraks kiri.",
        "verbalScript": "Tulang dinding toraks kesan intak, disertai pelebaran nyata sela-sela iga kiri."
      },
      {
        "taxonomyId": "core_cxr_soft_tissue_devices",
        "label": "Jaringan Lunak & Alat Medis",
        "abcdefTag": "E/F - Soft Tissue & Devices",
        "status": "normal",
        "findingText": "Jaringan lunak tanpa emfisema subkutis masif; tampak klip sadapan monitor EKG di dinding dada kanan dan kiri.",
        "verbalScript": "Jaringan lunak tanpa emfisema subkutis; tampak klip sadapan monitor EKG bilateral."
      }
    ],
    "ctrMeasurement": {
      "evaluable": false,
      "invalidReason": "Pergeseran kompresif ekstrem mediastinum dan jantung ke hemitoraks kanan akibat tension pneumothorax kiri pada foto AP resusitasi",
      "midlineX": 47.0,
      "rightHeartX": 25.0,
      "leftHeartX": 69.0,
      "heartYRight": 60.0,
      "heartYLeft": 72.0,
      "innerThoraxLeftX": 10.0,
      "innerThoraxRightX": 93.0,
      "thoraxY": 82.0,
      "calculatedCtrPercent": null,
      "interpretation": "TIDAK RELEVAN - Prioritas kritis adalah pendorongan seluruh jantung ke hemitoraks kanan (syok obstruktif)!"
    },
    "rois": [
      {
        "id": "roi_tension_air_l",
        "label": "Hiperlusen Avaskular Masif Bertekanan Tinggi Kiri",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 67.0,
        "y": 26.0,
        "r": 15.0,
        "finding": "Rongga pleura kiri mengembang penuh udara hitam pekat tanpa corakan pembuluh darah paru.",
        "teachingTip": "Mekanisme one-way valve memasukkan udara saat inspirasi dan menutup saat ekspirasi sehingga tekanan intrapleura meroket positif."
      },
      {
        "id": "roi_collapsed_stump_l",
        "label": "Kolaps Total Paru Kiri Menggumpal di Hilus",
        "category": "pathology",
        "taxonomyId": "core_cxr_hila",
        "x": 68.0,
        "y": 52.0,
        "r": 13.0,
        "finding": "Seluruh lobus paru kiri mengempis menjadi massa berbatas garis pleura viseralis di dekat hilus kiri.",
        "teachingTip": "Jangan keliru mengira gumpalan paru yang kolaps di hilus ini sebagai tumor paru!"
      },
      {
        "id": "roi_tension_trachea_r",
        "label": "Deviasi Berat Trakea Terdorong ke Kanan",
        "category": "pathology",
        "taxonomyId": "core_cxr_trachea",
        "x": 40.0,
        "y": 17.0,
        "r": 8.0,
        "finding": "Trakea terdesak melengkung jauh ke sebelah kanan garis tengah vertebra.",
        "teachingTip": "Tanda Tension #1: Pendorongan trakea ke sisi KONTRALATERAL menjauhi hemitoraks yang hitam!"
      },
      {
        "id": "roi_tension_heart_r",
        "label": "Pendorongan Jantung & Mediastinum ke Hemitoraks Kanan",
        "category": "pathology",
        "taxonomyId": "core_cxr_heart",
        "x": 36.0,
        "y": 62.0,
        "r": 14.0,
        "finding": "Bayangan jantung terdorong masuk ke dada kanan sehingga menekuk vena kava superior/inferior.",
        "teachingTip": "Inilah penyebab langsung hipotensi/syok obstruktif dan distensi vena leher pada pasien tension pneumothorax!"
      },
      {
        "id": "roi_depressed_diaph_l",
        "label": "Depresi / Pendataran Berat Hemidiafragma Kiri",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 79.0,
        "y": 89.0,
        "r": 12.0,
        "finding": "Kubah hemidiafragma kiri tertekan jauh ke bawah dengan sudut kostofrenikus dalam (deep sulcus) dan sela iga kiri melebar.",
        "teachingTip": "Tanda Tension #2 & #3: Depresi/inversi diafragma ipsilateral + pelebaran sela iga ipsilateral."
      }
    ],
    "triageDeck": [
      {
        "cardId": "cxr-12_ritual_id_marker",
        "taxonomyId": "ritual_lightbox_mounting",
        "label": "Konfirmasi 6 komponen surat pengantar, identitas film, dan pasang foto sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Wajib di Awal Setiap Stasiun Radiologi FKUI: Penguji menilai ritual verifikasi 6 item surat permintaan radiologi, kesesuaian identitas film, dan orientasi marker R di sisi kiri pemeriksa. Contoh kalimat baku: \"Saya konfirmasi surat pengantar dan identitas film sesuai, lalu memasang foto di lightbox sesuai marker anatomis.\""
      },
      {
        "cardId": "cxr-12_adeq_pira",
        "taxonomyId": "adeq_cxr_verdict",
        "label": "Menilai proyeksi PA/AP, lapang pandang, serta kelayakan teknis PIRA/PRIMA (Penetrasi, Inspirasi, Rotasi, Magnifikasi, Angulasi)",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Gerbang Kelayakan PIRA/PRIMA Menentukan Validitas Interpretasi: Tanpa menilai proyeksi dan PIRA terlebih dahulu, pemeriksa berisiko terjebak pseudokardiomegali atau crowding vaskular basal. Contoh kalimat baku: \"Proyeksi dan posisi dinilai terlebih dahulu, dilanjutkan evaluasi Penetrasi, Inspirasi, Rotasi, Magnifikasi, dan Angulasi.\""
      },
      {
        "cardId": "cxr-12_core_airway_mediastinum",
        "taxonomyId": "core_cxr_trachea",
        "label": "Melaporkan posisi trakea (tengah/tertarik/terdorong) dan lebar mediastinum superior",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti Sistematis Toraks (Airway & Mediastinum): Posisi trakea dan mediastinum wajib dilaporkan baik saat di tengah maupun saat mengalami deviasi dorong/tarik. Contoh kalimat baku: \"Trakea dievaluasi terhadap garis tengah prosesus spinosus diikuti evaluasi kontur mediastinum superior.\""
      },
      {
        "cardId": "cxr-12_core_heart_aorta",
        "taxonomyId": "core_cxr_heart",
        "label": "Mengevaluasi siluet jantung (beserta validitas CTR) dan konfigurasi arkus aorta",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #1 & #2 Syair Final Toraks FKUI: Jantung dan aorta selalu dilaporkan pada pembacaan sistematis toraks (dengan CTR bila PA layak, atau catatan keterbatasan bila AP/tertutup opasitas). Contoh kalimat baku: \"Jantung dievaluasi posisi, batas kanan-kiri, dan CTR (jika PA adekuat), dilanjutkan evaluasi elongasi/kalsifikasi aorta.\""
      },
      {
        "cardId": "cxr-12_core_hila_vessels",
        "taxonomyId": "core_cxr_hila",
        "label": "Melaporkan kedua hilus kanan-kiri dan distribusi corakan bronkovaskular",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #5 & #6 Syair Final Toraks FKUI: Ketebalan/posisi hilus serta ramai atau sepinya corakan bronkovaskular merupakan bagian wajib pemeriksaan sistematis. Contoh kalimat baku: \"Kedua hilus dan corakan bronkovaskular dievaluasi secara sistematis kanan dan kiri.\""
      },
      {
        "cardId": "cxr-12_core_parenchyma_zones",
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Membandingkan parenkim paru kanan dan kiri secara zig-zag dari apeks, zona tengah, hingga basal",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #7 Parenkim Kedua Paru: Perbandingan simetris kanan-kiri per zona mencegah terlewatnya infiltrat halus, kavitas apikal, atau lesi retrokardiak. Contoh kalimat baku: \"Parenkim kedua paru dibandingkan kanan dan kiri dari lapang atas, tengah, hingga bawah.\""
      },
      {
        "cardId": "cxr-12_core_diaphragm_pleura",
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Mengevaluasi kelengkungan kedua hemidiafragma, ketajaman sinus kostofrenikus/kardiofrenikus, dan pleura",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #8 & #9 Diafragma & Sinus Kostofrenikus: Wajib disebutkan tajam/lancip saat normal atau tumpul/tertutup/mendatar saat patologis. Contoh kalimat baku: \"Kedua hemidiafragma dan kedua sudut kostofrenikus kanan-kiri dievaluasi.\""
      },
      {
        "cardId": "cxr-12_core_bones_soft_devices",
        "taxonomyId": "core_cxr_bones",
        "label": "Melaporkan keutuhan tulang dinding toraks ('kesan intak'), jaringan lunak ekstratorakal, dan selang/alat medis",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #10 & #11 Tulang ('Kesan Intak') & Soft Tissue/Alat: Penguji FKUI menekankan kata kunci 'kesan intak' bila tulang normal, serta identifikasi emfisema subkutis dan alat medis (ETT/NGT/CVC/EKG). Contoh kalimat baku: \"Tulang-tulang dinding toraks kesan intak, jaringan lunak baik, dan dievaluasi ada tidaknya alat medis terpasang.\""
      },
      {
        "cardId": "cxr-12_wrong_organ_abd",
        "taxonomyId": "core_abd_psoas_line",
        "label": "Melaporkan ketegasan preperitoneal fat line, psoas line bilateral, dan distribusi udara usus hingga rektum",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Polos Abdomen / BNO: Preperitoneal fat line, psoas line, dan udara kavum pelvis adalah komponen sistematis Foto Polos Abdomen (BNO), bukan Foto Toraks. Contoh kalimat baku: \"Jangan sebut psoas line atau preperitoneal fat line saat membaca foto polos toraks.\""
      },
      {
        "cardId": "cxr-12_wrong_organ_msk",
        "taxonomyId": "core_msk_joint_space",
        "label": "Melaporkan penyempitan celah sendi femorotibial, sklerosis subkondral, dan derajat Kellgren-Lawrence",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Sendi / Osteoartritis Genu: Evaluasi celah sendi femorotibial dan grading Kellgren-Lawrence khusus untuk foto polos lutut (genu) muskuloskeletal. Contoh kalimat baku: \"Pada foto toraks, evaluasi tulang berfokus pada keutuhan klavikula, skapula, kostae, vertebra torakal, dan sela iga.\""
      },
      {
        "cardId": "cxr-12_trap_ap_ctr",
        "taxonomyId": "adeq_cxr_magnification",
        "label": "Menghitung rumus CTR > 50% sebagai dasar pasti menegakkan diagnosis Kardiomegali pada foto ini",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "JEBAKAN FATAL OSCE FKUI: CTR Tidak Valid pada Kondisi Ini!: Pada foto proyeksi AP (terutama supine/portable), jantung berada jauh dari kaset dan jarak fokus-film pendek sehingga mengalami magnifikasi semu. Contoh kalimat baku: \"Ukuran jantung tidak dapat dievaluasi menggunakan CTR karena keterbatasan proyeksi AP / tertutupnya batas siluet jantung.\""
      },
      {
        "cardId": "cxr-12_cond_tension_triad",
        "taxonomyId": "cond_pneumothorax_tension_shift",
        "label": "Melaporkan kolaps total paru kiri disertai 3 tanda tension: pendorongan trakea & jantung jauh ke kanan, depresi hemidiafragma kiri, dan pelebaran sela iga kiri",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Trias Radiologis Tension Pneumothorax!: Menyebutkan pneumotoraks saja tanpa melaporkan ketiga tanda tension akan kehilangan poin identifikasi kegawatdaruratan. Contoh kalimat baku: \"Tampak hiperlusen avaskular hemitoraks kiri dengan kolaps paru kiri total, pendorongan trakea dan jantung jauh ke kanan, depresi diafragma kiri, serta pelebaran sela iga kiri.\""
      },
      {
        "cardId": "cxr-12_cond_needle_urgency",
        "taxonomyId": "cond_pneumothorax_tension_diaphragm_ribs",
        "label": "Menyatakan diagnosis Tension Pneumothorax Sinistra sebagai kegawatdaruratan mengancam nyawa dengan indikasi needle decompression segera dilanjutkan WSD",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Tindakan Penyelamat Nyawa Wajib Disebutkan!: Pada kasus red-flag gawat darurat, penguji OSCE memberikan poin penuh bila mahasiswa langsung menyebutkan tindakan dekompresi jarum cito. Contoh kalimat baku: \"Kesan Tension Pneumothorax Sinistra - kegawatdaruratan medis, indikasi dekompresi jarum segera dilanjutkan pemasangan WSD!\""
      },
      {
        "cardId": "cxr-12_fict_simple_obs",
        "taxonomyId": "cond_pneumothorax_collapse_degree",
        "label": "Menyimpulkan Pneumotoraks Simpleks Minimal Kiri yang cukup ditatalaksana dengan observasi rawat jalan",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "KESALAHAN FATAL KESELAMATAN PASIEN: Pasien Dalam Syok Obstruktif Tension Pneumothorax!: Melewatkan pendorongan mediastinum dan memulangkan pasien tension pneumothorax berakibat henti jantung obstruktif (PEA) dalam hitungan menit. Contoh kalimat baku: \"Ini adalah Tension Pneumothorax Sinistra yang wajib didekompresi segera!\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "cond_pneumothorax_avascular_lucency",
        "label": "Area hiperlusen avaskular masif di seluruh hemitoraks kiri",
        "expectedValue": "Hemitoraks kiri hitam avaskular luas.",
        "whyMandatory": "Identifikasi udara bebas rongga pleura kiri."
      },
      {
        "taxonomyId": "cond_pneumothorax_collapse_degree",
        "label": "Kolaps paru kiri total menggumpal ke arah hilus dibatasi pleura viseralis",
        "expectedValue": "Paru kiri kolaps total di perihiler.",
        "whyMandatory": "Menunjukkan kolaps komplit akibat tekanan tinggi."
      },
      {
        "taxonomyId": "cond_pneumothorax_tension_shift",
        "label": "Tanda Tension #1: Pendorongan tegas trakea, jantung, dan mediastinum jauh ke arah KONTRALATERAL (kanan)",
        "expectedValue": "Trakea dan jantung terdorong jauh ke hemitoraks kanan.",
        "whyMandatory": "Bukti utama tension pneumothorax mengancam nyawa."
      },
      {
        "taxonomyId": "cond_pneumothorax_tension_diaphragm_ribs",
        "label": "Tanda Tension #2 & #3: Depresi/pendataran hemidiafragma kiri ke kaudal dan pelebaran sela iga kiri",
        "expectedValue": "Hemidiafragma kiri tertekan turun mendatar dan sela iga kiri melebar.",
        "whyMandatory": "Melengkapi trias tanda radiologis tension."
      },
      {
        "taxonomyId": "cond_pneumothorax_subcut_emphysema",
        "label": "Menyebutkan status KEGAWATDARURATAN MEDIS dan indikasi tindakan dekompresi jarum (needle thoracocentesis) segera dilanjutkan WSD!",
        "expectedValue": "Wajib diucapkan pada kesimpulan!",
        "whyMandatory": "Kompetensi keselamatan pasien kritis di stasiun OSCE."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Tension Pneumothorax Sinistra (Pneumotoraks Ventil Kiri)",
      "fkuiImpression": "Kesan: Gambaran hiperlusen avaskular masif di seluruh hemitoraks kiri dengan kolaps paru kiri total ke arah hilus, disertai pendorongan berat trakea, jantung, dan mediastinum ke sisi kanan (kontralateral), depresi hemidiafragma kiri, serta pelebaran sela iga kiri - sesuai dengan TENSION PNEUMOTHORAX SINISTRA (Kegawatdaruratan Medis Mengancam Nyawa!).",
      "differentialDiagnoses": [
        "Bula emfisematosa raksasa yang tertekan (giant bullous disease - namun pada bula raksasa tidak menyebabkan kolaps paru bulat di hilus dengan syok akut mendadak; hati-hati klinis!)",
        "Hernia diafragmatika traumatika dengan distensi lambung intratorakal masif"
      ],
      "technicalLimitationNote": "Catatan klinis penting: Tension pneumothorax sejatinya adalah diagnosis KLINIS yang wajib langsung didekompresi tanpa menunggu foto rontgen!",
      "immediateAction": "LAKUKAN DEKOMPRESI JARUM SEGERA (Needle Thoracocentesis dengan jarum kanul besar 14-16G pada sela iga II garis midklavikula kiri atau sela iga IV/V garis aksilaris anterior kiri sesuai ATLS edisi ke-10) untuk mengubahnya menjadi pneumotoraks simpleks, segera dilanjutkan pemasangan Water-Seal Drainage (WSD / chest tube) definitif!",
      "fullOralScript": "Selamat pagi Dok, izin membaca foto polos toraks proyeksi AP portable resusitasi atas nama Ny. Kartini Susilo, 76 tahun, tanggal 16 November 2025. Foto layak dibaca dan memperlihatkan kondisi gawat darurat. Pembacaan sistematis: Seluruh bayangan jantung dan arkus aorta tampak terdorong jauh ke arah kanan masuk ke hemitoraks kanan. Trakea terdorong deviasi berat ke sisi kanan, seluruh mediastinum bergeser ke kanan menekan paru kanan. Pada hemitoraks kiri tampak area hiperlusen avaskular masif dengan paru kiri mengalami kolaps total menggumpal ke arah hilus kiri dibatasi garis pleura viseralis. Hemidiafragma kiri tampak tertekan mendatar jauh ke kaudal dengan sudut kostofrenikus kiri dalam; hemidiafragma kanan licin. Tulang dinding toraks kesan intak disertai pelebaran nyata sela-sela iga kiri. Jaringan lunak tanpa emfisema subkutis masif, tampak klip sadapan EKG bilateral. Kesan: Tension Pneumothorax Sinistra - merupakan kegawatdaruratan medis mengancam nyawa; indikasi tindakan dekompresi jarum segera dilanjutkan pemasangan WSD!",
      "vivaQuestions": [
        {
          "question": "Di lokasi anatomis manakah Anda melakukan penusukan dekompresi jarum (needle decompression) pada kasus ini dan mengapa di tepi atas iga bawahnya?",
          "expectedAnswer": "Pada dewasa sesuai ATLS edisi terbaru: Sela Iga ke-4 atau ke-5 di garis aksilaris anterior sisi yang sakit (alternatif klasik/anak: Sela Iga ke-2 garis midklavikula). Jarum ditusukkan tepat di TEPI ATAS iga di bawahnya untuk menghindari cedera bundel neurovaskular interkostalis (VAN) yang berjalan di tepi bawah iga!"
        },
        {
          "question": "Mengapa pasien tension pneumothorax mengalami hipotensi berat dan peningkatan JVP?",
          "expectedAnswer": "Karena tekanan positif tinggi di rongga pleura mendorong mediastinum ke sisi berlawanan sehingga menekuk (kinking) dan menekan vena kava superior serta inferior, menghambat aliran balik darah vena (venous return) ke atrium kanan dan menurunkan curah jantung secara drastis (syok obstruktif)."
        }
      ]
    }
  },
  {
    "id": "cxr-13",
    "number": 13,
    "title": "Kardiomegali Konfigurasi LVH & Elongatio-Kalsifikasi Aorta (Penyakit Jantung Hipertensi / HHD)",
    "blindTitle": "Kasus #13: Foto Polos Toraks - Cepat Lelah Saat Naik Tangga & Riwayat Hipertensi",
    "subtitle": "CTR > 50% Valid pada Proyeksi PA Erect, Apeks Tertanam Inferolateral (LVH), Elongatio & Kalsifikasi Arkus Aorta (HHD Kompensata)",
    "organCategory": "toraks",
    "modality": "Foto Polos Toraks",
    "projection": "PA Erect",
    "isEnrichment": false,
    "isEmergency": false,
    "difficulty": "mudah",
    "fkuiReferenceMatch": "Langkah #1 & #2 Syair Final FKUI + Notes hlm. 1: Perhitungan CTR > 50% pada Proyeksi PA, Evaluasi Apeks/Pinggang Jantung, & Elongasi/Kalsifikasi Aorta",
    "image": {
      "localPath": "assets/cases/cxr-13-kardiomegali.jpg",
      "filename": "cxr-13-kardiomegali.jpg",
      "width": 1158,
      "height": 1450,
      "markerText": "Marker 'D' melingkar tegas di sudut kanan atas pasien (kiri atas layar; D = Derecha/Dextra = Kanan)",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:Cardiomegalia.JPG",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3ACardiomegalia.JPG",
        "author": "SCiardullo",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      }
    },
    "vignette": {
      "patientName": "Ny. Ratna Sari Dewi",
      "age": 64,
      "sex": "Perempuan",
      "dob": "18-11-1961",
      "mrn": "RM-2025-13054",
      "examDate": "13-11-2025",
      "addressPhone": "Jl. Kwitang Timur No. 19, Jakarta Pusat / 0816-4410-2890",
      "referringDoctor": "dr. Lukman Hakim, Sp.JP (0811-5520-318)",
      "chiefComplaint": "Cepat lelah dan napas terasa pendek saat naik tangga atau berjalan jauh (dyspnea on effort) sejak 4 bulan terakhir, tanpa sesak saat istirahat telentang.",
      "historyBrief": "Riwayat hipertensi sejak 15 tahun yang lalu namun tidak rutin minum obat antihipertensi (tekanan darah harian sering 170-180 mmHg). Tidak ada demam maupun batuk.",
      "physicalExam": "Keadaan umum kompos mentis, tidak takipnea saat istirahat. Ictus cordis teraba kuat angkat (heaving) bergeser ke sela iga VI, 2 cm lateral garis midklavikula kiri; terdengar bunyi S4 di apeks. Auskultasi kedua paru vesikuler bersih, tidak terdengar ronki basah basal, tidak ada edema pretibial.",
      "vitals": {
        "bp": "176/102 mmHg",
        "hr": "82 x/menit",
        "rr": "18 x/menit",
        "temp": "36,6 C",
        "spo2": "98% udara ruang"
      },
      "clinicalIndication": "Hipertensi kronis tidak terkontrol + pergeseran ictus cordis + dyspnea on effort; evaluasi kardiomegali & status bendungan paru.",
      "requestedExamPosition": "Foto Polos Toraks Proyeksi PA Posisi Berdiri (Erect)",
      "doorPrompt": "Pasien perempuan berusia 64 tahun datang dengan keluhan: Cepat lelah dan napas terasa pendek saat naik tangga atau berjalan jauh (dyspnea on effort) sejak 4 bulan terakhir, tanpa sesak saat istirahat telentang. Lakukan ritual verifikasi identitas & surat pengantar, pemasangan foto sesuai marker, penilaian kelayakan PIRA/PRIMA, pembacaan sistematis 11 item, serta sampaikan Kesan Overall dan diagnosis banding kepada penguji!"
    },
    "adequacy": {
      "framework": "PIRA / PRIMA",
      "isAdequate": true,
      "ctrValid": true,
      "ctrInvalidReason": "",
      "projection": "PA (Posteroanterior)",
      "position": "Berdiri (Erect)",
      "markerAndFov": "Marker: Marker 'D' melingkar tegas di sudut kanan atas pasien (kiri atas layar; D = Derecha/Dextra = Kanan). FOV: Marker D (Dextra/Kanan) jelas di kanan atas pasien; mencakup kedua apeks hingga kedua sudut kostofrenikus.",
      "penetration": "Korpus vertebra torakal atas dan kalsifikasi cincin arkus aorta tampak jelas.",
      "inspiration": "Kubah diafragma kanan berada setinggi iga anterior ke-6 / iga posterior ke-9; tampak gelembung udara gaster besar di kiri bawah.",
      "rotation": "Ujung medial kedua klavikula seimbang terhadap prosesus spinosus; kedua skapula di luar lapang paru.",
      "magnification": "Proyeksi PA berdiri inspirasi cukup dan simetris sehingga pengukuran CTR = (A+B)/C valid sepenuhnya! CTR = 65,7% (> 50%, kardiomegali nyata!).",
      "angulation": "Klavikula mendatar menyilang VTh 3.",
      "verdict": "Layak baca",
      "oralScript": "Marker D (Dextra) sesuai di kanan atas pasien, proyeksi PA berdiri, penetrasi cukup, inspirasi cukup setinggi iga anterior ke-6 / posterior ke-9, rotasi simetris dengan skapula di luar lapang paru; proyeksi PA sehingga pengukuran CTR valid. Foto layak baca."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_cxr_heart",
        "label": "Jantung & CTR",
        "abcdefTag": "C - Cardiac",
        "status": "abnormal",
        "findingText": "Jantung membesar nyata (Kardiomegali) dengan nilai CTR sekitar 65,7% (> 50%). Batas kiri jantung melebar jauh ke lateral dengan apeks jantung membulat dan bergeser ke arah laterokaudal tertanam pada kubah diafragma kiri (konfigurasi pembesaran ventrikel kiri / LVH), sedangkan pinggang jantung tetap cekung (tidak menonjol) dan tidak tampak double contour.",
        "verbalScript": "Jantung tampak membesar (kardiomegali) dengan nilai CTR sekitar 65% (> 50%), batas kiri melebar dengan apeks jantung bergeser ke laterokaudal tertanam di diafragma kiri sesuai konfigurasi LVH, sedangkan pinggang jantung masih cekung."
      },
      {
        "taxonomyId": "core_cxr_aorta",
        "label": "Aorta",
        "abcdefTag": "C - Great Vessels",
        "status": "abnormal",
        "findingText": "Arkus aorta tampak menonjol tinggi ke kranial-lateral mendekati klavikula (elongatio aortae) disertai plak kalsifikasi melingkar tegas pada dinding aortic knob (kalsifikasi arkus aorta).",
        "verbalScript": "Aorta tampak mengalami elongasi (elongatio aortae) disertai kalsifikasi melingkar tegas pada arkus aorta."
      },
      {
        "taxonomyId": "core_cxr_trachea",
        "label": "Trakea & Bronkus Utama",
        "abcdefTag": "A - Airway",
        "status": "normal",
        "findingText": "Kolom udara trakea berada di garis tengah (midline), kaliber lumen normal, tidak tampak deviasi; sudut karina lancip normal.",
        "verbalScript": "Trakea berada di tengah, tidak tampak deviasi ke kanan maupun ke kiri."
      },
      {
        "taxonomyId": "core_cxr_mediastinum",
        "label": "Mediastinum Superior",
        "abcdefTag": "C - Mediastinum",
        "status": "normal",
        "findingText": "Mediastinum superior tidak melebar, batas paratrakeal tegas.",
        "verbalScript": "Mediastinum superior tidak melebar."
      },
      {
        "taxonomyId": "core_cxr_hila",
        "label": "Kedua Hilus",
        "abcdefTag": "B/C - Hila",
        "status": "normal",
        "findingText": "Kedua hilus kanan dan kiri ukuran serta densitas normal, tidak tampak penebalan atau limfadenopati; posisi hilus kiri normal sedikit lebih tinggi dari kanan.",
        "verbalScript": "Kedua hilus kanan dan kiri tidak menebal, tidak melebar, dan posisi normal."
      },
      {
        "taxonomyId": "core_cxr_bronchovascular",
        "label": "Corakan Bronkovaskular",
        "abcdefTag": "B/C - Vessels",
        "status": "normal",
        "findingText": "Corakan bronkovaskular kedua paru masih dalam batas wajar (< 2/3 medial), belum tampak sefalisasi bermakna maupun tanda edema alveolar akut.",
        "verbalScript": "Corakan bronkovaskular kedua paru masih baik, belum tampak sefalisasi vaskular maupun bendungan paru akut."
      },
      {
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Parenkim Paru Kanan & Kiri",
        "abcdefTag": "B - Breathing / Lungs",
        "status": "normal",
        "findingText": "Parenkim kedua paru bersih, tidak tampak opasitas perihiler bat-wing, garis Kerley B, infiltrat, maupun nodul.",
        "verbalScript": "Parenkim kedua paru bersih, tidak tampak gambaran edema paru alveolar maupun infiltrat."
      },
      {
        "taxonomyId": "core_cxr_diaphragm",
        "label": "Kedua Hemidiafragma",
        "abcdefTag": "D - Diaphragm",
        "status": "normal",
        "findingText": "Kedua hemidiafragma melengkung licin (dome-shaped), kubah kanan normal sedikit lebih tinggi daripada kiri, tampak udara fundus gaster di bawah hemidiafragma kiri, tidak tampak udara bebas subdiafragma.",
        "verbalScript": "Kedua hemidiafragma tampak licin dengan lengkungan normal, tidak tampak udara bebas subdiafragma."
      },
      {
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Pleura & Sinus Kostofrenikus",
        "abcdefTag": "B/D - Pleura & Angles",
        "status": "normal",
        "findingText": "Kedua sinus kostofrenikus dan kardiofrenikus kanan serta kiri lancip/tajam; ruang pleura bersih tanpa penebalan, meniscus cairan, maupun garis pleura patologis.",
        "verbalScript": "Kedua sudut kostofrenikus kanan dan kiri lancip; pleura tidak tampak efusi, penebalan, maupun pneumotoraks."
      },
      {
        "taxonomyId": "core_cxr_bones",
        "label": "Tulang Dinding Toraks",
        "abcdefTag": "E - Bones",
        "status": "normal",
        "findingText": "Klavikula, skapula, kostae anterior-posterior, humerus proksimal, dan korpus vertebra torakal yang tervisualisasi kesan intak; tidak tampak garis fraktur atau lesi litik/blastik; sela iga simetris.",
        "verbalScript": "Tulang-tulang dinding toraks yang tervisualisasi kesan intak, tidak tampak fraktur maupun lesi tulang."
      },
      {
        "taxonomyId": "core_cxr_soft_tissue_devices",
        "label": "Jaringan Lunak & Alat Medis",
        "abcdefTag": "E/F - Soft Tissue & Devices",
        "status": "normal",
        "findingText": "Jaringan lunak ekstratorakal simetris baik, tidak tampak pembengkakan maupun emfisema subkutis; tidak tampak selang atau alat medis terpasang.",
        "verbalScript": "Jaringan lunak dinding toraks kesan baik, tidak tampak emfisema subkutis maupun alat medis terpasang."
      }
    ],
    "ctrMeasurement": {
      "evaluable": true,
      "invalidReason": "",
      "midlineX": 47.5,
      "rightHeartX": 31.0,
      "leftHeartX": 86.5,
      "heartYRight": 56.0,
      "heartYLeft": 64.0,
      "innerThoraxLeftX": 9.5,
      "innerThoraxRightX": 94.0,
      "thoraxY": 71.0,
      "calculatedCtrPercent": 65.7,
      "interpretation": "Kardiomegali Nyata (CTR = (16,5 + 39,0) / 84,5 = 65,7% > 50% pada PA erect adekuat)"
    },
    "rois": [
      {
        "id": "roi_lvh_apex",
        "label": "Apeks Jantung Melebar & Tertanam ke Laterokaudal (LVH)",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 81.0,
        "y": 64.0,
        "r": 12.0,
        "finding": "Kontur ventrikel kiri membulat melebar ke kiri bawah dengan apeks tertanam pada hemidiafragma kiri.",
        "teachingTip": "Bedakan arah apeks: Apeks TERTANAM ke bawah-kiri = pembesaran Ventrikel Kiri (LVH); Apeks TERANGKAT di atas diafragma (boot-shaped) = pembesaran Ventrikel Kanan (RVH)!"
      },
      {
        "id": "roi_aortic_knob_calc",
        "label": "Elongatio & Kalsifikasi Cincin Arkus Aorta",
        "category": "pathology",
        "taxonomyId": "core_cxr_aorta",
        "x": 51.0,
        "y": 26.0,
        "r": 8.0,
        "finding": "Aortic knob menonjol tinggi mendekati klavikula dengan cincin kalsifikasi radioopak tegas di tepinya.",
        "teachingTip": "Kombinasi klasik LVH (apeks tertanam, CTR >50%) + Elongatio Aortae merupakan gambaran khas Penyakit Jantung Hipertensi (Hypertensive Heart Disease / HHD)!"
      },
      {
        "id": "roi_cardiac_waist",
        "label": "Pinggang Jantung Tetap Cekung (Bukan Mitral/LAE)",
        "category": "anatomy",
        "taxonomyId": "core_cxr_heart",
        "x": 63.0,
        "y": 43.0,
        "r": 8.0,
        "finding": "Lekukan di antara aortic knob dan ventrikel kiri masih cekung (konfigurasi aortik/hipertensif).",
        "teachingTip": "Jika pinggang jantung mendatar/menonjol keluar disertai double contour di kanan dan splaying karina >90 derajat , curigai pembesaran Atrium Kiri (LAE / Mitral Stenosis)."
      },
      {
        "id": "roi_clear_lungs_13",
        "label": "Lapang Paru & Sinus Kostofrenikus Bersih (Kompensata)",
        "category": "anatomy",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 22.0,
        "y": 48.0,
        "r": 14.0,
        "finding": "Parenkim paru bersih tanpa bat-wing dan sudut kostofrenikus kanan (x=10, y=74) lancip.",
        "teachingTip": "Setiap menemukan kardiomegali, WAJIB laporkan apakah sudah terdapat tanda bendungan/edema paru atau masih terkompensasi (tanpa bendungan paru)!"
      },
      {
        "id": "roi_marker_d_13",
        "label": "Marker D (Dextra / Kanan)",
        "category": "anatomy",
        "taxonomyId": "adeq_cxr_marker_fov",
        "x": 5.0,
        "y": 10.0,
        "r": 5.0,
        "finding": "Penanda D (Dextra/Derecha) menunjukkan sisi kanan pasien.",
        "teachingTip": "Pastikan situs solitus normal: marker kanan di kiri layar, apeks jantung & gelembung gaster di kanan layar."
      }
    ],
    "triageDeck": [
      {
        "cardId": "cxr-13_ritual_intro",
        "taxonomyId": "ritual_greeting_intro",
        "label": "Salam, perkenalan, konfirmasi identitas pasien & verifikasi proyeksi PA berdiri pada surat pengantar",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Memastikan foto benar diambil pada proyeksi PA berdiri merupakan syarat mutlak sebelum menegakkan kardiomegali dari CTR."
      },
      {
        "cardId": "cxr-13_ritual_id_marker",
        "taxonomyId": "ritual_lightbox_mounting",
        "label": "Konfirmasi 6 komponen surat pengantar, identitas film, dan pasang foto sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Wajib di Awal Setiap Stasiun Radiologi FKUI: Penguji menilai ritual verifikasi 6 item surat permintaan radiologi, kesesuaian identitas film, dan orientasi marker R di sisi kiri pemeriksa. Contoh kalimat baku: \"Saya konfirmasi surat pengantar dan identitas film sesuai, lalu memasang foto di lightbox sesuai marker anatomis.\""
      },
      {
        "cardId": "cxr-13_adeq_pira",
        "taxonomyId": "adeq_cxr_verdict",
        "label": "Menilai proyeksi PA/AP, lapang pandang, serta kelayakan teknis PIRA/PRIMA (Penetrasi, Inspirasi, Rotasi, Magnifikasi, Angulasi)",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Gerbang Kelayakan PIRA/PRIMA Menentukan Validitas Interpretasi: Tanpa menilai proyeksi dan PIRA terlebih dahulu, pemeriksa berisiko terjebak pseudokardiomegali atau crowding vaskular basal. Contoh kalimat baku: \"Proyeksi dan posisi dinilai terlebih dahulu, dilanjutkan evaluasi Penetrasi, Inspirasi, Rotasi, Magnifikasi, dan Angulasi.\""
      },
      {
        "cardId": "cxr-13_core_airway_mediastinum",
        "taxonomyId": "core_cxr_trachea",
        "label": "Melaporkan posisi trakea (tengah/tertarik/terdorong) dan lebar mediastinum superior",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti Sistematis Toraks (Airway & Mediastinum): Posisi trakea dan mediastinum wajib dilaporkan baik saat di tengah maupun saat mengalami deviasi dorong/tarik. Contoh kalimat baku: \"Trakea dievaluasi terhadap garis tengah prosesus spinosus diikuti evaluasi kontur mediastinum superior.\""
      },
      {
        "cardId": "cxr-13_core_heart_aorta",
        "taxonomyId": "core_cxr_heart",
        "label": "Mengevaluasi siluet jantung (beserta validitas CTR) dan konfigurasi arkus aorta",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #1 & #2 Syair Final Toraks FKUI: Jantung dan aorta selalu dilaporkan pada pembacaan sistematis toraks (dengan CTR bila PA layak, atau catatan keterbatasan bila AP/tertutup opasitas). Contoh kalimat baku: \"Jantung dievaluasi posisi, batas kanan-kiri, dan CTR (jika PA adekuat), dilanjutkan evaluasi elongasi/kalsifikasi aorta.\""
      },
      {
        "cardId": "cxr-13_core_hila_vessels",
        "taxonomyId": "core_cxr_hila",
        "label": "Melaporkan kedua hilus kanan-kiri dan distribusi corakan bronkovaskular",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #5 & #6 Syair Final Toraks FKUI: Ketebalan/posisi hilus serta ramai atau sepinya corakan bronkovaskular merupakan bagian wajib pemeriksaan sistematis. Contoh kalimat baku: \"Kedua hilus dan corakan bronkovaskular dievaluasi secara sistematis kanan dan kiri.\""
      },
      {
        "cardId": "cxr-13_core_parenchyma_zones",
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Membandingkan parenkim paru kanan dan kiri secara zig-zag dari apeks, zona tengah, hingga basal",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #7 Parenkim Kedua Paru: Perbandingan simetris kanan-kiri per zona mencegah terlewatnya infiltrat halus, kavitas apikal, atau lesi retrokardiak. Contoh kalimat baku: \"Parenkim kedua paru dibandingkan kanan dan kiri dari lapang atas, tengah, hingga bawah.\""
      },
      {
        "cardId": "cxr-13_core_diaphragm_pleura",
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Mengevaluasi kelengkungan kedua hemidiafragma, ketajaman sinus kostofrenikus/kardiofrenikus, dan pleura",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #8 & #9 Diafragma & Sinus Kostofrenikus: Wajib disebutkan tajam/lancip saat normal atau tumpul/tertutup/mendatar saat patologis. Contoh kalimat baku: \"Kedua hemidiafragma dan kedua sudut kostofrenikus kanan-kiri dievaluasi.\""
      },
      {
        "cardId": "cxr-13_core_bones_soft_devices",
        "taxonomyId": "core_cxr_bones",
        "label": "Melaporkan keutuhan tulang dinding toraks ('kesan intak'), jaringan lunak ekstratorakal, dan selang/alat medis",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #10 & #11 Tulang ('Kesan Intak') & Soft Tissue/Alat: Penguji FKUI menekankan kata kunci 'kesan intak' bila tulang normal, serta identifikasi emfisema subkutis dan alat medis (ETT/NGT/CVC/EKG). Contoh kalimat baku: \"Tulang-tulang dinding toraks kesan intak, jaringan lunak baik, dan dievaluasi ada tidaknya alat medis terpasang.\""
      },
      {
        "cardId": "cxr-13_cond_ctr_lvh",
        "taxonomyId": "cond_cardio_ctr_value",
        "label": "Melaporkan nilai CTR > 50% (+/-65%) pada foto PA layak disertai apeks jantung tertanam ke laterokaudal (konfigurasi LVH) dan pinggang jantung cekung",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Deskripsi Lengkap Kardiomegali LVH!: Setelah memastikan proyeksi PA layak, wajib sebut angka CTR > 50%, letak apeks (LVH vs RVH), dan kontur pinggang jantung. Contoh kalimat baku: \"Jantung membesar dengan CTR sekitar 65%, apeks tertanam ke laterokaudal sesuai LVH, pinggang jantung cekung.\""
      },
      {
        "cardId": "cxr-13_cond_aorta_no_edema",
        "taxonomyId": "cond_cardio_aorta_config",
        "label": "Melaporkan elongatio serta kalsifikasi arkus aorta, sekaligus memastikan belum tampak tanda bendungan/edema paru maupun efusi pleura",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Trias Penyakit Jantung Hipertensi (HHD) Kompensata!: LVH + elongatio/kalsifikasi aorta tanpa edema alveolar adalah gambaran klasik HHD kompensata. Contoh kalimat baku: \"Tampak elongasi dan kalsifikasi arkus aorta; parenkim kedua paru bersih tanpa tanda bendungan paru akut.\""
      },
      {
        "cardId": "cxr-13_cond_apex_lungs",
        "taxonomyId": "cond_cardio_apex_lvh_rvh",
        "label": "Pergeseran apeks jantung tertanam ke inferolateral kiri (LVH) serta eksklusi tanda bendungan/edema paru",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Apeks tertanam ke laterokaudal dengan paru bersih menandakan hipertrofi/dilatasi ventrikel kiri (HHD) yang masih terkompensasi."
      },
      {
        "cardId": "cxr-13_wrong_organ_abd",
        "taxonomyId": "core_abd_psoas_line",
        "label": "Melaporkan ketegasan preperitoneal fat line, psoas line bilateral, dan distribusi udara usus hingga rektum",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Polos Abdomen / BNO: Preperitoneal fat line, psoas line, dan udara kavum pelvis adalah komponen sistematis Foto Polos Abdomen (BNO), bukan Foto Toraks. Contoh kalimat baku: \"Jangan sebut psoas line atau preperitoneal fat line saat membaca foto polos toraks.\""
      },
      {
        "cardId": "cxr-13_wrong_organ_msk",
        "taxonomyId": "core_msk_joint_space",
        "label": "Melaporkan penyempitan celah sendi femorotibial, sklerosis subkondral, dan derajat Kellgren-Lawrence",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Sendi / Osteoartritis Genu: Evaluasi celah sendi femorotibial dan grading Kellgren-Lawrence khusus untuk foto polos lutut (genu) muskuloskeletal. Contoh kalimat baku: \"Pada foto toraks, evaluasi tulang berfokus pada keutuhan klavikula, skapula, kostae, vertebra torakal, dan sela iga.\""
      },
      {
        "cardId": "cxr-13_fict_ap_invalid",
        "taxonomyId": "adeq_cxr_magnification",
        "label": "Menolak menghitung CTR karena menganggap foto ini proyeksi AP Supine dengan skapula menutupi lapang paru",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Perhatikan Baik-Baik: Ini Foto PA Berdiri yang Layak (CTR Valid)!: Kedua skapula berada di luar lapang paru, klavikula mendatar di T3, dan tampak udara fundus gaster tegak - sehingga CTR 65% adalah kardiomegali SEJATI! Contoh kalimat baku: \"Foto ini proyeksi PA berdiri sehingga nilai CTR 65% valid menegakkan kardiomegali.\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "cond_cardio_ctr_value",
        "label": "Verifikasi proyeksi PA layak lalu sebutkan nilai CTR > 50% (+/- 65%)",
        "expectedValue": "CTR +/- 65,7% (> 50%, kardiomegali) pada foto PA berdiri.",
        "whyMandatory": "Dasar objektif penegakan kardiomegali radiologis."
      },
      {
        "taxonomyId": "cond_cardio_apex_lvh_rvh",
        "label": "Posisi apeks jantung bergeser ke laterokaudal tertanam di diafragma kiri (LVH)",
        "expectedValue": "Apeks membulat dan tertanam ke laterokaudal (LVH).",
        "whyMandatory": "Menentukan ruang jantung mana yang mengalami hipertrofi/dilatasi."
      },
      {
        "taxonomyId": "cond_cardio_waist_lae",
        "label": "Evaluasi pinggang jantung (masih cekung) dan ketiadaan double contour LAE",
        "expectedValue": "Pinggang jantung cekung, tidak tampak pembesaran atrium kiri menonjol.",
        "whyMandatory": "Membedakan konfigurasi hipertensif/aortik dari konfigurasi katup mitral."
      },
      {
        "taxonomyId": "cond_cardio_aorta_config",
        "label": "Konfigurasi aorta: elongatio aortae disertai kalsifikasi arkus aorta",
        "expectedValue": "Elongasi dan kalsifikasi cincin arkus aorta jelas.",
        "whyMandatory": "Melengkapi sindrom radiologis Penyakit Jantung Hipertensi (HHD) & aortosklerosis."
      },
      {
        "taxonomyId": "cond_edema_vascular_interstitial",
        "label": "Pertinent negative wajib: belum tampak sefalisasi vaskular, Kerley B, maupun edema alveolar paru akut",
        "expectedValue": "Parenkim paru dan kedua sudut kostofrenikus bersih.",
        "whyMandatory": "Membedakan HHD terkompensasi dari gagal jantung kiri dekompensata akut (`cxr-14`)."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Kardiomegali (LVH) + Elongatio & Kalsifikasi Aorta (Suspek Penyakit Jantung Hipertensi / HHD)",
      "fkuiImpression": "Kesan: Kardiomegali (CTR +/- 65%) dengan konfigurasi pembesaran ventrikel kiri (LVH - apeks tertanam) disertai elongatio dan kalsifikasi arkus aorta tanpa tanda bendungan paru akut, mengarah ke Penyakit Jantung Hipertensi (Hypertensive Heart Disease / HHD) kompensata dengan aortosklerosis.",
      "differentialDiagnoses": [
        "Kardiomiopati dilatasi / Penyakit jantung koroner iskemik kronis",
        "Penyakit katup aorta (stenosis/regurgitasi aorta degeneratif kalsifikasi)",
        "Efusi perikardial (biasanya berbentuk water-bottle simetris kanan-kiri dengan pinggang jantung mendatar)"
      ],
      "technicalLimitationNote": "Tidak ada keterbatasan teknis; konfirmasi fraksi ejeksi dan ketebalan dinding miokardium serta katup dengan ekokardiografi.",
      "immediateAction": "Optimalisasi terapi antihipertensi dan remodelling jantung (mis. ACEi/ARB), pemeriksaan EKG 12 sadapan (kriteria Sokolow-Lyon/Cornell LVH), dan rujukan ekokardiografi.",
      "fullOralScript": "Selamat pagi Dok, izin membaca foto polos toraks proyeksi PA berdiri atas nama Ny. Ratna Sari Dewi, 64 tahun, tanggal 13 November 2025. Identitas dan marker D di sisi kanan pasien telah sesuai, penetrasi cukup, inspirasi cukup setinggi iga posterior ke-9, rotasi simetris dengan skapula di luar lapang paru; proyeksi PA sehingga evaluasi CTR valid dan foto layak baca. Pembacaan sistematis: Jantung tampak membesar (kardiomegali) dengan nilai CTR sekitar 65% (>50%), batas kiri melebar dengan apeks bergeser ke laterokaudal tertanam di diafragma kiri sesuai konfigurasi LVH, sedangkan pinggang jantung masih cekung. Aorta tampak mengalami elongasi disertai kalsifikasi melingkar tegas pada arkus aorta. Trakea berada di tengah, mediastinum superior tidak melebar. Kedua hilus dan corakan bronkovaskular masih baik, belum tampak sefalisasi vaskular. Parenkim kedua paru bersih tanpa tanda edema paru maupun infiltrat. Kedua hemidiafragma licin dan kedua sudut kostofrenikus lancip. Tulang dinding toraks kesan intak, jaringan lunak baik. Kesan: Kardiomegali konfigurasi LVH dengan CTR sekitar 65% disertai elongatio dan kalsifikasi arkus aorta tanpa bendungan paru akut, mengarah ke Penyakit Jantung Hipertensi (HHD).",
      "vivaQuestions": [
        {
          "question": "Jelaskan rumus perhitungan Cardiothoracic Ratio (CTR) dan syarat teknis agar CTR tersebut sah digunakan!",
          "expectedAnswer": "CTR = (A + B) / C x 100%, di mana A adalah jarak terjauh garis tengah prosesus spinosus ke batas kanan jantung, B adalah jarak terjauh garis tengah ke batas kiri jantung, dan C adalah diameter transversal terdalam rongga toraks terlebar di atas diafragma. Syarat sahnya: proyeksi PA berdiri (erect), inspirasi cukup (iga posterior 9-10), posisi simetris tanpa rotasi, dan tidak ada deformitas dinding dada/efusi yang menutup batas jantung. Normal dewasa <= 50%."
        },
        {
          "question": "Bagaimana cara membedakan pembesaran Ventrikel Kiri (LVH), Ventrikel Kanan (RVH), dan Atrium Kiri (LAE) pada foto toraks PA?",
          "expectedAnswer": "LVH: batas kiri melebar dengan apeks jantung bergeser ke laterokaudal (tertanam di diafragma kiri) dan pinggang jantung tetap cekung. RVH: batas kiri melebar dengan apeks jantung TERANGKAT di atas diafragma (boot-shaped). LAE: pinggang jantung mendatar/menonjol (aurikula kiri), tampak double contour di batas kanan jantung, dan pelebaran sudut karina > 90 derajat ."
        }
      ]
    }
  },
  {
    "id": "cxr-14",
    "number": 14,
    "title": "Edema Paru Akut Kardiogenik (Kardiomegali, Sefalisasi Vaskular, Bat-Wing Perihiler & Garis Kerley B)",
    "blindTitle": "Kasus #14: Foto Polos Toraks - Sesak Napas Hebat Mendadak & Ortopnea 2 Jam",
    "subtitle": "Gagal Jantung Kiri Akut: Kardiomegali, Sefalisasi Vaskular, Opasitas Perihiler Bat-Wing Bilateral & Garis Kerley B Basal",
    "organCategory": "toraks",
    "modality": "Foto Polos Toraks",
    "projection": "AP Portable Semi-Erect",
    "isEnrichment": false,
    "isEmergency": true,
    "difficulty": "sulit",
    "fkuiReferenceMatch": "Pohon Konsolidasi & Pola Interstisial FKUI (hlm. 42 & 46) - Kasus Asli Radiopaedia.org (Dr. Frank Gaillard & Dr. Jeremy Jones, CC BY-SA 3.0)",
    "image": {
      "localPath": "assets/cases/cxr-14-edema-paru-akut.jpg",
      "filename": "cxr-14-edema-paru-akut.jpg",
      "width": 1450,
      "height": 1450,
      "markerText": "Tampak cap waktu '@17.00HRS' di kanan atas pasien (kiri atas layar) dan kabel sadapan EKG; orientasi standar AP portable",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:AP portable CXR of a patient in acute pulmonary oedema.jpg",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File%3AAP_portable_CXR_of_a_patient_in_acute_pulmonary_oedema.jpg",
        "author": "Frank Gaillard , Jeremy Jones",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
      }
    },
    "vignette": {
      "patientName": "Tn. Hendra Wijaya",
      "age": 68,
      "sex": "Laki-laki",
      "dob": "09-12-1956",
      "mrn": "RM-2025-14099",
      "examDate": "16-11-2025 (Pukul 17.00 WIB)",
      "addressPhone": "Jl. Kramat Sentiong No. 27, Jakarta Pusat / 0811-7093-6612",
      "referringDoctor": "dr. Ardiansyah Putra, Sp.JP-FIHA (0812-8001-449)",
      "chiefComplaint": "Sesak napas hebat mendadak sejak 2 jam yang lalu, tidak sanggup berbaring datar sama sekali (ortopnea berat), disertai batuk berbusa kemerahan (pink frothy sputum).",
      "historyBrief": "Riwayat infark miokard lama dan gagal jantung kronis; 3 hari terakhir pasien kehabisan obat rutin (furosemid dan lisinopril). Datang ke IGD pukul 17.00 dalam posisi duduk membungkuk.",
      "physicalExam": "Tampak gelisah, diaphoresis, duduk tegak bertumpu tangan. JVP meningkat 5+4 cmH2O, terdengar gallop S3 di apeks jantung, auskultasi paru terdengar ronki basah halus nyaring di kedua basal hingga lebih dari setengah lapang kedua paru, akral hangat-lembab dengan edema pitting minimal tungkai.",
      "vitals": {
        "bp": "168/100 mmHg",
        "hr": "122 x/menit",
        "rr": "34 x/menit",
        "temp": "36,7 C",
        "spo2": "87% udara ruang (94% dengan NRM)"
      },
      "clinicalIndication": "Sesak napas akut + ortopnea + ronki basah halus bilateral + gallop S3; suspek edema paru akut kardiogenik (ADHF).",
      "requestedExamPosition": "Foto Polos Toraks Proyeksi AP Portable Setengah Duduk (Semi-Erect) di IGD",
      "doorPrompt": "Pasien laki-laki berusia 68 tahun datang dengan keluhan: Sesak napas hebat mendadak sejak 2 jam yang lalu, tidak sanggup berbaring datar sama sekali (ortopnea berat), disertai batuk berbusa kemerahan (pink frothy sputum). Lakukan ritual verifikasi identitas & surat pengantar, pemasangan foto sesuai marker, penilaian kelayakan PIRA/PRIMA, pembacaan sistematis 11 item, serta sampaikan Kesan Overall dan diagnosis banding kepada penguji!"
    },
    "adequacy": {
      "framework": "PIRA / PRIMA",
      "isAdequate": true,
      "ctrValid": false,
      "ctrInvalidReason": "Proyeksi AP portable menyebabkan magnifikasi geometris meskipun secara visual tampak kardiomegali jelas disertai gagal jantung kiri akut",
      "projection": "AP Portable",
      "position": "Setengah Duduk (Semi-Erect) di IGD",
      "markerAndFov": "Marker: Tampak cap waktu '@17.00HRS' di kanan atas pasien (kiri atas layar) dan kabel sadapan EKG; orientasi standar AP portable. FOV: Mencakup kedua apeks hingga kedua sudut kostofrenikus; tampak cap waktu @17.00HRS dan kabel sadapan EKG.",
      "penetration": "Korpus vertebra torakal atas tampak jelas dan di balik jantung tampak samar.",
      "inspiration": "Kubah diafragma kanan berada setinggi sekitar iga anterior ke-6 / iga posterior ke-9.",
      "rotation": "Ujung medial kedua klavikula seimbang terhadap prosesus spinosus; skapula sedikit overlap di tepi superolateral sesuai proyeksi AP portable.",
      "magnification": "Proyeksi AP portable menyebabkan magnifikasi geometris siluet jantung (sehingga angka CTR tidak dijadikan patokan tunggal), namun pelebaran ruang jantung kiri disertai tanda bendungan vena paru membuktikan kardiomegali dekompensata secara klinis-radiologis. Sebut keterbatasan proyeksi AP sekaligus laporkan siluet jantung yang tampak membesar!",
      "angulation": "Klavikula mendatar menyilang VTh 3.",
      "verdict": "Layak baca untuk evaluasi kegawatdaruratan akut (dengan catatan proyeksi AP portable pada rasio CTR).",
      "oralScript": "Foto polos toraks proyeksi AP portable posisi setengah duduk pukul 17.00; penetrasi dan inspirasi cukup setinggi iga posterior ke-9, posisi simetris; proyeksi AP menyebabkan magnifikasi sehingga angka CTR memiliki keterbatasan, namun foto layak dibaca untuk evaluasi akut."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_cxr_heart",
        "label": "Jantung & CTR",
        "abcdefTag": "C - Cardiac",
        "status": "abnormal",
        "findingText": "Siluet jantung tampak membesar nyata (kardiomegali tampak ~63,5%, dengan catatan magnifikasi proyeksi AP portable) terutama ke arah ventrikel kiri.",
        "verbalScript": "Siluet jantung tampak membesar (kardiomegali, dengan catatan faktor magnifikasi proyeksi AP portable)."
      },
      {
        "taxonomyId": "core_cxr_aorta",
        "label": "Aorta",
        "abcdefTag": "C - Great Vessels",
        "status": "normal",
        "findingText": "Arkus aorta (aortic knob) ukuran dan kontur normal, tidak tampak elongasi, dilatasi, maupun kalsifikasi dinding.",
        "verbalScript": "Aorta baik, tidak tampak elongasi, dilatasi, maupun kalsifikasi."
      },
      {
        "taxonomyId": "core_cxr_trachea",
        "label": "Trakea & Bronkus Utama",
        "abcdefTag": "A - Airway",
        "status": "normal",
        "findingText": "Kolom udara trakea berada di garis tengah (midline), kaliber lumen normal, tidak tampak deviasi; sudut karina lancip normal.",
        "verbalScript": "Trakea berada di tengah, tidak tampak deviasi ke kanan maupun ke kiri."
      },
      {
        "taxonomyId": "core_cxr_mediastinum",
        "label": "Mediastinum Superior",
        "abcdefTag": "C - Mediastinum",
        "status": "normal",
        "findingText": "Mediastinum superior tidak melebar, batas paratrakeal tegas.",
        "verbalScript": "Mediastinum superior tidak melebar."
      },
      {
        "taxonomyId": "core_cxr_hila",
        "label": "Kedua Hilus",
        "abcdefTag": "B/C - Hila",
        "status": "abnormal",
        "findingText": "Kedua hilus tampak melebar, padat, dan berbatas kabur (perihilar haze) akibat kongesti vena dan edema interstisial-alveolar perihiler.",
        "verbalScript": "Kedua hilus tampak melebar dan berbatas kabur (perihilar haze)."
      },
      {
        "taxonomyId": "core_cxr_bronchovascular",
        "label": "Corakan Bronkovaskular",
        "abcdefTag": "B/C - Vessels",
        "status": "abnormal",
        "findingText": "Corakan bronkovaskular meningkat nyata disertai redistribusi/pelebaran pembuluh darah ke zona atas kedua paru (sefalisasi / kranialisasi vaskular) dan peribronchial cuffing.",
        "verbalScript": "Corakan bronkovaskular meningkat disertai pelebaran pembuluh darah ke lapang atas kedua paru (sefalisasi vaskular)."
      },
      {
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Parenkim Paru Kanan & Kiri",
        "abcdefTag": "B - Breathing / Lungs",
        "status": "abnormal",
        "findingText": "Tampak perselubungan/opasitas alveolar berbatas kabur (fluffy) simetris di regio perihiler dan zona tengah-bawah kedua paru menyerupai sayap kelelawar (bat-wing / butterfly appearance) dengan bagian apeks relatif lebih bersih, disertai garis-garis putih horizontal tipis pendek tegak lurus pleura di basal perifer kanan (garis Kerley B).",
        "verbalScript": "Pada parenkim kedua paru tampak perselubungan alveolar perihiler bilateral simetris membentuk gambaran bat-wing appearance disertai garis-garis interstisial horizontal pendek di perifer basal kanan sesuai garis Kerley B."
      },
      {
        "taxonomyId": "core_cxr_diaphragm",
        "label": "Kedua Hemidiafragma",
        "abcdefTag": "D - Diaphragm",
        "status": "normal",
        "findingText": "Kedua hemidiafragma melengkung licin (dome-shaped), kubah kanan normal sedikit lebih tinggi daripada kiri, tampak udara fundus gaster di bawah hemidiafragma kiri, tidak tampak udara bebas subdiafragma.",
        "verbalScript": "Kedua hemidiafragma tampak licin dengan lengkungan normal, tidak tampak udara bebas subdiafragma."
      },
      {
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Pleura & Sinus Kostofrenikus",
        "abcdefTag": "B/D - Pleura & Angles",
        "status": "abnormal",
        "findingText": "Sudut kostofrenikus kiri tampak tumpul ringan oleh efusi pleura minimal; sudut kostofrenikus kanan sedikit kabur oleh penebalan septum/cairan minimal.",
        "verbalScript": "Sudut kostofrenikus kiri tampak agak tumpul mencurigakan efusi pleura minimal reaktif; tidak tampak pneumotoraks."
      },
      {
        "taxonomyId": "core_cxr_bones",
        "label": "Tulang Dinding Toraks",
        "abcdefTag": "E - Bones",
        "status": "normal",
        "findingText": "Klavikula, skapula, kostae anterior-posterior, humerus proksimal, dan korpus vertebra torakal yang tervisualisasi kesan intak; tidak tampak garis fraktur atau lesi litik/blastik; sela iga simetris.",
        "verbalScript": "Tulang-tulang dinding toraks yang tervisualisasi kesan intak, tidak tampak fraktur maupun lesi tulang."
      },
      {
        "taxonomyId": "core_cxr_soft_tissue_devices",
        "label": "Jaringan Lunak & Alat Medis",
        "abcdefTag": "E/F - Soft Tissue & Devices",
        "status": "normal",
        "findingText": "Jaringan lunak baik tanpa emfisema subkutis; tampak kabel sadapan monitor EKG melintas di dada kanan-tengah dan lateral kiri.",
        "verbalScript": "Jaringan lunak baik; tampak kabel sadapan monitor EKG eksternal."
      }
    ],
    "ctrMeasurement": {
      "evaluable": false,
      "invalidReason": "Proyeksi AP portable menyebabkan magnifikasi geometris meskipun secara visual tampak kardiomegali jelas disertai gagal jantung kiri akut",
      "midlineX": 50.0,
      "rightHeartX": 33.0,
      "leftHeartX": 86.0,
      "heartYRight": 63.0,
      "heartYLeft": 71.0,
      "innerThoraxLeftX": 9.0,
      "innerThoraxRightX": 92.5,
      "thoraxY": 74.0,
      "calculatedCtrPercent": 63.5,
      "interpretation": "Tampak ~63,5% pada AP portable (wajib sertakan catatan magnifikasi AP sambil melaporkan kardiomegali klinis-radiologis + tanda bendungan paru!)"
    },
    "rois": [
      {
        "id": "roi_batwing_l",
        "label": "Opasitas Alveolar Perihiler Kiri (Bat-Wing Appearance)",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 72.0,
        "y": 48.0,
        "r": 15.0,
        "finding": "Perselubungan berawan konfluens menyebar dari hilus kiri ke zona tengah dengan apeks relatif bersih.",
        "teachingTip": "Transudasi cairan ke dalam ruang alveolus akibat tekanan kapiler paru > 25 mmHg menghasilkan konsolidasi perihiler bilateral ('bat-wing / butterfly')."
      },
      {
        "id": "roi_batwing_r",
        "label": "Opasitas Alveolar Perihiler & Parakardial Kanan",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 28.0,
        "y": 53.0,
        "r": 14.0,
        "finding": "Perselubungan alveolar simetris di perihiler hingga zona tengah-bawah kanan.",
        "teachingTip": "Distribusi perihiler simetris + kardiomegali + sefalisasi membedakan Edema Paru Kardiogenik dari pneumonia infeksi fokal."
      },
      {
        "id": "roi_cephalization",
        "label": "Sefalisasi Vaskular (Upper-Lobe Venous Diversion)",
        "category": "pathology",
        "taxonomyId": "core_cxr_bronchovascular",
        "x": 34.0,
        "y": 27.0,
        "r": 10.0,
        "finding": "Pembuluh darah vena pulmonalis menuju lobus atas tampak melebar menonjol (sama atau lebih lebar dari pembuluh basal).",
        "teachingTip": "Tahap paling awal hipertensi vena pulmonalis (PCWP 13-18 mmHg) pada posisi tegak/setengah duduk adalah sefalisasi vaskular!"
      },
      {
        "id": "roi_kerley_b",
        "label": "Garis Kerley B di Perifer Basal Kanan",
        "category": "pathology",
        "taxonomyId": "core_cxr_bronchovascular",
        "x": 14.0,
        "y": 66.0,
        "r": 8.0,
        "finding": "Garis-garis radioopak horizontal halus sepanjang 1-2 cm tegak lurus permukaan pleura lateral basal kanan.",
        "teachingTip": "Garis Kerley B mencerminkan penebalan septum interlobular akibat edema interstisial (PCWP 18-25 mmHg)."
      },
      {
        "id": "roi_cardiomegaly_14",
        "label": "Siluet Kardiomegali & Tumpulnya Sinus Kiri Minimal",
        "category": "pathology",
        "taxonomyId": "core_cxr_heart",
        "x": 75.0,
        "y": 69.0,
        "r": 14.0,
        "finding": "Pembesaran siluet ventrikel kiri disertai penumpulan sudut kostofrenikus kiri oleh efusi transudatif minimal.",
        "teachingTip": "Gagal jantung kiri dekompensata sering disertai efusi pleura transudatif minimal unilateral atau bilateral."
      },
      {
        "id": "roi_ecg_wire_14",
        "label": "Kabel Sadapan Monitor EKG (Cek Terakhir #6)",
        "category": "device",
        "taxonomyId": "core_cxr_soft_tissue_devices",
        "x": 25.0,
        "y": 36.0,
        "r": 7.0,
        "finding": "Garis radioopak lurus kabel monitor EKG melintas diagonal dari bahu kanan ke abdomen kiri.",
        "teachingTip": "Jangan lewatkan penyebutan kabel sadapan EKG pada langkah Jaringan Lunak & Alat Medis!"
      }
    ],
    "triageDeck": [
      {
        "cardId": "cxr-14_ritual_id_marker",
        "taxonomyId": "ritual_lightbox_mounting",
        "label": "Konfirmasi 6 komponen surat pengantar, identitas film, dan pasang foto sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Wajib di Awal Setiap Stasiun Radiologi FKUI: Penguji menilai ritual verifikasi 6 item surat permintaan radiologi, kesesuaian identitas film, dan orientasi marker R di sisi kiri pemeriksa. Contoh kalimat baku: \"Saya konfirmasi surat pengantar dan identitas film sesuai, lalu memasang foto di lightbox sesuai marker anatomis.\""
      },
      {
        "cardId": "cxr-14_adeq_pira",
        "taxonomyId": "adeq_cxr_verdict",
        "label": "Menilai proyeksi PA/AP, lapang pandang, serta kelayakan teknis PIRA/PRIMA (Penetrasi, Inspirasi, Rotasi, Magnifikasi, Angulasi)",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Gerbang Kelayakan PIRA/PRIMA Menentukan Validitas Interpretasi: Tanpa menilai proyeksi dan PIRA terlebih dahulu, pemeriksa berisiko terjebak pseudokardiomegali atau crowding vaskular basal. Contoh kalimat baku: \"Proyeksi dan posisi dinilai terlebih dahulu, dilanjutkan evaluasi Penetrasi, Inspirasi, Rotasi, Magnifikasi, dan Angulasi.\""
      },
      {
        "cardId": "cxr-14_core_airway_mediastinum",
        "taxonomyId": "core_cxr_trachea",
        "label": "Melaporkan posisi trakea (tengah/tertarik/terdorong) dan lebar mediastinum superior",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti Sistematis Toraks (Airway & Mediastinum): Posisi trakea dan mediastinum wajib dilaporkan baik saat di tengah maupun saat mengalami deviasi dorong/tarik. Contoh kalimat baku: \"Trakea dievaluasi terhadap garis tengah prosesus spinosus diikuti evaluasi kontur mediastinum superior.\""
      },
      {
        "cardId": "cxr-14_core_heart_aorta",
        "taxonomyId": "core_cxr_heart",
        "label": "Mengevaluasi siluet jantung (beserta validitas CTR) dan konfigurasi arkus aorta",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #1 & #2 Syair Final Toraks FKUI: Jantung dan aorta selalu dilaporkan pada pembacaan sistematis toraks (dengan CTR bila PA layak, atau catatan keterbatasan bila AP/tertutup opasitas). Contoh kalimat baku: \"Jantung dievaluasi posisi, batas kanan-kiri, dan CTR (jika PA adekuat), dilanjutkan evaluasi elongasi/kalsifikasi aorta.\""
      },
      {
        "cardId": "cxr-14_core_hila_vessels",
        "taxonomyId": "core_cxr_hila",
        "label": "Melaporkan kedua hilus kanan-kiri dan distribusi corakan bronkovaskular",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #5 & #6 Syair Final Toraks FKUI: Ketebalan/posisi hilus serta ramai atau sepinya corakan bronkovaskular merupakan bagian wajib pemeriksaan sistematis. Contoh kalimat baku: \"Kedua hilus dan corakan bronkovaskular dievaluasi secara sistematis kanan dan kiri.\""
      },
      {
        "cardId": "cxr-14_core_parenchyma_zones",
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Membandingkan parenkim paru kanan dan kiri secara zig-zag dari apeks, zona tengah, hingga basal",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #7 Parenkim Kedua Paru: Perbandingan simetris kanan-kiri per zona mencegah terlewatnya infiltrat halus, kavitas apikal, atau lesi retrokardiak. Contoh kalimat baku: \"Parenkim kedua paru dibandingkan kanan dan kiri dari lapang atas, tengah, hingga bawah.\""
      },
      {
        "cardId": "cxr-14_core_diaphragm_pleura",
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Mengevaluasi kelengkungan kedua hemidiafragma, ketajaman sinus kostofrenikus/kardiofrenikus, dan pleura",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #8 & #9 Diafragma & Sinus Kostofrenikus: Wajib disebutkan tajam/lancip saat normal atau tumpul/tertutup/mendatar saat patologis. Contoh kalimat baku: \"Kedua hemidiafragma dan kedua sudut kostofrenikus kanan-kiri dievaluasi.\""
      },
      {
        "cardId": "cxr-14_core_bones_soft_devices",
        "taxonomyId": "core_cxr_bones",
        "label": "Melaporkan keutuhan tulang dinding toraks ('kesan intak'), jaringan lunak ekstratorakal, dan selang/alat medis",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item Inti #10 & #11 Tulang ('Kesan Intak') & Soft Tissue/Alat: Penguji FKUI menekankan kata kunci 'kesan intak' bila tulang normal, serta identifikasi emfisema subkutis dan alat medis (ETT/NGT/CVC/EKG). Contoh kalimat baku: \"Tulang-tulang dinding toraks kesan intak, jaringan lunak baik, dan dievaluasi ada tidaknya alat medis terpasang.\""
      },
      {
        "cardId": "cxr-14_wrong_organ_abd",
        "taxonomyId": "core_abd_psoas_line",
        "label": "Melaporkan ketegasan preperitoneal fat line, psoas line bilateral, dan distribusi udara usus hingga rektum",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Polos Abdomen / BNO: Preperitoneal fat line, psoas line, dan udara kavum pelvis adalah komponen sistematis Foto Polos Abdomen (BNO), bukan Foto Toraks. Contoh kalimat baku: \"Jangan sebut psoas line atau preperitoneal fat line saat membaca foto polos toraks.\""
      },
      {
        "cardId": "cxr-14_wrong_organ_msk",
        "taxonomyId": "core_msk_joint_space",
        "label": "Melaporkan penyempitan celah sendi femorotibial, sklerosis subkondral, dan derajat Kellgren-Lawrence",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ! Ini Item Foto Sendi / Osteoartritis Genu: Evaluasi celah sendi femorotibial dan grading Kellgren-Lawrence khusus untuk foto polos lutut (genu) muskuloskeletal. Contoh kalimat baku: \"Pada foto toraks, evaluasi tulang berfokus pada keutuhan klavikula, skapula, kostae, vertebra torakal, dan sela iga.\""
      },
      {
        "cardId": "cxr-14_trap_ap_ctr",
        "taxonomyId": "adeq_cxr_magnification",
        "label": "Menghitung rumus CTR > 50% sebagai dasar pasti menegakkan diagnosis Kardiomegali pada foto ini",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "JEBAKAN FATAL OSCE FKUI: CTR Tidak Valid pada Kondisi Ini!: Pada foto proyeksi AP (terutama supine/portable), jantung berada jauh dari kaset dan jarak fokus-film pendek sehingga mengalami magnifikasi semu. Contoh kalimat baku: \"Ukuran jantung tidak dapat dievaluasi menggunakan CTR karena keterbatasan proyeksi AP / tertutupnya batas siluet jantung.\""
      },
      {
        "cardId": "cxr-14_cond_vascular_kerley",
        "taxonomyId": "cond_edema_vascular_interstitial",
        "label": "Melaporkan sefalisasi vaskular lobus atas, kekaburan kedua hilus (perihilar haze), dan garis Kerley B di basal perifer",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Tanda Klasik Edema Paru Tahap Vaskular & Interstisial!: Urutan progresi gagal jantung kiri di foto toraks: Sefalisasi -> Garis Kerley B & Peribronchial cuffing -> Bat-wing alveolar + Efusi pleura. Contoh kalimat baku: \"Tampak sefalisasi vaskular ke lapang atas, kedua hilus kabur, serta garis Kerley B di basal perifer kanan.\""
      },
      {
        "cardId": "cxr-14_cond_batwing_eff",
        "taxonomyId": "cond_edema_alveolar",
        "label": "Melaporkan opasitas alveolar perihiler bilateral simetris (bat-wing appearance), siluet kardiomegali (dengan catatan AP portable), dan efusi pleura minimal",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Gambaran Lengkap Edema Paru Akut Kardiogenik!: Menggabungkan temuan jantung + vaskular + interstisial + alveolar + pleura menghasilkan laporan tingkat Superior di OSCE FKUI. Contoh kalimat baku: \"Tampak perselubungan alveolar perihiler bilateral (bat-wing appearance) disertai siluet kardiomegali dan penumpulan sudut kostofrenikus kiri.\""
      },
      {
        "cardId": "cxr-14_fict_pneumoperitoneum",
        "taxonomyId": "cond_pneumoperitoneum_sign_location",
        "label": "Melaporkan crescent sign udara bebas di bawah hemidiafragma kanan ec. perforasi ulkus peptikum",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Area Bawah Diafragma Kanan Bersih - Tidak Ada Pneumoperitoneum!: Hanya tampak sedikit bayangan udara fundus gaster normal di kiri bawah, bukan crescent sign di bawah diafragma kanan. Contoh kalimat baku: \"Tidak tampak udara bebas subdiafragma.\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "cond_cardio_ctr_value",
        "label": "Pembesaran siluet jantung (kardiomegali) dengan tetap menyebutkan catatan magnifikasi proyeksi AP portable",
        "expectedValue": "Siluet jantung membesar nyata pada proyeksi AP portable.",
        "whyMandatory": "Menunjukkan etiologi kardiogenik tanpa melanggar aturan teknis AP."
      },
      {
        "taxonomyId": "cond_edema_vascular_interstitial",
        "label": "Tanda bendungan vaskular & interstisial: sefalisasi vaskular, perihilar haze, dan garis Kerley B di basal perifer",
        "expectedValue": "Sefalisasi lobus atas (+), hilus kabur (+), garis Kerley B basal kanan (+).",
        "whyMandatory": "Membuktikan patofisiologi peningkatan tekanan hidrostatik vena pulmonalis."
      },
      {
        "taxonomyId": "cond_edema_alveolar",
        "label": "Tanda edema alveolar: opasitas perihiler bilateral simetris menyerupai sayap kelelawar (bat-wing appearance) + penumpulan sudut kostofrenikus (efusi minimal)",
        "expectedValue": "Bat-wing perihiler bilateral (+) dan penumpulan minimal sinus kostofrenikus kiri (+).",
        "whyMandatory": "Tanda kardinal edema paru akut tahap alveolar."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Edema Paru Akut Kardiogenik (Acute Decompensated Heart Failure / ADHF)",
      "fkuiImpression": "Kesan: Gambaran kardiomegali disertai sefalisasi vaskular, kekaburan perihiler, garis Kerley B basal kanan, perselubungan alveolar perihiler bilateral (bat-wing appearance), dan penumpulan minimal sudut kostofrenikus kiri - sesuai dengan Edema Paru Akut Kardiogenik (Gagal Jantung Kiri Akut Dekompensata / ADHF).",
      "differentialDiagnoses": [
        "Edema paru non-kardiogenik / ARDS (biasanya ukuran jantung normal, tanpa sefalisasi/Kerley B, opasitas lebih merata hingga ke perifer)",
        "Bronkopneumonia bilateral berat / Pneumonia viral difus",
        "Fluid overload pada gagal ginjal akut/kronis (uremic lung)"
      ],
      "technicalLimitationNote": "Foto diambil dengan proyeksi AP portable setengah duduk sehingga rasio CTR dipengaruhi faktor magnifikasi, namun trias bendungan vena-interstisial-alveolar menegakkan edema paru kardiogenik.",
      "immediateAction": "Posisikan pasien duduk tegak kaki menggantung, oksigenasi (NRM / CPAP / NIV bila perlu), pemberian loop diuretic intravena (furosemid IV) & vasodilator (nitrat bila TD sistolik > 110 mmHg), pasang kateter urine untuk pantau balans cairan ketat, serta rekam EKG 12 sadapan & troponin untuk menyingkirkan sindrom koroner akut pencetus!",
      "fullOralScript": "Selamat pagi Dok, izin membaca foto polos toraks proyeksi AP portable setengah duduk pukul 17.00 atas nama Tn. Hendra Wijaya, 68 tahun, tanggal 16 November 2025. Identitas sesuai, penetrasi dan inspirasi cukup, posisi simetris; proyeksi AP menyebabkan magnifikasi sehingga CTR memiliki keterbatasan, namun foto layak dibaca untuk evaluasi akut. Pembacaan sistematis: Siluet jantung tampak membesar nyata, aorta dalam batas usia. Trakea berada di tengah, mediastinum tidak bergeser. Kedua hilus tampak melebar dan kabur (perihilar haze); corakan bronkovaskular meningkat disertai sefalisasi vaskular ke kedua lapang atas. Pada parenkim kedua paru tampak perselubungan alveolar perihiler bilateral simetris membentuk gambaran bat-wing appearance disertai garis-garis interstisial horizontal pendek di perifer basal kanan sesuai garis Kerley B. Hemidiafragma kanan masih tampak licin, sudut kostofrenikus kiri tampak tumpul ringan oleh efusi pleura minimal. Tulang dinding toraks kesan intak. Jaringan lunak baik, tampak kabel sadapan monitor EKG eksternal. Kesan: Edema paru akut kardiogenik disertai kardiomegali dan efusi pleura kiri minimal, mengarah ke gagal jantung kiri akut dekompensata, DD/ ARDS atau bronkopneumonia bilateral. Saran posisi duduk, oksigenasi/NIV, serta diuretik dan nitrat intravena segera.",
      "vivaQuestions": [
        {
          "question": "Sebutkan tahapan perubahan foto toraks sesuai peningkatan tekanan baji kapiler paru (PCWP) pada gagal jantung kiri akut!",
          "expectedAnswer": "(1) Tahap 1 - Redistribusi Vaskular (PCWP 13-18 mmHg): Sefalisasi / kranialisasi pembuluh darah lobus atas; (2) Tahap 2 - Edema Interstisial (PCWP 18-25 mmHg): Garis Kerley B di perifer basal, peribronchial cuffing, dan kekaburan hilus (perihilar haze); (3) Tahap 3 - Edema Alveolar (> 25 mmHg): Konsolidasi perihiler bilateral menyerupai sayap kelelawar (bat-wing appearance) disertai efusi pleura."
        },
        {
          "question": "Bagaimana cara membedakan Edema Paru Kardiogenik dari ARDS (Edema Paru Non-Kardiogenik) pada foto polos toraks?",
          "expectedAnswer": "Edema paru kardiogenik umumnya menunjukkan kardiomegali, pelebaran pedikel vaskular, sefalisasi vaskular, garis Kerley B, distribusi perihiler sentral (bat-wing), dan sering disertai efusi pleura. ARDS terjadi akibat peningkatan permeabilitas kapiler alveolus sehingga jantung umumnya normal, jarang tampak garis Kerley B maupun efusi pleura awal, dan opasitas alveolar tersebar lebih merata hingga ke perifer."
        }
      ]
    }
  },
  {
    "id": "multi-15",
    "number": 15,
    "title": "Hidropneumotoraks Dextra",
    "blindTitle": "Kasus #15: Foto Polos Toraks - Sesak Napas Mendadak Pasca Batuk Keras",
    "subtitle": "Kontras Krusial dengan Efusi Pleura Murni: Air-Fluid Level Horizontal Tegas Tanpa Meniscus Sign + Visceral Pleural Line",
    "organCategory": "toraks",
    "modality": "Foto Polos Toraks",
    "projection": "PA Erect (Posisi Berdiri/Tegak)",
    "isEnrichment": false,
    "isEmergency": true,
    "difficulty": "sedang",
    "fkuiReferenceMatch": "Pohon Diagnosis Pleura FKUI (Penyamaan Persepsi hlm. 42 & 46): Kontras Hidropneumotoraks vs Efusi Pleura Murni",
    "image": {
      "localPath": "assets/cases/multi-15-hydropneumothorax.jpg",
      "filename": "multi-15-hydropneumothorax.jpg",
      "width": 641,
      "height": 716,
      "markerText": "Tidak tampak huruf R/L cetak (dipasang sesuai konvensi anatomis PA erect: arkus aorta dan apeks jantung di sisi kiri pasien).",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:ZP fluidopneumothorax (26).jpg",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:ZP_fluidopneumothorax_(26).jpg",
        "author": "Doc. MUDr. Jan Šprindrich, CSc. (3. LF UK Praha)",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
      }
    },
    "vignette": {
      "patientName": "Tn. Hendra Wijaya",
      "age": 42,
      "sex": "Laki-laki",
      "dob": "14-05-1984",
      "mrn": "RM-03-884120",
      "examDate": "06-12-2026",
      "addressPhone": "Jl. Kramat Raya No. 28, Jakarta Pusat / 0813-9901-2234",
      "referringDoctor": "dr. Pratama, Sp.P (0812-8000-1122)",
      "chiefComplaint": "Sesak napas memberat mendadak sejak 6 jam lalu disertai batuk kronik 2 bulan.",
      "historyBrief": "Pasien memiliki riwayat batuk berdahak dan keringat malam 2 bulan terakhir yang belum diobati tuntas. Enam jam sebelum masuk IGD, setelah batuk keras, pasien mengeluh nyeri dada kanan tajam disusul sesak napas.",
      "physicalExam": "Gerak dada kanan tertinggal; hemitoraks kanan atas hipersonor sedangkan kanan bawah redup; suara napas menurun drastis di seluruh dada kanan disertai succussion splash (+).",
      "vitals": {
        "bp": "118/76 mmHg",
        "hr": "108 x/menit",
        "rr": "28 x/menit",
        "temp": "37,6 C",
        "spo2": "92% udara ruang"
      },
      "clinicalIndication": "Evaluasi radiologis atas keluhan: Sesak napas memberat mendadak sejak 6 jam lalu disertai batuk kronik 2 bulan.",
      "requestedExamPosition": "Foto Polos Toraks - Proyeksi PA Erect (Posisi Berdiri/Tegak)",
      "doorPrompt": "Pasien laki-laki 42 tahun datang ke IGD dengan sesak napas mendadak pasca batuk keras. Lakukan ritual verifikasi, pemasangan foto, penilaian kelayakan PIRA, pembacaan sistematis, serta sampaikan kesan dan diagnosis banding kepada penguji!"
    },
    "adequacy": {
      "framework": "PIRA / PRIMA",
      "isAdequate": true,
      "ctrValid": false,
      "ctrInvalidReason": "Meskipun proyeksi PA tegak, batas kanan jantung tertutup perselubungan cairan basal kanan (silhouette sign) dan mediastinum terdorong ke kiri sehingga perhitungan CTR tidak akurat.",
      "projection": "PA Erect (Posisi Berdiri/Tegak)",
      "position": "Berdiri / Tegak (Erect)",
      "markerAndFov": "Tidak tampak huruf marker logam tercetak di sudut film (perlu dikonfirmasi dengan identitas dan anatomi arkus aorta di kiri); kedua apeks dan sinus kostofrenikus kiri tercakup.",
      "penetration": "Cukup; prosesus spinosus dan korpus vertebra torakal atas tampak jelas.",
      "inspiration": "Cukup pada sisi kiri sehat (hemidiafragma kiri setinggi iga posterior ke-9/10).",
      "rotation": "Relatif simetris, jarak ujung medial kedua klavikula ke prosesus spinosus seimbang.",
      "magnification": "Meskipun proyeksi PA tegak, batas kanan jantung tertutup perselubungan cairan basal kanan (silhouette sign) dan mediastinum terdorong ke kiri sehingga perhitungan CTR tidak akurat.",
      "angulation": "Normal, klavikula mendatar memotong setinggi VTh 3.",
      "verdict": "Layak baca",
      "oralScript": "Secara teknis foto diambil pada proyeksi PA tegak dan layak baca untuk evaluasi patologi pleura-parenkim, namun ukuran jantung tidak dinilai dengan CTR karena batas kanan jantung tertutup perselubungan cairan."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_cxr_heart",
        "label": "Jantung & CTR",
        "abcdefTag": "C - Cardiac",
        "status": "unevaluable",
        "findingText": "Batas kanan jantung tertutup perselubungan homogen di hemitoraks kanan bawah; tampak batas kiri jantung sedikit bergeser ke arah kiri.",
        "verbalScript": "Jantung: batas kanan jantung tertutup perselubungan cairan di hemitoraks kanan bawah sehingga nilai CTR tidak dapat dievaluasi akurat; batas kiri jantung tampak sedikit terdorong ke kiri."
      },
      {
        "taxonomyId": "core_cxr_aorta",
        "label": "Aorta",
        "abcdefTag": "C - Great Vessels",
        "status": "normal",
        "findingText": "Knob aorta di sisi kiri tampak normal, tidak melebar dan tidak tampak kalsifikasi.",
        "verbalScript": "Aorta baik, tidak tampak elongasi, pelebaran, maupun kalsifikasi."
      },
      {
        "taxonomyId": "core_cxr_trachea",
        "label": "Trakea",
        "abcdefTag": "A - Airway",
        "status": "abnormal",
        "findingText": "Kolom udara trakea tampak sedikit bergeser/terdorong ringan ke arah kiri (kontralateral).",
        "verbalScript": "Trakea tampak sedikit terdorong ringan ke arah kiri (kontralateral)."
      },
      {
        "taxonomyId": "core_cxr_mediastinum",
        "label": "Mediastinum Superior",
        "abcdefTag": "C - Mediastinum",
        "status": "abnormal",
        "findingText": "Mediastinum tidak melebar, sedikit terdorong ke kiri menjauhi hemitoraks kanan.",
        "verbalScript": "Mediastinum superior tidak melebar, tampak sedikit bergeser ke arah kiri."
      },
      {
        "taxonomyId": "core_cxr_hila",
        "label": "Kedua Hilus",
        "abcdefTag": "B/C - Hila",
        "status": "abnormal",
        "findingText": "Area hilus kanan tampak padat karena kolaps paru kanan ke medial; hilus kiri dalam batas normal.",
        "verbalScript": "Hilus kanan tampak menyatu dengan bayangan paru kanan yang kolaps di paramediastinal; hilus kiri tidak menebal."
      },
      {
        "taxonomyId": "core_cxr_bronchovascular",
        "label": "Corakan Bronkovaskular",
        "abcdefTag": "B - Vessels",
        "status": "abnormal",
        "findingText": "Hemitoraks kanan superolateral benar-benar avaskular (tanpa corakan paru); corakan bronkovaskular paru kiri tampak sedikit ramai kompensatoar.",
        "verbalScript": "Corakan bronkovaskular menghilang (avaskular) di hemitoraks kanan superolateral; corakan bronkovaskular paru kiri masih baik."
      },
      {
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Parenkim Paru Kanan & Kiri",
        "abcdefTag": "B - Breathing / Lungs",
        "status": "abnormal",
        "findingText": "Paru kanan mengalami kolaps masif ke arah medial/hilus dengan batas tepi luar tegas (visceral pleural line); parenkim paru kiri dari apeks hingga basal bersih tanpa konsolidasi fokal.",
        "verbalScript": "Parenkim paru kanan tampak kolaps ke arah medial dengan garis pleura viseralis yang tegas; parenkim paru kiri dari apeks hingga basal tidak tampak infiltrat, kavitas, maupun nodul."
      },
      {
        "taxonomyId": "core_cxr_diaphragm",
        "label": "Kedua Hemidiafragma",
        "abcdefTag": "D - Diaphragm",
        "status": "abnormal",
        "findingText": "Hemidiafragma kanan tertutup seluruhnya oleh perselubungan cairan radioopak homogen; hemidiafragma kiri tampak melengkung licin.",
        "verbalScript": "Hemidiafragma kanan tertutup perselubungan cairan; hemidiafragma kiri melengkung licin normal."
      },
      {
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Pleura & Sinus Kostofrenikus",
        "abcdefTag": "B/D - Pleura & Angles",
        "status": "abnormal",
        "findingText": "Pada kavum pleura kanan tampak dua komponen sekaligus: (1) area hiperlusen avaskular luas di zona atas-tengah dengan visceral pleural line tegas, dan (2) perselubungan radioopak homogen di zona bawah yang menutupi sinus kostofrenikus kanan dengan BATAS ATAS MENDATAR HORIZONTAL LURUS TEGAS (air-fluid level) TANPA meniscus sign. Sinus kostofrenikus kiri lancip.",
        "verbalScript": "Pada pleura kanan tampak area hiperlusen avaskular di superior dengan visceral pleural line tegas, serta perselubungan homogen di basal yang menutupi sinus kostofrenikus kanan dengan batas udara-cairan horizontal lurus tegas tanpa meniscus sign. Sinus kostofrenikus kiri lancip."
      },
      {
        "taxonomyId": "core_cxr_bones",
        "label": "Tulang Dinding Toraks",
        "abcdefTag": "E - Bones",
        "status": "normal",
        "findingText": "Klavikula, skapula, dan kostae kanan-kiri tampak intak tanpa garis fraktur maupun lesi destruktif.",
        "verbalScript": "Tulang-tulang dinding toraks yang tervisualisasi kesan intak, tidak tampak fraktur iga maupun klavikula."
      },
      {
        "taxonomyId": "core_cxr_soft_tissue_devices",
        "label": "Jaringan Lunak & Alat Medis",
        "abcdefTag": "F - Soft Tissue & Devices",
        "status": "normal",
        "findingText": "Jaringan lunak ekstratorakal baik, tidak tampak emfisema subkutis, dan belum terpasang selang WSD.",
        "verbalScript": "Jaringan lunak dinding dada baik, tidak tampak emfisema subkutis, dan belum tampak selang WSD terpasang."
      }
    ],
    "ctrMeasurement": {
      "evaluable": false,
      "invalidReason": "Meskipun proyeksi PA tegak, batas kanan jantung tertutup perselubungan cairan basal kanan (silhouette sign) dan mediastinum terdorong ke kiri sehingga perhitungan CTR tidak akurat.",
      "midlineX": 50.0,
      "rightHeartX": 43.0,
      "leftHeartX": 79.0,
      "heartYRight": 64.0,
      "heartYLeft": 72.0,
      "innerThoraxLeftX": 7.5,
      "innerThoraxRightX": 93.0,
      "thoraxY": 82.0,
      "calculatedCtrPercent": null,
      "interpretation": "TIDAK DAPAT DIEVALUASI - Batas kanan jantung tertutup perselubungan cairan hidropneumotoraks kanan (silhouette sign)."
    },
    "rois": [
      {
        "id": "roi-m15-air-fluid-level",
        "label": "Batas Udara-Cairan Horizontal Tegas (Tanpa Meniscus)",
        "category": "pathology",
        "taxonomyId": "core_cxr_pleura_angles",
        "x": 23.0,
        "y": 62.0,
        "r": 16.0,
        "finding": "Garis batas horizontal lurus sejajar lantai antara udara bebas intrapleura di atas dan cairan pleura di bawah pada foto tegak.",
        "teachingTip": "Perhatikan sudut pertemuan batas cairan horizontal lurus dengan dinding dada lateral: tidak ada lengkung cekung meniscus karena tekanan kavum pleura telah terisi udara bebas."
      },
      {
        "id": "roi-m15-avascular-air",
        "label": "Area Hiperlusen Avaskular Kavum Pleura Kanan",
        "category": "pathology",
        "taxonomyId": "core_cxr_bronchovascular",
        "x": 16.0,
        "y": 41.0,
        "r": 13.0,
        "finding": "Rongga pleura kanan bagian atas-lateral tampak hitam pekat tanpa corakan pembuluh darah paru.",
        "teachingTip": "Perhatikan sudut pertemuan batas cairan horizontal lurus dengan dinding dada lateral: tidak ada lengkung cekung meniscus karena tekanan kavum pleura telah terisi udara bebas."
      },
      {
        "id": "roi-m15-visceral-pleural-line",
        "label": "Visceral Pleural Line & Paru Kanan Kolaps",
        "category": "pathology",
        "taxonomyId": "core_cxr_pleura_angles",
        "x": 33.0,
        "y": 43.0,
        "r": 11.0,
        "finding": "Tepi pleura viseralis membatasi lobus paru kanan yang kolaps ke arah medial/hilus.",
        "teachingTip": "Perhatikan sudut pertemuan batas cairan horizontal lurus dengan dinding dada lateral: tidak ada lengkung cekung meniscus karena tekanan kavum pleura telah terisi udara bebas."
      },
      {
        "id": "roi-m15-basal-fluid",
        "label": "Perselubungan Cairan Homogen Basal Kanan",
        "category": "pathology",
        "taxonomyId": "core_cxr_pleura_angles",
        "x": 24.0,
        "y": 78.0,
        "r": 15.0,
        "finding": "Opasitas homogen cairan menutupi hemidiafragma kanan, sinus kostofrenikus kanan, dan batas kanan jantung.",
        "teachingTip": "Perhatikan sudut pertemuan batas cairan horizontal lurus dengan dinding dada lateral: tidak ada lengkung cekung meniscus karena tekanan kavum pleura telah terisi udara bebas."
      },
      {
        "id": "roi-m15-left-cpa",
        "label": "Sinus Kostofrenikus Kiri Lancip (Pembanding Normal)",
        "category": "anatomy",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 90.0,
        "y": 87.0,
        "r": 7.0,
        "finding": "Sudut kostofrenikus kiri tetap tajam/lancip sebagai pembanding sisi sehat.",
        "teachingTip": "Perhatikan sudut pertemuan batas cairan horizontal lurus dengan dinding dada lateral: tidak ada lengkung cekung meniscus karena tekanan kavum pleura telah terisi udara bebas."
      }
    ],
    "triageDeck": [
      {
        "cardId": "multi-15_ritual_id_req",
        "taxonomyId": "ritual_request_form_6items",
        "label": "Salam, konfirmasi identitas pasien & 6 komponen surat pengantar, serta pasang film sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Ritual pembuka universal (Lapis 1) pada seluruh stasiun radiologi OSCE KKD 3 FKUI sebelum menilai kelayakan teknis."
      },
      {
        "cardId": "multi-15_adeq_pira",
        "taxonomyId": "adeq_cxr_verdict",
        "label": "Menilai kelayakan teknis PIRA (Penetrasi, Inspirasi, Rotasi, Angulasi), skapula PA vs AP, dan simpulan layak baca",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Syarat wajib Tahap 2 Syair Final Foto Toraks FKUI sebelum masuk ke pembacaan 11 struktur anatomi."
      },
      {
        "cardId": "multi-15_core_cxr_heart",
        "taxonomyId": "core_cxr_heart",
        "label": "Evaluasi sistematis Jantung & CTR",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ toraks: Jantung: batas kanan jantung tertutup perselubungan cairan di hemitoraks kanan bawah sehingga nilai CTR tidak dapat dievaluasi akurat; batas kiri jantung tampak sedikit terdorong ke kiri."
      },
      {
        "cardId": "multi-15_core_cxr_aorta",
        "taxonomyId": "core_cxr_aorta",
        "label": "Evaluasi sistematis Aorta",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ toraks: Aorta baik, tidak tampak elongasi, pelebaran, maupun kalsifikasi."
      },
      {
        "cardId": "multi-15_core_cxr_trachea",
        "taxonomyId": "core_cxr_trachea",
        "label": "Evaluasi sistematis Trakea",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ toraks: Trakea tampak sedikit terdorong ringan ke arah kiri (kontralateral)."
      },
      {
        "cardId": "multi-15_core_cxr_mediastinum",
        "taxonomyId": "core_cxr_mediastinum",
        "label": "Evaluasi sistematis Mediastinum Superior",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ toraks: Mediastinum superior tidak melebar, tampak sedikit bergeser ke arah kiri."
      },
      {
        "cardId": "multi-15_cond_1",
        "taxonomyId": "cond_effusion_upper_border",
        "label": "Batas udara-cairan horizontal lurus tegas (straight air-fluid level) TANPA meniscus sign",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Garis horizontal lurus mendatar memisahkan udara pleura di atas dan cairan pleura di bawah (bukan cekung meniscus). (Pembeda patognomonik Hidropneumotoraks terhadap Efusi Pleura murni (yang membentuk cekungan meniscus Ellis-Damoiseau karena tekanan negatif kapiler pleura).)"
      },
      {
        "cardId": "multi-15_cond_2",
        "taxonomyId": "cond_pneumothorax_avascular_lucency",
        "label": "Area hiperlusen avaskular di hemitoraks kanan atas-tengah",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Tampak hitam pekat tanpa corakan vaskular di lateral garis pleura. (Membuktikan adanya udara bebas intrapleura di atas permukaan cairan.)"
      },
      {
        "cardId": "multi-15_cond_3",
        "taxonomyId": "cond_pneumothorax_pleural_line",
        "label": "Garis pleura viseralis (visceral pleural line) & kolaps paru kanan",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Tepi paru kanan yang kolaps tampak jelas terpisah di paramediastinal. (Membedakan hidropneumotoraks dari abses paru raksasa atau bula terinfeksi.)"
      },
      {
        "cardId": "multi-15_cond_4",
        "taxonomyId": "cond_effusion_opacity_angle",
        "label": "Perselubungan radioopak homogen basal kanan yang menutupi sinus kostofrenikus & hemidiafragma kanan",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Sinus kostofrenikus kanan dan kubah diafragma kanan tertutup komponen hidro/cairan. (Menjelaskan komponen cairan (hidro-/piopneumotoraks/hemopneumotoraks).)"
      },
      {
        "cardId": "multi-15_cond_5",
        "taxonomyId": "cond_effusion_mass_effect",
        "label": "Evaluasi pergeseran trakea/mediastinum ke kontralateral (skrining komponen tension)",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Pendorongan ringan-sedang ke arah kiri. (Menilai efek desak ruang gabungan udara + cairan di kavum pleura.)"
      },
      {
        "cardId": "trap_m15_meniscus",
        "taxonomyId": "cond_effusion_upper_border",
        "label": "Melaporkan gambaran Meniscus Sign (garis cekung Ellis-Damoiseau) positif di basal kanan",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Jebakan Klasik OSCE: Hidropneumotoraks TIDAK Membentuk Meniscus Sign!: Meniscus sign hanya muncul jika rongga pleura berisi cairan murni dengan tekanan negatif utuh. Begitu ada udara bebas di kavum pleura (hidropneumotoraks), gravitasi dan tekanan udara meratakan permukaan cairan menjadi garis HORIZONTAL LURUS TEGAS. Kalimat tepat: \"Tampak perselubungan homogen di hemitoraks kanan bawah dengan batas atas mendatar horizontal lurus tegas (air-fluid level) tanpa meniscus sign.\""
      },
      {
        "cardId": "trap_m15_ipsi_pull",
        "taxonomyId": "cond_atelectasis_trachea_pull",
        "label": "Melaporkan penarikan trakea dan jantung ke arah kanan (ipsilateral) akibat kehilangan volume",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Arah Pergeseran Terbalik: Udara + Cairan Pleura MENDORONG ke Kontralateral!: Akumulasi udara dan cairan di kavum pleura kanan meningkatkan tekanan intrapleura sehingga mendorong trakea dan mediastinum ke sisi kiri (kontralateral), bukan menarik ke kanan. Kalimat tepat: \"Trakea dan mediastinum tampak terdorong ringan ke arah kiri (kontralateral).\""
      },
      {
        "cardId": "trap_m15_ctr_calc",
        "taxonomyId": "cond_cardio_ctr_value",
        "label": "Menghitung nilai pasti CTR < 50% dari batas kanan perselubungan",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Batas Kanan Jantung Tertutup Cairan Pleura (Silhouette Sign)!: Batas kanan atrium kanan bersatu dengan opasitas cairan di hemitoraks kanan bawah sehingga titik A pada rumus CTR (A+B)/C tidak dapat ditentukan. Kalimat tepat: \"Ukuran jantung / CTR tidak dapat dievaluasi karena batas kanan jantung tertutup perselubungan cairan pleura kanan.\""
      },
      {
        "cardId": "trap_m15_abd_psoas",
        "taxonomyId": "core_abd_psoas_line",
        "label": "Ketegasan psoas line kanan-kiri dan distribusi udara rektum",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ: Item Ini Milik Foto Polos Abdomen / BNO!: Psoas line dan udara kavum pelvis hanya dievaluasi pada foto polos abdomen/BNO, bukan foto toraks. Kalimat tepat: \"Gunakan 11 item inti Syair Final Foto Toraks.\""
      },
      {
        "cardId": "trap_m15_msk_joint",
        "taxonomyId": "core_msk_joint_space",
        "label": "Penyempitan celah sendi femorotibial asimetris dan osteofit marginal",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ: Item Ini Khusus Foto Sendi / Osteoartritis!: Pada foto toraks, evaluasi tulang cukup mencakup keutuhan klavikula, skapula, kostae, dan vertebra torakal ('kesan intak'). Kalimat tepat: \"Tulang-tulang dinding toraks kesan intak.\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "cond_effusion_upper_border",
        "label": "Batas udara-cairan horizontal lurus tegas (straight air-fluid level) TANPA meniscus sign",
        "expectedValue": "Garis horizontal lurus mendatar memisahkan udara pleura di atas dan cairan pleura di bawah (bukan cekung meniscus).",
        "whyMandatory": "Pembeda patognomonik Hidropneumotoraks terhadap Efusi Pleura murni (yang membentuk cekungan meniscus Ellis-Damoiseau karena tekanan negatif kapiler pleura)."
      },
      {
        "taxonomyId": "cond_pneumothorax_avascular_lucency",
        "label": "Area hiperlusen avaskular di hemitoraks kanan atas-tengah",
        "expectedValue": "Tampak hitam pekat tanpa corakan vaskular di lateral garis pleura.",
        "whyMandatory": "Membuktikan adanya udara bebas intrapleura di atas permukaan cairan."
      },
      {
        "taxonomyId": "cond_pneumothorax_pleural_line",
        "label": "Garis pleura viseralis (visceral pleural line) & kolaps paru kanan",
        "expectedValue": "Tepi paru kanan yang kolaps tampak jelas terpisah di paramediastinal.",
        "whyMandatory": "Membedakan hidropneumotoraks dari abses paru raksasa atau bula terinfeksi."
      },
      {
        "taxonomyId": "cond_effusion_opacity_angle",
        "label": "Perselubungan radioopak homogen basal kanan yang menutupi sinus kostofrenikus & hemidiafragma kanan",
        "expectedValue": "Sinus kostofrenikus kanan dan kubah diafragma kanan tertutup komponen hidro/cairan.",
        "whyMandatory": "Menjelaskan komponen cairan (hidro-/piopneumotoraks/hemopneumotoraks)."
      },
      {
        "taxonomyId": "cond_effusion_mass_effect",
        "label": "Evaluasi pergeseran trakea/mediastinum ke kontralateral (skrining komponen tension)",
        "expectedValue": "Pendorongan ringan-sedang ke arah kiri.",
        "whyMandatory": "Menilai efek desak ruang gabungan udara + cairan di kavum pleura."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Hidropneumotoraks Dextra",
      "fkuiImpression": "Gambaran area hiperlusen avaskular disertai kolaps paru kanan dan perselubungan homogen basal kanan dengan batas udara-cairan horizontal tegas di hemitoraks kanan, sesuai dengan Hidropneumotoraks Dextra.",
      "differentialDiagnoses": [
        "Piopneumotoraks dextra (mengingat riwayat batuk kronik/suspek fistel bronkopleural TB)",
        "Hemopneumotoraks dextra (bila terdapat riwayat trauma/ruptur adhesi vaskular)",
        "Abses paru kanan kavitas raksasa dengan air-fluid level (disingkirkan oleh adanya visceral pleural line dan kolaps paru di luar kavitas)"
      ],
      "technicalLimitationNote": "Secara teknis foto diambil pada proyeksi PA tegak dan layak baca untuk evaluasi patologi pleura-parenkim, namun ukuran jantung tidak dinilai dengan CTR karena batas kanan jantung tertutup perselubungan cairan.",
      "immediateAction": "Pemasangan Water-Sealed Drainage (WSD) / chest tube torakostomi pada hemitoraks kanan serta oksigenasi dan pemantauan tanda tension.",
      "fullOralScript": "Selamat pagi Dok, perkenalkan saya dokter jaga, izin membaca foto rontgen atas nama Tn. Hendra Wijaya, 42 tahun, dengan klinis sesak napas mendadak pasca batuk keras. Surat pengantar 6 komponen telah lengkap. Ini adalah foto polos toraks proyeksi PA posisi tegak, dipasang sesuai orientasi anatomis. Penetrasi cukup, inspirasi sisi sehat cukup mencapai iga posterior 9-10, rotasi simetris, angulasi klavikula di VTh 3; secara teknis foto layak baca. Pada pembacaan sistematis: batas kanan jantung tertutup perselubungan sehingga CTR tidak dapat dinilai, namun batas kiri jantung dan trakea tampak terdorong ringan ke arah kiri; aorta baik; mediastinum tidak melebar. Pada hemitoraks kanan tampak area hiperlusen avaskular luas di bagian atas-lateral dengan garis pleura viseralis tegas dan paru kanan kolaps ke medial, disertai perselubungan radioopak homogen di bagian bawah yang menutupi hemidiafragma serta sinus kostofrenikus kanan dengan batas atas mendatar horizontal lurus tegas tanpa meniscus sign. Paru kiri bersih, hemidiafragma kiri licin, sinus kostofrenikus kiri lancip. Tulang dinding toraks kesan intak, jaringan lunak baik tanpa emfisema subkutis. Kesan: Hidropneumotoraks dextra, DD/ piopneumotoraks ec. fistel bronkopleural TB. Disarankan pemasangan WSD kanan. Terima kasih Dok.",
      "vivaQuestions": [
        {
          "question": "Mengapa batas atas cairan pada hidropneumotoraks berbentuk garis lurus mendatar, sedangkan pada efusi pleura murni melengkung cekung (meniscus sign)?",
          "expectedAnswer": "Pada efusi pleura murni, tekanan negatif intrapleura dan gaya kapilaritas menarik cairan tipis lebih tinggi di sepanjang tepi pleura lateral sehingga proyeksi sinar-X menghasilkan garis cekung meniscus. Ketika udara masuk ke rongga pleura (hidropneumotoraks), tekanan negatif hilang dan terbentuk antarmuka bebas udara-cairan yang mengikuti gravitasi menjadi garis horizontal datar."
        },
        {
          "question": "Apa syarat posisi pemotretan agar air-fluid level pada hidropneumotoraks dapat terlihat jelas?",
          "expectedAnswer": "Sinar-X harus diarahkan secara horizontal sejajar gravitasi bumi, yakni pada posisi berdiri/tegak (PA Erect), duduk (AP Semi-erect/Sitting), atau miring (Lateral Decubitus). Pada posisi telentang (AP Supine), cairan menggenang di posterior dan udara di anterior sehingga garis air-fluid level horizontal tidak terbentuk."
        }
      ]
    }
  },
  {
    "id": "multi-16",
    "number": 16,
    "title": "Tuberkulosis (TB) Milier",
    "blindTitle": "Kasus #16: Foto Polos Toraks - Demam Lama 1 Bulan & Keringat Malam",
    "subtitle": "Sesuai Kasus Diskusi Kelas Reguler FKUI #1: Bercak Mikronoduler 1-3 mm Difus Merata ('Snowstorm') vs Vaskuler Ortograd",
    "organCategory": "toraks",
    "modality": "Foto Polos Toraks",
    "projection": "PA Erect (Posisi Berdiri/Tegak)",
    "isEnrichment": false,
    "isEmergency": false,
    "difficulty": "sulit",
    "fkuiReferenceMatch": "Rujukan Kasus Proyektor Kelas FKUI-REF-3 (Notes hlm. 1): TB Milier Halus vs Pembuluh Darah Ortograd pada Imunokompromais",
    "image": {
      "localPath": "assets/cases/multi-16-miliary-tb.jpg",
      "filename": "multi-16-miliary-tb.jpg",
      "width": 876,
      "height": 792,
      "markerText": "Penanda orientasi digital lateral (dipasang sesuai konvensi PA: arkus aorta & apeks jantung di sisi kiri pasien).",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:Chest radiograph of miliary tuberculosis 1.jpg",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Chest_radiograph_of_miliary_tuberculosis_1.jpg",
        "author": "Benjamín Herreros, Isabel Plaza, Rebeca García, Marta Chichón, Carmen Guerrero, Emilio Pintor (Pathogens 2018, 7(3), 72)",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    },
    "vignette": {
      "patientName": "Tn. Rian Saputra",
      "age": 37,
      "sex": "Laki-laki",
      "dob": "22-08-1989",
      "mrn": "RM-03-771904",
      "examDate": "06-12-2026",
      "addressPhone": "Jl. Salemba Tengah No. 15, Jakarta Pusat / 0812-7745-8890",
      "referringDoctor": "dr. Nabila, Sp.PD-KPTI (0811-9022-3344)",
      "chiefComplaint": "Demam hilang timbul sejak 1 bulan, penurunan berat badan 8 kg, keringat malam, dan sesak napas ringan.",
      "historyBrief": "Pasien laki-laki 37 tahun dengan riwayat imunokompromais (HIV dalam evaluasi ARV) datang dengan demam subfebris berkepanjangan, lemas, batuk kering, dan nafsu makan turun.",
      "physicalExam": "Konjungtiva anemis ringan, limfadenopati servikal multipel kecil kenyal, auskultasi paru vesikuler kasar dengan ronki halus minimal bilateral, hepatosplenomegali ringan.",
      "vitals": {
        "bp": "110/70 mmHg",
        "hr": "102 x/menit",
        "rr": "24 x/menit",
        "temp": "38,3 C",
        "spo2": "95% udara ruang"
      },
      "clinicalIndication": "Evaluasi radiologis atas keluhan: Demam hilang timbul sejak 1 bulan, penurunan berat badan 8 kg, keringat malam, dan sesak napas ringan.",
      "requestedExamPosition": "Foto Polos Toraks - Proyeksi PA Erect (Posisi Berdiri/Tegak)",
      "doorPrompt": "Pasien laki-laki 37 tahun dengan imunokompromais datang dengan demam 1 bulan dan berat badan turun. Lakukan pembacaan sistematis foto toraks, bedakan pola lesi parenkim dari pembuluh darah normal, serta sampaikan kesan dan DDx!"
    },
    "adequacy": {
      "framework": "PIRA / PRIMA",
      "isAdequate": true,
      "ctrValid": true,
      "ctrInvalidReason": "",
      "projection": "PA Erect (Posisi Berdiri/Tegak)",
      "position": "Berdiri / Tegak (Erect)",
      "markerAndFov": "Kedua apeks paru hingga kedua hemidiafragma tercakup jelas (ujung paling lateral bawah sinus kiri tepat di tepi film).",
      "penetration": "Cukup; korpus vertebra torakal atas jelas dan vertebra belakang jantung samar terlihat.",
      "inspiration": "Cukup; kubah hemidiafragma kanan berada setinggi iga posterior ke-9.",
      "rotation": "Simetris; jarak ujung medial klavikula kanan dan kiri ke prosesus spinosus relatif seimbang.",
      "magnification": "CTR valid pada PA erect.",
      "angulation": "Normal; klavikula memotong setinggi korpus VTh 3-4.",
      "verdict": "Layak baca",
      "oralScript": "Secara teknis memenuhi kriteria PIRA pada proyeksi PA tegak sehingga foto layak baca."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_cxr_heart",
        "label": "Jantung & CTR",
        "abcdefTag": "C - Cardiac",
        "status": "abnormal",
        "findingText": "Siluet jantung tampak sedikit melebar ringan-sedang (CTR +/- 58%) dengan apeks mengarah ke laterokaudal kiri.",
        "verbalScript": "Jantung tampak sedikit membesar dengan nilai CTR di atas 50% (sekitar 58%), apeks jantung di atas diafragma kiri."
      },
      {
        "taxonomyId": "core_cxr_aorta",
        "label": "Aorta",
        "abcdefTag": "C - Great Vessels",
        "status": "abnormal",
        "findingText": "Knob aorta tampak menonjol (elongatio aortae) disertai garis kalsifikasi tipis melengkung pada dinding arkus aorta.",
        "verbalScript": "Aorta tampak menonjol (elongasi aorta) disertai gambaran kalsifikasi tipis pada dinding arkus aorta."
      },
      {
        "taxonomyId": "core_cxr_trachea",
        "label": "Trakea",
        "abcdefTag": "A - Airway",
        "status": "normal",
        "findingText": "Trakea berada relatif di garis tengah, tidak tampak deviasi maupun penyempitan.",
        "verbalScript": "Trakea berada relatif di tengah, tidak tampak pendorongan maupun penarikan."
      },
      {
        "taxonomyId": "core_cxr_mediastinum",
        "label": "Mediastinum Superior",
        "abcdefTag": "C - Mediastinum",
        "status": "normal",
        "findingText": "Mediastinum superior tidak tampak pelebaran massa patologis.",
        "verbalScript": "Mediastinum superior tidak melebar."
      },
      {
        "taxonomyId": "core_cxr_hila",
        "label": "Kedua Hilus",
        "abcdefTag": "B/C - Hila",
        "status": "normal",
        "findingText": "Hilus kanan dan kiri tampak sedikit ramai vaskular namun tidak tampak massa lobulated besar.",
        "verbalScript": "Kedua hilus kanan dan kiri tidak tampak massa/limfadenopati besar, posisi normal."
      },
      {
        "taxonomyId": "core_cxr_bronchovascular",
        "label": "Corakan Bronkovaskular",
        "abcdefTag": "B - Vessels",
        "status": "abnormal",
        "findingText": "Corakan vaskular tersamarkan oleh bayangan titik-titik mikronoduler interstisial difus; di perihiler masih dapat dikenali potongan pembuluh darah ortograd yang lebih putih padat.",
        "verbalScript": "Corakan bronkovaskular sebagian tertutup oleh pola infiltrat interstisial mikronoduler difus."
      },
      {
        "taxonomyId": "core_cxr_parenchyma",
        "label": "Parenkim Paru Kanan & Kiri",
        "abcdefTag": "B - Breathing / Lungs",
        "status": "abnormal",
        "findingText": "Tampak bercak granuler / mikronoduler diskret berukuran seragam 1-3 mm ('millet-seed / snowstorm appearance') di jaringan interstisial yang tersebar DIFUS dan MERATA secara simetris dari zona apeks, tengah, hingga basal kedua lapang paru kanan dan kiri (mencapai 1/3 perifer paru); tidak tampak kavitas besar maupun konsolidasi lobaris.",
        "verbalScript": "Pada parenkim kedua paru kanan dan kiri dari apeks, zona tengah, hingga basal, tampak bercak titik-titik halus mikronoduler interstisial berukuran seragam 1-3 mm yang tersebar difus merata hingga ke tepi perifer ('snowstorm appearance'), tanpa kavitas maupun konsolidasi lobaris."
      },
      {
        "taxonomyId": "core_cxr_diaphragm",
        "label": "Kedua Hemidiafragma",
        "abcdefTag": "D - Diaphragm",
        "status": "normal",
        "findingText": "Kedua kubah hemidiafragma melengkung licin, kanan lebih tinggi dari kiri.",
        "verbalScript": "Kedua hemidiafragma kanan dan kiri melengkung licin normal, kanan lebih tinggi dari kiri."
      },
      {
        "taxonomyId": "core_cxr_pleura_angles",
        "label": "Pleura & Sinus Kostofrenikus",
        "abcdefTag": "B/D - Pleura & Angles",
        "status": "normal",
        "findingText": "Sinus kostofrenikus kanan lancip dan kiri bebas efusi besar; tidak tampak pneumotoraks.",
        "verbalScript": "Kedua sinus kostofrenikus kanan dan kiri tajam/lancip, tidak tampak efusi pleura maupun pneumotoraks."
      },
      {
        "taxonomyId": "core_cxr_bones",
        "label": "Tulang Dinding Toraks",
        "abcdefTag": "E - Bones",
        "status": "normal",
        "findingText": "Klavikula, skapula, kostae, dan vertebra torakal kesan intak.",
        "verbalScript": "Tulang-tulang dinding toraks yang tervisualisasi kesan intak."
      },
      {
        "taxonomyId": "core_cxr_soft_tissue_devices",
        "label": "Jaringan Lunak & Alat Medis",
        "abcdefTag": "F - Soft Tissue & Devices",
        "status": "normal",
        "findingText": "Jaringan lunak dinding dada baik, tidak tampak emfisema subkutis maupun alat medis.",
        "verbalScript": "Jaringan lunak dinding toraks dalam batas normal, tidak tampak alat medis terpasang."
      }
    ],
    "ctrMeasurement": {
      "evaluable": true,
      "invalidReason": "",
      "midlineX": 49.0,
      "rightHeartX": 36.0,
      "leftHeartX": 88.0,
      "heartYRight": 70.0,
      "heartYLeft": 76.0,
      "innerThoraxLeftX": 8.0,
      "innerThoraxRightX": 94.0,
      "thoraxY": 83.0,
      "calculatedCtrPercent": 60.5,
      "interpretation": "Kardiomegali (CTR ~60,5% > 50% pada proyeksi PA tegak) disertai kalsifikasi arkus aorta."
    },
    "rois": [
      {
        "id": "roi-m16-right-miliary",
        "label": "Bercak Mikronoduler 1-3 mm Difus Paru Kanan ('Snowstorm')",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 27.0,
        "y": 42.0,
        "r": 16.0,
        "finding": "Ratusan titik mikronoduler diskret ukuran seragam 1-3 mm memenuhi interstisial paru kanan dari apeks hingga perifer.",
        "teachingTip": "Gunakan tombol Zoom 200% atau mode Invert pada PACS Viewer untuk membedakan bintik halus milier 1-3 mm di perifer dari pembuluh darah ortograd yang tajam di dekat hilus."
      },
      {
        "id": "roi-m16-left-miliary",
        "label": "Bercak Mikronoduler 1-3 mm Difus Paru Kiri",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 75.0,
        "y": 46.0,
        "r": 15.0,
        "finding": "Distribusi mikronodul simetris merata pada seluruh zona paru kiri.",
        "teachingTip": "Gunakan tombol Zoom 200% atau mode Invert pada PACS Viewer untuk membedakan bintik halus milier 1-3 mm di perifer dari pembuluh darah ortograd yang tajam di dekat hilus."
      },
      {
        "id": "roi-m16-basal-right",
        "label": "Penyebaran Mikronodul hingga Basal & Perifer Kanan",
        "category": "pathology",
        "taxonomyId": "core_cxr_parenchyma",
        "x": 23.0,
        "y": 68.0,
        "r": 12.0,
        "finding": "Mikronodul tetap tampak sampai zona bawah dan 1/3 perifer (membedakan dari vaskuler ortograd sentral).",
        "teachingTip": "Gunakan tombol Zoom 200% atau mode Invert pada PACS Viewer untuk membedakan bintik halus milier 1-3 mm di perifer dari pembuluh darah ortograd yang tajam di dekat hilus."
      },
      {
        "id": "roi-m16-aortic-knob",
        "label": "Elongasi & Kalsifikasi Tipis Knob Aorta",
        "category": "pathology",
        "taxonomyId": "core_cxr_aorta",
        "x": 62.0,
        "y": 33.0,
        "r": 8.0,
        "finding": "Knob aorta menonjol disertai garis kalsifikasi kurvilinier tipis pada dindingnya.",
        "teachingTip": "Gunakan tombol Zoom 200% atau mode Invert pada PACS Viewer untuk membedakan bintik halus milier 1-3 mm di perifer dari pembuluh darah ortograd yang tajam di dekat hilus."
      },
      {
        "id": "roi-m16-perihilar-vessels",
        "label": "Area Perihiler (Lokasi Pembanding Vaskuler Ortograd)",
        "category": "trap",
        "taxonomyId": "core_cxr_hila",
        "x": 36.0,
        "y": 55.0,
        "r": 8.0,
        "finding": "Di zona perihiler sentral, pembuluh darah potongan melintang tampak bulat lebih putih tegas dekat cabang vaskular.",
        "teachingTip": "Gunakan tombol Zoom 200% atau mode Invert pada PACS Viewer untuk membedakan bintik halus milier 1-3 mm di perifer dari pembuluh darah ortograd yang tajam di dekat hilus."
      }
    ],
    "triageDeck": [
      {
        "cardId": "multi-16_ritual_id_req",
        "taxonomyId": "ritual_request_form_6items",
        "label": "Salam, konfirmasi identitas pasien & 6 komponen surat pengantar, serta pasang film sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Ritual pembuka universal (Lapis 1) pada seluruh stasiun radiologi OSCE KKD 3 FKUI sebelum menilai kelayakan teknis."
      },
      {
        "cardId": "multi-16_adeq_pira",
        "taxonomyId": "adeq_cxr_verdict",
        "label": "Menilai kelayakan teknis PIRA (Penetrasi, Inspirasi, Rotasi, Angulasi), skapula PA vs AP, dan simpulan layak baca",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Syarat wajib Tahap 2 Syair Final Foto Toraks FKUI sebelum masuk ke pembacaan 11 struktur anatomi."
      },
      {
        "cardId": "multi-16_core_cxr_heart",
        "taxonomyId": "core_cxr_heart",
        "label": "Evaluasi sistematis Jantung & CTR",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ toraks: Jantung tampak sedikit membesar dengan nilai CTR di atas 50% (sekitar 58%), apeks jantung di atas diafragma kiri."
      },
      {
        "cardId": "multi-16_core_cxr_aorta",
        "taxonomyId": "core_cxr_aorta",
        "label": "Evaluasi sistematis Aorta",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ toraks: Aorta tampak menonjol (elongasi aorta) disertai gambaran kalsifikasi tipis pada dinding arkus aorta."
      },
      {
        "cardId": "multi-16_core_cxr_trachea",
        "taxonomyId": "core_cxr_trachea",
        "label": "Evaluasi sistematis Trakea",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ toraks: Trakea berada relatif di tengah, tidak tampak pendorongan maupun penarikan."
      },
      {
        "cardId": "multi-16_core_cxr_mediastinum",
        "taxonomyId": "core_cxr_mediastinum",
        "label": "Evaluasi sistematis Mediastinum Superior",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ toraks: Mediastinum superior tidak melebar."
      },
      {
        "cardId": "multi-16_cond_1",
        "taxonomyId": "cond_miliary_pattern",
        "label": "Morfologi bercak mikronoduler/granuler halus ukuran seragam 1-3 mm di interstisial ('snowstorm appearance')",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Titik-titik mikronodul diskret 1-3 mm di ruang interstisial paru. (Ciri khas penyebaran hematogen Mycobacterium tuberculosis ke kapiler interstisial paru.)"
      },
      {
        "cardId": "multi-16_cond_2",
        "taxonomyId": "cond_miliary_distribution",
        "label": "Distribusi simetris difus merata dari apeks hingga basal kedua paru (termasuk 1/3 perifer)",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Bilateral difus merata di seluruh zona atas, tengah, dan bawah. (Membedakan TB milier hematogen dari reaktivasi TB post-primer (dominan apeks) dan bronkopneumonia (dominan parakardial/basal inhomogen).)"
      },
      {
        "cardId": "multi-16_cond_3",
        "taxonomyId": "cond_miliary_vs_orthograde_vessel",
        "label": "Pembedaan mikronodul milier dari vaskuler ortograd (Pearl Diskusi Reguler FKUI!)",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Mikronodul milier lebih samar dan tetap tampak di 1/3 perifer/apeks di luar jalur vaskular, sedangkan vaskuler ortograd tampak bulat sangat putih berbatas tegas di perihiler dekat cabang pembuluh darah. (Poin kunci yang ditekankan dosen pada catatan kelas reguler FKUI Kasus #1!)"
      },
      {
        "cardId": "multi-16_cond_4",
        "taxonomyId": "cond_cardio_aorta_config",
        "label": "Evaluasi ukuran jantung (CTR) & kalsifikasi/elongasi arkus aorta",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Kardiomegali ringan (CTR >50%) dan kalsifikasi tipis dinding arkus aorta (cegah satisfaction of search!). (Mahasiswa tidak boleh hanya fokus pada paru lalu melewatkan konfigurasi jantung dan arkus aorta.)"
      },
      {
        "cardId": "trap_m16_orthograde",
        "taxonomyId": "cond_miliary_vs_orthograde_vessel",
        "label": "Menyatakan titik-titik di tepi 1/3 perifer dan apeks paru hanyalah potongan vaskuler ortograd normal",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Jebakan Kelas Reguler FKUI: Vaskuler Ortograd Tidak Menyebar Sampai 1/3 Perifer!: Pembuluh darah ortograd (end-on vessels) hanya tampak bulat padat di zona sentral/perihiler bersebelahan dengan bronkus pasangannya. Titik-titik 1-3 mm yang memenuhi seluruh zona hingga apeks dan 1/3 perifer adalah mikronodul interstisial TB Milier. Kalimat tepat: \"Tampak bercak mikronoduler interstisial halus 1-3 mm tersebar difus merata dari apeks hingga basal dan perifer kedua paru, sesuai gambaran TB Milier.\""
      },
      {
        "cardId": "trap_m16_lobar_airbronch",
        "taxonomyId": "cond_consolidation_air_bronchogram",
        "label": "Melaporkan perselubungan homogen satu lobus berbatas fisura dengan air bronchogram positif",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Pola Lesi: TB Milier Adalah Pola Interstisial Mikronoduler, Bukan Konsolidasi Alveolar Lobaris!: Konsolidasi lobaris + air bronchogram adalah ciri Pneumonia Lobaris, bukan TB Milier. Kalimat tepat: \"Pola lesi berupa infiltrat interstisial mikronoduler 1-3 mm difus bilateral.\""
      },
      {
        "cardId": "trap_m16_cavity_afl",
        "taxonomyId": "cond_cavity_afl",
        "label": "Melaporkan ketebalan dinding kavitas dan air-fluid level intrakavitas",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Sub-Item Fiktif: Tidak Tampak Kavitas pada Foto Ini!: Jangan menguraikan sub-item kavitas bila tidak tampak cincin kavitas pada parenkim paru. Kalimat tepat: \"Tidak tampak lesi kavitas pada kedua lapang paru.\""
      },
      {
        "cardId": "trap_m16_bno_stone",
        "taxonomyId": "cond_stone_vertebral_level",
        "label": "Lokasi bayangan batu radioopak paravertebral setinggi korpus VL 1-3",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Organ: Evaluasi Batu VL 1-3 Adalah Item Foto BNO Urologi!: Sesuaikan daftar item dengan modalitas Foto Polos Toraks. Kalimat tepat: \"Evaluasi 11 item inti Foto Toraks.\""
      },
      {
        "cardId": "trap_m16_msk_alignment",
        "taxonomyId": "cond_fx_displacement_angulation",
        "label": "Arah angulasi dorsal fragmen distal terhadap fragmen proksimal (dinner-fork)",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Organ: Item Ini Khusus Fraktur Pergelangan Tangan (Colles)!: Tidak relevan pada pembacaan foto toraks. Kalimat tepat: \"Tulang-tulang dinding toraks kesan intak.\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "cond_miliary_pattern",
        "label": "Morfologi bercak mikronoduler/granuler halus ukuran seragam 1-3 mm di interstisial ('snowstorm appearance')",
        "expectedValue": "Titik-titik mikronodul diskret 1-3 mm di ruang interstisial paru.",
        "whyMandatory": "Ciri khas penyebaran hematogen Mycobacterium tuberculosis ke kapiler interstisial paru."
      },
      {
        "taxonomyId": "cond_miliary_distribution",
        "label": "Distribusi simetris difus merata dari apeks hingga basal kedua paru (termasuk 1/3 perifer)",
        "expectedValue": "Bilateral difus merata di seluruh zona atas, tengah, dan bawah.",
        "whyMandatory": "Membedakan TB milier hematogen dari reaktivasi TB post-primer (dominan apeks) dan bronkopneumonia (dominan parakardial/basal inhomogen)."
      },
      {
        "taxonomyId": "cond_miliary_vs_orthograde_vessel",
        "label": "Pembedaan mikronodul milier dari vaskuler ortograd (Pearl Diskusi Reguler FKUI!)",
        "expectedValue": "Mikronodul milier lebih samar dan tetap tampak di 1/3 perifer/apeks di luar jalur vaskular, sedangkan vaskuler ortograd tampak bulat sangat putih berbatas tegas di perihiler dekat cabang pembuluh darah.",
        "whyMandatory": "Poin kunci yang ditekankan dosen pada catatan kelas reguler FKUI Kasus #1!"
      },
      {
        "taxonomyId": "cond_cardio_aorta_config",
        "label": "Evaluasi ukuran jantung (CTR) & kalsifikasi/elongasi arkus aorta",
        "expectedValue": "Kardiomegali ringan (CTR >50%) dan kalsifikasi tipis dinding arkus aorta (cegah satisfaction of search!).",
        "whyMandatory": "Mahasiswa tidak boleh hanya fokus pada paru lalu melewatkan konfigurasi jantung dan arkus aorta."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Tuberkulosis (TB) Paru Milier disertai Kardiomegali Ringan & Elongasi/Kalsifikasi Arkus Aorta",
      "fkuiImpression": "Gambaran bercak mikronoduler interstisial halus (1-3 mm) tersebar difus merata pada seluruh lapang kedua paru, mengarah ke Tuberkulosis Paru Milier, disertai kardiomegali ringan dan kalsifikasi arkus aorta.",
      "differentialDiagnoses": [
        "Metastasis paru tipe milier (mis. karsinoma tiroid, ginjal, atau koriokarsinoma)",
        "Pneumokoniosis (silikosis / antrakosis) atau infeksi jamur diseminata (histoplasmosis)",
        "Pneumonitis hipersensitivitas / sarkoidosis milier"
      ],
      "technicalLimitationNote": "Secara teknis memenuhi kriteria PIRA pada proyeksi PA tegak sehingga foto layak baca.",
      "immediateAction": "Isolasi airborne, pemeriksaan cepat molekuler (TCM) sputum / evaluasi TB ekstraparu (termasuk skrining meningitis TB), dan inisiasi OAT segera.",
      "fullOralScript": "Selamat pagi Dok, perkenalkan saya dokter jaga, izin melakukan pembacaan foto rontgen atas nama Tn. Rian Saputra, 37 tahun, dengan klinis demam kronik 1 bulan, penurunan berat badan, dan imunokompromais. Surat pengantar 6 komponen sesuai. Ini adalah foto polos toraks proyeksi PA tegak, skapula berada di luar lapang paru, penetrasi cukup, inspirasi cukup setinggi iga posterior ke-9, rotasi simetris, angulasi klavikula di VTh 3-4; foto layak baca. Pada pembacaan sistematis: jantung tampak sedikit membesar dengan CTR di atas 50%; aorta tampak elongasi disertai kalsifikasi tipis pada knob aorta; trakea di tengah; mediastinum superior tidak melebar; kedua hilus tidak tampak massa besar. Pada parenkim kedua paru kanan dan kiri dari apeks, zona tengah, hingga basal dan tepi 1/3 perifer, tampak bercak titik-titik halus mikronoduler interstisial berukuran seragam 1-3 mm tersebar difus merata ('snowstorm appearance'), berbeda dari vaskuler ortograd yang hanya berada di sentral; tidak tampak kavitas. Kedua hemidiafragma licin, kedua sinus kostofrenikus lancip, tulang dinding dada kesan intak, jaringan lunak baik. Kesan: Gambaran infiltrat mikronoduler difus bilateral seluruh lapang paru mengarah ke Tuberkulosis Paru Milier, disertai kardiomegali ringan dan elongasi/kalsifikasi aorta. DD/ metastasis paru tipe milier atau infeksi jamur diseminata. Terima kasih Dok.",
      "vivaQuestions": [
        {
          "question": "Bagaimana cara membedakan bercak mikronodul TB milier dengan potongan melintang pembuluh darah paru normal (vaskuler ortograd) pada foto toraks?",
          "expectedAnswer": "Vaskuler ortograd tampak sebagai titik bulat yang sangat putih (radioopak padat), berbatas tajam, hanya terletak di area perihiler/sentral, dan selalu berdekatan dengan cabang pembuluh darah longitudinal seukuran atau bronkus pasangannya (end-on bronchus). Sebaliknya, mikronodul TB milier tampak lebih samar di jaringan interstisial dengan ukuran seragam 1-3 mm dan menyebar merata hingga ke apeks serta 1/3 perifer paru tempat pembuluh darah besar sudah tidak ada."
        },
        {
          "question": "Mengapa TB milier lebih sering ditemukan pada pasien HIV/AIDS, balita, atau lansia, dan komplikasi ekstraparu apa yang wajib diwaspadai?",
          "expectedAnswer": "Karena kegagalan imunitas seluler limfosit T menahan basil TB di kompleks primer/kelenjar getah bening sehingga terjadi diseminasi hematogen masif. Komplikasi ekstraparu paling berbahaya yang wajib diskrining adalah Meningitis TB dan perikarditis/insufisiensi adrenal TB."
        }
      ]
    }
  },
  {
    "id": "multi-17",
    "number": 17,
    "title": "Pneumoperitoneum ec. Suspek Perforasi Organ Berongga",
    "blindTitle": "Kasus #17: Foto Polos Torakoabdominal - Nyeri Ulu Hati Hebat Mendadak",
    "subtitle": "Kegawatdaruratan Bedah Lintas-Organ (Jembatan Toraks Tegak & Akut Abdomen): Crescent Sign Udara Bebas Subdiafragma Kanan",
    "organCategory": "abdomen",
    "modality": "Foto Toraks Tegak / Abdomen Atas Erect",
    "projection": "PA / AP Erect (Tegak Mencakup Kedua Kubah Diafragma)",
    "isEnrichment": true,
    "isEmergency": true,
    "difficulty": "sedang",
    "fkuiReferenceMatch": "Pengayaan Lintas-Organ & Cek Terakhir Bawah Diafragma FKUI (hlm. 45): Crescent Sign Pneumoperitoneum Posisi Tegak",
    "image": {
      "localPath": "assets/cases/multi-17-pneumoperitoneum.jpg",
      "filename": "multi-17-pneumoperitoneum.jpg",
      "width": 1400,
      "height": 1159,
      "markerText": "L (Tampak jelas di sudut kanan atas film - orientasi anatomis benar).",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:Pneumoperitoneum chest X-ray.jpg",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pneumoperitoneum_chest_X-ray.jpg",
        "author": "Bill Rhodes",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
      }
    },
    "vignette": {
      "patientName": "Tn. Suryadi",
      "age": 54,
      "sex": "Laki-laki",
      "dob": "09-11-1972",
      "mrn": "RM-03-652019",
      "examDate": "06-12-2026",
      "addressPhone": "Jl. Matraman Dalam No. 41, Jakarta Timur / 0815-8823-1092",
      "referringDoctor": "dr. Ardiansyah, Sp.B-KBD (0812-3311-4455)",
      "chiefComplaint": "Nyeri seluruh perut mendadak seperti ditusuk sejak 5 jam lalu.",
      "historyBrief": "Pasien memiliki riwayat nyeri ulu hati kronik dan konsumsi rutin obat pereda nyeri lutut (NSAID) beli bebas selama 3 tahun. Lima jam lalu muncul nyeri epigastrium hebat mendadak yang menyebar ke seluruh perut.",
      "physicalExam": "Pasien tampak kesakitan, berbaring diam menekuk lutut; abdomen tegang seperti papan (defans muskular + / board-like rigidity di seluruh kuadran), nyeri tekan dan nyeri lepas (+), pekak hati menghilang pada perkusi, bising usus menurun.",
      "vitals": {
        "bp": "96/64 mmHg",
        "hr": "118 x/menit",
        "rr": "26 x/menit",
        "temp": "38,1 C",
        "spo2": "96% udara ruang"
      },
      "clinicalIndication": "Evaluasi radiologis atas keluhan: Nyeri seluruh perut mendadak seperti ditusuk sejak 5 jam lalu.",
      "requestedExamPosition": "Foto Toraks Tegak / Abdomen Atas Erect - Proyeksi PA / AP Erect (Tegak Mencakup Kedua Kubah Diafragma)",
      "doorPrompt": "Pasien laki-laki 54 tahun pengguna NSAID kronik datang ke IGD dengan nyeri perut hebat mendadak dan defans muskular (+). Lakukan pembacaan sistematis foto rontgen tegak ini, tentukan temuan kegawatdaruratannya, dan sampaikan kesan serta tindakan awal!"
    },
    "adequacy": {
      "framework": "Foto Polos Abdomen Akut (Evaluasi Posisi)",
      "isAdequate": true,
      "ctrValid": false,
      "ctrInvalidReason": "Fokus pemotretan berpusat pada torakoabdominal tegak (kubah diafragma) dengan apeks paru terpotong di atas dan pasien akut kesakitan.",
      "projection": "PA / AP Erect (Tegak Mencakup Kedua Kubah Diafragma)",
      "position": "Foto polos torakoabdominal posisi tegak (erect) - sinar horizontal sejajar gravitasi wajib agar udara bebas intraperitoneal naik berkumpul tepat di bawah kubah diafragma.",
      "markerAndFov": "Marker L tampak jelas di kiri atas pasien (kanan pemeriksa). Kedua kubah hemidiafragma dan abdomen bagian atas tervisualisasi jelas (pelvis bawah tidak masuk dalam 1 film ini; idealnya bagian dari seri Abdomen Akut 3 Posisi / Toraks Tegak).",
      "penetration": "Cukup untuk membedakan densitas parenkim hepar, kubah otot diafragma tipis, dan lusensi udara subdiafragma.",
      "inspiration": "Cakupan kubah diafragma (akut abdomen) hingga simfisis pubis (BNO urologi) sesuai indikasi.",
      "rotation": "Sedikit miring antalgik akibat nyeri hebat peritonitis, namun kubah diafragma kanan teridentifikasi sangat jelas.",
      "magnification": "Evaluasi air-fluid level dan udara bebas subdiafragma bergantung pada posisi tegak/LLD vs supine.",
      "angulation": "Berkas sinar horizontal sejajar gravitasi pada posisi Erect/LLD; vertikal pada AP Supine.",
      "verdict": "Layak baca sesuai posisi pemeriksaan",
      "oralScript": "Foto polos torakoabdominal posisi tegak dengan marker L sesuai; kubah hemidiafragma tercakup jelas sehingga layak baca untuk evaluasi udara bebas subdiafragma."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_abd_free_air",
        "label": "Udara Bebas Ekstraluminer / Subdiafragma",
        "abcdefTag": "A - Extraluminal Free Air",
        "status": "abnormal",
        "findingText": "Tampak bayangan radiolusen tegas berbentuk bulan sabit (crescent sign) tepat di bawah lengkung kubah hemidiafragma kanan, memisahkan otot hemidiafragma kanan yang tipis dari permukaan superior bayangan hepar di bawahnya.",
        "verbalScript": "Pada area subdiafragma kanan, tampak bayangan radiolusen berbentuk bulan sabit (crescent sign) tepat di antara kubah hemidiafragma kanan dan permukaan atas hepar, sesuai gambaran udara bebas intraperitoneal (pneumoperitoneum)."
      },
      {
        "taxonomyId": "core_cxr_diaphragm",
        "label": "Kedua Hemidiafragma & Basal Toraks",
        "abcdefTag": "D - Diaphragm",
        "status": "abnormal",
        "findingText": "Garis tipis otot hemidiafragma kanan tampak terangkat dan sangat tegas karena dibatasi udara paru di atas dan udara bebas peritoneum di bawah; basal kedua paru dan sinus kostofrenikus tampak bebas efusi besar.",
        "verbalScript": "Kubah hemidiafragma kanan tervisualisasi sebagai garis melengkung tipis tegas karena dikelilingi udara di kedua sisinya; basal paru kanan-kiri tidak tampak konsolidasi maupun efusi pleura."
      },
      {
        "taxonomyId": "core_abd_bowel_gas",
        "label": "Distribusi Udara Usus Tervisualisasi",
        "abcdefTag": "A - Bowel Gas (3-6-9)",
        "status": "normal",
        "findingText": "Tampak sedikit bayangan udara kolon fleksura hepatika di kuadran kanan atas bawah hepar tanpa dilatasi masif.",
        "verbalScript": "Bayangan udara usus pada abdomen atas yang tervisualisasi tidak tampak dilatasi masif."
      },
      {
        "taxonomyId": "core_abd_air_fluid_level",
        "label": "Air-Fluid Level Intraluminer",
        "abcdefTag": "A - Air-Fluid Level",
        "status": "normal",
        "findingText": "Tidak tampak multipel step-ladder air-fluid level intraluminer pada abdomen atas yang tervisualisasi.",
        "verbalScript": "Tidak tampak multipel step-ladder air-fluid level patologis di lumen usus."
      },
      {
        "taxonomyId": "core_abd_preperitoneal_fat",
        "label": "Preperitoneal Fat Line & Jaringan Lunak",
        "abcdefTag": "F - Preperitoneal Fat",
        "status": "unevaluable",
        "findingText": "Dinding flank bawah dan kavum pelvis tidak tercakup penuh pada film torakoabdominal atas ini; jaringan lunak dinding torakoabdominal yang tampak bebas emfisema subkutis.",
        "verbalScript": "Jaringan lunak dinding torakoabdominal yang tervisualisasi baik tanpa emfisema subkutis (evaluasi lengkap abdomen bawah idealnya dilengkapi seri BNO 3 posisi)."
      },
      {
        "taxonomyId": "core_abd_psoas_line",
        "label": "Garis Psoas & Kontur Ginjal Retroperitoneal",
        "abcdefTag": "S - Psoas & Renal",
        "status": "unevaluable",
        "findingText": "Bayangan garis psoas dan kontur kedua ginjal tidak tervisualisasi optimal karena fokus pemotretan berpusat pada torakoabdominal atas untuk menangkap kubah diafragma.",
        "verbalScript": "Garis psoas dan kontur ginjal bawah tidak dievaluasi penuh pada fokus torakoabdominal tegak ini."
      },
      {
        "taxonomyId": "core_abd_radiopaque_calc",
        "label": "Bayangan Radioopak Patologis",
        "abcdefTag": "C - Calcifications / Stones",
        "status": "normal",
        "findingText": "Tidak tampak bayangan batu radioopak di kuadran atas abdomen (tampak kancing artefak bulat kecil di luar tubuh sebelah lengan kanan).",
        "verbalScript": "Tidak tampak bayangan kalsifikasi atau batu radioopak intraabdomen."
      },
      {
        "taxonomyId": "core_abd_bones_soft_tissue",
        "label": "Tulang Kostae & Vertebra",
        "abcdefTag": "B - Bones & Soft Tissue",
        "status": "normal",
        "findingText": "Kostae bawah, humerus kanan proksimal, dan vertebra torakolumbal kesan intak (tampak skoliosis torakal ringan/antalgik).",
        "verbalScript": "Tulang-tulang kostae dan vertebra yang tervisualisasi kesan intak."
      }
    ],
    "ctrMeasurement": null,
    "rois": [
      {
        "id": "roi-m17-crescent-sign",
        "label": "Crescent Sign - Udara Bebas Subdiafragma Kanan",
        "category": "pathology",
        "taxonomyId": "core_abd_free_air",
        "x": 38.0,
        "y": 40.0,
        "r": 12.0,
        "finding": "Bayangan radiolusen bulan sabit tegas tepat di bawah kubah hemidiafragma kanan dan di atas hepar - tanda patognomonik pneumoperitoneum.",
        "teachingTip": "Selalu periksa ruang tepat di bawah kubah hemidiafragma kanan di atas densitas hepar pada setiap pasien nyeri ulu hati mendadak."
      },
      {
        "id": "roi-m17-liver-dome",
        "label": "Bayangan Homogen Hepar di Bawah Udara Bebas",
        "category": "anatomy",
        "taxonomyId": "core_abd_bones_soft_tissue",
        "x": 37.0,
        "y": 56.0,
        "r": 14.0,
        "finding": "Permukaan superior hepar terpisah dari diafragma oleh pengumpulan udara bebas intraperitoneal.",
        "teachingTip": "Selalu periksa ruang tepat di bawah kubah hemidiafragma kanan di atas densitas hepar pada setiap pasien nyeri ulu hati mendadak."
      },
      {
        "id": "roi-m17-marker-l",
        "label": "Marker Anatomis L (Sinistra)",
        "category": "anatomy",
        "taxonomyId": "adeq_abd_marker_gravity",
        "x": 91.0,
        "y": 8.0,
        "r": 5.0,
        "finding": "Marker L memastikan orientasi film benar: sisi kiri gambar adalah sisi kanan pasien (lokasi hepar).",
        "teachingTip": "Selalu periksa ruang tepat di bawah kubah hemidiafragma kanan di atas densitas hepar pada setiap pasien nyeri ulu hati mendadak."
      },
      {
        "id": "roi-m17-left-hemidiaphragm",
        "label": "Area Hemidiafragma Kiri & Jantung",
        "category": "anatomy",
        "taxonomyId": "core_abd_bones_soft_tissue",
        "x": 69.0,
        "y": 45.0,
        "r": 12.0,
        "finding": "Batas kubah diafragma kiri dan siluet jantung bagian bawah.",
        "teachingTip": "Selalu periksa ruang tepat di bawah kubah hemidiafragma kanan di atas densitas hepar pada setiap pasien nyeri ulu hati mendadak."
      }
    ],
    "triageDeck": [
      {
        "cardId": "multi-17_ritual_id_req",
        "taxonomyId": "ritual_request_form_6items",
        "label": "Salam, konfirmasi identitas pasien & 6 komponen surat pengantar, serta pasang film sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Ritual pembuka universal (Lapis 1) pada seluruh stasiun radiologi OSCE KKD 3 FKUI sebelum menilai kelayakan teknis."
      },
      {
        "cardId": "multi-17_adeq_bno_pos",
        "taxonomyId": "adeq_abd_positions",
        "label": "Memverifikasi posisi pengambilan foto abdomen/BNO (Supine vs Erect/3 Posisi), marker sisi, serta cakupan diafragma-simfisis",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Posisi pengambilan menentukan parameter apa yang valid dinilai (mis. air-fluid level dan crescent sign memerlukan berkas sinar horizontal pada Erect/LLD)."
      },
      {
        "cardId": "multi-17_core_abd_free_air",
        "taxonomyId": "core_abd_free_air",
        "label": "Evaluasi sistematis Udara Bebas Ekstraluminer / Subdiafragma",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ abdomen: Pada area subdiafragma kanan, tampak bayangan radiolusen berbentuk bulan sabit (crescent sign) tepat di antara kubah hemidiafragma kanan dan permukaan atas hepar, sesuai gambaran udara bebas intraperitoneal (pneumoperitoneum)."
      },
      {
        "cardId": "multi-17_core_cxr_diaphragm",
        "taxonomyId": "core_cxr_diaphragm",
        "label": "Evaluasi sistematis Kedua Hemidiafragma & Basal Toraks",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ abdomen: Kubah hemidiafragma kanan tervisualisasi sebagai garis melengkung tipis tegas karena dikelilingi udara di kedua sisinya; basal paru kanan-kiri tidak tampak konsolidasi maupun efusi pleura."
      },
      {
        "cardId": "multi-17_core_abd_bowel_gas",
        "taxonomyId": "core_abd_bowel_gas",
        "label": "Evaluasi sistematis Distribusi Udara Usus Tervisualisasi",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ abdomen: Bayangan udara usus pada abdomen atas yang tervisualisasi tidak tampak dilatasi masif."
      },
      {
        "cardId": "multi-17_core_abd_air_fluid_level",
        "taxonomyId": "core_abd_air_fluid_level",
        "label": "Evaluasi sistematis Air-Fluid Level Intraluminer",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ abdomen: Tidak tampak multipel step-ladder air-fluid level patologis di lumen usus."
      },
      {
        "cardId": "multi-17_core_abd_preperitoneal_fat",
        "taxonomyId": "core_abd_preperitoneal_fat",
        "label": "Evaluasi sistematis Preperitoneal Fat Line & Jaringan Lunak",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ abdomen: Jaringan lunak dinding torakoabdominal yang tervisualisasi baik tanpa emfisema subkutis (evaluasi lengkap abdomen bawah idealnya dilengkapi seri BNO 3 posisi)."
      },
      {
        "cardId": "multi-17_core_abd_psoas_line",
        "taxonomyId": "core_abd_psoas_line",
        "label": "Evaluasi sistematis Garis Psoas & Kontur Ginjal Retroperitoneal",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ abdomen: Garis psoas dan kontur ginjal bawah tidak dievaluasi penuh pada fokus torakoabdominal tegak ini."
      },
      {
        "cardId": "multi-17_cond_1",
        "taxonomyId": "cond_pneumoperitoneum_sign_location",
        "label": "Gambaran lusensi bulan sabit (crescent sign) udara bebas di bawah kubah hemidiafragma kanan",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Udara bebas radiolusen di ruang subfrenik kanan antara diafragma kanan dan permukaan superior hepar. (Tanda kardinal pneumoperitoneum pada foto tegak (paling pasti di sisi kanan karena secara anatomis tidak ada fundus gaster di kanan!).)"
      },
      {
        "cardId": "multi-17_cond_2",
        "taxonomyId": "cond_pneumoperitoneum_urgency",
        "label": "Kesan kegawatdaruratan bedah: suspek perforasi organ berongga (hollow viscus perforation) + pembedaan dari Chilaiditi sign",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Suspek perforasi gaster/duodenum (ulkus peptikum ec. NSAID) - konsul bedah cito; tidak tampak lipatan haustra kolon (bukan Chilaiditi). (Korelasi klinis-radiologis langsung menentukan tindakan penyelamatan nyawa (resusitasi & laparotomi).)"
      },
      {
        "cardId": "trap_m17_gastric_bubble",
        "taxonomyId": "cond_pneumoperitoneum_sign_location",
        "label": "Menyatakan bayangan udara di bawah diafragma kanan adalah udara fundus gaster normal (gastric bubble)",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Kesalahan Fatal Anatomis: Fundus Gaster Berada di KIRI, Bukan di Kanan!: Secara anatomis normal (situs solitus), di bawah hemidiafragma KANAN terdapat parenkim hepar yang homogen padat. Adanya bulan sabit udara bebas di bawah hemidiafragma kanan adalah PNEUMOPERITONEUM patologis hingga terbukti sebaliknya! Kalimat tepat: \"Tampak bayangan lusen bulan sabit (crescent sign) udara bebas di bawah hemidiafragma kanan di atas bayangan hepar, sesuai Pneumoperitoneum.\""
      },
      {
        "cardId": "trap_m17_supine_only",
        "taxonomyId": "adeq_abd_positions",
        "label": "Menyatakan posisi telentang (Supine) tunggal sudah paling sensitif mendeteksi crescent sign subdiafragma kecil",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Jebakan Posisi Pemeriksaan: Crescent Sign Subdiafragma Wajib Posisi TEGAK (Erect)!: Pada posisi Supine, udara naik berkumpul di dinding anterior perut (bukan di bawah diafragma). Untuk melihat udara bebas subdiafragma diperlukan foto Toraks/Abdomen posisi Tegak (Erect); bila pasien tidak kuat berdiri, gunakan posisi Left Lateral Decubitus (LLD). Kalimat tepat: \"Pemeriksaan dilakukan dalam posisi tegak (erect) sehingga udara bebas naik ke ruang subdiafragma kanan.\""
      },
      {
        "cardId": "trap_m17_pneumothorax",
        "taxonomyId": "cond_pneumothorax_pleural_line",
        "label": "Melaporkan pneumotoraks basal kanan karena udara berada di atas diafragma",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Perhatikan Batas Kubah Diafragma: Udara Berada di BAWAH Garis Diafragma!: Garis putih melengkung di atas bulan sabit hitam adalah otot hemidiafragma kanan, artinya udara tersebut berada di dalam kavum peritoneum (subdiafragma), bukan di kavum pleura. Kalimat tepat: \"Tampak udara bebas subdiafragma kanan di bawah lengkung otot hemidiafragma kanan.\""
      },
      {
        "cardId": "trap_m17_msk_oa",
        "taxonomyId": "cond_oa_osteophytes",
        "label": "Sklerosis subkondral, osteofit marginal, dan derajat Kellgren-Lawrence",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ: Item Ini Milik Foto Sendi / Osteoartritis!: Meskipun pasien riwayat minum NSAID karena nyeri lutut, foto yang sedang dibaca adalah foto torakoabdominal tegak. Kalimat tepat: \"Fokuskan pelaporan pada evaluasi diafragma, udara bebas subdiafragma, basal toraks, dan abdomen atas.\""
      },
      {
        "cardId": "trap_m17_uro_staghorn",
        "taxonomyId": "cond_stone_size_shape",
        "label": "Morfologi batu staghorn pelviokaliks dan diferensiasi flebolit pelvis",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Sub-Item Spesifik Batu Saluran Kemih Tidak Relevan di Sini!: Tidak tampak batu radioopak saluran kemih pada foto ini. Kalimat tepat: \"Tidak tampak bayangan radioopak patologis intraabdomen.\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "cond_pneumoperitoneum_sign_location",
        "label": "Gambaran lusensi bulan sabit (crescent sign) udara bebas di bawah kubah hemidiafragma kanan",
        "expectedValue": "Udara bebas radiolusen di ruang subfrenik kanan antara diafragma kanan dan permukaan superior hepar.",
        "whyMandatory": "Tanda kardinal pneumoperitoneum pada foto tegak (paling pasti di sisi kanan karena secara anatomis tidak ada fundus gaster di kanan!)."
      },
      {
        "taxonomyId": "cond_pneumoperitoneum_urgency",
        "label": "Kesan kegawatdaruratan bedah: suspek perforasi organ berongga (hollow viscus perforation) + pembedaan dari Chilaiditi sign",
        "expectedValue": "Suspek perforasi gaster/duodenum (ulkus peptikum ec. NSAID) - konsul bedah cito; tidak tampak lipatan haustra kolon (bukan Chilaiditi).",
        "whyMandatory": "Korelasi klinis-radiologis langsung menentukan tindakan penyelamatan nyawa (resusitasi & laparotomi)."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Pneumoperitoneum ec. Suspek Perforasi Organ Berongga (Hollow Viscus Perforation)",
      "fkuiImpression": "Gambaran udara bebas subdiafragma berbentuk bulan sabit (crescent sign) di bawah hemidiafragma kanan, sesuai dengan Pneumoperitoneum ec. suspek perforasi organ berongga (ulkus peptikum perforasi).",
      "differentialDiagnoses": [
        "Perforasi ulkus gaster / duodenum (sangat sesuai riwayat konsumsi NSAID kronik + pekak hati menghilang)",
        "Perforasi apendiks / divertikulum / ileum tifoid",
        "Chilaiditi syndrome (interposisi kolon hepatodiaphragmatica - disingkirkan karena tidak tampak haustra di dalam lusensi sabit)"
      ],
      "technicalLimitationNote": "Foto polos torakoabdominal posisi tegak dengan marker L sesuai; kubah hemidiafragma tercakup jelas sehingga layak baca untuk evaluasi udara bebas subdiafragma.",
      "immediateAction": "Kegawatdaruratan bedah akut! Puasakan pasien (NPO), resusitasi cairan IV kristaloid, pasang NGT dekompresi & kateter urin, antibiotik spektrum luas IV, dan konsul Bedah Digestif CITO untuk laparotomi eksplorasi.",
      "fullOralScript": "Selamat pagi Dok, perkenalkan saya dokter jaga IGD, izin membaca foto rontgen atas nama Tn. Suryadi, 54 tahun, dengan klinis nyeri seluruh perut mendadak, riwayat konsumsi NSAID kronik, dan defans muskular positif. Foto dipasang sesuai marker L di sisi kiri pasien. Ini adalah foto polos torakoabdominal posisi tegak (erect), mencakup kedua kubah hemidiafragma, eksposi cukup, layak baca. Pada pembacaan sistematis: tampak bayangan radiolusen tegas berbentuk bulan sabit (crescent sign) tepat di bawah lengkung kubah hemidiafragma kanan yang memisahkan otot diafragma kanan dari permukaan atas hepar - sesuai udara bebas subdiafragma. Basal kedua paru yang tervisualisasi bersih dan kedua sinus kostofrenikus bebas cairan; tidak tampak multipel air-fluid level usus maupun batu radioopak; tulang yang tervisualisasi kesan intak. Kesan: Pneumoperitoneum ec. suspek perforasi organ berongga (suspek perforasi ulkus peptikum) - merupakan kegawatdaruratan bedah akut. Tindakan awal: puasakan pasien, resusitasi cairan IV, pasang NGT dan kateter, antibiotik IV, serta konsul Bedah CITO. Terima kasih Dok.",
      "vivaQuestions": [
        {
          "question": "Jika pasien peritonitis sangat lemah dan tidak mampu berdiri maupun duduk untuk foto Erect, posisi rontgen apa yang harus diminta untuk mendeteksi pneumoperitoneum?",
          "expectedAnswer": "Posisi Left Lateral Decubitus (LLD) - pasien berbaring miring ke sisi KIRI selama 5-10 menit sebelum difoto dengan sinar horizontal, sehingga udara bebas naik ke sisi KANAN atas berkumpul di antara tepi lateral hepar dan dinding abdomen kanan (tidak terkecoh udara gaster)."
        },
        {
          "question": "Bagaimana cara membedakan Pneumoperitoneum kanan dari Chilaiditi Sign?",
          "expectedAnswer": "Pada Chilaiditi sign (interposisi kolon di antara hepar dan diafragma), di dalam bayangan udara akan tampak lipatan plika semilunaris / haustra kolon dan posisi udara tidak berpindah bebas saat posisi tubuh diubah; sedangkan pada pneumoperitoneum tampak bulan sabit radiolusen murni yang polos tanpa haustra."
        }
      ]
    }
  },
  {
    "id": "multi-18",
    "number": 18,
    "title": "Ileus Obstruktif Letak Tinggi (Small Bowel Obstruction)",
    "blindTitle": "Kasus #18: Foto Polos Abdomen - Nyeri Perut Kolik, Muntah & Tidak Bisa Flatus",
    "subtitle": "Modul Pengayaan Akut Abdomen: Dilatasi Usus Halus Sentral >3 cm, Coiled-Spring, & Multipel Step-Ladder Air-Fluid Level",
    "organCategory": "abdomen",
    "modality": "Foto Polos Abdomen / BNO Akut",
    "projection": "AP Erect (Posisi Berdiri/Tegak - Bagian Seri Abdomen 3 Posisi)",
    "isEnrichment": true,
    "isEmergency": true,
    "difficulty": "sedang",
    "fkuiReferenceMatch": "Pengayaan Lintas-Organ Abdomen Akut 3 Posisi: Aturan 3-6-9, Coiled-Spring/Herringbone & Step-Ladder Air-Fluid Level",
    "image": {
      "localPath": "assets/cases/multi-18-small-bowel-obstruction.jpg",
      "filename": "multi-18-small-bowel-obstruction.jpg",
      "width": 1187,
      "height": 1400,
      "markerText": "R (Tampak di sudut kanan atas monitor; perhatikan konfirmasi orientasi kiri-kanan film saat pemasangan).",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:Upright X-ray demonstrating small bowel obstruction.jpg",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Upright_X-ray_demonstrating_small_bowel_obstruction.jpg",
        "author": "James Heilman, MD",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
      }
    },
    "vignette": {
      "patientName": "Ny. Ratna Sari",
      "age": 48,
      "sex": "Perempuan",
      "dob": "03-04-1978",
      "mrn": "RM-03-540982",
      "examDate": "06-12-2026",
      "addressPhone": "Jl. Cempaka Putih Tengah No. 19, Jakarta Pusat / 0812-6610-4455",
      "referringDoctor": "dr. Hendro, Sp.B (0811-2200-7788)",
      "chiefComplaint": "Muntah-muntah hijau menyemprot, nyeri perut hilang timbul (kolik), perut kembung, dan tidak bisa buang angin (flatus) maupun BAB sejak 2 hari lalu.",
      "historyBrief": "Pasien memiliki riwayat operasi laparotomi apendektomi 4 tahun silam. Sejak 2 hari lalu perut terasa melilit periodik diikuti muntah berulang dan konstipasi absolut.",
      "physicalExam": "Tampak jaringan parut laparotomi mediana lama; abdomen distensi sentral, timpani, auskultasi bising usus meningkat (hiperperistaltik disertai borborygmi & metallic sound), defans muskular (-), colok dubur ampula rekti kolaps.",
      "vitals": {
        "bp": "104/70 mmHg",
        "hr": "110 x/menit",
        "rr": "22 x/menit",
        "temp": "37,2 C",
        "spo2": "98% udara ruang"
      },
      "clinicalIndication": "Evaluasi radiologis atas keluhan: Muntah-muntah hijau menyemprot, nyeri perut hilang timbul (kolik), perut kembung, dan tidak bisa buang angin (flatus) maupun BAB sejak 2 hari lalu.",
      "requestedExamPosition": "Foto Polos Abdomen / BNO Akut - Proyeksi AP Erect (Posisi Berdiri/Tegak - Bagian Seri Abdomen 3 Posisi)",
      "doorPrompt": "Pasien perempuan 48 tahun riwayat operasi perut datang dengan muntah berulang, perut kembung, dan tidak bisa flatus 2 hari. Lakukan pembacaan sistematis foto polos abdomen tegak ini (gunakan 8 item pelaporan Abdomen!) dan sampaikan kesan serta DDx!"
    },
    "adequacy": {
      "framework": "Foto Polos Abdomen Akut (Evaluasi Posisi)",
      "isAdequate": true,
      "ctrValid": false,
      "ctrInvalidReason": "Bukan foto toraks.",
      "projection": "AP Erect (Posisi Berdiri/Tegak - Bagian Seri Abdomen 3 Posisi)",
      "position": "Foto polos abdomen proyeksi AP posisi tegak (erect) - dibuktikan oleh batas mendatar permukaan udara-cairan di dalam lengkung-lengkung usus. Idealnya dinilai bersama posisi Supine dan LLD sebagai Foto Abdomen 3 Posisi.",
      "markerAndFov": "Tampak marker R di sudut kanan atas gambar (catatan kritis pemasangan: pada konvensi standar R berada di kiri pemeriksa, sehingga orientasi sisi film wajib diverifikasi!). Mencakup abdomen atas hingga pintu atas panggul/pelvis.",
      "penetration": "Cukup; korpus dan pedikel vertebra lumbalis teridentifikasi di garis tengah di balik dilatasi usus.",
      "inspiration": "Cakupan kubah diafragma (akut abdomen) hingga simfisis pubis (BNO urologi) sesuai indikasi.",
      "rotation": "Kolumna vertebralis lumbalis berada lurus di garis tengah.",
      "magnification": "Evaluasi air-fluid level dan udara bebas subdiafragma bergantung pada posisi tegak/LLD vs supine.",
      "angulation": "Berkas sinar horizontal sejajar gravitasi pada posisi Erect/LLD; vertikal pada AP Supine.",
      "verdict": "Layak baca sesuai posisi pemeriksaan",
      "oralScript": "Foto polos abdomen posisi tegak (bagian dari pemeriksaan abdomen akut), eksposi cukup, layak baca dengan catatan perlu melengkapi evaluasi kubah diafragma dan kavum pelvis bawah pada seri 3 posisi."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_abd_preperitoneal_fat",
        "label": "Preperitoneal Fat Line",
        "abcdefTag": "F - Preperitoneal Fat",
        "status": "unevaluable",
        "findingText": "Tepi dinding lateral flank sebagian terdesak/terpotong oleh dilatasi lengkung usus masif.",
        "verbalScript": "Preperitoneal fat line kanan dan kiri sulit dievaluasi penuh karena desakan dilatasi lengkung usus hingga ke lateral."
      },
      {
        "taxonomyId": "core_abd_psoas_line",
        "label": "Psoas Line Kanan & Kiri",
        "abcdefTag": "S - Psoas Line",
        "status": "unevaluable",
        "findingText": "Bayangan garis muskulus psoas kanan dan kiri tertutup superposisi bayangan udara dan cairan usus halus yang berdilatasi.",
        "verbalScript": "Garis psoas kanan dan kiri tertutup oleh bayangan dilatasi lengkung-lengkung usus."
      },
      {
        "taxonomyId": "core_abd_renal_contour",
        "label": "Kontur Kedua Ginjal",
        "abcdefTag": "S - Renal Contour",
        "status": "unevaluable",
        "findingText": "Kontur kedua ginjal tertutup superposisi gas dan cairan intraluminer usus.",
        "verbalScript": "Kontur kedua ginjal tertutup bayangan udara dan cairan usus."
      },
      {
        "taxonomyId": "core_abd_bowel_gas",
        "label": "Distribusi Udara Usus & Kaliber Lumen (Aturan 3-6-9)",
        "abcdefTag": "A - Bowel Gas (3-6-9)",
        "status": "abnormal",
        "findingText": "Tampak dilatasi multipel lengkung-lengkung usus halus berdiameter > 3 cm yang tersusun dominan di bagian sentral abdomen, memperlihatkan lipatan mukosa tipis melintang penuh dari dinding ke dinding (valvulae conniventes / coiled-spring appearance). Pada bagian bawah/kavum pelvis tampak minim/menghilang bayangan udara kolon distal dan rektum.",
        "verbalScript": "Distribusi udara usus abnormal: tampak dilatasi multipel lengkung usus halus berdiameter lebih dari 3 cm di regio sentral dengan gambaran plika sirkularis / coiled-spring, disertai minimal/menghilangnya bayangan udara di kolon distal dan kavum pelvis."
      },
      {
        "taxonomyId": "core_abd_air_fluid_level",
        "label": "Air-Fluid Level (Posisi Tegak)",
        "abcdefTag": "A - Air-Fluid Level",
        "status": "abnormal",
        "findingText": "Tampak multipel (>5) gambaran batas udara-cairan (air-fluid level) mendatar yang bertingkat-tingkat berbeda ketinggian menyusun anak tangga (step-ladder appearance) di seluruh abdomen atas dan tengah.",
        "verbalScript": "Pada posisi tegak ini tampak sangat jelas multipel air-fluid level bertingkat-tingkat berbeda ketinggian membentuk gambaran anak tangga (step-ladder appearance)."
      },
      {
        "taxonomyId": "core_abd_free_air",
        "label": "Udara Bebas Ekstraluminer",
        "abcdefTag": "A - Extraluminal Free Air",
        "status": "normal",
        "findingText": "Tidak tampak tanda Rigler double-wall sign maupun udara bebas ekstraluminer pada lapang pandang yang tervisualisasi (tetap wajib konfirmasi kubah diafragma pada foto toraks tegak/LLD).",
        "verbalScript": "Tidak tampak gambaran udara bebas ekstraluminer pada area yang tervisualisasi."
      },
      {
        "taxonomyId": "core_abd_radiopaque_calc",
        "label": "Bayangan Batu Radioopak / Kalsifikasi",
        "abcdefTag": "C - Calcifications / Stones",
        "status": "normal",
        "findingText": "Tidak tampak bayangan batu radioopak di sepanjang proyeksi traktus urinarius maupun batu empedu ektopik (gallstone ileus).",
        "verbalScript": "Tidak tampak bayangan batu radioopak patologis."
      },
      {
        "taxonomyId": "core_abd_bones_soft_tissue",
        "label": "Tulang Lumbosakral & Pelvis",
        "abcdefTag": "B - Bones & Soft Tissue",
        "status": "normal",
        "findingText": "Korpus vertebra lumbalis dan krista iliaka yang tervisualisasi berada di garis tengah dan kesan intak.",
        "verbalScript": "Tulang-tulang vertebra lumbosakral dan pelvis atas yang tervisualisasi kesan intak."
      }
    ],
    "ctrMeasurement": null,
    "rois": [
      {
        "id": "roi-m18-upper-afl",
        "label": "Air-Fluid Level Lebar di Lengkung Usus Halus Atas",
        "category": "pathology",
        "taxonomyId": "core_abd_air_fluid_level",
        "x": 69.0,
        "y": 17.0,
        "r": 14.0,
        "finding": "Lengkung usus halus atas sangat berdilatasi (>3 cm) dengan batas permukaan udara-cairan horizontal tegas.",
        "teachingTip": "Bandingkan kaliber usus sentral (> 3 cm dengan lipatan melintang penuh) dan pastikan ada/tidaknya bayangan gas di kavum pelvis bawah."
      },
      {
        "id": "roi-m18-stepladder-center",
        "label": "Susunan Step-Ladder Air-Fluid Levels Sentral",
        "category": "pathology",
        "taxonomyId": "core_abd_air_fluid_level",
        "x": 42.0,
        "y": 62.0,
        "r": 16.0,
        "finding": "Multipel batas udara-cairan pendek bertingkat-tingkat menyerupai anak tangga di regio sentral abdomen.",
        "teachingTip": "Bandingkan kaliber usus sentral (> 3 cm dengan lipatan melintang penuh) dan pastikan ada/tidaknya bayangan gas di kavum pelvis bawah."
      },
      {
        "id": "roi-m18-stepladder-left",
        "label": "Air-Fluid Level Bertingkat Sisi Lateral Kiri Gambar",
        "category": "pathology",
        "taxonomyId": "core_abd_air_fluid_level",
        "x": 14.0,
        "y": 53.0,
        "r": 13.0,
        "finding": "Beberapa tingkat batas udara-cairan berbeda ketinggian pada segmen jejunum/ileum.",
        "teachingTip": "Bandingkan kaliber usus sentral (> 3 cm dengan lipatan melintang penuh) dan pastikan ada/tidaknya bayangan gas di kavum pelvis bawah."
      },
      {
        "id": "roi-m18-coiled-spring",
        "label": "Dilatasi Usus Halus dengan Lipatan Valvulae Conniventes",
        "category": "pathology",
        "taxonomyId": "core_abd_bowel_gas",
        "x": 22.0,
        "y": 29.0,
        "r": 13.0,
        "finding": "Dinding mukosa memperlihatkan lipatan melintang penuh khas usus halus.",
        "teachingTip": "Bandingkan kaliber usus sentral (> 3 cm dengan lipatan melintang penuh) dan pastikan ada/tidaknya bayangan gas di kavum pelvis bawah."
      },
      {
        "id": "roi-m18-pelvic-paucity",
        "label": "Area Bawah / Pintu Pelvis Minim Udara Distal",
        "category": "pathology",
        "taxonomyId": "core_abd_bowel_gas",
        "x": 51.0,
        "y": 90.0,
        "r": 12.0,
        "finding": "Opasitas cairan/jaringan di bagian bawah dengan menghilangnya gas kolon distal/rektum.",
        "teachingTip": "Bandingkan kaliber usus sentral (> 3 cm dengan lipatan melintang penuh) dan pastikan ada/tidaknya bayangan gas di kavum pelvis bawah."
      }
    ],
    "triageDeck": [
      {
        "cardId": "multi-18_ritual_id_req",
        "taxonomyId": "ritual_request_form_6items",
        "label": "Salam, konfirmasi identitas pasien & 6 komponen surat pengantar, serta pasang film sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Ritual pembuka universal (Lapis 1) pada seluruh stasiun radiologi OSCE KKD 3 FKUI sebelum menilai kelayakan teknis."
      },
      {
        "cardId": "multi-18_adeq_bno_pos",
        "taxonomyId": "adeq_abd_positions",
        "label": "Memverifikasi posisi pengambilan foto abdomen/BNO (Supine vs Erect/3 Posisi), marker sisi, serta cakupan diafragma-simfisis",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Posisi pengambilan menentukan parameter apa yang valid dinilai (mis. air-fluid level dan crescent sign memerlukan berkas sinar horizontal pada Erect/LLD)."
      },
      {
        "cardId": "multi-18_core_abd_preperitoneal_fat",
        "taxonomyId": "core_abd_preperitoneal_fat",
        "label": "Evaluasi sistematis Preperitoneal Fat Line",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ abdomen: Preperitoneal fat line kanan dan kiri sulit dievaluasi penuh karena desakan dilatasi lengkung usus hingga ke lateral."
      },
      {
        "cardId": "multi-18_core_abd_psoas_line",
        "taxonomyId": "core_abd_psoas_line",
        "label": "Evaluasi sistematis Psoas Line Kanan & Kiri",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ abdomen: Garis psoas kanan dan kiri tertutup oleh bayangan dilatasi lengkung-lengkung usus."
      },
      {
        "cardId": "multi-18_core_abd_renal_contour",
        "taxonomyId": "core_abd_renal_contour",
        "label": "Evaluasi sistematis Kontur Kedua Ginjal",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ abdomen: Kontur kedua ginjal tertutup bayangan udara dan cairan usus."
      },
      {
        "cardId": "multi-18_core_abd_bowel_gas",
        "taxonomyId": "core_abd_bowel_gas",
        "label": "Evaluasi sistematis Distribusi Udara Usus & Kaliber Lumen (Aturan 3-6-9)",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ abdomen: Distribusi udara usus abnormal: tampak dilatasi multipel lengkung usus halus berdiameter lebih dari 3 cm di regio sentral dengan gambaran plika sirkularis / coiled-spring, disertai minimal/menghilangnya bayangan udara di kolon distal dan kavum pelvis."
      },
      {
        "cardId": "multi-18_cond_1",
        "taxonomyId": "cond_ileus_caliber_segment",
        "label": "Dilatasi usus halus sentral (> 3 cm) dengan corakan valvulae conniventes (coiled-spring / herringbone)",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Usus halus sentral melebar >3 cm dengan lipatan mukosa menyeberang penuh seluruh lumen. (Memastikan lokasi obstruksi berada pada usus halus (letak tinggi), bukan kolon (haustra perifer >6 cm).)"
      },
      {
        "cardId": "multi-18_cond_2",
        "taxonomyId": "cond_ileus_afl_pattern",
        "label": "Multipel (>3) air-fluid level bertingkat berbeda ketinggian (step-ladder appearance)",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Batas udara-cairan bertingkat-tingkat seperti anak tangga pada posisi tegak. (Tanda klasik peristaltik usus yang berjuang melawan sumbatan mekanik (membedakan dari ileus paralitik yang air-fluid level-nya panjang sejajar).)"
      },
      {
        "cardId": "multi-18_cond_3",
        "taxonomyId": "cond_ileus_distal_rectal_gas",
        "label": "Menghilangnya / minimalnya udara pada kolon distal dan kavum pelvis/rektum",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Kolapsnya segmen usus di sebelah distal sumbatan. (Pembeda utama Ileus Obstruktif Mekanik terhadap Ileus Paralitik (pada ileus paralitik udara tetap terdistribusi sampai rektum).)"
      },
      {
        "cardId": "multi-18_cond_4",
        "taxonomyId": "cond_ileus_wall_perforation",
        "label": "Skrining komplikasi perforasi (pastikan tidak ada udara bebas ekstraluminer/pneumoperitoneum)",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Tidak tampak Rigler sign / udara bebas ekstraluminer. (Obstruksi mekanik strangulata dapat mengalami nekrosis dan perforasi yang mengubah urgensi operasi.)"
      },
      {
        "cardId": "trap_m18_cxr_ctr",
        "taxonomyId": "core_cxr_heart",
        "label": "Menghitung rasio kardiotorasik (CTR) dan menilai sudut karina serta kedua hilus paru",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ: Ini Foto Polos Abdomen, Bukan Foto Toraks!: Saat membaca foto polos abdomen/BNO, ganti seluruh daftar periksa Anda ke 8 item inti Abdomen (Fat line, Psoas, Ginjal, Gas usus 3-6-9, AFL, Udara bebas, Batu, Tulang lumbosakral). Kalimat tepat: \"Gunakan sistematika 8 item Foto Polos Abdomen.\""
      },
      {
        "cardId": "trap_m18_paralytic",
        "taxonomyId": "cond_ileus_distal_rectal_gas",
        "label": "Mendiagnosis Ileus Paralitik karena tampak udara melimpah mengisi rektum disertai bising usus menghilang",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Jangan Tertukar: Step-Ladder AFL + Kolaps Udara Distal + Metallic Sound = Ileus OBSTRUKTIF!: Pada Ileus Obstruktif Mekanik (mis. adhesi pasca apendektomi), usus halus proksimal berdilatasi dengan step-ladder air-fluid level dan segmen distal/rektum kolaps tanpa udara. Sebaliknya Ileus Paralitik memperlihatkan dilatasi difus gaster-usus halus-kolon hingga rektum. Kalimat tepat: \"Kesan sesuai Ileus Obstruktif Letak Tinggi (Small Bowel Obstruction) ec. suspek adhesi pascaoperasi.\""
      },
      {
        "cardId": "trap_m18_supine_afl",
        "taxonomyId": "adeq_abd_positions",
        "label": "Menyatakan gambaran step-ladder air-fluid level dapat dilihat sama jelasnya pada foto Supine 1 posisi",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Jebakan Fisika Sinar-X: Air-Fluid Level HANYA Terlihat pada Sinar Horizontal (Erect / LLD)!: Pada posisi telentang (Supine) dengan sinar vertikal dari atas, udara dan cairan bertumpuk searah berkas sinar sehingga tidak membentuk garis batas mendatar air-fluid level. Kalimat tepat: \"Gambaran step-ladder air-fluid level teridentifikasi karena foto diambil pada posisi tegak (erect).\""
      },
      {
        "cardId": "trap_m18_haustra",
        "taxonomyId": "cond_ileus_caliber_segment",
        "label": "Melaporkan dilatasi kolon perifer > 6 cm dengan lipatan haustra tidak komplit",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Bedakan Usus Halus vs Kolon: Di Sini Loop Terletak Sentral dengan Valvulae Conniventes!: Usus halus terletak di tengah abdomen dengan lipatan tipis menyeberang penuh dari dinding ke dinding (>3 cm), sedangkan kolon membingkai tepi perifer dengan lipatan haustra yang tidak menyambung penuh (>6 cm). Kalimat tepat: \"Tampak dilatasi lengkung usus halus sentral (>3 cm) dengan gambaran coiled-spring.\""
      },
      {
        "cardId": "trap_m18_msk_fx",
        "taxonomyId": "cond_fx_completeness",
        "label": "Ekstensi korteks fraktur komplit vs greenstick dan reaksi periosteal",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Organ: Sub-Item Ini Khusus Fraktur Tulang Panjang!: Pada foto polos abdomen, tulang vertebra dan pelvis cukup dinyatakan 'kesan intak' bila normal. Kalimat tepat: \"Tulang-tulang vertebra lumbosakral dan pelvis kesan intak.\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "cond_ileus_caliber_segment",
        "label": "Dilatasi usus halus sentral (> 3 cm) dengan corakan valvulae conniventes (coiled-spring / herringbone)",
        "expectedValue": "Usus halus sentral melebar >3 cm dengan lipatan mukosa menyeberang penuh seluruh lumen.",
        "whyMandatory": "Memastikan lokasi obstruksi berada pada usus halus (letak tinggi), bukan kolon (haustra perifer >6 cm)."
      },
      {
        "taxonomyId": "cond_ileus_afl_pattern",
        "label": "Multipel (>3) air-fluid level bertingkat berbeda ketinggian (step-ladder appearance)",
        "expectedValue": "Batas udara-cairan bertingkat-tingkat seperti anak tangga pada posisi tegak.",
        "whyMandatory": "Tanda klasik peristaltik usus yang berjuang melawan sumbatan mekanik (membedakan dari ileus paralitik yang air-fluid level-nya panjang sejajar)."
      },
      {
        "taxonomyId": "cond_ileus_distal_rectal_gas",
        "label": "Menghilangnya / minimalnya udara pada kolon distal dan kavum pelvis/rektum",
        "expectedValue": "Kolapsnya segmen usus di sebelah distal sumbatan.",
        "whyMandatory": "Pembeda utama Ileus Obstruktif Mekanik terhadap Ileus Paralitik (pada ileus paralitik udara tetap terdistribusi sampai rektum)."
      },
      {
        "taxonomyId": "cond_ileus_wall_perforation",
        "label": "Skrining komplikasi perforasi (pastikan tidak ada udara bebas ekstraluminer/pneumoperitoneum)",
        "expectedValue": "Tidak tampak Rigler sign / udara bebas ekstraluminer.",
        "whyMandatory": "Obstruksi mekanik strangulata dapat mengalami nekrosis dan perforasi yang mengubah urgensi operasi."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Ileus Obstruktif Letak Tinggi (Small Bowel Obstruction)",
      "fkuiImpression": "Gambaran dilatasi multipel lengkung usus halus sentral (>3 cm) disertai multipel step-ladder air-fluid level dan minimalnya udara distal, sesuai dengan Ileus Obstruktif Letak Tinggi (Small Bowel Obstruction).",
      "differentialDiagnoses": [
        "Ileus obstruktif mekanik usus halus ec. adhesi peritoneal pasca apendektomi (etiologi tersering)",
        "Ileus obstruktif mekanik ec. hernia inkarserata interna/eksterna atau volvulus usus halus",
        "Ileus paralitik (disingkirkan oleh adanya step-ladder bertingkat, kolaps ampula/udara distal, dan bising usus metalik)"
      ],
      "technicalLimitationNote": "Foto polos abdomen posisi tegak (bagian dari pemeriksaan abdomen akut), eksposi cukup, layak baca dengan catatan perlu melengkapi evaluasi kubah diafragma dan kavum pelvis bawah pada seri 3 posisi.",
      "immediateAction": "Puasakan pasien (NPO), dekompresi pipa nasogastrik (NGT), resusitasi cairan & koreksi elektrolit IV, pasang kateter urin untuk balans cairan, dan konsul Bedah.",
      "fullOralScript": "Selamat pagi Dok, perkenalkan saya dokter jaga, izin membaca foto polos abdomen posisi tegak atas nama Ny. Ratna Sari, 48 tahun, dengan klinis muntah hijau, nyeri perut kolik, tidak bisa flatus 2 hari, dan riwayat operasi apendektomi. Setelah mengecek orientasi marker R dan eksposi yang cukup memperlihatkan vertebra lumbal di tengah, foto layak baca sebagai bagian evaluasi akut abdomen. Pada pembacaan sistematis 8 item abdomen: preperitoneal fat line, psoas line kanan-kiri, dan kontur kedua ginjal tertutup oleh desakan dilatasi usus; distribusi udara usus abnormal berupa dilatasi multipel lengkung usus halus sentral berdiameter lebih dari 3 cm dengan plika sirkularis melintang dan menghilangnya udara kolon distal/pelvis; tampak multipel air-fluid level bertingkat membentuk gambaran anak tangga (step-ladder appearance); tidak tampak udara bebas ekstraluminer maupun batu radioopak; tulang vertebra lumbosakral kesan intak. Kesan: Ileus Obstruktif Letak Tinggi (Small Bowel Obstruction) ec. suspek adhesi pascaoperasi. Rencana awal: puasakan, pasang NGT dekompresi, resusitasi cairan-elektrolit IV, dan konsul Bedah. Terima kasih Dok.",
      "vivaQuestions": [
        {
          "question": "Sebutkan 'Aturan 3-6-9' pada batas diameter normal kaliber lumen usus pada foto polos abdomen!",
          "expectedAnswer": "Diameter lumen usus normal maksimal adalah: Usus halus < 3 cm, Kolon (usus besar) < 6 cm, dan Sekum (caecum) < 9 cm. Melebihi batas tersebut menunjukkan dilatasi patologis."
        },
        {
          "question": "Mengapa pada kecurigaan akut abdomen / ileus kita meminta Foto Polos Abdomen 3 Posisi, dan apa fungsi masing-masing posisi?",
          "expectedAnswer": "(1) AP Supine: terbaik menilai distribusi udara usus, kaliber lumen (3-6-9), corakan mukosa (herringbone/haustra), psoas line, dan batu radioopak; (2) AP Erect / Setengah Duduk: menilai multipel air-fluid level (step-ladder) dan udara bebas subdiafragma (crescent sign); (3) Left Lateral Decubitus (LLD): alternatif sensitif mendeteksi udara bebas perihepatik kanan dan air-fluid level bila pasien lemah tidak kuat berdiri."
        }
      ]
    }
  },
  {
    "id": "multi-19",
    "number": 19,
    "title": "Nefrolitiasis Bilateral (Staghorn Calculus Sinistra & Multipel Kaliks Dextra)",
    "blindTitle": "Kasus #19: Foto Polos Abdomen / BNO - Nyeri Pinggang Kiri & Anyang-anyangan",
    "subtitle": "Modul Pengayaan Urologi (Terkait KKD 3 PF Uronefrologi): Evaluasi BNO 1 Posisi Supine, Psoas Line, & Batu Cetak Ginjal",
    "organCategory": "urologi",
    "modality": "Foto Polos Abdomen / BNO (Blass Nier Overzicht)",
    "projection": "AP Supine (1 Posisi Telentang)",
    "isEnrichment": true,
    "isEmergency": false,
    "difficulty": "sedang",
    "fkuiReferenceMatch": "Pengayaan Lintas-Organ Urologi BNO 1 Posisi AP Supine: Staghorn Calculus & Evaluasi Kontur Ginjal-Psoas Line",
    "image": {
      "localPath": "assets/cases/multi-19-urolithiasis-bno.jpg",
      "filename": "multi-19-urolithiasis-bno.jpg",
      "width": 1146,
      "height": 1400,
      "markerText": "R (Tampak jelas di kuadran kanan bawah - sisi kiri pemeriksa).",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:Medical X-Ray imaging UEI07 nevit.jpg",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Medical_X-Ray_imaging_UEI07_nevit.jpg",
        "author": "Nevit Dilmen",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
      }
    },
    "vignette": {
      "patientName": "Ny. Murniati",
      "age": 51,
      "sex": "Perempuan",
      "dob": "18-09-1975",
      "mrn": "RM-03-419305",
      "examDate": "06-12-2026",
      "addressPhone": "Jl. Rawasari Selatan No. 8, Jakarta Pusat / 0816-7721-3309",
      "referringDoctor": "dr. Wibowo, Sp.U (0813-1122-9900)",
      "chiefComplaint": "Nyeri pinggang kiri dan kanan pegal kambuhan sejak 4 bulan disertai riwayat infeksi saluran kemih berulang dan BAK kadang keruh/berpasir.",
      "historyBrief": "Pasien beberapa kali berobat karena anyang-anyangan dan demam ringan. Satu minggu terakhir nyeri tumpul di pinggang kiri terasa makin berat.",
      "physicalExam": "Abdomen datar lemas, defans muskular (-); pemeriksaan uronefrologi: nyeri ketok CVA (costovertebral angle) kiri (+) dan kanan (+ ringan), balotemen ginjal kiri teraba membesar ringan, buli suprasimfisis tidak distensi.",
      "vitals": {
        "bp": "132/84 mmHg",
        "hr": "86 x/menit",
        "rr": "18 x/menit",
        "temp": "37,4 C",
        "spo2": "99% udara ruang"
      },
      "clinicalIndication": "Evaluasi radiologis atas keluhan: Nyeri pinggang kiri dan kanan pegal kambuhan sejak 4 bulan disertai riwayat infeksi saluran kemih berulang dan BAK kadang keruh/berpasir.",
      "requestedExamPosition": "Foto Polos Abdomen / BNO (Blass Nier Overzicht) - Proyeksi AP Supine (1 Posisi Telentang)",
      "doorPrompt": "Pasien perempuan 51 tahun datang dengan nyeri pinggang kronik, ISK berulang, dan nyeri ketok CVA kiri (+). Lakukan pembacaan sistematis foto BNO ini, deskripsikan lokasi serta morfologi bayangan radioopak terhadap penanda vertebra, dan sampaikan kesan!"
    },
    "adequacy": {
      "framework": "BNO 1 Posisi AP Supine",
      "isAdequate": true,
      "ctrValid": false,
      "ctrInvalidReason": "Bukan foto toraks.",
      "projection": "AP Supine (1 Posisi Telentang)",
      "position": "Foto polos abdomen / BNO 1 posisi proyeksi AP telentang (supine) - standar indikasi urologi.",
      "markerAndFov": "Marker R terpasang tepat di kanan bawah pasien. Lapang pandang ideal mencakup kedua kubah diafragma/kutub atas ginjal di superior hingga tepi bawah simfisis pubis di inferior serta kedua dinding lateral flank.",
      "penetration": "Sangat baik; prosesus transversus vertebra lumbal, kedua psoas line, kontur ginjal, dan preperitoneal fat line tervisualisasi tajam. Catatan ketelitian: tampak artefak peniti logam kecil (safety pin) di pakaian sisi kiri atas setinggi diafragma kiri.",
      "inspiration": "Cakupan kubah diafragma (akut abdomen) hingga simfisis pubis (BNO urologi) sesuai indikasi.",
      "rotation": "Simetris, prosesus spinosus di tengah dan kedua foramen obturatorium pelvis simetris; fekal material di kolon kanan minimal tidak menutupi ginjal.",
      "magnification": "Evaluasi air-fluid level dan udara bebas subdiafragma bergantung pada posisi tegak/LLD vs supine.",
      "angulation": "Berkas sinar horizontal sejajar gravitasi pada posisi Erect/LLD; vertikal pada AP Supine.",
      "verdict": "Layak baca sesuai posisi pemeriksaan",
      "oralScript": "Foto BNO AP supine mencakup diafragma hingga simfisis pubis, marker R sesuai, eksposi dan persiapan cukup (dengan catatan tampak 1 artefak peniti kecil di luar area traktus urinarius kiri atas); secara teknis foto sangat layak baca."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_abd_preperitoneal_fat",
        "label": "Preperitoneal Fat Line",
        "abcdefTag": "F - Preperitoneal Fat",
        "status": "normal",
        "findingText": "Preperitoneal fat line kanan dan kiri tampak tegas dan simetris.",
        "verbalScript": "Preperitoneal fat line kanan dan kiri tampak jelas dan simetris."
      },
      {
        "taxonomyId": "core_abd_psoas_line",
        "label": "Psoas Line Kanan & Kiri",
        "abcdefTag": "S - Psoas Line",
        "status": "normal",
        "findingText": "Batas tepi lateral muskulus psoas mayor kanan dan kiri tampak tegas simetris berjalan inferolateral dari VTh 12.",
        "verbalScript": "Garis psoas (psoas line) kanan dan kiri tampak tegas serta simetris."
      },
      {
        "taxonomyId": "core_abd_renal_contour",
        "label": "Kontur Kedua Ginjal",
        "abcdefTag": "S - Renal Contour",
        "status": "abnormal",
        "findingText": "Bayangan kontur kedua ginjal teridentifikasi jelas; kontur ginjal kiri setinggi VL 1-3 tampak sedikit membesar membungkus batu cetak pelviokaliks.",
        "verbalScript": "Kontur ginjal kanan tampak normal, sedangkan kontur ginjal kiri tampak sedikit membesar."
      },
      {
        "taxonomyId": "core_abd_bowel_gas",
        "label": "Distribusi Udara Usus & Fekal Material",
        "abcdefTag": "A - Bowel Gas (3-6-9)",
        "status": "normal",
        "findingText": "Distribusi udara usus dalam batas normal hingga ke kavum pelvis/rektum tanpa dilatasi loop usus; tampak sedikit fekal material berbintik di sekum/kolon asendens kanan.",
        "verbalScript": "Distribusi udara usus normal merata hingga kavum pelvis tanpa dilatasi usus halus maupun kolon."
      },
      {
        "taxonomyId": "core_abd_air_fluid_level",
        "label": "Air-Fluid Level",
        "abcdefTag": "A - Air-Fluid Level",
        "status": "unevaluable",
        "findingText": "Tidak dinilai karena foto diambil pada 1 posisi AP Supine tunggal.",
        "verbalScript": "Air-fluid level tidak dapat dinilai pada pemeriksaan BNO satu posisi supine."
      },
      {
        "taxonomyId": "core_abd_free_air",
        "label": "Udara Bebas Ekstraluminer",
        "abcdefTag": "A - Extraluminal Free Air",
        "status": "normal",
        "findingText": "Tidak tampak tanda udara bebas ekstraluminer (Rigler sign negatif).",
        "verbalScript": "Tidak tampak gambaran udara bebas ekstraluminer."
      },
      {
        "taxonomyId": "core_abd_radiopaque_calc",
        "label": "Bayangan Radioopak Sepanjang Traktus Urinarius",
        "abcdefTag": "C - Calcifications / Stones",
        "status": "abnormal",
        "findingText": "1) Pada proyeksi ginjal KIRI (paravertebral kiri setinggi korpus VL 1 sampai VL 3), tampak bayangan radioopak besar padat bercabang-cabang menyerupai tanduk rusa (staghorn calculus) berukuran +/- 7 x 5 cm yang mencetak pelvis renalis hingga kaliks mayor dan minor kiri. 2) Pada proyeksi ginjal KANAN (paravertebral kanan setinggi VTh 12 - VL 2), tampak multipel (5-6 buah) bayangan radioopak berbatas tegas ukuran bervariasi 0,8-2 cm di sistem kaliks ginjal kanan. 3) Sepanjang jalur kedua ureter (prosesus transversus VL, sakroiliaka, spina iskiadika) dan proyeksi vesika urinaria suprasimfisis TIDAK tampak bayangan batu radioopak.",
        "verbalScript": "Pada proyeksi ginjal kiri paravertebral setinggi korpus vertebra lumbal 1 hingga 3 tampak bayangan radioopak besar bercabang menyerupai tanduk rusa (staghorn calculus) mengisi sistem pelviokaliks kiri; pada proyeksi ginjal kanan setinggi VTh 12 hingga VL 2 tampak multipel bayangan radioopak di kaliks kanan. Tidak tampak batu radioopak di sepanjang jalur kedua ureter maupun di kavum pelvis suprasimfisis."
      },
      {
        "taxonomyId": "core_abd_bones_soft_tissue",
        "label": "Tulang Lumbosakral, Pelvis & Artefak",
        "abcdefTag": "B - Bones & Soft Tissue",
        "status": "normal",
        "findingText": "Vertebra lumbosakral, sendi sakroiliaka, pelvis, dan kedua sendi panggul kesan intak (kurva lumbal lurus); tampak artefak peniti logam kecil di kuadran kiri atas setinggi kubah diafragma kiri.",
        "verbalScript": "Tulang-tulang vertebra lumbosakral dan pelvis yang tervisualisasi kesan intak; jaringan lunak baik, tampak satu artefak peniti logam eksternal di sisi kiri atas."
      }
    ],
    "ctrMeasurement": null,
    "rois": [
      {
        "id": "roi-m19-left-staghorn",
        "label": "Staghorn Calculus Besar Ginjal Kiri (VL 1-3)",
        "category": "pathology",
        "taxonomyId": "core_abd_radiopaque_calc",
        "x": 73.0,
        "y": 43.0,
        "r": 13.0,
        "finding": "Bayangan radioopak padat bercabang menyerupai tanduk rusa yang mencetak pelvis renalis dan kaliks mayor-minor ginjal kiri.",
        "teachingTip": "Sebutkan tinggi batu ginjal/ureter terhadap patokan korpus vertebra lumbalis (VL 1-3) agar laporan BNO Anda bernilai penuh."
      },
      {
        "id": "roi-m19-right-calculi",
        "label": "Multipel Batu Kaliks Radioopak Ginjal Kanan (VTh 12-VL 2)",
        "category": "pathology",
        "taxonomyId": "core_abd_radiopaque_calc",
        "x": 21.0,
        "y": 34.0,
        "r": 11.0,
        "finding": "Lima hingga enam bayangan batu radioopak berbatas tegas di proyeksi kaliks ginjal kanan.",
        "teachingTip": "Sebutkan tinggi batu ginjal/ureter terhadap patokan korpus vertebra lumbalis (VL 1-3) agar laporan BNO Anda bernilai penuh."
      },
      {
        "id": "roi-m19-psoas-lines",
        "label": "Garis M. Psoas (Psoas Line) Kanan & Kiri Tegas",
        "category": "anatomy",
        "taxonomyId": "core_abd_psoas_line",
        "x": 36.0,
        "y": 48.0,
        "r": 9.0,
        "finding": "Tepi lateral muskulus psoas tampak jelas berjalan miring inferolateral dari korpus vertebra lumbal atas.",
        "teachingTip": "Sebutkan tinggi batu ginjal/ureter terhadap patokan korpus vertebra lumbalis (VL 1-3) agar laporan BNO Anda bernilai penuh."
      },
      {
        "id": "roi-m19-pelvis-bladder",
        "label": "Proyeksi Vesika Urinaria Suprasimfisis (Bebas Batu)",
        "category": "anatomy",
        "taxonomyId": "core_abd_air_fluid_level",
        "x": 51.0,
        "y": 83.0,
        "r": 12.0,
        "finding": "Kavum pelvis di kranial simfisis pubis bersih dari batu vesika urinaria maupun batu ureter distal.",
        "teachingTip": "Sebutkan tinggi batu ginjal/ureter terhadap patokan korpus vertebra lumbalis (VL 1-3) agar laporan BNO Anda bernilai penuh."
      },
      {
        "id": "roi-m19-safetypin-artifact",
        "label": "Artefak Peniti Logam Eksternal di Kiri Atas",
        "category": "anatomy",
        "taxonomyId": "core_abd_bones_soft_tissue",
        "x": 71.0,
        "y": 5.0,
        "r": 5.0,
        "finding": "Benda asing peniti kecil pada pakaian setinggi diafragma kiri - contoh ketelitian membedakan artefak luar dari lesi internal.",
        "teachingTip": "Sebutkan tinggi batu ginjal/ureter terhadap patokan korpus vertebra lumbalis (VL 1-3) agar laporan BNO Anda bernilai penuh."
      }
    ],
    "triageDeck": [
      {
        "cardId": "multi-19_ritual_id_req",
        "taxonomyId": "ritual_request_form_6items",
        "label": "Salam, konfirmasi identitas pasien & 6 komponen surat pengantar, serta pasang film sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Ritual pembuka universal (Lapis 1) pada seluruh stasiun radiologi OSCE KKD 3 FKUI sebelum menilai kelayakan teknis."
      },
      {
        "cardId": "multi-19_adeq_bno_pos",
        "taxonomyId": "adeq_abd_positions",
        "label": "Memverifikasi posisi pengambilan foto abdomen/BNO (Supine vs Erect/3 Posisi), marker sisi, serta cakupan diafragma-simfisis",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Posisi pengambilan menentukan parameter apa yang valid dinilai (mis. air-fluid level dan crescent sign memerlukan berkas sinar horizontal pada Erect/LLD)."
      },
      {
        "cardId": "multi-19_core_abd_preperitoneal_fat",
        "taxonomyId": "core_abd_preperitoneal_fat",
        "label": "Evaluasi sistematis Preperitoneal Fat Line",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ urologi: Preperitoneal fat line kanan dan kiri tampak jelas dan simetris."
      },
      {
        "cardId": "multi-19_core_abd_psoas_line",
        "taxonomyId": "core_abd_psoas_line",
        "label": "Evaluasi sistematis Psoas Line Kanan & Kiri",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ urologi: Garis psoas (psoas line) kanan dan kiri tampak tegas serta simetris."
      },
      {
        "cardId": "multi-19_core_abd_renal_contour",
        "taxonomyId": "core_abd_renal_contour",
        "label": "Evaluasi sistematis Kontur Kedua Ginjal",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ urologi: Kontur ginjal kanan tampak normal, sedangkan kontur ginjal kiri tampak sedikit membesar."
      },
      {
        "cardId": "multi-19_core_abd_bowel_gas",
        "taxonomyId": "core_abd_bowel_gas",
        "label": "Evaluasi sistematis Distribusi Udara Usus & Fekal Material",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ urologi: Distribusi udara usus normal merata hingga kavum pelvis tanpa dilatasi usus halus maupun kolon."
      },
      {
        "cardId": "multi-19_cond_1",
        "taxonomyId": "cond_stone_count_side",
        "label": "Sisi dan jumlah batu radioopak bilateral (kiri cetak pelviokaliks + kanan multipel kaliks)",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Bilateral: staghorn besar di ginjal kiri DAN multipel batu kaliks di ginjal kanan (jangan berhenti setelah melihat batu besar di kiri!). (Pencegahan bias Satisfaction of Search - melewatkan nefrolitiasis multipel di ginjal kanan mengurangi poin signifikan.)"
      },
      {
        "cardId": "multi-19_cond_2",
        "taxonomyId": "cond_stone_vertebral_level",
        "label": "Tinggi proyeksi batu terhadap korpus vertebra lumbalis (paravertebral kiri VL 1-3 & kanan VTh 12-VL 2) + konfirmasi ureter & vesika urinaria bersih",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Sebutkan level vertebra lokasi batu serta telusuri jalur prosesus transversus VL hingga suprasimfisis. (Standar pelaporan radiologi urologi wajib mengaitkan posisi batu dengan landmark tulang vertebra/pelvis.)"
      },
      {
        "cardId": "multi-19_cond_3",
        "taxonomyId": "cond_stone_size_shape",
        "label": "Morfologi Staghorn Calculus (batu cetak tanduk rusa) pada sistem pelviokaliks kiri",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Bentuk bercabang mencetak pelvis renalis dan kaliks mayor-minor kiri. (Morfologi staghorn mengarahkan etiologi batu infeksi (struvit / magnesium amonium fosfat) dan tatalaksana bedah (PCNL, bukan ESWL tunggal).)"
      },
      {
        "cardId": "multi-19_cond_4",
        "taxonomyId": "cond_stone_renal_psoas",
        "label": "Evaluasi kontur ginjal & keutuhan psoas line kanan-kiri",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Kontur ginjal kiri sedikit membesar, kedua psoas line masih tegas. (Menilai tanda tidak langsung hidronefrosis atau komplikasi abses perinefrik/psoas.)"
      },
      {
        "cardId": "trap_m19_supine_afl",
        "taxonomyId": "core_abd_air_fluid_level",
        "label": "Melaporkan 'tidak tampak air-fluid level patologis' seolah dapat dievaluasi pada foto BNO Supine tunggal",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Jebakan Proyeksi BNO 1 Posisi Supine: Air-Fluid Level TIDAK DAPAT Dinilai!: BNO urologi diambil dalam 1 posisi AP Supine (sinar vertikal). Air-fluid level hanya bisa dinilai jika terdapat posisi Erect atau LLD. Kalimat tepat: \"Air-fluid level tidak dapat dinilai karena pemeriksaan dilakukan pada 1 posisi AP Supine.\""
      },
      {
        "cardId": "trap_m19_miss_right_stones",
        "taxonomyId": "cond_stone_count_side",
        "label": "Menyatakan ginjal kanan sepenuhnya bersih tanpa bayangan batu radioopak",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Bias Satisfaction of Search: Perhatikan Ginjal KANAN Juga Memiliki Batu Kaliks Multipel!: Batu staghorn raksasa di kiri sangat mencolok mata, namun di paravertebral kanan setinggi VTh 12-VL 2 jelas tampak 5-6 batu radioopak kaliks. Selalu bandingkan kanan dan kiri! Kalimat tepat: \"Tampak nefrolitiasis bilateral berupa staghorn calculus di ginjal kiri dan nefrolitiasis multipel di kaliks ginjal kanan.\""
      },
      {
        "cardId": "trap_m19_cxr_items",
        "taxonomyId": "core_cxr_hila",
        "label": "Menilai penebalan kedua hilus paru, sudut karina, dan garis pleura viseralis",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ: Item Ini Khusus Foto Toraks!: Pada foto BNO urologi, gunakan 8 item sistematis Foto Polos Abdomen. Kalimat tepat: \"Evaluasi preperitoneal fat line, psoas line, kontur ginjal, udara usus, batu traktus urinarius, dan tulang lumbosakral-pelvis.\""
      },
      {
        "cardId": "trap_m19_vesicolith",
        "taxonomyId": "cond_stone_vertebral_level",
        "label": "Melaporkan vesikolitiasis berlapis konsentris besar di atas simfisis pubis",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Kavum Pelvis Suprasimfisis Bersih: Batu Berada di Ginjal (Nefrolitiasis), Bukan di Buli!: Pada kavum pelvis di atas simfisis pubis hanya tampak bayangan udara rektosigmoid tanpa batu radioopak. Kalimat tepat: \"Tidak tampak bayangan batu radioopak pada proyeksi ureter maupun vesika urinaria.\""
      },
      {
        "cardId": "trap_m19_msk_dinnerfork",
        "taxonomyId": "cond_fx_displacement_angulation",
        "label": "Evaluasi lempeng epifisis terbuka dan angulasi fragmen distal ke dorsal",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Organ: Item Ini Milik Foto Fraktur Ekstremitas!: Tidak relevan pada pembacaan foto BNO. Kalimat tepat: \"Tulang vertebra lumbosakral dan pelvis kesan intak.\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "cond_stone_count_side",
        "label": "Sisi dan jumlah batu radioopak bilateral (kiri cetak pelviokaliks + kanan multipel kaliks)",
        "expectedValue": "Bilateral: staghorn besar di ginjal kiri DAN multipel batu kaliks di ginjal kanan (jangan berhenti setelah melihat batu besar di kiri!).",
        "whyMandatory": "Pencegahan bias Satisfaction of Search - melewatkan nefrolitiasis multipel di ginjal kanan mengurangi poin signifikan."
      },
      {
        "taxonomyId": "cond_stone_vertebral_level",
        "label": "Tinggi proyeksi batu terhadap korpus vertebra lumbalis (paravertebral kiri VL 1-3 & kanan VTh 12-VL 2) + konfirmasi ureter & vesika urinaria bersih",
        "expectedValue": "Sebutkan level vertebra lokasi batu serta telusuri jalur prosesus transversus VL hingga suprasimfisis.",
        "whyMandatory": "Standar pelaporan radiologi urologi wajib mengaitkan posisi batu dengan landmark tulang vertebra/pelvis."
      },
      {
        "taxonomyId": "cond_stone_size_shape",
        "label": "Morfologi Staghorn Calculus (batu cetak tanduk rusa) pada sistem pelviokaliks kiri",
        "expectedValue": "Bentuk bercabang mencetak pelvis renalis dan kaliks mayor-minor kiri.",
        "whyMandatory": "Morfologi staghorn mengarahkan etiologi batu infeksi (struvit / magnesium amonium fosfat) dan tatalaksana bedah (PCNL, bukan ESWL tunggal)."
      },
      {
        "taxonomyId": "cond_stone_renal_psoas",
        "label": "Evaluasi kontur ginjal & keutuhan psoas line kanan-kiri",
        "expectedValue": "Kontur ginjal kiri sedikit membesar, kedua psoas line masih tegas.",
        "whyMandatory": "Menilai tanda tidak langsung hidronefrosis atau komplikasi abses perinefrik/psoas."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Nefrolitiasis Bilateral (Staghorn Calculus Sinistra & Nefrolitiasis Multipel Dextra)",
      "fkuiImpression": "Gambaran bayangan radioopak berbentuk staghorn pada proyeksi pelviokaliks ginjal kiri setinggi VL 1-3 disertai multipel bayangan radioopak pada proyeksi kaliks ginjal kanan setinggi VTh 12-VL 2, sesuai dengan Nefrolitiasis Bilateral (Staghorn Calculus Sinistra dan Nefrolitiasis Multipel Dextra).",
      "differentialDiagnoses": [
        "Batu struvit (magnesium amonium fosfat / infeksi) bilateral - sangat khas membentuk staghorn pada perempuan dengan ISK berulang",
        "Batu kalsium oksalat / kalsium fosfat radioopak multipel",
        "Nefrokalsinosis meduler (disingkirkan karena batu mengisi lumen pelviokaliks, bukan parenkim piramid difus)"
      ],
      "technicalLimitationNote": "Foto BNO AP supine mencakup diafragma hingga simfisis pubis, marker R sesuai, eksposi dan persiapan cukup (dengan catatan tampak 1 artefak peniti kecil di luar area traktus urinarius kiri atas); secara teknis foto sangat layak baca.",
      "immediateAction": "Analgesik adekuat, cek fungsi ginjal (ureum/kreatinin), urinalisis & kultur urin (batu struvit erat dengan ISK pemecah urea Proteus sp.), USG ginjal/CT urologi non-kontras, dan rujuk Urologi untuk PCNL.",
      "fullOralScript": "Selamat pagi Dok, perkenalkan saya dokter jaga, izin membaca foto polos abdomen (BNO) atas nama Ny. Murniati, 51 tahun, dengan klinis nyeri pinggang, ISK berulang, dan nyeri ketok CVA kiri positif. Dipasang sesuai marker R di kanan pasien. Ini adalah foto BNO satu posisi AP supine, mencakup kedua kubah diafragma hingga simfisis pubis, eksposi cukup, layak baca. Pada pembacaan sistematis: preperitoneal fat line dan psoas line kanan-kiri tampak tegas simetris; kontur ginjal kanan normal sedangkan ginjal kiri sedikit membesar; distribusi udara usus normal tanpa dilatasi, air-fluid level tidak dinilai pada posisi supine tunggal. Pada penelusuran traktus urinarius, tampak bayangan radioopak besar bercabang menyerupai tanduk rusa (staghorn calculus) di paravertebral kiri setinggi korpus VL 1-3 yang mencetak sistem pelviokaliks ginjal kiri, serta tampak multipel bayangan radioopak berbatas tegas di proyeksi kaliks ginjal kanan setinggi VTh 12-VL 2; sepanjang jalur kedua ureter dan proyeksi vesika urinaria suprasimfisis tidak tampak batu radioopak. Tulang lumbosakral dan pelvis kesan intak; tampak 1 artefak peniti kecil di sisi kiri atas. Kesan: Nefrolitiasis bilateral berupa Staghorn Calculus Sinistra dan Nefrolitiasis Multipel Dextra. Terima kasih Dok.",
      "vivaQuestions": [
        {
          "question": "Sebutkan komposisi jenis batu saluran kemih yang tampak radioopak vs radiolusen pada foto polos BNO!",
          "expectedAnswer": "Batu radioopak kuat: Kalsium oksalat dan kalsium fosfat; Radioopak sedang (semi-opak): Magnesium amonium fosfat (struvit - penyebab tersering staghorn) dan sistin; Radiolusen (tidak tampak pada BNO polos, memerlukan USG atau CT non-kontras): Batu asam urat (uric acid) dan batu xantin/indinavir."
        },
        {
          "question": "Di mana 3 titik penyempitan fisiologis ureter yang paling sering menjadi tempat tersangkutnya batu ureter pada foto BNO?",
          "expectedAnswer": "(1) Ureteropelvic junction (UPJ - setinggi prosesus transversus VL 2), (2) Persilangan ureter dengan pembuluh darah iliaka komunis di tepi panggul (setinggi artikulasio sakroiliaka / linea innominata), dan (3) Ureterovesical junction (UVJ - titik tersempit di kavum pelvis medial dari spina iskiadika sebelum masuk buli)."
        }
      ]
    }
  },
  {
    "id": "multi-20",
    "number": 20,
    "title": "Fraktur Distal Radius Sinistra (Fraktur Colles) + Avulsi Stiloideus Ulna",
    "blindTitle": "Kasus #20: Foto Polos Pergelangan Tangan Sinistra - Nyeri Pasca Jatuh Menumpu Tangan",
    "subtitle": "Kompetensi Inti Tulang FKUI: Rule of Twos (AP & Lateral), 5+1 Item Tulang, Angulasi Dorsal ('Dinner-Fork'), & Evaluasi Ulna/DRUJ",
    "organCategory": "muskuloskeletal",
    "modality": "Foto Rontgen Muskuloskeletal",
    "projection": "AP dan Lateral Pergelangan Tangan (Wrist Joint) Sinistra",
    "isEnrichment": false,
    "isEmergency": false,
    "difficulty": "sedang",
    "fkuiReferenceMatch": "Kompetensi Inti Radiologi Tulang FKUI (hlm. 42-44): Fraktur Distal Radius Ekstraartikular Angulasi Dorsal (Fraktur Colles)",
    "image": {
      "localPath": "assets/cases/multi-20-colles-fracture.jpg",
      "filename": "multi-20-colles-fracture.jpg",
      "width": 1267,
      "height": 1400,
      "markerText": "L (Sinistra - tampak jelas di bagian atas tengah pada panel proyeksi Lateral).",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:Colles' Fracture of Radius.jpg",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Colles%27_Fracture_of_Radius.jpg",
        "author": "Lucien Monfils",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
      }
    },
    "vignette": {
      "patientName": "Ny. Sri Wahyuni",
      "age": 63,
      "sex": "Perempuan",
      "dob": "12-02-1963",
      "mrn": "RM-03-902341",
      "examDate": "06-12-2026",
      "addressPhone": "Jl. Cikini Raya No. 52, Jakarta Pusat / 0812-1009-8877",
      "referringDoctor": "dr. Dimas, Sp.OT (0811-8899-0011)",
      "chiefComplaint": "Nyeri hebat, bengkak, dan pergelangan tangan kiri tampak bengkok setelah terpeleset di kamar mandi dengan posisi menahan tubuh menggunakan telapak tangan terbuka (FOOSH) 2 jam lalu.",
      "historyBrief": "Pasien perempuan pascamenopause terpeleset dengan tangan kiri ekstensi menumpu lantai (Fall On an Outstretched Hand). Tidak ada luka robek terbuka.",
      "physicalExam": "Regio wrist sinistra: tampak bengkak dan deformitas menyerupai punggung garpu (dinner-fork deformity), kulit utuh (tertutup), nyeri tekan lokal (+), krepitasi (+), pulsasi a. radialis kuat, CRT < 2 detik, fungsi sensorik-motorik n. medianus/ulnaris/radialis distal masih baik, nyeri gerak terbatas.",
      "vitals": {
        "bp": "138/82 mmHg",
        "hr": "92 x/menit",
        "rr": "20 x/menit",
        "temp": "36,7 C",
        "spo2": "99% udara ruang"
      },
      "clinicalIndication": "Evaluasi radiologis atas keluhan: Nyeri hebat, bengkak, dan pergelangan tangan kiri tampak bengkok setelah terpeleset di kamar mandi dengan posisi menahan tubuh menggunakan telapak tangan terbuka (FOOSH) 2 jam lalu.",
      "requestedExamPosition": "Foto Rontgen Muskuloskeletal - Proyeksi AP dan Lateral Pergelangan Tangan (Wrist Joint) Sinistra",
      "doorPrompt": "Pasien perempuan 63 tahun jatuh menumpu telapak tangan kiri 2 jam lalu dan mengalami deformitas pergelangan tangan. Lakukan pembacaan sistematis foto tulang sesuai 5 poin wajib FKUI dan deskripsi lengkap fraktur, lalu sampaikan kesan!"
    },
    "adequacy": {
      "framework": "Rule of Twos (Foto Tulang & Sendi)",
      "isAdequate": true,
      "ctrValid": false,
      "ctrInvalidReason": "Bukan foto toraks; evaluasi kelayakan menggunakan kaidah Rule of Twos (2 Proyeksi & 2 Sendi).",
      "projection": "AP dan Lateral Pergelangan Tangan (Wrist Joint) Sinistra",
      "position": "Terpenuhi! Tersedia 2 proyeksi tegak lurus berdampingan: proyeksi AP (panel kiri) dan proyeksi Lateral (panel kanan) - angulasi dorsal hanya tampak jelas pada proyeksi Lateral!",
      "markerAndFov": "Marker L (sinistra) tampak jelas. Cakupan sendi: Fokus regio wrist mencakup distal radius-ulna, sendi radioulnar distal (DRUJ), radiokarpal, tulang-tulang karpal, hingga basis metakarpal.",
      "penetration": "Penetrasi dual-kontras sangat baik: pola trabekula, korteks tulang, dan pembengkakan jaringan lunak di sekitar pergelangan tangan tampak tajam.",
      "inspiration": "Two Joints (Cakupan 2 Sendi): Fokus regio wrist mencakup distal radius-ulna, sendi radioulnar distal (DRUJ), radiokarpal, tulang-tulang karpal, hingga basis metakarpal.",
      "rotation": "Two Views (Proyeksi Ortogonal): Terpenuhi! Tersedia 2 proyeksi tegak lurus berdampingan: proyeksi AP (panel kiri) dan proyeksi Lateral (panel kanan) - angulasi dorsal hanya tampak jelas pada proyeksi Lateral!",
      "magnification": "Tidak menggunakan CTR (khusus foto toraks); perhatikan kesegarisan sumbu tulang pada AP dan Lateral.",
      "angulation": "Marker L (sinistra) tampak jelas.",
      "verdict": "Layak baca (memenuhi kriteria foto tulang/sendi)",
      "oralScript": "Foto polos regio wrist sinistra proyeksi AP dan Lateral (memenuhi 2 proyeksi tegak lurus), marker L sesuai, eksposi cukup memperlihatkan korteks, trabekula, dan jaringan lunak; foto layak baca."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_msk_alignment",
        "label": "Alignment (Kesegarisan Tulang & Sendi)",
        "abcdefTag": "A - Alignment",
        "status": "abnormal",
        "findingText": "Tampak gangguan kesegarisan pada distal os radius sinistra: pada proyeksi Lateral tampak pergeseran (displacement) dan angulasi fragmen distal radius ke arah DORSAL (dorsal tilt / dinner-fork deformity), disertai sedikit impaksi/pemendekan radius (radial shortening) pada proyeksi AP.",
        "verbalScript": "Alignment: tampak gangguan kesegarisan pada distal os radius sinistra berupa displacement dan angulasi fragmen distal ke arah dorsal pada proyeksi lateral (dinner-fork deformity) disertai sedikit pemendekan radius."
      },
      {
        "taxonomyId": "core_msk_bone_density",
        "label": "Densitas & Trabekulasi Tulang",
        "abcdefTag": "B - Bone Density",
        "status": "abnormal",
        "findingText": "Densitas mineral tulang secara umum tampak sedikit menurun difus dengan korteks agak menipis sesuai usia lanjut (osteopenia).",
        "verbalScript": "Densitas tulang: tampak penurunan ringan densitas trabekular tulang sesuai osteopenia usia lanjut."
      },
      {
        "taxonomyId": "core_msk_cortex_periosteum",
        "label": "Korteks & Periosteum",
        "abcdefTag": "B - Cortex & Periosteum",
        "status": "abnormal",
        "findingText": "Tampak diskontinuitas komplit korteks metafisis distal os radius (step-off korteks dorsal & volar jelas pada proyeksi Lateral) serta diskontinuitas korteks pada prosesus stiloideus os ulna; tidak tampak reaksi periosteal kronik maupun lesi litik/blastik patologis.",
        "verbalScript": "Korteks dan periosteum: tampak diskontinuitas korteks komplit pada metafisis distal radius serta prosesus stiloideus ulna sinistra, tanpa reaksi periosteal maupun tanda fraktur patologis akibat tumor."
      },
      {
        "taxonomyId": "core_msk_fracture_lesion",
        "label": "Kelainan Tulang (Deskripsi Fraktur Lengkap)",
        "abcdefTag": "B - Bone Integrity / Fracture",
        "status": "abnormal",
        "findingText": "1) Fraktur komplit garis transversal disertai sedikit impaksi pada metafisis 1/3 distal os radius sinistra (+/- 2 cm proksimal permukaan sendi radiokarpal, ekstraartikular). 2) Disertai fraktur avulsi komplit pada pangkal prosesus stiloideus os ulna sinistra. Tulang-tulang karpal (skafoid, lunatum, dll.) dan metakarpal yang tervisualisasi kesan intak.",
        "verbalScript": "Kelainan tulang: tampak garis fraktur komplit arah transversal ekstraartikular pada metafisis distal os radius sinistra, disertai fraktur avulsi pada prosesus stiloideus os ulna sinistra. Tulang-tulang karpal dan metakarpal yang tervisualisasi kesan intak."
      },
      {
        "taxonomyId": "core_msk_joint_space",
        "label": "Celah Sendi & Permukaan Artikular",
        "abcdefTag": "C - Cartilage / Joint Space",
        "status": "normal",
        "findingText": "Garis fraktur radius tidak menembus permukaan artikular sendi radiokarpal (ekstraartikular); tidak tampak dislokasi radiokarpal maupun perilunatum, perlu evaluasi stabilitas sendi radioulnar distal (DRUJ).",
        "verbalScript": "Celah sendi: permukaan artikular radiokarpal dan interkarpal utuh tanpa ekstensi intraartikular maupun dislokasi; sendi radioulnar distal perlu dievaluasi terkait avulsi stiloideus ulna."
      },
      {
        "taxonomyId": "core_msk_soft_tissue",
        "label": "Jaringan Lunak (Soft Tissue)",
        "abcdefTag": "S - Soft Tissue",
        "status": "abnormal",
        "findingText": "Tampak pembengkakan jaringan lunak (soft tissue swelling) yang jelas di aspek dorsal dan volar pergelangan tangan kiri tanpa bayangan benda asing maupun udara subkutis.",
        "verbalScript": "Jaringan lunak: tampak pembengkakan jaringan lunak di sekitar pergelangan tangan kiri, tanpa bayangan udara subkutis maupun benda asing radioopak."
      }
    ],
    "ctrMeasurement": null,
    "rois": [
      {
        "id": "roi-m20-ap-radius-fx",
        "label": "Garis Fraktur Transversal Metafisis Distal Radius (Proyeksi AP)",
        "category": "pathology",
        "taxonomyId": "core_msk_fracture_lesion",
        "x": 31.0,
        "y": 48.0,
        "r": 10.0,
        "finding": "Garis fraktur komplit transversal ekstraartikular disertai impaksi ringan pada metafisis distal radius kiri.",
        "teachingTip": "Konvensi mutlak ortopedi: sebut arah angulasi/pergeseran berdasarkan fragmen DISTAL terhadap fragmen proksimal (dorsal = Colles; volar = Smith)."
      },
      {
        "id": "roi-m20-lat-dorsal-tilt",
        "label": "Angulasi & Displacement Dorsal - 'Dinner-Fork' (Proyeksi Lateral)",
        "category": "pathology",
        "taxonomyId": "core_msk_alignment",
        "x": 72.0,
        "y": 44.0,
        "r": 11.0,
        "finding": "Pada proyeksi Lateral tampak korteks patah dan kemiringan permukaan sendi radius ke arah dorsal (kiri panel lateral).",
        "teachingTip": "Konvensi mutlak ortopedi: sebut arah angulasi/pergeseran berdasarkan fragmen DISTAL terhadap fragmen proksimal (dorsal = Colles; volar = Smith)."
      },
      {
        "id": "roi-m20-ulnar-styloid",
        "label": "Fraktur Avulsi Prosesus Stiloideus Os Ulna Sinistra",
        "category": "pathology",
        "taxonomyId": "core_msk_fracture_lesion",
        "x": 11.0,
        "y": 41.0,
        "r": 6.0,
        "finding": "Fragmen avulsi pada ujung prosesus stiloideus ulna yang sering menyertai Fraktur Colles.",
        "teachingTip": "Konvensi mutlak ortopedi: sebut arah angulasi/pergeseran berdasarkan fragmen DISTAL terhadap fragmen proksimal (dorsal = Colles; volar = Smith)."
      },
      {
        "id": "roi-m20-carpal-joints",
        "label": "Celah Sendi Radiokarpal & Tulang Karpal Utuh",
        "category": "anatomy",
        "taxonomyId": "core_msk_joint_space",
        "x": 28.0,
        "y": 38.0,
        "r": 8.0,
        "finding": "Garis fraktur tidak menembus celah sendi radiokarpal; skafoid dan lunatum tampak intak.",
        "teachingTip": "Konvensi mutlak ortopedi: sebut arah angulasi/pergeseran berdasarkan fragmen DISTAL terhadap fragmen proksimal (dorsal = Colles; volar = Smith)."
      },
      {
        "id": "roi-m20-soft-tissue",
        "label": "Pembengkakan Jaringan Lunak Pergelangan Tangan",
        "category": "pathology",
        "taxonomyId": "core_msk_soft_tissue",
        "x": 83.0,
        "y": 32.0,
        "r": 9.0,
        "finding": "Penebalan bayangan jaringan lunak di sekitar pergelangan tangan pascatrauma akut.",
        "teachingTip": "Konvensi mutlak ortopedi: sebut arah angulasi/pergeseran berdasarkan fragmen DISTAL terhadap fragmen proksimal (dorsal = Colles; volar = Smith)."
      }
    ],
    "triageDeck": [
      {
        "cardId": "multi-20_ritual_id_req",
        "taxonomyId": "ritual_request_form_6items",
        "label": "Salam, konfirmasi identitas pasien & 6 komponen surat pengantar, serta pasang film sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Ritual pembuka universal (Lapis 1) pada seluruh stasiun radiologi OSCE KKD 3 FKUI sebelum menilai kelayakan teknis."
      },
      {
        "cardId": "multi-20_adeq_rule2",
        "taxonomyId": "adeq_msk_two_views",
        "label": "Memverifikasi kelayakan Rule of Twos (minimal 2 proyeksi AP/Lateral, cakupan sendi, marker sisi & eksposi korteks-soft tissue)",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Kelayakan baku foto tulang dan sendi FKUI agar angulasi dorsal/volar atau dislokasi sendi pasangan tidak terlewat."
      },
      {
        "cardId": "multi-20_core_msk_alignment",
        "taxonomyId": "core_msk_alignment",
        "label": "Evaluasi sistematis Alignment (Kesegarisan Tulang & Sendi)",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Alignment: tampak gangguan kesegarisan pada distal os radius sinistra berupa displacement dan angulasi fragmen distal ke arah dorsal pada proyeksi lateral (dinner-fork deformity) disertai sedikit pemendekan radius."
      },
      {
        "cardId": "multi-20_core_msk_bone_density",
        "taxonomyId": "core_msk_bone_density",
        "label": "Evaluasi sistematis Densitas & Trabekulasi Tulang",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Densitas tulang: tampak penurunan ringan densitas trabekular tulang sesuai osteopenia usia lanjut."
      },
      {
        "cardId": "multi-20_core_msk_cortex_periosteum",
        "taxonomyId": "core_msk_cortex_periosteum",
        "label": "Evaluasi sistematis Korteks & Periosteum",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Korteks dan periosteum: tampak diskontinuitas korteks komplit pada metafisis distal radius serta prosesus stiloideus ulna sinistra, tanpa reaksi periosteal maupun tanda fraktur patologis akibat tumor."
      },
      {
        "cardId": "multi-20_core_msk_fracture_lesion",
        "taxonomyId": "core_msk_fracture_lesion",
        "label": "Evaluasi sistematis Kelainan Tulang (Deskripsi Fraktur Lengkap)",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Kelainan tulang: tampak garis fraktur komplit arah transversal ekstraartikular pada metafisis distal os radius sinistra, disertai fraktur avulsi pada prosesus stiloideus os ulna sinistra. Tulang-tulang karpal dan metakarpal yang tervisualisasi kesan intak."
      },
      {
        "cardId": "multi-20_cond_1",
        "taxonomyId": "cond_fx_bone_side",
        "label": "Nama tulang & sisi tepat: metafisis distal os radius sinistra (+ prosesus stiloideus os ulna sinistra)",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Os radius sinistra 1/3 distal / metafisis distal. (Ketepatan nama tulang dan sisi (marker L = sinistra) adalah syarat keselamatan pasien mutlak.)"
      },
      {
        "cardId": "multi-20_cond_2",
        "taxonomyId": "cond_fx_completeness",
        "label": "Ekstensi & pola garis fraktur: komplit, arah transversal disertai impaksi ringan",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Fraktur komplit transversal metafisis distal radius. (Kompetensi resmi FKUI (Penyamaan Persepsi hlm. 44: menyebutkan jenis fraktur).)"
      },
      {
        "cardId": "multi-20_cond_3",
        "taxonomyId": "cond_fx_displacement_angulation",
        "label": "Kedudukan fragmen DISTAL terhadap proksimal: displacement & angulasi ke arah DORSAL (dinner-fork deformity)",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Angulasi dan pergeseran fragmen distal ke dorsal pada proyeksi Lateral. (Ciri definisi Fraktur Colles (membedakannya dari Fraktur Smith yang berangulasi ke arah volar/palmar!).)"
      },
      {
        "cardId": "multi-20_cond_4",
        "taxonomyId": "cond_fx_articular",
        "label": "Status keterlibatan sendi: ekstraartikular vs intraartikular",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Ekstraartikular (garis fraktur tidak masuk ke celah sendi radiokarpal). (Menentukan stabilitas reduksi dan risiko osteoartritis pascatrauma.)"
      },
      {
        "cardId": "multi-20_cond_5",
        "taxonomyId": "cond_fx_adjacent_joints_ulna",
        "label": "Evaluasi tulang pasangan: fraktur avulsi prosesus stiloideus ulna sinistra & sendi DRUJ",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Tampak fraktur avulsi prosesus stiloideus os ulna sinistra (tampak jelas pada panel AP kiri!). (Sekitar 50-60% Fraktur Colles disertai avulsi stiloideus ulna; melewatkannya adalah jebakan Satisfaction of Search klasik!)"
      },
      {
        "cardId": "trap_m20_volar_smith",
        "taxonomyId": "cond_fx_displacement_angulation",
        "label": "Melaporkan angulasi fragmen distal ke arah volar/palmar (Fraktur Smith / garden-spade)",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Arah Angulasi Terbalik: Lihat Ibu Jari & Metakarpal I untuk Membedakan Volar vs Dorsal!: Pada panel Lateral (kanan), sisi telapak/volar adalah sisi tempat metakarpal I (ibu jari) menonjol ke kanan, sedangkan sisi punggung tangan (dorsal) berada di kiri panel lateral. Fragmen distal radius miring/bergeser ke arah DORSAL = Fraktur Colles! Kalimat tepat: \"Tampak displacement dan angulasi fragmen distal radius ke arah dorsal sesuai Fraktur Colles.\""
      },
      {
        "cardId": "trap_m20_one_view_ok",
        "taxonomyId": "adeq_msk_two_views",
        "label": "Menyatakan 1 proyeksi AP saja sudah cukup untuk menilai dinner-fork deformity secara akurat",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Pelanggaran Rule of Twos: Angulasi Dorsal Tidak Terlihat pada Proyeksi AP Tunggal!: Pada panel AP saja, fraktur impaksi distal radius sering hanya tampak sebagai garis sklerotik halus. Proyeksi Lateral wajib ada untuk mengukur dorsal tilt / dinner-fork deformity. Kalimat tepat: \"Foto memenuhi Rule of Twos dengan 2 proyeksi tegak lurus AP dan Lateral.\""
      },
      {
        "cardId": "trap_m20_ulna_intact",
        "taxonomyId": "cond_fx_adjacent_joints_ulna",
        "label": "Menyatakan prosesus stiloideus os ulna sinistra sepenuhnya utuh/intak",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Cek Ulang Panel AP Sisi Ulnar: Tampak Fraktur Avulsi Prosesus Stiloideus Ulna!: Pada tepi kiri panel AP (x=11%, y=41%) tampak fragmen kecil prosesus stiloideus ulna terlepas dari kaput ulna. Kalimat tepat: \"Disertai fraktur avulsi pada prosesus stiloideus os ulna sinistra.\""
      },
      {
        "cardId": "trap_m20_cxr_pira",
        "taxonomyId": "adeq_cxr_inspiration",
        "label": "Menghitung kecukupan inspirasi iga posterior ke-10 dan rasio kardiotorasik (CTR)",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ: Ganti PIRA Toraks Menjadi Rule of Twos & 5 Poin Foto Tulang!: Pada foto muskuloskeletal, kelayakan dinilai dengan Rule of Twos (2 proyeksi, 2 sendi, marker, eksposi tulang+soft tissue), dan pembacaan mengikuti 5+1 poin tulang FKUI. Kalimat tepat: \"Gunakan Alignment, Densitas tulang, Korteks, Kelainan tulang, Celah sendi, dan Jaringan lunak.\""
      },
      {
        "cardId": "trap_m20_abd_gas",
        "taxonomyId": "core_abd_bowel_gas",
        "label": "Distribusi udara usus aturan 3-6-9 dan preperitoneal fat line",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ: Item Ini Khusus Foto Polos Abdomen!: Tidak relevan pada foto pergelangan tangan. Kalimat tepat: \"Gunakan 5+1 item wajib Foto Tulang FKUI.\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "cond_fx_bone_side",
        "label": "Nama tulang & sisi tepat: metafisis distal os radius sinistra (+ prosesus stiloideus os ulna sinistra)",
        "expectedValue": "Os radius sinistra 1/3 distal / metafisis distal.",
        "whyMandatory": "Ketepatan nama tulang dan sisi (marker L = sinistra) adalah syarat keselamatan pasien mutlak."
      },
      {
        "taxonomyId": "cond_fx_completeness",
        "label": "Ekstensi & pola garis fraktur: komplit, arah transversal disertai impaksi ringan",
        "expectedValue": "Fraktur komplit transversal metafisis distal radius.",
        "whyMandatory": "Kompetensi resmi FKUI (Penyamaan Persepsi hlm. 44: menyebutkan jenis fraktur)."
      },
      {
        "taxonomyId": "cond_fx_displacement_angulation",
        "label": "Kedudukan fragmen DISTAL terhadap proksimal: displacement & angulasi ke arah DORSAL (dinner-fork deformity)",
        "expectedValue": "Angulasi dan pergeseran fragmen distal ke dorsal pada proyeksi Lateral.",
        "whyMandatory": "Ciri definisi Fraktur Colles (membedakannya dari Fraktur Smith yang berangulasi ke arah volar/palmar!)."
      },
      {
        "taxonomyId": "cond_fx_articular",
        "label": "Status keterlibatan sendi: ekstraartikular vs intraartikular",
        "expectedValue": "Ekstraartikular (garis fraktur tidak masuk ke celah sendi radiokarpal).",
        "whyMandatory": "Menentukan stabilitas reduksi dan risiko osteoartritis pascatrauma."
      },
      {
        "taxonomyId": "cond_fx_adjacent_joints_ulna",
        "label": "Evaluasi tulang pasangan: fraktur avulsi prosesus stiloideus ulna sinistra & sendi DRUJ",
        "expectedValue": "Tampak fraktur avulsi prosesus stiloideus os ulna sinistra (tampak jelas pada panel AP kiri!).",
        "whyMandatory": "Sekitar 50-60% Fraktur Colles disertai avulsi stiloideus ulna; melewatkannya adalah jebakan Satisfaction of Search klasik!"
      },
      {
        "taxonomyId": "cond_fx_soft_tissue",
        "label": "Pembengkakan jaringan lunak (soft tissue swelling) tanpa udara subkutis",
        "expectedValue": "Soft tissue swelling dorsal/volar wrist (+), udara jaringan lunak (-).",
        "whyMandatory": "Bagian dari 5 poin wajib pembacaan foto tulang FKUI."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Fraktur Distal Os Radius Sinistra Tipe Colles disertai Fraktur Avulsi Prosesus Stiloideus Os Ulna Sinistra",
      "fkuiImpression": "Gambaran fraktur komplit transversal ekstraartikular pada metafisis distal os radius sinistra dengan displacement dan angulasi fragmen distal ke arah dorsal (Fraktur Colles sinistra), disertai fraktur avulsi prosesus stiloideus os ulna sinistra dan pembengkakan jaringan lunak sekitar.",
      "differentialDiagnoses": [
        "Fraktur Colles sinistra (diagnosis utama - angulasi dorsal ekstraartikular)",
        "Fraktur Barton dorsal (disingkirkan karena garis fraktur tidak intraartikular disertai dislokasi radiokarpal)",
        "Fraktur Smith (kebalikannya: angulasi fragmen distal ke arah volar)"
      ],
      "technicalLimitationNote": "Foto polos regio wrist sinistra proyeksi AP dan Lateral (memenuhi 2 proyeksi tegak lurus), marker L sesuai, eksposi cukup memperlihatkan korteks, trabekula, dan jaringan lunak; foto layak baca.",
      "immediateAction": "Pemeriksaan status neurovaskular distal (a. radialis, n. medianus - risiko sindrom terowongan karpal akut!), analgesik/hematoma block, reduksi tertutup & imobilisasi gips/splint, serta kontrol rontgen pascareduksi.",
      "fullOralScript": "Selamat pagi Dok, perkenalkan saya dokter jaga, izin membaca foto rontgen atas nama Ny. Sri Wahyuni, 63 tahun, dengan klinis nyeri dan deformitas pergelangan tangan kiri pasca jatuh menumpu telapak tangan. Foto dipasang sesuai marker L. Ini adalah foto polos regio pergelangan tangan (wrist) sinistra proyeksi AP dan Lateral, memenuhi dua proyeksi tegak lurus, eksposi cukup memperlihatkan tulang dan jaringan lunak; foto layak baca. Pada pembacaan sistematis foto tulang: pertama, alignment tampak gangguan kesegarisan berupa displacement dan angulasi fragmen distal radius ke arah dorsal pada proyeksi lateral (dinner-fork deformity) disertai sedikit pemendekan radius. Kedua, densitas tulang sedikit menurun sesuai osteopenia usia lanjut. Ketiga, celah sendi radiokarpal dan interkarpal masih terjaga tanpa dislokasi. Keempat, kelainan tulang: tampak garis fraktur komplit transversal ekstraartikular pada metafisis distal os radius sinistra disertai fraktur avulsi prosesus stiloideus os ulna sinistra; tulang karpal dan metakarpal kesan intak. Kelima, jaringan lunak tampak pembengkakan di sekitar pergelangan tangan kiri tanpa udara subkutis. Kesan: Fraktur komplit metafisis distal os radius sinistra dengan angulasi dorsal sesuai Fraktur Colles sinistra disertai fraktur avulsi prosesus stiloideus ulna sinistra. Terima kasih Dok.",
      "vivaQuestions": [
        {
          "question": "Apa perbedaan mekanisme trauma dan arah angulasi antara Fraktur Colles, Fraktur Smith, dan Fraktur Galeazzi?",
          "expectedAnswer": "Fraktur Colles terjadi akibat jatuh menumpu telapak tangan ekstensi (FOOSH) menghasilkan angulasi fragmen distal radius ke DORSAL; Fraktur Smith akibat jatuh menumpu punggung tangan (fleksi) menghasilkan angulasi fragmen distal ke VOLAR; sedangkan Fraktur Galeazzi adalah fraktur diafisis 1/3 distal radius yang disertai dislokasi sendi radioulnar distal (DRUJ)."
        },
        {
          "question": "Mengapa pada deskripsi ortopedi arah angulasi/displacement SELALU menyebutkan fragmen distal terhadap fragmen proksimal?",
          "expectedAnswer": "Karena fragmen proksimal melekat pada sumbu aksial tubuh dan dikendalikan tarikan otot proksimal, sehingga manuver reduksi tertutup yang dilakukan dokter selalu menggerakkan fragmen DISTAL kembali mengikuti kedudukan fragmen proksimal."
        }
      ]
    }
  },
  {
    "id": "multi-21",
    "number": 21,
    "title": "Fraktur Komplit 1/3 Tengah-Lateral Os Klavikula Sinistra Displaced",
    "blindTitle": "Kasus #21: Foto Polos Bahu / Klavikula Sinistra - Nyeri Bahu Kiri Pasca Jatuh Sepeda",
    "subtitle": "Kompetensi Inti Tulang FKUI: Diskontinuitas Korteks Komplit, Arah Displacement Otot & Overriding, serta Skrining Apeks Paru",
    "organCategory": "muskuloskeletal",
    "modality": "Foto Rontgen Muskuloskeletal",
    "projection": "AP Klavikula / Bahu Sinistra (Mencakup Toraks Atas)",
    "isEnrichment": false,
    "isEmergency": false,
    "difficulty": "sedang",
    "fkuiReferenceMatch": "Kompetensi Inti Radiologi Tulang FKUI (hlm. 42-44): Fraktur Komplit 1/3 Tengah Klavikula Displaced & Evaluasi Apeks Paru",
    "image": {
      "localPath": "assets/cases/multi-21-clavicle-fracture.jpg",
      "filename": "multi-21-clavicle-fracture.jpg",
      "width": 1400,
      "height": 1113,
      "markerText": "L (Sinistra - tampak jelas di kanan atas gambar).",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:Medical X-Ray imaging FXJ04 nevit.jpg",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Medical_X-Ray_imaging_FXJ04_nevit.jpg",
        "author": "Nevit Dilmen",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
      }
    },
    "vignette": {
      "patientName": "Sdr. Bagas Pratama",
      "age": 24,
      "sex": "Laki-laki",
      "dob": "19-07-2002",
      "mrn": "RM-03-812044",
      "examDate": "06-12-2026",
      "addressPhone": "Jl. Salemba Bluntas No. 10, Jakarta Pusat / 0813-4421-9012",
      "referringDoctor": "dr. Raka, Sp.OT (0812-5544-3322)",
      "chiefComplaint": "Nyeri hebat pada bahu/tulang selangka kiri dan tidak mampu mengangkat lengan kiri setelah terjatuh dari sepeda motor menumpu bahu kiri 1 jam lalu.",
      "historyBrief": "Pasien terjatuh ke sisi kiri saat menghindari lubang dengan kecepatan sedang, helm terpasang, sadar penuh, tidak ada sesak napas.",
      "physicalExam": "Pasien menyangga siku kiri dengan tangan kanan; tampak deformitas menonjol dan memar di regio klavikula kiri (tanpa luka terbuka, tidak ada skin tenting iskemik), nyeri tekan dan krepitasi (+), pulsasi a. radialis kiri kuat, sensorik-motorik jari tangan kiri baik, suara napas vesikuler simetris.",
      "vitals": {
        "bp": "124/78 mmHg",
        "hr": "94 x/menit",
        "rr": "18 x/menit",
        "temp": "36,8 C",
        "spo2": "99% udara ruang"
      },
      "clinicalIndication": "Evaluasi radiologis atas keluhan: Nyeri hebat pada bahu/tulang selangka kiri dan tidak mampu mengangkat lengan kiri setelah terjatuh dari sepeda motor menumpu bahu kiri 1 jam lalu.",
      "requestedExamPosition": "Foto Rontgen Muskuloskeletal - Proyeksi AP Klavikula / Bahu Sinistra (Mencakup Toraks Atas)",
      "doorPrompt": "Pasien laki-laki 24 tahun jatuh dari motor menumpu bahu kiri 1 jam lalu. Lakukan pembacaan sistematis foto rontgen klavikula/bahu ini sesuai 5 poin wajib Foto Tulang FKUI (jangan lupa cek struktur paru di bawahnya!), lalu sampaikan kesan!"
    },
    "adequacy": {
      "framework": "Rule of Twos (Foto Tulang & Sendi)",
      "isAdequate": true,
      "ctrValid": false,
      "ctrInvalidReason": "Bukan foto toraks; evaluasi kelayakan menggunakan kaidah Rule of Twos (2 Proyeksi & 2 Sendi).",
      "projection": "AP Klavikula / Bahu Sinistra (Mencakup Toraks Atas)",
      "position": "Tersedia proyeksi AP klavikula/bahu (pada klinis klavikula idealnya dapat dilengkapi proyeksi AP cephalic tilt 15-30 derajat bila minimal displaced, namun fraktur displaced pada foto ini sudah tervisualisasi sangat jelas).",
      "markerAndFov": "Marker L (sinistra) tampak tajam di sisi kiri atas pasien. Cakupan sendi: Mencakup sendi sternoklavikular di medial dan sendi akromioklavikular serta glenohumeral kiri di lateral (memenuhi 2 sendi!).",
      "penetration": "Eksposi sangat baik: memperlihatkan korteks klavikula kanan-kiri, sendi bahu, jaringan lunak supraklavikula, sekaligus parenkim apeks paru untuk menyingkirkan pneumotoraks traumatik.",
      "inspiration": "Two Joints (Cakupan 2 Sendi): Mencakup sendi sternoklavikular di medial dan sendi akromioklavikular serta glenohumeral kiri di lateral (memenuhi 2 sendi!).",
      "rotation": "Two Views (Proyeksi Ortogonal): Tersedia proyeksi AP klavikula/bahu (pada klinis klavikula idealnya dapat dilengkapi proyeksi AP cephalic tilt 15-30 derajat bila minimal displaced, namun fraktur displaced pada foto ini sudah tervisualisasi sangat jelas).",
      "magnification": "Tidak menggunakan CTR (khusus foto toraks); perhatikan kesegarisan sumbu tulang pada AP dan Lateral.",
      "angulation": "Marker L (sinistra) tampak tajam di sisi kiri atas pasien.",
      "verdict": "Layak baca (memenuhi kriteria foto tulang/sendi)",
      "oralScript": "Foto polos klavikula/bahu proyeksi AP dengan marker L sesuai, mencakup sendi sternoklavikular dan akromioklavikular serta apeks paru, eksposi cukup; foto layak baca."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_msk_alignment",
        "label": "Alignment (Kesegarisan Tulang & Sendi)",
        "abcdefTag": "A - Alignment",
        "status": "abnormal",
        "findingText": "Tampak gangguan kesegarisan pada os klavikula sinistra: fragmen proksimal (medial) tertarik ke arah superoposterior (oleh tarikan m. sternokleidomastoideus), sedangkan fragmen distal (lateral) bergeser ke inferomedial disertai tumpang tindih (overriding / shortening). Hubungan sendi akromioklavikular, sternoklavikular, dan glenohumeral kiri tetap kongruen.",
        "verbalScript": "Alignment: tampak gangguan kesegarisan pada os klavikula sinistra di mana fragmen medial tertarik ke kranial sedangkan fragmen distal bergeser ke kaudal/inferomedial disertai overriding (tumpang tindih). Sendi glenohumeral dan akromioklavikular kiri tetap kongruen без dislokasi."
      },
      {
        "taxonomyId": "core_msk_bone_density",
        "label": "Densitas & Trabekulasi Tulang",
        "abcdefTag": "B - Bone Density",
        "status": "normal",
        "findingText": "Densitas mineral dan pola trabekulasi tulang dewasa muda dalam batas normal.",
        "verbalScript": "Densitas tulang dan trabekulasi dalam batas normal."
      },
      {
        "taxonomyId": "core_msk_cortex_periosteum",
        "label": "Korteks & Periosteum",
        "abcdefTag": "B - Cortex & Periosteum",
        "status": "abnormal",
        "findingText": "Tampak diskontinuitas komplit kedua sisi korteks pada klavikula kiri; tidak tampak reaksi periosteal lama maupun lesi litik patologis.",
        "verbalScript": "Korteks: tampak diskontinuitas korteks komplit pada batang os klavikula sinistra tanpa reaksi periosteal."
      },
      {
        "taxonomyId": "core_msk_fracture_lesion",
        "label": "Kelainan Tulang (Lokasi & Jenis Fraktur + Cek Iga)",
        "abcdefTag": "B - Bone Integrity / Fracture",
        "status": "abnormal",
        "findingText": "Tampak garis fraktur komplit arah oblik pendek pada perbatasan 1/3 tengah-lateral batang os klavikula sinistra dengan displacement dan overriding fragmen. Os klavikula dextra (sebagai pembanding), skapula, kaput/proksimal humerus kiri, vertebra servikotorakal, dan kostae atas kanan-kiri tampak intak tanpa garis fraktur.",
        "verbalScript": "Kelainan tulang: tampak fraktur komplit garis oblik pada 1/3 tengah-lateral os klavikula sinistra dengan displacement dan overriding. Os klavikula kanan, skapula, humerus proksimal kiri, dan tulang iga atas kesan intak."
      },
      {
        "taxonomyId": "core_msk_joint_space",
        "label": "Celah Sendi & Permukaan Artikular",
        "abcdefTag": "C - Cartilage / Joint Space",
        "status": "normal",
        "findingText": "Celah sendi glenohumeral, akromioklavikular, dan sternoklavikular tampak normal dan utuh (ekstraartikular).",
        "verbalScript": "Celah sendi glenohumeral dan akromioklavikular sinistra dalam batas normal, garis fraktur ekstraartikular."
      },
      {
        "taxonomyId": "core_msk_soft_tissue",
        "label": "Jaringan Lunak & Evaluasi Apeks Paru",
        "abcdefTag": "S - Soft Tissue",
        "status": "abnormal",
        "findingText": "Tampak pembengkakan jaringan lunak (soft tissue swelling) dengan penonjolan kontur kulit di regio supraklavikula kiri tepat di atas ujung fragmen proksimal, tanpa bayangan emfisema subkutis. Parenkim kedua paru yang tervisualisasi bersih, corakan vaskular mencapai tepi apeks kiri (TIDAK tampak pneumotoraks traumatik).",
        "verbalScript": "Jaringan lunak: tampak pembengkakan jaringan lunak lokal di atas lokasi fraktur klavikula kiri tanpa emfisema subkutis; pada evaluasi apeks paru kiri tidak tampak gambaran pneumotoraks maupun hemotoraks."
      }
    ],
    "ctrMeasurement": null,
    "rois": [
      {
        "id": "roi-m21-clavicle-fx",
        "label": "Fraktur Komplit Klavikula Kiri Displaced & Overriding",
        "category": "pathology",
        "taxonomyId": "core_msk_fracture_lesion",
        "x": 59.0,
        "y": 38.0,
        "r": 9.0,
        "finding": "Diskontinuitas komplit korteks os klavikula sinistra: fragmen medial terangkat ke kranial dan fragmen lateral turun tumpang tindih (overriding).",
        "teachingTip": "Pada setiap fraktur klavikula, wajib sapu apeks paru ipsilateral tepat di bawahnya untuk menyingkirkan pneumotoraks traumatik."
      },
      {
        "id": "roi-m21-soft-tissue-tenting",
        "label": "Pembengkakan Jaringan Lunak & Penonjolan Supraklavikula",
        "category": "pathology",
        "taxonomyId": "core_msk_soft_tissue",
        "x": 57.0,
        "y": 32.0,
        "r": 7.0,
        "finding": "Kontur jaringan lunak supraklavikula kiri menonjol tepat di atas ujung fragmen proksimal klavikula.",
        "teachingTip": "Pada setiap fraktur klavikula, wajib sapu apeks paru ipsilateral tepat di bawahnya untuk menyingkirkan pneumotoraks traumatik."
      },
      {
        "id": "roi-m21-left-lung-apex",
        "label": "Apeks Paru Kiri Bersih (Bebas Pneumotoraks Traumatik)",
        "category": "anatomy",
        "taxonomyId": "core_msk_fracture_lesion",
        "x": 45.0,
        "y": 46.0,
        "r": 10.0,
        "finding": "Wajib diperiksa pada setiap fraktur klavikula/iga atas: corakan paru kiri utuh tanpa pneumotoraks.",
        "teachingTip": "Pada setiap fraktur klavikula, wajib sapu apeks paru ipsilateral tepat di bawahnya untuk menyingkirkan pneumotoraks traumatik."
      },
      {
        "id": "roi-m21-glenohumeral-joint",
        "label": "Sendi Glenohumeral & Akromioklavikular Kiri Kongruen",
        "category": "anatomy",
        "taxonomyId": "core_msk_joint_space",
        "x": 74.0,
        "y": 47.0,
        "r": 10.0,
        "finding": "Kaput humeri kiri berada tepat di kavitas glenoidalis dan sendi AC utuh.",
        "teachingTip": "Pada setiap fraktur klavikula, wajib sapu apeks paru ipsilateral tepat di bawahnya untuk menyingkirkan pneumotoraks traumatik."
      },
      {
        "id": "roi-m21-right-clavicle-intact",
        "label": "Os Klavikula Kanan Utuh (Pembanding Normal)",
        "category": "anatomy",
        "taxonomyId": "core_msk_fracture_lesion",
        "x": 19.0,
        "y": 39.0,
        "r": 10.0,
        "finding": "Klavikula kontralateral kanan tampak kontinu normal.",
        "teachingTip": "Pada setiap fraktur klavikula, wajib sapu apeks paru ipsilateral tepat di bawahnya untuk menyingkirkan pneumotoraks traumatik."
      }
    ],
    "triageDeck": [
      {
        "cardId": "multi-21_ritual_id_req",
        "taxonomyId": "ritual_request_form_6items",
        "label": "Salam, konfirmasi identitas pasien & 6 komponen surat pengantar, serta pasang film sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Ritual pembuka universal (Lapis 1) pada seluruh stasiun radiologi OSCE KKD 3 FKUI sebelum menilai kelayakan teknis."
      },
      {
        "cardId": "multi-21_adeq_rule2",
        "taxonomyId": "adeq_msk_two_views",
        "label": "Memverifikasi kelayakan Rule of Twos (minimal 2 proyeksi AP/Lateral, cakupan sendi, marker sisi & eksposi korteks-soft tissue)",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Kelayakan baku foto tulang dan sendi FKUI agar angulasi dorsal/volar atau dislokasi sendi pasangan tidak terlewat."
      },
      {
        "cardId": "multi-21_core_msk_alignment",
        "taxonomyId": "core_msk_alignment",
        "label": "Evaluasi sistematis Alignment (Kesegarisan Tulang & Sendi)",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Alignment: tampak gangguan kesegarisan pada os klavikula sinistra di mana fragmen medial tertarik ke kranial sedangkan fragmen distal bergeser ke kaudal/inferomedial disertai overriding (tumpang tindih). Sendi glenohumeral dan akromioklavikular kiri tetap kongruen без dislokasi."
      },
      {
        "cardId": "multi-21_core_msk_bone_density",
        "taxonomyId": "core_msk_bone_density",
        "label": "Evaluasi sistematis Densitas & Trabekulasi Tulang",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Densitas tulang dan trabekulasi dalam batas normal."
      },
      {
        "cardId": "multi-21_core_msk_cortex_periosteum",
        "taxonomyId": "core_msk_cortex_periosteum",
        "label": "Evaluasi sistematis Korteks & Periosteum",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Korteks: tampak diskontinuitas korteks komplit pada batang os klavikula sinistra tanpa reaksi periosteal."
      },
      {
        "cardId": "multi-21_core_msk_fracture_lesion",
        "taxonomyId": "core_msk_fracture_lesion",
        "label": "Evaluasi sistematis Kelainan Tulang (Lokasi & Jenis Fraktur + Cek Iga)",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Kelainan tulang: tampak fraktur komplit garis oblik pada 1/3 tengah-lateral os klavikula sinistra dengan displacement dan overriding. Os klavikula kanan, skapula, humerus proksimal kiri, dan tulang iga atas kesan intak."
      },
      {
        "cardId": "multi-21_cond_1",
        "taxonomyId": "cond_fx_bone_side",
        "label": "Nama tulang & sisi tepat: os klavikula sinistra",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Os klavikula sinistra (sesuai marker L). (Menentukan sisi tindakan imobilisasi/operasi secara tepat.)"
      },
      {
        "cardId": "multi-21_cond_2",
        "taxonomyId": "cond_fx_anatomic_site",
        "label": "Lokasi segmen anatomis klavikula (klasifikasi Allman): 1/3 tengah / perbatasan 1/3 tengah-lateral",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: 1/3 tengah (Grup I Allman - lokasi tersering +/-80% fraktur klavikula). (Lokasi 1/3 tengah vs 1/3 lateral menentukan keterlibatan ligamen korakoklavikular dan risiko non-union.)"
      },
      {
        "cardId": "multi-21_cond_3",
        "taxonomyId": "cond_fx_completeness",
        "label": "Ekstensi & arah garis fraktur: komplit, garis oblik",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Fraktur komplit menembus kedua korteks. (Sesuai poin wajib jenis fraktur pada panduan OSCE FKUI.)"
      },
      {
        "cardId": "multi-21_cond_4",
        "taxonomyId": "cond_fx_displacement_angulation",
        "label": "Kedudukan fragmen & pemendekan: fragmen proksimal naik ke superior, fragmen distal turun ke inferomedial disertai overriding (shortening)",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Displaced dengan overriding/tumpang tindih fragmen. (Derajat pemendekan/overriding (> 2 cm) dan tenting kulit menentukan indikasi rujukan operasi ORIF plate-screw.)"
      },
      {
        "cardId": "multi-21_cond_5",
        "taxonomyId": "cond_pneumothorax_avascular_lucency",
        "label": "Skrining wajib komplikasi apeks paru ipsilateral (pastikan tidak ada pneumotoraks traumatik & fraktur iga atas!)",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Apeks paru kiri tetap memiliki corakan vaskular, tidak tampak visceral pleural line pneumotoraks maupun emfisema subkutis. (Apeks pleura terletak tepat di posterior klavikula; fragmen tajam fraktur klavikula dapat menusuk pleura menimbulkan pneumotoraks!)"
      },
      {
        "cardId": "trap_m21_wrong_side_dextra",
        "taxonomyId": "cond_fx_bone_side",
        "label": "Mendiagnosis Fraktur Os Klavikula Dextra (kanan)",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Kesalahan Keselamatan Pasien (Wrong-Site Error): Lihat Marker L di Sisi Fraktur!: Terdapat huruf L (Left / Sinistra) bulat tegas tepat di atas bahu yang mengalami fraktur. Klavikula kanan di sisi kiri gambar tampak utuh. Kalimat tepat: \"Tampak fraktur komplit pada os klavikula sinistra sesuai marker L.\""
      },
      {
        "cardId": "trap_m21_ac_dislocation",
        "taxonomyId": "core_msk_alignment",
        "label": "Mendiagnosis Dislokasi Sendi Akromioklavikular murni dengan tulang klavikula intak",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Sendi Akromioklavikular Utuh - Diskontinuitas Terjadi pada Batang Tulang Klavikula!: Ujung lateral klavikula masih bertemu sejajar dengan akromion skapula, sedangkan patahan korteks tampak jelas pada batang klavikula. Kalimat tepat: \"Sendi akromioklavikular kongruen; tampak diskontinuitas komplit pada batang os klavikula sinistra.\""
      },
      {
        "cardId": "trap_m21_ctr_heart",
        "taxonomyId": "cond_cardio_ctr_value",
        "label": "Menetapkan diagnosis Kardiomegali dari perhitungan CTR karena bayangan jantung memenuhi bagian bawah film",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Jebakan Proyeksi: Ini Foto Fokus AP Bahu/Klavikula, BUKAN Foto Toraks PA Standar!: Pada foto AP bahu jarak dekat dan kolimasi asimetris ke kiri, siluet jantung terpotong dan termagnifikasi sehingga CTR sama sekali tidak valid. Kalimat tepat: \"Evaluasi toraks pada foto klavikula difokuskan untuk memastikan keutuhan iga atas dan ketiadaan pneumotoraks apikal.\""
      },
      {
        "cardId": "trap_m21_abd_afl",
        "taxonomyId": "core_abd_air_fluid_level",
        "label": "Evaluasi step-ladder air-fluid level dan kontur kedua ginjal",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ: Item Ini Khusus Foto Polos Abdomen!: Tidak relevan pada foto rontgen klavikula/bahu. Kalimat tepat: \"Gunakan 5+1 item wajib Foto Tulang FKUI.\""
      },
      {
        "cardId": "trap_m21_oa_loss",
        "taxonomyId": "cond_oa_joint_narrowing",
        "label": "Derajat Kellgren-Lawrence, kista subkondral (geode), dan peruncingan eminentia interkondilaris",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sub-Item Patologi: Itu Adalah Sub-Item Osteoartritis Genu, Bukan Fraktur Akut!: Pilih sub-item kondisional sesuai patologi yang tampak (cond_fracture). Kalimat tepat: \"Rinci lokasi, komplit/inkomplit, pola garis fraktur, dan displacement/overriding fragmen.\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "cond_fx_bone_side",
        "label": "Nama tulang & sisi tepat: os klavikula sinistra",
        "expectedValue": "Os klavikula sinistra (sesuai marker L).",
        "whyMandatory": "Menentukan sisi tindakan imobilisasi/operasi secara tepat."
      },
      {
        "taxonomyId": "cond_fx_anatomic_site",
        "label": "Lokasi segmen anatomis klavikula (klasifikasi Allman): 1/3 tengah / perbatasan 1/3 tengah-lateral",
        "expectedValue": "1/3 tengah (Grup I Allman - lokasi tersering +/-80% fraktur klavikula).",
        "whyMandatory": "Lokasi 1/3 tengah vs 1/3 lateral menentukan keterlibatan ligamen korakoklavikular dan risiko non-union."
      },
      {
        "taxonomyId": "cond_fx_completeness",
        "label": "Ekstensi & arah garis fraktur: komplit, garis oblik",
        "expectedValue": "Fraktur komplit menembus kedua korteks.",
        "whyMandatory": "Sesuai poin wajib jenis fraktur pada panduan OSCE FKUI."
      },
      {
        "taxonomyId": "cond_fx_displacement_angulation",
        "label": "Kedudukan fragmen & pemendekan: fragmen proksimal naik ke superior, fragmen distal turun ke inferomedial disertai overriding (shortening)",
        "expectedValue": "Displaced dengan overriding/tumpang tindih fragmen.",
        "whyMandatory": "Derajat pemendekan/overriding (> 2 cm) dan tenting kulit menentukan indikasi rujukan operasi ORIF plate-screw."
      },
      {
        "taxonomyId": "cond_pneumothorax_avascular_lucency",
        "label": "Skrining wajib komplikasi apeks paru ipsilateral (pastikan tidak ada pneumotoraks traumatik & fraktur iga atas!)",
        "expectedValue": "Apeks paru kiri tetap memiliki corakan vaskular, tidak tampak visceral pleural line pneumotoraks maupun emfisema subkutis.",
        "whyMandatory": "Apeks pleura terletak tepat di posterior klavikula; fragmen tajam fraktur klavikula dapat menusuk pleura menimbulkan pneumotoraks!"
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Fraktur Komplit 1/3 Tengah-Lateral Os Klavikula Sinistra Displaced dengan Overriding",
      "fkuiImpression": "Gambaran diskontinuitas korteks komplit garis oblik pada 1/3 tengah-lateral os klavikula sinistra disertai displacement fragmen distal ke inferomedial, overriding, dan pembengkakan jaringan lunak sekitar, sesuai Fraktur Komplit Os Klavikula Sinistra (Allman Grup I), tanpa tanda pneumotoraks.",
      "differentialDiagnoses": [
        "Fraktur tertutup komplit klavikula sinistra Allman Grup I (1/3 tengah) displaced",
        "Fraktur klavikula Allman Grup II (1/3 lateral) - perlu penilaian stabilitas ligamen korakoklavikular",
        "Dislokasi akromioklavikular (disingkirkan karena sendi AC kongruen)"
      ],
      "technicalLimitationNote": "Foto polos klavikula/bahu proyeksi AP dengan marker L sesuai, mencakup sendi sternoklavikular dan akromioklavikular serta apeks paru, eksposi cukup; foto layak baca.",
      "immediateAction": "Imobilisasi arm sling / figure-of-eight, analgesik, periksa status neurovaskular pleksus brakialis & a. subklavia, pastikan tidak ada tenting kulit maupun pneumotoraks traumatik, dan rujuk Sp.OT (evaluasi indikasi ORIF bila shortening > 2 cm).",
      "fullOralScript": "Selamat pagi Dok, perkenalkan saya dokter jaga, izin membaca foto rontgen atas nama Sdr. Bagas Pratama, 24 tahun, dengan klinis nyeri dan deformitas tulang selangka kiri pasca jatuh dari motor. Foto dipasang sesuai marker L di sisi kiri pasien. Ini adalah foto polos regio klavikula/bahu proyeksi AP, mencakup sendi sternoklavikular dan akromioklavikular serta toraks atas, eksposi cukup; foto layak baca. Pada pembacaan sistematis 5 poin tulang: pertama, alignment tampak gangguan kesegarisan pada os klavikula sinistra di mana fragmen proksimal tertarik ke superior dan fragmen distal bergeser ke inferomedial disertai tumpang tindih (overriding); sendi akromioklavikular dan glenohumeral kiri tetap kongruen. Kedua, densitas tulang normal. Ketiga, celah sendi bahu baik, ekstraartikular. Keempat, kelainan tulang: tampak garis fraktur komplit arah oblik pada 1/3 tengah-lateral os klavikula sinistra; klavikula kanan, skapula, humerus proksimal, dan iga atas kesan intak. Kelima, jaringan lunak tampak bengkak lokal di supraklavikula kiri tanpa emfisema subkutis, dan apeks paru kiri bebas pneumotoraks. Kesan: Fraktur komplit 1/3 tengah-lateral os klavikula sinistra displaced dengan overriding, tanpa tanda pneumotoraks. Terima kasih Dok.",
      "vivaQuestions": [
        {
          "question": "Mengapa pada fraktur 1/3 tengah klavikula fragmen medial selalu tertarik ke atas sedangkan fragmen lateral turun ke bawah?",
          "expectedAnswer": "Fragmen medial/proksimal ditarik ke arah superoposterior oleh insersi otot sternokleidomastoideus, sedangkan fragmen lateral/distal tertarik turun ke inferomedial oleh gravitasi berat lengan serta tarikan otot pektoralis mayor."
        },
        {
          "question": "Struktur vital apa yang berjalan tepat di bawah/belakang 1/3 tengah klavikula yang wajib diperiksa secara klinis dan radiologis?",
          "expectedAnswer": "Pembuluh darah subklavia (arteri & vena subklavia), pleksus brakialis (wajib cek pulsasi radialis & sensorik-motorik tangan!), serta kubah apeks pleura/paru (wajib cek ada/tidaknya pneumotoraks atau hemotoraks pada foto rontgen)."
        }
      ]
    }
  },
  {
    "id": "multi-22",
    "number": 22,
    "title": "Osteoartritis (OA) Genu Sinistra (Kellgren-Lawrence Grade III-IV)",
    "blindTitle": "Kasus #22: Foto Polos Sendi Lutut Sinistra - Nyeri Lutut Kronik Saat Berjalan",
    "subtitle": "Kompetensi Inti Tulang & Sendi FKUI: 4 Tanda Kardinal 'LOSS' (Penyempitan Celah Sendi Medial Asimetris, Osteofit, Sklerosis Subkondral)",
    "organCategory": "muskuloskeletal",
    "modality": "Foto Rontgen Muskuloskeletal",
    "projection": "AP Sendi Lutut (Artikulasio Genu) Sinistra Posisi Berdiri (Weight-Bearing)",
    "isEnrichment": false,
    "isEmergency": false,
    "difficulty": "sedang",
    "fkuiReferenceMatch": "Kompetensi Inti Radiologi Tulang & Sendi FKUI (hlm. 43-44): Empat Tanda Kardinal LOSS Osteoartritis Genu & Grading KL",
    "image": {
      "localPath": "assets/cases/multi-22-knee-osteoarthritis.jpg",
      "filename": "multi-22-knee-osteoarthritis.jpg",
      "width": 1126,
      "height": 1400,
      "markerText": "Orientasi AP genu sinistra (kaput fibula berada di sisi lateral = kanan gambar; kompartemen medial di kiri gambar).",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:Osteoarthritis on X-ray.jpg",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Osteoarthritis_on_X-ray.jpg",
        "author": "James Heilman, MD",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
      }
    },
    "vignette": {
      "patientName": "Ny. Hartini",
      "age": 66,
      "sex": "Perempuan",
      "dob": "27-01-1960",
      "mrn": "RM-03-339120",
      "examDate": "06-12-2026",
      "addressPhone": "Jl. Johar Baru Utara No. 33, Jakarta Pusat / 0815-1102-9988",
      "referringDoctor": "dr. Lukman, Sp.PD-KR (0811-7766-5544)",
      "chiefComplaint": "Nyeri kedua lutut terutama lutut kiri sejak 2 tahun yang memberat saat berjalan jauh, naik-turun tangga, atau bangkit dari duduk jongkok.",
      "historyBrief": "Pasien mengeluh kaku sendi lutut pagi hari berlangsung singkat (< 15 menit) dan membaik saat digerakkan perlahan. Tidak ada demam maupun bengkak merah panas mendadak. IMT pasien 29,4 kg/m² (obesitas).",
      "physicalExam": "Genu sinistra: tampak deformitas varus ringan (O-leg), tidak hiperemis/hangat, krepitasi kasar (+) saat fleksi-ekstensi pasif, nyeri tekan garis sendi medial (+), uji balotemen patela (-), ROM fleksi sedikit terbatas.",
      "vitals": {
        "bp": "136/80 mmHg",
        "hr": "78 x/menit",
        "rr": "18 x/menit",
        "temp": "36,6 C",
        "spo2": "99% udara ruang"
      },
      "clinicalIndication": "Evaluasi radiologis atas keluhan: Nyeri kedua lutut terutama lutut kiri sejak 2 tahun yang memberat saat berjalan jauh, naik-turun tangga, atau bangkit dari duduk jongkok.",
      "requestedExamPosition": "Foto Rontgen Muskuloskeletal - Proyeksi AP Sendi Lutut (Artikulasio Genu) Sinistra Posisi Berdiri (Weight-Bearing)",
      "doorPrompt": "Pasien perempuan 66 tahun datang dengan nyeri lutut kiri mekanik kronik dan kaku pagi < 15 menit. Lakukan pembacaan sistematis foto rontgen genu ini sesuai 5 poin wajib Foto Tulang FKUI serta 4 tanda kardinal osteoartritis, lalu tentukan kesannya!"
    },
    "adequacy": {
      "framework": "Rule of Twos (Foto Tulang & Sendi)",
      "isAdequate": true,
      "ctrValid": false,
      "ctrInvalidReason": "Bukan foto toraks; evaluasi kelayakan menggunakan kaidah Rule of Twos (2 Proyeksi & 2 Sendi).",
      "projection": "AP Sendi Lutut (Artikulasio Genu) Sinistra Posisi Berdiri (Weight-Bearing)",
      "position": "Tampak proyeksi AP weight-bearing (penumpu beban) yang krusial untuk menilai penyempitan fungsional celah sendi femorotibial; idealnya dilengkapi proyeksi Lateral & Skyline untuk menilai kompartemen patelofemoral.",
      "markerAndFov": "Anatomi kaput fibula di sisi kanan gambar mengonfirmasi ini adalah genu SINISTRA (sisi lateral di kanan gambar, kompartemen medial di kiri gambar). Cakupan sendi: Fokus pemeriksaan khusus artikulasio genu mencakup femur distal, tibia proksimal, kaput fibula (sendi tibiofibular proksimal), dan patela.",
      "penetration": "Eksposi cukup menilai lebar celah sendi, tepi osteofit, sklerosis subkondral, dan bayangan jaringan lunak periartikular.",
      "inspiration": "Two Joints (Cakupan 2 Sendi): Fokus pemeriksaan khusus artikulasio genu mencakup femur distal, tibia proksimal, kaput fibula (sendi tibiofibular proksimal), dan patela.",
      "rotation": "Two Views (Proyeksi Ortogonal): Tampak proyeksi AP weight-bearing (penumpu beban) yang krusial untuk menilai penyempitan fungsional celah sendi femorotibial; idealnya dilengkapi proyeksi Lateral & Skyline untuk menilai kompartemen patelofemoral.",
      "magnification": "Tidak menggunakan CTR (khusus foto toraks); perhatikan kesegarisan sumbu tulang pada AP dan Lateral.",
      "angulation": "Anatomi kaput fibula di sisi kanan gambar mengonfirmasi ini adalah genu SINISTRA (sisi lateral di kanan gambar, kompartemen medial di kiri gambar).",
      "verdict": "Layak baca (memenuhi kriteria foto tulang/sendi)",
      "oralScript": "Foto polos artikulasio genu sinistra proyeksi AP berdiri (weight-bearing), orientasi anatomis jelas dari kaput fibula di sisi lateral, eksposi cukup; foto layak baca (idealnya dilengkapi proyeksi Lateral untuk evaluasi patelofemoral)."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_msk_alignment",
        "label": "Alignment (Kesegarisan Tulang & Sendi)",
        "abcdefTag": "A - Alignment",
        "status": "abnormal",
        "findingText": "Tampak kecenderungan angulasi genu varum (varus malalignment) akibat hilangnya ruang kartilago sisi medial; tidak tampak dislokasi maupun subluksasi berat.",
        "verbalScript": "Alignment: tampak kecenderungan kesegarisan genu varum ringan-sedang, tidak tampak dislokasi."
      },
      {
        "taxonomyId": "core_msk_bone_density",
        "label": "Densitas & Trabekulasi Tulang",
        "abcdefTag": "B - Bone Density",
        "status": "abnormal",
        "findingText": "Tampak peningkatan densitas tulang lokal berupa SKLEROSIS SUBKONDRAL (radioopak putih padat / eburnation) yang menonjol tepat di bawah permukaan artikular plateau tibia medial dan kondilus medial femur.",
        "verbalScript": "Densitas tulang: tampak peningkatan densitas berupa sklerosis subkondral yang jelas pada plateau tibia medial dan kondilus medial femur."
      },
      {
        "taxonomyId": "core_msk_cortex_periosteum",
        "label": "Korteks & Periosteum",
        "abcdefTag": "B - Cortex & Periosteum",
        "status": "normal",
        "findingText": "Korteks batang femur distal, tibia proksimal, dan kaput fibula tampak utuh/kontinu tanpa reaksi periosteal agresif.",
        "verbalScript": "Korteks tulang tampak kontinu tanpa reaksi periosteal."
      },
      {
        "taxonomyId": "core_msk_fracture_lesion",
        "label": "Kelainan Tulang Akut (Fraktur / Lesi Destruktif)",
        "abcdefTag": "B - Bone Integrity / Fracture",
        "status": "normal",
        "findingText": "Tulang-tulang pembentuk sendi genu tidak tampak garis fraktur akut maupun lesi destruktif/erosif litik.",
        "verbalScript": "Kelainan tulang akut: tidak tampak garis fraktur maupun lesi osteolitik/erosif."
      },
      {
        "taxonomyId": "core_msk_joint_space",
        "label": "Celah Sendi & Permukaan Artikular (Tanda Kardinal OA!)",
        "abcdefTag": "C - Cartilage / Joint Space",
        "status": "abnormal",
        "findingText": "Tampak PENYEMPITAN CELAH SENDI femorotibial yang ASIMETRIS, sangat berat pada KOMPARTEMEN MEDIAL (hampir bone-on-bone) sedangkan kompartemen lateral relatif lebih lebar. Disertai pembentukan OSTEOFIT MARGINAL multipel tegas menyerupai taji/bibir tulang pada tepi medial kondilus femur, plateau tibia medial, dan tepi lateral, serta peruncingan eminentia intercondylaris tibia (tibial spine spiking).",
        "verbalScript": "Celah sendi: tampak penyempitan celah sendi femorotibial yang asimetris dan berat pada kompartemen medial, disertai osteofit marginal tegas pada tepi medial-lateral kondilus femur dan plateau tibia serta peruncingan eminentia interkondilaris."
      },
      {
        "taxonomyId": "core_msk_soft_tissue",
        "label": "Jaringan Lunak (Soft Tissue)",
        "abcdefTag": "S - Soft Tissue",
        "status": "normal",
        "findingText": "Jaringan lunak periartikular tampak menebal ringan sesuai kontur tubuh pasien tanpa kalsifikasi kondrokalsinosis maupun benda asing radioopak.",
        "verbalScript": "Jaringan lunak sekitar sendi genu baik, tidak tampak kalsifikasi patologis maupun benda asing."
      }
    ],
    "ctrMeasurement": null,
    "rois": [
      {
        "id": "roi-m22-medial-narrowing",
        "label": "Penyempitan Berat Celah Sendi Kompartemen Medial (Asimetris)",
        "category": "pathology",
        "taxonomyId": "core_msk_joint_space",
        "x": 29.0,
        "y": 54.0,
        "r": 10.0,
        "finding": "Ruang sendi femorotibial medial menyempit drastis hampir saling bersentuhan akibat hilangnya kartilago hialin.",
        "teachingTip": "Gunakan mnemonik LOSS (Loss of joint space asimetris, Osteophytes + spiking eminentia, Subchondral sclerosis, Subchondral cysts) lalu tutup dengan derajat Kellgren-Lawrence."
      },
      {
        "id": "roi-m22-medial-osteophyte",
        "label": "Osteofit Marginal Tegas di Tepi Medial Kondilus & Tibia",
        "category": "pathology",
        "taxonomyId": "core_msk_joint_space",
        "x": 18.0,
        "y": 53.0,
        "r": 7.0,
        "finding": "Pertumbuhan taji tulang (osteofit) menonjol keluar dari tepi permukaan artikular medial.",
        "teachingTip": "Gunakan mnemonik LOSS (Loss of joint space asimetris, Osteophytes + spiking eminentia, Subchondral sclerosis, Subchondral cysts) lalu tutup dengan derajat Kellgren-Lawrence."
      },
      {
        "id": "roi-m22-subchondral-sclerosis",
        "label": "Sklerosis Subkondral Plateau Tibia Medial",
        "category": "pathology",
        "taxonomyId": "core_msk_bone_density",
        "x": 31.0,
        "y": 59.0,
        "r": 9.0,
        "finding": "Peningkatan densitas putih radioopak pada tulang subkondral tepat di bawah celah sendi yang menyempit.",
        "teachingTip": "Gunakan mnemonik LOSS (Loss of joint space asimetris, Osteophytes + spiking eminentia, Subchondral sclerosis, Subchondral cysts) lalu tutup dengan derajat Kellgren-Lawrence."
      },
      {
        "id": "roi-m22-tibial-spine",
        "label": "Peruncingan Eminentia Interkondilaris (Tibial Spine Spiking)",
        "category": "pathology",
        "taxonomyId": "core_msk_joint_space",
        "x": 46.0,
        "y": 51.0,
        "r": 7.0,
        "finding": "Tuberkulum interkondilaris tibia meruncing tajam (tanda awal-menengah OA genu).",
        "teachingTip": "Gunakan mnemonik LOSS (Loss of joint space asimetris, Osteophytes + spiking eminentia, Subchondral sclerosis, Subchondral cysts) lalu tutup dengan derajat Kellgren-Lawrence."
      },
      {
        "id": "roi-m22-lateral-fibula",
        "label": "Kompartemen Lateral Lebih Lebar & Kaput Fibula (Penanda Lateral)",
        "category": "anatomy",
        "taxonomyId": "core_msk_fracture_lesion",
        "x": 76.0,
        "y": 64.0,
        "r": 11.0,
        "finding": "Kaput fibula di sisi kanan bawah membuktikan sisi ini adalah aspek LATERAL genu sinistra dengan celah sendi lateral yang relatif masih terjaga.",
        "teachingTip": "Gunakan mnemonik LOSS (Loss of joint space asimetris, Osteophytes + spiking eminentia, Subchondral sclerosis, Subchondral cysts) lalu tutup dengan derajat Kellgren-Lawrence."
      }
    ],
    "triageDeck": [
      {
        "cardId": "multi-22_ritual_id_req",
        "taxonomyId": "ritual_request_form_6items",
        "label": "Salam, konfirmasi identitas pasien & 6 komponen surat pengantar, serta pasang film sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Ritual pembuka universal (Lapis 1) pada seluruh stasiun radiologi OSCE KKD 3 FKUI sebelum menilai kelayakan teknis."
      },
      {
        "cardId": "multi-22_adeq_rule2",
        "taxonomyId": "adeq_msk_two_views",
        "label": "Memverifikasi kelayakan Rule of Twos (minimal 2 proyeksi AP/Lateral, cakupan sendi, marker sisi & eksposi korteks-soft tissue)",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Kelayakan baku foto tulang dan sendi FKUI agar angulasi dorsal/volar atau dislokasi sendi pasangan tidak terlewat."
      },
      {
        "cardId": "multi-22_core_msk_alignment",
        "taxonomyId": "core_msk_alignment",
        "label": "Evaluasi sistematis Alignment (Kesegarisan Tulang & Sendi)",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Alignment: tampak kecenderungan kesegarisan genu varum ringan-sedang, tidak tampak dislokasi."
      },
      {
        "cardId": "multi-22_core_msk_bone_density",
        "taxonomyId": "core_msk_bone_density",
        "label": "Evaluasi sistematis Densitas & Trabekulasi Tulang",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Densitas tulang: tampak peningkatan densitas berupa sklerosis subkondral yang jelas pada plateau tibia medial dan kondilus medial femur."
      },
      {
        "cardId": "multi-22_core_msk_cortex_periosteum",
        "taxonomyId": "core_msk_cortex_periosteum",
        "label": "Evaluasi sistematis Korteks & Periosteum",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Korteks tulang tampak kontinu tanpa reaksi periosteal."
      },
      {
        "cardId": "multi-22_core_msk_fracture_lesion",
        "taxonomyId": "core_msk_fracture_lesion",
        "label": "Evaluasi sistematis Kelainan Tulang Akut (Fraktur / Lesi Destruktif)",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Kelainan tulang akut: tidak tampak garis fraktur maupun lesi osteolitik/erosif."
      },
      {
        "cardId": "multi-22_cond_1",
        "taxonomyId": "cond_oa_joint_narrowing",
        "label": "L - Loss of Joint Space: Penyempitan celah sendi femorotibial ASIMETRIS dominan kompartemen medial",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Kompartemen medial sangat menyempit dibandingkan kompartemen lateral (landmark kaput fibula berada di lateral!). (Sifat ASIMETRIS di sisi tumpuan beban (medial) adalah pembeda kunci OA dari Artritis Reumatoid (penyempitan simetris kedua kompartemen).)"
      },
      {
        "cardId": "multi-22_cond_2",
        "taxonomyId": "cond_oa_osteophytes",
        "label": "O - Osteophytes: Osteofit marginal pada tepi kondilus femur/plateau tibia & peruncingan eminentia interkondilaris",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Taji tulang (lipping/spur) menonjol di tepi medial & lateral sendi + spiking eminentia interkondilaris. (Tanda proliferatif reparatif tulang yang menentukan grading Kellgren-Lawrence.)"
      },
      {
        "cardId": "multi-22_cond_3",
        "taxonomyId": "cond_oa_sclerosis",
        "label": "S - Subchondral Sclerosis: Peningkatan densitas putih tulang subkondral di kompartemen medial",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Area putih padat di bawah permukaan artikular plateau tibia medial. (Menunjukkan remodeling tulang subkondral akibat gesekan mekanik pasca hilangnya kartilago.)"
      },
      {
        "cardId": "multi-22_cond_4",
        "taxonomyId": "cond_oa_alignment_kl",
        "label": "Alignment Genu Varum & Derajat Keparahan Kellgren-Lawrence (Grade III-IV)",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Osteofit tegas + penyempitan celah sendi berat + sklerosis subkondral = KL Grade III-IV. (Derajat KL menentukan pilihan terapi konservatif vs operatif (Total Knee Replacement pada KL III-IV simtomatik berat).)"
      },
      {
        "cardId": "trap_m22_medial_vs_lateral",
        "taxonomyId": "cond_oa_joint_narrowing",
        "label": "Melaporkan penyempitan celah sendi terjadi di kompartemen LATERAL karena berada di sisi kiri gambar",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Jebakan Anatomi Lutut Klasik: Cari KAPUT FIBULA sebagai Kompas Sisi LATERAL!: Jangan menebak medial/lateral hanya dari kiri/kanan layar! Os fibula SELALU berada di sisi LATERAL tungkai bawah. Karena kaput fibula tampak di kanan bawah gambar, maka kanan gambar = LATERAL dan kiri gambar (yang celahnya sempit + berosteofit besar) = KOMPARTEMEN MEDIAL genu sinistra! Kalimat tepat: \"Berdasarkan letak kaput fibula di sisi lateral, penyempitan celah sendi berat terjadi pada kompartemen MEDIAL genu sinistra.\""
      },
      {
        "cardId": "trap_m22_rheumatoid",
        "taxonomyId": "cond_oa_osteophytes",
        "label": "Mendiagnosis Artritis Reumatoid (RA) karena penyempitan simetris, osteopenia jukstaartikular, dan erosi tanpa osteofit",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Kontras OA vs RA: Adanya Osteofit + Sklerosis Subkondral + Penyempitan Asimetris = OSTEOARTRITIS!: RA bersifat erosif-inflamatorik (penyempitan simetris, osteopenia, erosi tepi, TANPA osteofit), sedangkan foto ini produktif-degeneratif (osteofit besar + sklerosis putih padat). Kalimat tepat: \"Gambaran sesuai Osteoartritis Genu Sinistra (penyempitan medial asimetris, osteofit marginal, sklerosis subkondral).\""
      },
      {
        "cardId": "trap_m22_non_wb",
        "taxonomyId": "adeq_msk_exposure_pos",
        "label": "Menyatakan posisi berbaring (supine non-weight-bearing) lebih akurat daripada berdiri untuk menilai lebar celah sendi genu",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Evaluasi OA Genu Wajib Posisi Berdiri (Weight-Bearing)!: Saat pasien berbaring tanpa beban tubuh, sendi lutut meregang pasif sehingga celah sendi tampak lebar semu (underestimate derajat OA). Posisi berdiri menampakkan penyempitan kartilago sejati. Kalimat tepat: \"Foto diambil pada posisi AP weight-bearing untuk menilai celah sendi secara fungsional.\""
      },
      {
        "cardId": "trap_m22_cxr_meniscus",
        "taxonomyId": "cond_effusion_upper_border",
        "label": "Melaporkan meniscus sign cairan pleura dan corakan bronkovaskular",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ (Jangan Terkecoh Kata 'Meniscus'!): Meniscus Sign Adalah Istilah Efusi Pleura Toraks!: Meniskus fibrokartilago lutut bersifat radiolusen (tidak tampak langsung pada X-ray polos, dievaluasi lewat MRI); sedangkan 'Meniscus Sign' pada radiologi foto polos adalah batas atas cairan pleura pada Foto Toraks! Kalimat tepat: \"Pada foto polos genu yang dilaporkan adalah penyempitan celah sendi femorotibial.\""
      },
      {
        "cardId": "trap_m22_uro_bno",
        "taxonomyId": "core_abd_psoas_line",
        "label": "Ketegasan psoas line dan bayangan batu radioopak paravertebral VL 1-3",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ: Item Ini Milik Foto BNO Urologi!: Tidak relevan pada pembacaan foto sendi lutut. Kalimat tepat: \"Gunakan 5+1 item wajib Foto Tulang & Sendi FKUI.\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "cond_oa_joint_narrowing",
        "label": "L - Loss of Joint Space: Penyempitan celah sendi femorotibial ASIMETRIS dominan kompartemen medial",
        "expectedValue": "Kompartemen medial sangat menyempit dibandingkan kompartemen lateral (landmark kaput fibula berada di lateral!).",
        "whyMandatory": "Sifat ASIMETRIS di sisi tumpuan beban (medial) adalah pembeda kunci OA dari Artritis Reumatoid (penyempitan simetris kedua kompartemen)."
      },
      {
        "taxonomyId": "cond_oa_osteophytes",
        "label": "O - Osteophytes: Osteofit marginal pada tepi kondilus femur/plateau tibia & peruncingan eminentia interkondilaris",
        "expectedValue": "Taji tulang (lipping/spur) menonjol di tepi medial & lateral sendi + spiking eminentia interkondilaris.",
        "whyMandatory": "Tanda proliferatif reparatif tulang yang menentukan grading Kellgren-Lawrence."
      },
      {
        "taxonomyId": "cond_oa_sclerosis",
        "label": "S - Subchondral Sclerosis: Peningkatan densitas putih tulang subkondral di kompartemen medial",
        "expectedValue": "Area putih padat di bawah permukaan artikular plateau tibia medial.",
        "whyMandatory": "Menunjukkan remodeling tulang subkondral akibat gesekan mekanik pasca hilangnya kartilago."
      },
      {
        "taxonomyId": "cond_oa_alignment_kl",
        "label": "Alignment Genu Varum & Derajat Keparahan Kellgren-Lawrence (Grade III-IV)",
        "expectedValue": "Osteofit tegas + penyempitan celah sendi berat + sklerosis subkondral = KL Grade III-IV.",
        "whyMandatory": "Derajat KL menentukan pilihan terapi konservatif vs operatif (Total Knee Replacement pada KL III-IV simtomatik berat)."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Osteoartritis Genu Sinistra (Kellgren-Lawrence Grade III-IV)",
      "fkuiImpression": "Gambaran penyempitan celah sendi femorotibial kompartemen medial yang asimetris, disertai osteofit marginal, peruncingan eminentia interkondilaris, dan sklerosis subkondral, sesuai dengan Osteoartritis Genu Sinistra (Kellgren-Lawrence Grade III-IV).",
      "differentialDiagnoses": [
        "Osteoartritis primer genu sinistra KL Grade III-IV (diagnosis utama)",
        "Osteoartritis sekunder pascatrauma / pasca cedera meniskus medial",
        "Artritis kristal kronik (gout / pseudogout - disingkirkan karena tidak tampak kondrokalsinosis maupun erosi overhanging edge)"
      ],
      "technicalLimitationNote": "Foto polos artikulasio genu sinistra proyeksi AP berdiri (weight-bearing), orientasi anatomis jelas dari kaput fibula di sisi lateral, eksposi cukup; foto layak baca (idealnya dilengkapi proyeksi Lateral untuk evaluasi patelofemoral).",
      "immediateAction": "Edukasi penurunan berat badan & latihan penguatan m. kuadriseps femoris, analgesik bertahap (parasetamol / NSAID topikal-oral dengan proteksi gaster), fisioterapi, dan rujuk ortopedi bila refrakter (evaluasi injeksi intraartikular / TKR).",
      "fullOralScript": "Selamat pagi Dok, perkenalkan saya dokter jaga, izin membaca foto rontgen atas nama Ny. Hartini, 66 tahun, dengan klinis nyeri lutut kiri mekanik kronik 2 tahun dan kaku pagi kurang dari 15 menit. Ini adalah foto polos artikulasio genu sinistra proyeksi AP berdiri (weight-bearing) - diidentifikasi sebagai sisi kiri dari letak kaput fibula di aspek lateral; eksposi cukup, layak baca. Pada pembacaan sistematis 5 poin tulang-sendi FKUI: pertama, alignment tampak kecenderungan genu varum ringan tanpa dislokasi. Kedua, densitas tulang memperlihatkan peningkatan densitas putih berupa sklerosis subkondral pada plateau tibia medial dan kondilus medial femur. Ketiga, celah sendi tampak penyempitan celah sendi femorotibial yang asimetris dan berat pada kompartemen medial, disertai osteofit marginal pada tepi medial-lateral kondilus femur serta plateau tibia, dan peruncingan eminentia interkondilaris. Keempat, kelainan tulang akut: korteks utuh, tulang-tulang pembentuk sendi genu kesan intak tanpa garis fraktur. Kelima, jaringan lunak periartikular baik tanpa kalsifikasi patologis. Kesan: Osteoartritis Genu Sinistra Kellgren-Lawrence Grade III-IV. Terima kasih Dok.",
      "vivaQuestions": [
        {
          "question": "Sebutkan 4 tanda kardinal radiologis Osteoartritis yang mudah diingat dengan singkatan 'LOSS'!",
          "expectedAnswer": "(1) L - Loss of joint space (penyempitan celah sendi secara asimetris pada area tumpuan beban), (2) O - Osteophytes (pembentukan taji tulang marginal & peruncingan eminentia interkondilaris), (3) S - Subchondral sclerosis (peningkatan densitas putih tulang subkondral), dan (4) S - Subchondral cysts / geode (kista radiolusen subkondral)."
        },
        {
          "question": "Bagaimana cara menentukan dengan cepat apakah sebuah foto AP lutut tanpa huruf marker merupakan lutut kanan atau lutut kiri?",
          "expectedAnswer": "Gunakan os fibula sebagai patokan mutlak: fibula SELALU berada di sisi LATERAL, sedangkan tibia berada di sisi MEDIAL. Jika film dipasang menghadap pemeriksa seperti pasien berdiri di depan kita dan kaput fibula berada di sebelah kanan layar, berarti sisi lateralnya di kiri tubuh pasien = Lutut KIRI (Genu Sinistra)."
        }
      ]
    }
  },
  {
    "id": "multi-23",
    "number": 23,
    "title": "Fraktur Komplit Kominutif Garis Spiral Diafisis 1/3 Proksimal-Tengah Os Humerus Sinistra",
    "blindTitle": "Kasus #23: Foto Polos Lengan Atas Sinistra - Nyeri Hebat Lengan Kiri Pasca Trauma",
    "subtitle": "Kompetensi Inti FKUI (Penyamaan Persepsi 2.c): Klasifikasi Jenis Fraktur Tulang Panjang (Spiral & Fragmen Butterfly) + Skrining N. Radialis",
    "organCategory": "muskuloskeletal",
    "modality": "Foto Rontgen Muskuloskeletal",
    "projection": "AP Humerus Proksimal-Tengah Sinistra",
    "isEnrichment": false,
    "isEmergency": false,
    "difficulty": "sedang",
    "fkuiReferenceMatch": "Kompetensi Inti Klasifikasi Fraktur Tulang Panjang FKUI (hlm. 44): Fraktur Komplit Kominutif Garis Spiral Diafisis Humerus",
    "image": {
      "localPath": "assets/cases/multi-23-humerus-spiral-fracture.jpg",
      "filename": "multi-23-humerus-spiral-fracture.jpg",
      "width": 1156,
      "height": 1151,
      "markerText": "L (Tampak bagian bawah huruf L di tepi atas tengah; anatomi skapula di medial kiri gambar = humerus sinistra).",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:Humerus spiral fracture.png",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Humerus_spiral_fracture.png",
        "author": "RSJThompson",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
      }
    },
    "vignette": {
      "patientName": "Tn. Fajar Nugroho",
      "age": 27,
      "sex": "Laki-laki",
      "dob": "11-03-1999",
      "mrn": "RM-03-994102",
      "examDate": "06-12-2026",
      "addressPhone": "Jl. Percetakan Negara IV No. 7, Jakarta Pusat / 0813-8801-7765",
      "referringDoctor": "dr. Yoga, Sp.OT (0812-7700-4411)",
      "chiefComplaint": "Nyeri hebat dan lengan atas kiri tidak dapat digerakkan setelah terjatuh saat olahraga dengan lengan kiri terpuntir 2 jam lalu.",
      "historyBrief": "Pasien 27 tahun terjatuh dengan posisi lengan kiri menahan beban sambil terputar (mekanisme torsi/rotasi). Tidak ada luka terbuka.",
      "physicalExam": "Regio brachii sinistra: bengkak, deformitas angulasi ringan, kulit utuh, nyeri tekan dan krepitasi (+); pemeriksaan neurovaskular distal: pulsasi a. radialis kuat, dorsofleksi pergelangan tangan (uji n. radialis) masih mampu dilakukan namun lemah karena nyeri, sensorik punggung sela ibu jari-telunjuk baik.",
      "vitals": {
        "bp": "126/80 mmHg",
        "hr": "90 x/menit",
        "rr": "18 x/menit",
        "temp": "36,7 C",
        "spo2": "99% udara ruang"
      },
      "clinicalIndication": "Evaluasi radiologis atas keluhan: Nyeri hebat dan lengan atas kiri tidak dapat digerakkan setelah terjatuh saat olahraga dengan lengan kiri terpuntir 2 jam lalu.",
      "requestedExamPosition": "Foto Rontgen Muskuloskeletal - Proyeksi AP Humerus Proksimal-Tengah Sinistra",
      "doorPrompt": "Pasien laki-laki 27 tahun jatuh dengan mekanisme puntiran lengan atas kiri 2 jam lalu. Lakukan pembacaan sistematis foto tulang panjang ini sesuai 5 poin wajib FKUI dan identifikasi jenis garis fraktur tulang panjangnya secara tepat!"
    },
    "adequacy": {
      "framework": "Rule of Twos (Foto Tulang & Sendi)",
      "isAdequate": true,
      "ctrValid": false,
      "ctrInvalidReason": "Bukan foto toraks; evaluasi kelayakan menggunakan kaidah Rule of Twos (2 Proyeksi & 2 Sendi).",
      "projection": "AP Humerus Proksimal-Tengah Sinistra",
      "position": "Tampak 1 proyeksi AP humerus atas-tengah; sesuai Rule of Twos idealnya dilengkapi proyeksi Lateral (transtorakal/Y-view) untuk menilai angulasi sagital.",
      "markerAndFov": "Anatomi kavitas glenoidalis dan toraks di sisi kiri gambar menunjukkan os humerus sinistra. Cakupan sendi: Sendi proksimal (artikulasio glenohumeral) tercakup jelas, sedangkan sendi distal (artikulasio kubiti/siku) belum masuk di batas bawah film - catat sebagai poin evaluasi kelayakan Rule of Twos!",
      "penetration": "Eksposi sangat tajam memperlihatkan garis fraktur spiral, fragmen kominutif, trabekula kaput humeri, serta bayangan jaringan lunak brachii.",
      "inspiration": "Two Joints (Cakupan 2 Sendi): Sendi proksimal (artikulasio glenohumeral) tercakup jelas, sedangkan sendi distal (artikulasio kubiti/siku) belum masuk di batas bawah film - catat sebagai poin evaluasi kelayakan Rule of Twos!",
      "rotation": "Two Views (Proyeksi Ortogonal): Tampak 1 proyeksi AP humerus atas-tengah; sesuai Rule of Twos idealnya dilengkapi proyeksi Lateral (transtorakal/Y-view) untuk menilai angulasi sagital.",
      "magnification": "Tidak menggunakan CTR (khusus foto toraks); perhatikan kesegarisan sumbu tulang pada AP dan Lateral.",
      "angulation": "Anatomi kavitas glenoidalis dan toraks di sisi kiri gambar menunjukkan os humerus sinistra.",
      "verdict": "Layak baca (memenuhi kriteria foto tulang/sendi)",
      "oralScript": "Foto polos os humerus sinistra proyeksi AP dengan eksposi baik; sendi bahu proksimal tercakup jelas, namun sesuai Rule of Twos idealnya dilengkapi proyeksi Lateral dan mencakup sendi siku di distal."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_msk_alignment",
        "label": "Alignment (Kesegarisan Tulang & Sendi)",
        "abcdefTag": "A - Alignment",
        "status": "abnormal",
        "findingText": "Tampak gangguan kesegarisan aksis diafisis os humerus sinistra berupa displacement fragmen distal ke arah lateral ringan dengan sedikit overriding longitudinal. Hubungan sendi glenohumeral dan akromioklavikular di proksimal tetap kongruen (kaput humeri berada tepat di dalam kavitas glenoidalis).",
        "verbalScript": "Alignment: tampak gangguan kesegarisan pada batang os humerus sinistra dengan pergeseran ringan fragmen distal ke lateral; sendi glenohumeral dan akromioklavikular proksimal tetap kongruen tanpa dislokasi."
      },
      {
        "taxonomyId": "core_msk_bone_density",
        "label": "Densitas & Trabekulasi Tulang",
        "abcdefTag": "B - Bone Density",
        "status": "normal",
        "findingText": "Densitas mineral tulang dan trabekula kaput serta diafisis humerus normal (bukan fraktur patologis akibat kista/tumor).",
        "verbalScript": "Densitas dan trabekulasi tulang dalam batas normal."
      },
      {
        "taxonomyId": "core_msk_cortex_periosteum",
        "label": "Korteks & Periosteum",
        "abcdefTag": "B - Cortex & Periosteum",
        "status": "abnormal",
        "findingText": "Tampak diskontinuitas korteks multipel yang memanjang memuntir dari kolum kirurgikum/1/3 proksimal hingga 1/3 tengah diafisis humerus tanpa reaksi periosteal lama.",
        "verbalScript": "Korteks: tampak diskontinuitas korteks komplit memanjang memuntir pada diafisis proksimal-tengah humerus sinistra tanpa reaksi periosteal."
      },
      {
        "taxonomyId": "core_msk_fracture_lesion",
        "label": "Kelainan Tulang (Jenis Fraktur Tulang Panjang FKUI!)",
        "abcdefTag": "B - Bone Integrity / Fracture",
        "status": "abnormal",
        "findingText": "Tampak garis fraktur KOMPLIT konfigurasi SPIRAL memanjang dari 1/3 proksimal hingga 1/3 tengah diafisis os humerus sinistra disertai komponen KOMINUTIF (tampak fragmen serpihan longitudinal / butterfly fragment di antaranya), ekstraartikular. Os klavikula lateral dan akromion skapula yang tervisualisasi kesan intak.",
        "verbalScript": "Kelainan tulang: tampak garis fraktur komplit tipe spiral disertai fragmen kominutif memanjang dari 1/3 proksimal hingga 1/3 tengah diafisis os humerus sinistra, ekstraartikular; akromion skapula dan klavikula distal kesan intak."
      },
      {
        "taxonomyId": "core_msk_joint_space",
        "label": "Celah Sendi & Permukaan Artikular",
        "abcdefTag": "C - Cartilage / Joint Space",
        "status": "normal",
        "findingText": "Celah sendi glenohumeral normal, garis fraktur tidak mencapai permukaan artikular kaput humeri.",
        "verbalScript": "Celah sendi glenohumeral baik dan licin, garis fraktur ekstraartikular."
      },
      {
        "taxonomyId": "core_msk_soft_tissue",
        "label": "Jaringan Lunak (Soft Tissue)",
        "abcdefTag": "S - Soft Tissue",
        "status": "abnormal",
        "findingText": "Tampak pembengkakan jaringan lunak otot lengan atas (brachii) sinistra tanpa lusensi udara subkutis maupun benda asing radioopak.",
        "verbalScript": "Jaringan lunak regio brachii sinistra tampak membengkak tanpa udara subkutis."
      }
    ],
    "ctrMeasurement": null,
    "rois": [
      {
        "id": "roi-m23-proximal-comminuted",
        "label": "Komponen Proksimal & Fragmen Kominutif Humerus",
        "category": "pathology",
        "taxonomyId": "core_msk_fracture_lesion",
        "x": 53.0,
        "y": 49.0,
        "r": 12.0,
        "finding": "Garis fraktur longitudinal-oblik di bawah kolum kirurgikum disertai serpihan fragmen kortikal (kominutif).",
        "teachingTip": "Deskripsi lengkap fraktur diafisis tulang panjang mencakup: komplit/inkomplit, pola garis (spiral/kominutif), lokasi 1/3 tulang, dan arah displacement fragmen distal."
      },
      {
        "id": "roi-m23-spiral-shaft",
        "label": "Garis Fraktur Spiral Diafisis 1/3 Tengah Humerus",
        "category": "pathology",
        "taxonomyId": "core_msk_fracture_lesion",
        "x": 61.0,
        "y": 78.0,
        "r": 13.0,
        "finding": "Garis fraktur melingkar memuntir khas gaya torsi pada diafisis tengah humerus (area berisiko cedera n. radialis!).",
        "teachingTip": "Deskripsi lengkap fraktur diafisis tulang panjang mencakup: komplit/inkomplit, pola garis (spiral/kominutif), lokasi 1/3 tulang, dan arah displacement fragmen distal."
      },
      {
        "id": "roi-m23-glenohumeral-intact",
        "label": "Sendi Glenohumeral Kongruen & Kaput Humeri Utuh",
        "category": "anatomy",
        "taxonomyId": "core_msk_fracture_lesion",
        "x": 45.0,
        "y": 28.0,
        "r": 12.0,
        "finding": "Permukaan artikular kaput humeri tetap berada tepat di kavitas glenoidalis tanpa ekstensi fraktur intraartikular.",
        "teachingTip": "Deskripsi lengkap fraktur diafisis tulang panjang mencakup: komplit/inkomplit, pola garis (spiral/kominutif), lokasi 1/3 tulang, dan arah displacement fragmen distal."
      },
      {
        "id": "roi-m23-soft-tissue",
        "label": "Pembengkakan Jaringan Lunak Lengan Atas (Brachii)",
        "category": "pathology",
        "taxonomyId": "core_msk_soft_tissue",
        "x": 73.0,
        "y": 55.0,
        "r": 11.0,
        "finding": "Bayangan otot deltoid/brachii tampak menebal tanpa udara subkutis.",
        "teachingTip": "Deskripsi lengkap fraktur diafisis tulang panjang mencakup: komplit/inkomplit, pola garis (spiral/kominutif), lokasi 1/3 tulang, dan arah displacement fragmen distal."
      }
    ],
    "triageDeck": [
      {
        "cardId": "multi-23_ritual_id_req",
        "taxonomyId": "ritual_request_form_6items",
        "label": "Salam, konfirmasi identitas pasien & 6 komponen surat pengantar, serta pasang film sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Ritual pembuka universal (Lapis 1) pada seluruh stasiun radiologi OSCE KKD 3 FKUI sebelum menilai kelayakan teknis."
      },
      {
        "cardId": "multi-23_adeq_rule2",
        "taxonomyId": "adeq_msk_two_views",
        "label": "Memverifikasi kelayakan Rule of Twos (minimal 2 proyeksi AP/Lateral, cakupan sendi, marker sisi & eksposi korteks-soft tissue)",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Kelayakan baku foto tulang dan sendi FKUI agar angulasi dorsal/volar atau dislokasi sendi pasangan tidak terlewat."
      },
      {
        "cardId": "multi-23_core_msk_alignment",
        "taxonomyId": "core_msk_alignment",
        "label": "Evaluasi sistematis Alignment (Kesegarisan Tulang & Sendi)",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Alignment: tampak gangguan kesegarisan pada batang os humerus sinistra dengan pergeseran ringan fragmen distal ke lateral; sendi glenohumeral dan akromioklavikular proksimal tetap kongruen tanpa dislokasi."
      },
      {
        "cardId": "multi-23_core_msk_bone_density",
        "taxonomyId": "core_msk_bone_density",
        "label": "Evaluasi sistematis Densitas & Trabekulasi Tulang",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Densitas dan trabekulasi tulang dalam batas normal."
      },
      {
        "cardId": "multi-23_core_msk_cortex_periosteum",
        "taxonomyId": "core_msk_cortex_periosteum",
        "label": "Evaluasi sistematis Korteks & Periosteum",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Korteks: tampak diskontinuitas korteks komplit memanjang memuntir pada diafisis proksimal-tengah humerus sinistra tanpa reaksi periosteal."
      },
      {
        "cardId": "multi-23_core_msk_fracture_lesion",
        "taxonomyId": "core_msk_fracture_lesion",
        "label": "Evaluasi sistematis Kelainan Tulang (Jenis Fraktur Tulang Panjang FKUI!)",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Kelainan tulang: tampak garis fraktur komplit tipe spiral disertai fragmen kominutif memanjang dari 1/3 proksimal hingga 1/3 tengah diafisis os humerus sinistra, ekstraartikular; akromion skapula dan klavikula distal kesan intak."
      },
      {
        "cardId": "multi-23_cond_1",
        "taxonomyId": "cond_fx_line_pattern",
        "label": "Jenis garis fraktur tulang panjang: Fraktur SPIRAL disertai komponen KOMINUTIF (fragmen ke-3)",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Garis fraktur melingkar/memuntir panjang sepanjang aksis diafisis akibat gaya torsi, disertai fragmen bebas. (Menguji langsung poin 2.c Penyamaan Persepsi OSCE FKUI ('Menyebutkan jenis-jenis fraktur pada tulang panjang').)"
      },
      {
        "cardId": "multi-23_cond_2",
        "taxonomyId": "cond_fx_anatomic_site",
        "label": "Lokasi segmen diafisis tulang panjang: 1/3 proksimal hingga 1/3 tengah diafisis os humerus sinistra",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Diafisis 1/3 proksimal-tengah humerus kiri. (Fraktur 1/3 tengah diafisis humerus berisiko tinggi mencederai Nervus Radialis di sulkus nervi radialis!)"
      },
      {
        "cardId": "multi-23_cond_3",
        "taxonomyId": "cond_fx_completeness",
        "label": "Ekstensi korteks: Fraktur Komplit ekstraartikular",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Menembus kedua sisi korteks membagi diafisis secara penuh. (Membedakan dari fraktur fisura/greenstick.)"
      },
      {
        "cardId": "multi-23_cond_4",
        "taxonomyId": "adeq_msk_two_joints",
        "label": "Catatan kelayakan Rule of Twos pada tulang panjang: sendi siku (distal) belum masuk & perlu proyeksi ke-2",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Menyebutkan bahwa sendi bahu tampak kongruen namun idealnya mencakup sendi siku di distal + proyeksi lateral. (Menunjukkan penguasaan penuh syarat teknis foto tulang panjang kepada penguji.)"
      },
      {
        "cardId": "trap_m23_transverse",
        "taxonomyId": "cond_fx_line_pattern",
        "label": "Melaporkan garis fraktur transversal lurus sederhana tegak lurus sumbu tulang",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Perhatikan Jalur Garis Fraktur: Memuntir Memanjang = Fraktur SPIRAL + Kominutif!: Fraktur transversal berjalan pendek tegak lurus 90 derajat terhadap batang tulang akibat benturan langsung; sedangkan foto ini memperlihatkan garis fraktur panjang melilit aksis humerus khas cedera puntir/torsi (spiral) disertai serpihan fragmen kominutif. Kalimat tepat: \"Tampak garis fraktur komplit konfigurasi spiral disertai komponen kominutif pada diafisis humerus sinistra.\""
      },
      {
        "cardId": "trap_m23_shoulder_disloc",
        "taxonomyId": "core_msk_alignment",
        "label": "Melaporkan dislokasi sendi glenohumeral anterior karena kaput humeri keluar dari glenoid",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Sendi Bahu Masih Kongruen: Kaput Humeri Tetap Duduk Manis di Kavitas Glenoidalis!: Kelainan terletak ekstraartikular di diafisis bawah kaput humeri, sedangkan permukaan sendi kaput humeri dan glenoid masih berhadapan sejajar. Kalimat tepat: \"Sendi glenohumeral sinistra tetap kongruen, tidak tampak dislokasi.\""
      },
      {
        "cardId": "trap_m23_greenstick",
        "taxonomyId": "cond_fx_completeness",
        "label": "Mendiagnosis fraktur inkomplit Greenstick dengan lempeng epifisis terbuka",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Pasien Dewasa 27 Tahun dengan Kedua Korteks Putus Total = Fraktur KOMPLIT!: Lempeng epifisis kaput humeri sudah menutup sempurna (dewasa) dan kedua sisi korteks patah seluruhnya. Kalimat tepat: \"Merupakan fraktur komplit pada pasien dewasa.\""
      },
      {
        "cardId": "trap_m23_cxr_hila",
        "taxonomyId": "core_cxr_hila",
        "label": "Menilai penebalan kedua hilus, sudut kostofrenikus, dan sefalisasi vaskular paru",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ: Ini Foto Tulang Panjang Humerus, Bukan Foto Toraks!: Gunakan 5+1 item wajib Foto Tulang FKUI. Kalimat tepat: \"Evaluasi Alignment, Densitas, Korteks, Kelainan tulang/jenis fraktur, Celah sendi, dan Jaringan lunak.\""
      },
      {
        "cardId": "trap_m23_abd_freeair",
        "taxonomyId": "cond_pneumoperitoneum_sign_location",
        "label": "Crescent sign udara bebas subdiafragma dan kontur ginjal",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ: Item Ini Khusus Akut Abdomen!: Tidak relevan pada foto ekstremitas atas. Kalimat tepat: \"Gunakan daftar pelaporan Foto Muskuloskeletal.\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "cond_fx_line_pattern",
        "label": "Jenis garis fraktur tulang panjang: Fraktur SPIRAL disertai komponen KOMINUTIF (fragmen ke-3)",
        "expectedValue": "Garis fraktur melingkar/memuntir panjang sepanjang aksis diafisis akibat gaya torsi, disertai fragmen bebas.",
        "whyMandatory": "Menguji langsung poin 2.c Penyamaan Persepsi OSCE FKUI ('Menyebutkan jenis-jenis fraktur pada tulang panjang')."
      },
      {
        "taxonomyId": "cond_fx_anatomic_site",
        "label": "Lokasi segmen diafisis tulang panjang: 1/3 proksimal hingga 1/3 tengah diafisis os humerus sinistra",
        "expectedValue": "Diafisis 1/3 proksimal-tengah humerus kiri.",
        "whyMandatory": "Fraktur 1/3 tengah diafisis humerus berisiko tinggi mencederai Nervus Radialis di sulkus nervi radialis!"
      },
      {
        "taxonomyId": "cond_fx_completeness",
        "label": "Ekstensi korteks: Fraktur Komplit ekstraartikular",
        "expectedValue": "Menembus kedua sisi korteks membagi diafisis secara penuh.",
        "whyMandatory": "Membedakan dari fraktur fisura/greenstick."
      },
      {
        "taxonomyId": "adeq_msk_two_joints",
        "label": "Catatan kelayakan Rule of Twos pada tulang panjang: sendi siku (distal) belum masuk & perlu proyeksi ke-2",
        "expectedValue": "Menyebutkan bahwa sendi bahu tampak kongruen namun idealnya mencakup sendi siku di distal + proyeksi lateral.",
        "whyMandatory": "Menunjukkan penguasaan penuh syarat teknis foto tulang panjang kepada penguji."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Fraktur Komplit Spiral Kominutif Diafisis 1/3 Proksimal-Tengah Os Humerus Sinistra",
      "fkuiImpression": "Gambaran diskontinuitas korteks komplit konfigurasi spiral disertai komponen kominutif pada diafisis 1/3 proksimal hingga 1/3 tengah os humerus sinistra ekstraartikular dengan displacement ringan ke lateral dan pembengkakan jaringan lunak sekitar.",
      "differentialDiagnoses": [
        "Fraktur komplit spiral-kominutif diafisis humerus sinistra traumatik akut (diagnosis utama)",
        "Fraktur patologis humerus (disingkirkan karena densitas tulang sekitar normal tanpa lesi litik pendasar)",
        "Fraktur kolum kirurgikum humerus sederhana (disingkirkan karena garis spiral memanjang jauh ke 1/3 tengah diafisis)"
      ],
      "technicalLimitationNote": "Foto polos os humerus sinistra proyeksi AP dengan eksposi baik; sendi bahu proksimal tercakup jelas, namun sesuai Rule of Twos idealnya dilengkapi proyeksi Lateral dan mencakup sendi siku di distal.",
      "immediateAction": "Wajib periksa fungsi Nervus Radialis (ekstensi pergelangan tangan & jari - risiko wrist drop di sulkus spiralis humerus!) dan pulsasi a. brakialis, imobilisasi coaptation splint / U-slab + collar & cuff, analgesik, dan konsul Sp.OT.",
      "fullOralScript": "Selamat pagi Dok, perkenalkan saya dokter jaga, izin membaca foto rontgen atas nama Tn. Fajar Nugroho, 27 tahun, dengan klinis nyeri lengan atas kiri pasca jatuh terpuntir. Ini adalah foto polos os humerus sinistra proyeksi AP, eksposi baik, mencakup sendi bahu di proksimal; layak baca dengan catatan sesuai Rule of Twos idealnya dilengkapi proyeksi Lateral dan mencakup sendi siku di distal. Pada pembacaan sistematis 5 poin tulang FKUI: pertama, alignment tampak gangguan kesegarisan diafisis humerus berupa pergeseran ringan fragmen distal ke lateral, sedangkan sendi glenohumeral dan akromioklavikular tetap kongruen. Kedua, densitas tulang normal. Ketiga, celah sendi glenohumeral utuh ekstraartikular. Keempat, kelainan tulang: tampak garis fraktur komplit tipe spiral disertai komponen kominutif yang memanjang dari 1/3 proksimal hingga 1/3 tengah diafisis os humerus sinistra; klavikula dan skapula kesan intak. Kelima, jaringan lunak brachii sinistra tampak membengkak tanpa udara subkutis. Kesan: Fraktur komplit spiral kominutif diafisis 1/3 proksimal-tengah os humerus sinistra. Wajib evaluasi fungsi nervus radialis distal. Terima kasih Dok.",
      "vivaQuestions": [
        {
          "question": "Sebutkan klasifikasi jenis-jenis garis fraktur pada tulang panjang yang wajib dikuasai di OSCE KKD 3 FKUI!",
          "expectedAnswer": "Berdasarkan ekstensi korteks: (1) Komplit vs (2) Inkomplit (greenstick, torus/buckle, hairline). Berdasarkan arah/konfigurasi garis fraktur komplit: (a) Transversal (tegak lurus aksis), (b) Oblik (miring), (c) Spiral (melingkar akibat torsi), (d) Kominutif (>=3 fragmen / butterfly fragment), (e) Segmental (2 level fraktur terpisah pada 1 tulang), (f) Impaksi/kompresi, dan (g) Avulsi."
        },
        {
          "question": "Saraf tepi apa yang paling rentan cedera pada fraktur diafisis 1/3 tengah humerus dan bagaimana manifestasi klinisnya?",
          "expectedAnswer": "Nervus Radialis yang melingkar langsung menempel di sulkus nervi radialis (spiral groove) aspek posterior diafisis humerus. Cederanya menimbulkan gejala klasik 'Wrist Drop' (ketidakmampuan dorsofleksi pergelangan tangan dan ekstensi jari MCP) serta hipestesi di dorsum manus sela jari I-II."
        }
      ]
    }
  },
  {
    "id": "multi-24",
    "number": 24,
    "title": "Fraktur Inkomplit Tipe Greenstick Diafisis Antebrachii Dextra pada Anak",
    "blindTitle": "Kasus #24: Foto Polos Lengan Bawah Dextra Anak - Nyeri Lengan Kanan Pasca Terjatuh",
    "subtitle": "Kompetensi Inti Tulang FKUI: Fraktur Inkomplit (Satu Korteks Patah, Satu Melengkung Utuh), Lempeng Epifisis Terbuka, & Rule of Twos (2 Sendi)",
    "organCategory": "muskuloskeletal",
    "modality": "Foto Rontgen Muskuloskeletal Pediatrik",
    "projection": "Lateral Antebrachii (Lengan Bawah) Dextra Mencakup Sendi Wrist & Siku",
    "isEnrichment": false,
    "isEmergency": false,
    "difficulty": "sedang",
    "fkuiReferenceMatch": "Kompetensi Inti Fraktur Inkomplit Anak FKUI (hlm. 44): Greenstick Fracture Antebrachii, Lempeng Epifisis & Rule of Twos",
    "image": {
      "localPath": "assets/cases/multi-24-greenstick-forearm-fracture.jpg",
      "filename": "multi-24-greenstick-forearm-fracture.jpg",
      "width": 1048,
      "height": 1400,
      "markerText": "R (Dextra - tampak jelas di sudut kanan atas film).",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:Medical X-Ray imaging MVL06 nevit.jpg",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Medical_X-Ray_imaging_MVL06_nevit.jpg",
        "author": "Nevit Dilmen",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
      }
    },
    "vignette": {
      "patientName": "An. Rafa Aditya",
      "age": 8,
      "sex": "Laki-laki",
      "dob": "04-06-2018",
      "mrn": "RM-03-710293",
      "examDate": "06-12-2026",
      "addressPhone": "Jl. Rawamangun Muka No. 12, Jakarta Timur / 0812-3390-1122",
      "referringDoctor": "dr. Sinta, Sp.A / dr. Dimas, Sp.OT (0811-8899-0011)",
      "chiefComplaint": "Nyeri dan benjolan kecil nyeri tekan pada pertengahan lengan bawah kanan pasca terjatuh saat bermain sepeda di taman.",
      "historyBrief": "Anak laki-laki 8 tahun terjatuh menahan badan dengan tangan kanan beberapa hari lalu; orang tua membawa periksa karena anak masih enggan memakai tangan kanan dan teraba sedikit menonjol di lengan bawah.",
      "physicalExam": "Regio antebrachii dextra: tampak angulasi minimal, teraba nyeri tekan fokal di 1/3 tengah-distal lengan bawah kanan tanpa krepitasi kasar, kulit utuh, gerakan pronasi-supinasi agak nyeri, CRT jari < 2 detik, a. radialis kuat.",
      "vitals": {
        "bp": "100/65 mmHg",
        "hr": "96 x/menit",
        "rr": "20 x/menit",
        "temp": "36,7 C",
        "spo2": "99% udara ruang"
      },
      "clinicalIndication": "Evaluasi radiologis atas keluhan: Nyeri dan benjolan kecil nyeri tekan pada pertengahan lengan bawah kanan pasca terjatuh saat bermain sepeda di taman.",
      "requestedExamPosition": "Foto Rontgen Muskuloskeletal Pediatrik - Proyeksi Lateral Antebrachii (Lengan Bawah) Dextra Mencakup Sendi Wrist & Siku",
      "doorPrompt": "Pasien anak laki-laki 8 tahun dibawa orang tuanya karena nyeri lengan bawah kanan pasca jatuh dari sepeda. Lakukan pembacaan sistematis foto antebrachii ini (perhatikan ciri tulang anak & jenis fraktur inkomplit!) serta sampaikan kesan!"
    },
    "adequacy": {
      "framework": "Rule of Twos (Foto Tulang & Sendi)",
      "isAdequate": true,
      "ctrValid": false,
      "ctrInvalidReason": "Bukan foto toraks; evaluasi kelayakan menggunakan kaidah Rule of Twos (2 Proyeksi & 2 Sendi).",
      "projection": "Lateral Antebrachii (Lengan Bawah) Dextra Mencakup Sendi Wrist & Siku",
      "position": "Tampak proyeksi Lateral antebrachii penuh; idealnya selalu dipasangkan dengan proyeksi AP (2 proyeksi).",
      "markerAndFov": "Marker R (dextra) tampak jelas. Cakupan sendi: Sangat baik memenuhi syarat 'Two Joints' tulang panjang: mencakup sendi pergelangan tangan (wrist) di superior dan sendi siku (elbow) di inferior - penting untuk menyingkirkan dislokasi Monteggia/Galeazzi!",
      "penetration": "Penetrasi dual-kontras ideal memperlihatkan korteks, lempeng epifisis anak yang terbuka, reaksi periosteal/kalus awal, serta bayangan jaringan lunak lengan bawah.",
      "inspiration": "Two Joints (Cakupan 2 Sendi): Sangat baik memenuhi syarat 'Two Joints' tulang panjang: mencakup sendi pergelangan tangan (wrist) di superior dan sendi siku (elbow) di inferior - penting untuk menyingkirkan dislokasi Monteggia/Galeazzi!",
      "rotation": "Two Views (Proyeksi Ortogonal): Tampak proyeksi Lateral antebrachii penuh; idealnya selalu dipasangkan dengan proyeksi AP (2 proyeksi).",
      "magnification": "Tidak menggunakan CTR (khusus foto toraks); perhatikan kesegarisan sumbu tulang pada AP dan Lateral.",
      "angulation": "Marker R (dextra) tampak jelas.",
      "verdict": "Layak baca (memenuhi kriteria foto tulang/sendi)",
      "oralScript": "Foto polos antebrachii dextra anak proyeksi Lateral dengan marker R sesuai, memenuhi syarat 2 sendi (mencakup wrist dan siku), eksposi baik; layak baca (idealnya dilengkapi proyeksi AP)."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_msk_alignment",
        "label": "Alignment (Kesegarisan Tulang & 2 Sendi)",
        "abcdefTag": "A - Alignment",
        "status": "abnormal",
        "findingText": "Tampak sedikit kelengkungan (plastic bowing / angulasi minimal) pada diafisis tengah-distal tulang lengan bawah kanan tanpa displacement komplit maupun overriding. Sendi pergelangan tangan di distal dan sendi siku di proksimal tetap kongruen (tidak tampak dislokasi Monteggia maupun Galeazzi).",
        "verbalScript": "Alignment: tampak angulasi ringan pada pertengahan diafisis tulang lengan bawah kanan tanpa pergeseran komplit; sendi pergelangan tangan dan sendi siku tetap kongruen tanpa dislokasi."
      },
      {
        "taxonomyId": "core_msk_bone_density",
        "label": "Densitas Tulang & Lempeng Pertumbuhan (Physis)",
        "abcdefTag": "B - Bone Density",
        "status": "normal",
        "findingText": "Densitas tulang anak normal; tampak garis radiolusen lempeng epifisis (growth plate / physis) yang masih terbuka fisiologis pada distal radius-ulna serta pusat osifikasi karpal sesuai usia anak (JANGAN dikira garis fraktur!).",
        "verbalScript": "Densitas tulang baik; tampak lempeng epifisis distal yang masih terbuka fisiologis sesuai usia anak."
      },
      {
        "taxonomyId": "core_msk_cortex_periosteum",
        "label": "Korteks & Periosteum",
        "abcdefTag": "B - Cortex & Periosteum",
        "status": "abnormal",
        "findingText": "Pada 1/3 tengah-distal diafisis (aspek konveks/dorsal) tampak diskontinuitas SATU sisi korteks disertai penebalan reaksi periosteal / pembentukan kalus awal, sedangkan korteks sisi berlawanan (konkaf) tetap UTUH/KONTINU.",
        "verbalScript": "Korteks dan periosteum: tampak diskontinuitas hanya pada satu sisi korteks di 1/3 tengah-distal diafisis disertai reaksi periosteal pembentukan kalus awal, sementara korteks sisi lawannya tetap utuh kontinu."
      },
      {
        "taxonomyId": "core_msk_fracture_lesion",
        "label": "Kelainan Tulang (Fraktur Inkomplit Greenstick)",
        "abcdefTag": "B - Bone Integrity / Fracture",
        "status": "abnormal",
        "findingText": "Sesuai gambaran FRAKTUR INKOMPLIT TIPE GREENSTICK (patah dahan muda) pada 1/3 tengah-distal diafisis antebrachii (os radius/ulna) dextra dalam fase awal pembentukan kalus. Tulang karpal dan metakarpal kesan intak.",
        "verbalScript": "Kelainan tulang: tampak fraktur inkomplit tipe greenstick pada 1/3 tengah-distal diafisis antebrachii dextra dengan kalus awal."
      },
      {
        "taxonomyId": "core_msk_joint_space",
        "label": "Celah Sendi & Permukaan Artikular",
        "abcdefTag": "C - Cartilage / Joint Space",
        "status": "normal",
        "findingText": "Celah sendi radiokarpal dan kubiti normal, garis fraktur ekstraartikular dan jauh dari lempeng epifisis (bukan fraktur Salter-Harris).",
        "verbalScript": "Celah sendi pergelangan tangan dan siku baik, lempeng epifisis tidak terlibat."
      },
      {
        "taxonomyId": "core_msk_soft_tissue",
        "label": "Jaringan Lunak (Soft Tissue)",
        "abcdefTag": "S - Soft Tissue",
        "status": "normal",
        "findingText": "Kontur jaringan lunak lengan bawah kanan tampak rata tanpa pembengkakan masif maupun udara subkutis.",
        "verbalScript": "Jaringan lunak antebrachii dextra baik tanpa udara subkutis maupun benda asing."
      }
    ],
    "ctrMeasurement": null,
    "rois": [
      {
        "id": "roi-m24-greenstick-site",
        "label": "Fraktur Inkomplit Greenstick + Kalus Periosteal Awal (1/3 Tengah-Distal)",
        "category": "pathology",
        "taxonomyId": "core_msk_cortex_periosteum",
        "x": 47.0,
        "y": 57.0,
        "r": 9.0,
        "finding": "Diskontinuitas satu sisi korteks disertai penonjolan kalus periosteal halus, sedangkan korteks seberangnya tetap utuh kontinu.",
        "teachingTip": "Pada pasien anak, kenali lempeng epifisis terbuka (physis) agar tidak dikira fraktur, dan perhatikan korteks sisi lawan yang melengkung utuh (greenstick)."
      },
      {
        "id": "roi-m24-open-physis",
        "label": "Lempeng Epifisis (Growth Plate) Terbuka Fisiologis Anak",
        "category": "trap",
        "taxonomyId": "core_msk_cortex_periosteum",
        "x": 43.0,
        "y": 40.0,
        "r": 7.0,
        "finding": "Garis radiolusen normal lempeng pertumbuhan distal radius dan pusat osifikasi karpal anak - jangan dikira garis fraktur!",
        "teachingTip": "Pada pasien anak, kenali lempeng epifisis terbuka (physis) agar tidak dikira fraktur, dan perhatikan korteks sisi lawan yang melengkung utuh (greenstick)."
      },
      {
        "id": "roi-m24-wrist-joint",
        "label": "Sendi Pergelangan Tangan (Wrist) Kongruen",
        "category": "anatomy",
        "taxonomyId": "core_msk_joint_space",
        "x": 41.0,
        "y": 33.0,
        "r": 8.0,
        "finding": "Sendi distal tercakup sesuai Rule of Twos (2 sendi) tanpa dislokasi Galeazzi.",
        "teachingTip": "Pada pasien anak, kenali lempeng epifisis terbuka (physis) agar tidak dikira fraktur, dan perhatikan korteks sisi lawan yang melengkung utuh (greenstick)."
      },
      {
        "id": "roi-m24-elbow-joint",
        "label": "Sendi Siku (Elbow) Bagian Distal Bawah Film",
        "category": "anatomy",
        "taxonomyId": "core_msk_joint_space",
        "x": 42.0,
        "y": 96.0,
        "r": 7.0,
        "finding": "Sendi proksimal ikut tercakup sesuai Rule of Twos tanpa dislokasi Monteggia.",
        "teachingTip": "Pada pasien anak, kenali lempeng epifisis terbuka (physis) agar tidak dikira fraktur, dan perhatikan korteks sisi lawan yang melengkung utuh (greenstick)."
      }
    ],
    "triageDeck": [
      {
        "cardId": "multi-24_ritual_id_req",
        "taxonomyId": "ritual_request_form_6items",
        "label": "Salam, konfirmasi identitas pasien & 6 komponen surat pengantar, serta pasang film sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Ritual pembuka universal (Lapis 1) pada seluruh stasiun radiologi OSCE KKD 3 FKUI sebelum menilai kelayakan teknis."
      },
      {
        "cardId": "multi-24_adeq_rule2",
        "taxonomyId": "adeq_msk_two_views",
        "label": "Memverifikasi kelayakan Rule of Twos (minimal 2 proyeksi AP/Lateral, cakupan sendi, marker sisi & eksposi korteks-soft tissue)",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Kelayakan baku foto tulang dan sendi FKUI agar angulasi dorsal/volar atau dislokasi sendi pasangan tidak terlewat."
      },
      {
        "cardId": "multi-24_core_msk_alignment",
        "taxonomyId": "core_msk_alignment",
        "label": "Evaluasi sistematis Alignment (Kesegarisan Tulang & 2 Sendi)",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Alignment: tampak angulasi ringan pada pertengahan diafisis tulang lengan bawah kanan tanpa pergeseran komplit; sendi pergelangan tangan dan sendi siku tetap kongruen tanpa dislokasi."
      },
      {
        "cardId": "multi-24_core_msk_bone_density",
        "taxonomyId": "core_msk_bone_density",
        "label": "Evaluasi sistematis Densitas Tulang & Lempeng Pertumbuhan (Physis)",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Densitas tulang baik; tampak lempeng epifisis distal yang masih terbuka fisiologis sesuai usia anak."
      },
      {
        "cardId": "multi-24_core_msk_cortex_periosteum",
        "taxonomyId": "core_msk_cortex_periosteum",
        "label": "Evaluasi sistematis Korteks & Periosteum",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Korteks dan periosteum: tampak diskontinuitas hanya pada satu sisi korteks di 1/3 tengah-distal diafisis disertai reaksi periosteal pembentukan kalus awal, sementara korteks sisi lawannya tetap utuh kontinu."
      },
      {
        "cardId": "multi-24_core_msk_fracture_lesion",
        "taxonomyId": "core_msk_fracture_lesion",
        "label": "Evaluasi sistematis Kelainan Tulang (Fraktur Inkomplit Greenstick)",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Kelainan tulang: tampak fraktur inkomplit tipe greenstick pada 1/3 tengah-distal diafisis antebrachii dextra dengan kalus awal."
      },
      {
        "cardId": "multi-24_core_msk_joint_space",
        "taxonomyId": "core_msk_joint_space",
        "label": "Evaluasi sistematis Celah Sendi & Permukaan Artikular",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Celah sendi pergelangan tangan dan siku baik, lempeng epifisis tidak terlibat."
      },
      {
        "cardId": "multi-24_cond_1",
        "taxonomyId": "cond_fx_completeness",
        "label": "Klasifikasi Fraktur INKOMPLIT Tipe Greenstick (unicortical break + opposite intact bowed cortex)",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Satu sisi korteks mengalami diskontinuitas sedangkan korteks seberangnya tetap utuh melengkung. (Kompetensi kunci pembeda fraktur tulang panjang anak vs dewasa pada kurikulum FKUI.)"
      },
      {
        "cardId": "multi-24_cond_2",
        "taxonomyId": "core_msk_cortex_periosteum",
        "label": "Identifikasi reaksi periosteal jinak / kalus penyembuhan vs lempeng epifisis terbuka fisiologis",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Penonjolan kalus periosteal di lokasi fraktur diafisis; garis lusen di metafisis distal adalah growth plate normal. (Mencegah dua kesalahan klasik mahasiswa: mengira growth plate anak sebagai fraktur Colles, atau mengira kalus penyembuhan sebagai tumor tulang.)"
      },
      {
        "cardId": "multi-24_cond_3",
        "taxonomyId": "adeq_msk_two_joints",
        "label": "Verifikasi kongruensi 2 sendi berpasangan (wrist & elbow) pada tulang ganda antebrachii",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Sendi siku dan wrist masuk dalam film dan tidak tampak dislokasi kaput radius (Monteggia) maupun DRUJ (Galeazzi). (Hukum wajib ortopedi pada setiap fraktur radius/ulna.)"
      },
      {
        "cardId": "trap_m24_physis_mistake",
        "taxonomyId": "core_msk_bone_density",
        "label": "Mendiagnosis garis radiolusen melintang di ujung distal radius sebagai Fraktur Colles Komplit Displaced",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Jebakan Pediatrik Klasik: Itu Adalah LEMPENG EPIFISIS (Growth Plate) Normal Anak 8 Tahun!: Pada pasien anak, lempeng epifisis (physis) tampak sebagai garis radiolusen bertepi sklerotik halus teratur di antara metafisis dan epifisis distal radius. Kelainan sebenarnya berada di tengah batang diafisis (fraktur greenstick)! Kalimat tepat: \"Lempeng epifisis distal masih terbuka fisiologis sesuai usia anak; kelainan berupa fraktur inkomplit greenstick pada diafisis tengah-distal.\""
      },
      {
        "cardId": "trap_m24_osteosarcoma",
        "taxonomyId": "core_msk_cortex_periosteum",
        "label": "Mendiagnosis reaksi periosteal agresif tipe sunburst appearance ec. Osteosarkoma",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Penonjolan Halus di Atas Korteks Patah Pascatrauma Adalah KALUS Penyembuhan Jinak!: Periosteum anak sangat tebal dan aktif membentuk tulang baru (kalus) dalam beberapa hari pasca fraktur greenstick; batasnya licin teratur tanpa destruksi permeatif maupun sunburst spikula. Kalimat tepat: \"Tampak reaksi periosteal halus pembentukan kalus awal pada sisi korteks yang mengalami fraktur greenstick.\""
      },
      {
        "cardId": "trap_m24_comminuted_complete",
        "taxonomyId": "cond_fx_completeness",
        "label": "Melaporkan fraktur komplit kominutif dengan overriding berat kedua tulang antebrachii",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Korteks Sisi Lawan Masih Utuh Menyambung = Fraktur INKOMPLIT (Greenstick)!: Tulang anak lebih elastis (kaya kolagen) sehingga seperti dahan pohon muda: satu sisi kulitnya retak terkelupas namun sisi seberangnya tetap utuh. Kalimat tepat: \"Fraktur inkomplit tipe greenstick tanpa overriding.\""
      },
      {
        "cardId": "trap_m24_cxr_miliary",
        "taxonomyId": "cond_miliary_pattern",
        "label": "Bercak mikronoduler 1-3 mm difus dan nilai CTR",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ: Item Ini Khusus Foto Toraks!: Gunakan 5+1 item wajib Foto Tulang FKUI. Kalimat tepat: \"Evaluasi Alignment, Densitas/epifisis, Korteks/periosteum, Kelainan tulang, Celah sendi, dan Jaringan lunak.\""
      },
      {
        "cardId": "trap_m24_uro_stone",
        "taxonomyId": "cond_stone_size_shape",
        "label": "Morfologi staghorn calculus dan kontur ginjal",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ: Item Ini Khusus Foto BNO Urologi!: Tidak relevan pada foto ekstremitas anak. Kalimat tepat: \"Fokuskan pada evaluasi foto tulang panjang anak.\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "cond_fx_completeness",
        "label": "Klasifikasi Fraktur INKOMPLIT Tipe Greenstick (unicortical break + opposite intact bowed cortex)",
        "expectedValue": "Satu sisi korteks mengalami diskontinuitas sedangkan korteks seberangnya tetap utuh melengkung.",
        "whyMandatory": "Kompetensi kunci pembeda fraktur tulang panjang anak vs dewasa pada kurikulum FKUI."
      },
      {
        "taxonomyId": "core_msk_cortex_periosteum",
        "label": "Identifikasi reaksi periosteal jinak / kalus penyembuhan vs lempeng epifisis terbuka fisiologis",
        "expectedValue": "Penonjolan kalus periosteal di lokasi fraktur diafisis; garis lusen di metafisis distal adalah growth plate normal.",
        "whyMandatory": "Mencegah dua kesalahan klasik mahasiswa: mengira growth plate anak sebagai fraktur Colles, atau mengira kalus penyembuhan sebagai tumor tulang."
      },
      {
        "taxonomyId": "adeq_msk_two_joints",
        "label": "Verifikasi kongruensi 2 sendi berpasangan (wrist & elbow) pada tulang ganda antebrachii",
        "expectedValue": "Sendi siku dan wrist masuk dalam film dan tidak tampak dislokasi kaput radius (Monteggia) maupun DRUJ (Galeazzi).",
        "whyMandatory": "Hukum wajib ortopedi pada setiap fraktur radius/ulna."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Fraktur Inkomplit Tipe Greenstick Diafisis 1/3 Tengah-Distal Antebrachii Dextra dengan Pembentukan Kalus Awal",
      "fkuiImpression": "Gambaran diskontinuitas inkomplit satu sisi korteks disertai reaksi periosteal kalus awal pada 1/3 tengah-distal diafisis antebrachii dextra dengan korteks sisi lawan tetap utuh, sesuai Fraktur Inkomplit Tipe Greenstick Antebrachii Dextra.",
      "differentialDiagnoses": [
        "Fraktur inkomplit Greenstick antebrachii dextra dalam fase penyembuhan awal (diagnosis utama)",
        "Fraktur Torus / Buckle (biasanya berupa pelipatan korteks kompresi di area metafisis distal dekat physis, bukan tengah batang)",
        "Plastic bowing deformity murni tanpa retakan korteks"
      ],
      "technicalLimitationNote": "Foto polos antebrachii dextra anak proyeksi Lateral dengan marker R sesuai, memenuhi syarat 2 sendi (mencakup wrist dan siku), eksposi baik; layak baca (idealnya dilengkapi proyeksi AP).",
      "immediateAction": "Imobilisasi gips/splint pelindung, edukasi orang tua mengenai proses remodeling kalus tulang anak yang sangat baik, dan kontrol ortopedi.",
      "fullOralScript": "Selamat pagi Dok, perkenalkan saya dokter jaga, izin membaca foto rontgen atas nama An. Rafa Aditya, 8 tahun, dengan klinis nyeri lengan bawah kanan pasca jatuh dari sepeda. Dipasang sesuai marker R di kanan pasien. Ini adalah foto polos antebrachii dextra proyeksi Lateral yang telah mencakup dua sendi (wrist dan siku) sesuai Rule of Twos, eksposi cukup; layak baca dengan saran melengkapi proyeksi AP. Pada pembacaan sistematis 5 poin tulang: pertama, alignment tampak kelengkungan minimal pada batang lengan bawah tanpa displacement komplit, kedua sendi wrist dan siku kongruen. Kedua, densitas tulang normal dan tampak lempeng epifisis distal terbuka fisiologis sesuai usia anak. Ketiga, celah sendi wrist dan siku normal. Keempat, kelainan tulang dan korteks: pada 1/3 tengah-distal diafisis tampak diskontinuitas satu sisi korteks disertai reaksi periosteal kalus halus sedangkan korteks sisi lawannya tetap utuh kontinu - sesuai fraktur inkomplit tipe greenstick. Kelima, jaringan lunak sekitar baik. Kesan: Fraktur inkomplit tipe Greenstick 1/3 tengah-distal diafisis antebrachii dextra dengan kalus awal. Terima kasih Dok.",
      "vivaQuestions": [
        {
          "question": "Apa perbedaan mekanisme dan gambaran radiologis antara Fraktur Greenstick dan Fraktur Torus (Buckle) pada anak?",
          "expectedAnswer": "Fraktur Greenstick terjadi di diafisis akibat gaya tekuk (bending/angulasi) di mana sisi cembung (tarikan/tension) mengalami patah korteks sedangkan sisi cekung tetap utuh melengkung. Fraktur Torus (Buckle) terjadi di perbatasan metafisis-diafisis akibat gaya tekan aksial (kompresi) yang menyebabkan korteks menggembung/terlipat keluar tanpa garis celah patahan terbuka."
        },
        {
          "question": "Mengapa pada fraktur antebrachii (radius atau ulna) kita WAJIB memotret mencakup sendi siku sekaligus sendi pergelangan tangan (Two Joints)?",
          "expectedAnswer": "Karena radius dan ulna terikat membentuk cincin fungsional; jika satu tulang memendek/berangulasi tajam namun tulang pasangannya tampak utuh, gaya pasti disalurkan merobek sendi proksimal atau distal - yaitu Fraktur-Dislokasi Monteggia (fraktur ulna proksimal + dislokasi kaput radius di siku) atau Galeazzi (fraktur radius distal + dislokasi DRUJ di wrist)."
        }
      ]
    }
  },
  {
    "id": "multi-25",
    "number": 25,
    "title": "Dislokasi Sendi Bahu (Glenohumeral) Anterior Sinistra (Subkorakoid)",
    "blindTitle": "Kasus #25: Foto Polos Sendi Bahu Sinistra - Bahu Kiri Terkunci & Nyeri Hebat Mendadak",
    "subtitle": "Kompetensi Inti Tulang & Sendi FKUI (Poin #1 Alignment): Hilangnya Kongruensi Sendi, Glenoid Kosong, & Skrining Lesi Hill-Sachs/Bankart",
    "organCategory": "muskuloskeletal",
    "modality": "Foto Rontgen Muskuloskeletal",
    "projection": "AP Sendi Bahu (Shoulder Joint) Sinistra Sebelum Reduksi",
    "isEnrichment": false,
    "isEmergency": true,
    "difficulty": "sedang",
    "fkuiReferenceMatch": "Kompetensi Inti Alignment & Hubungan Sendi FKUI (hlm. 44): Dislokasi Glenohumeral Anterior & Eksklusi Fraktur Penyerta",
    "image": {
      "localPath": "assets/cases/multi-25-anterior-shoulder-dislocation.jpg",
      "filename": "multi-25-anterior-shoulder-dislocation.jpg",
      "width": 647,
      "height": 1041,
      "markerText": "Sin (= Sinistra / Kiri - tampak jelas di sudut kanan atas film).",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:Shoulder dislocation, anteroposterior before reduction.jpg",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Shoulder_dislocation,_anteroposterior_before_reduction.jpg",
        "author": "Mikael Häggström, M.D.",
        "license": "CC0 1.0 (Public Domain Dedication)",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en"
      }
    },
    "vignette": {
      "patientName": "Tn. Kevin Pratama",
      "age": 25,
      "sex": "Laki-laki",
      "dob": "15-10-2001",
      "mrn": "RM-03-601288",
      "examDate": "06-12-2026",
      "addressPhone": "Jl. Salemba Raya No. 60, Jakarta Pusat / 0811-9988-2211",
      "referringDoctor": "dr. Raka, Sp.OT (0812-5544-3322)",
      "chiefComplaint": "Nyeri bahu kiri sangat hebat mendadak dan bahu kiri terasa 'lepas/terkunci' sejak 1 jam lalu saat menumpu lengan dalam posisi abduksi dan rotasi eksternal.",
      "historyBrief": "Pasien laki-laki 25 tahun pernah mengalami kejadian bahu kiri lepas 2 tahun lalu. Satu jam lalu saat bertumpu bangun dari tempat tidur dengan lengan terentang ke belakang, terdengar bunyi 'pop' diikuti nyeri hebat.",
      "physicalExam": "Pasien menahan lengan kiri dalam posisi sedikit abduksi dan rotasi eksternal; kontur bulat m. deltoid kiri mendatar ('squaring of the shoulder' / epaulet sign), teraba benjolan kaput humeri di anterior subkorakoid; sensasi raba di kulit lateral bahu atas (area n. aksilaris) baik, pulsasi a. radialis kiri kuat.",
      "vitals": {
        "bp": "130/82 mmHg",
        "hr": "98 x/menit",
        "rr": "20 x/menit",
        "temp": "36,7 C",
        "spo2": "99% udara ruang"
      },
      "clinicalIndication": "Evaluasi radiologis atas keluhan: Nyeri bahu kiri sangat hebat mendadak dan bahu kiri terasa 'lepas/terkunci' sejak 1 jam lalu saat menumpu lengan dalam posisi abduksi dan rotasi eksternal.",
      "requestedExamPosition": "Foto Rontgen Muskuloskeletal - Proyeksi AP Sendi Bahu (Shoulder Joint) Sinistra Sebelum Reduksi",
      "doorPrompt": "Pasien laki-laki 25 tahun datang ke IGD dengan nyeri bahu kiri hebat dan kontur bahu mendatar (epaulet sign). Lakukan pembacaan sistematis foto rontgen bahu ini sesuai 5 poin wajib FKUI dan tentukan kesannya beserta pemeriksaan saraf yang wajib dilakukan!"
    },
    "adequacy": {
      "framework": "Rule of Twos (Foto Tulang & Sendi)",
      "isAdequate": true,
      "ctrValid": false,
      "ctrInvalidReason": "Bukan foto toraks; evaluasi kelayakan menggunakan kaidah Rule of Twos (2 Proyeksi & 2 Sendi).",
      "projection": "AP Sendi Bahu (Shoulder Joint) Sinistra Sebelum Reduksi",
      "position": "Tampak proyeksi AP sendi bahu sinistra; sesuai Rule of Twos pada kecurigaan dislokasi bahu sangat disarankan dilengkapi proyeksi Scapular Y-view atau Axillary view untuk memastikan arah dislokasi anterior vs posterior.",
      "markerAndFov": "Marker 'Sin' ( bahasa Latin Sinistra = Kiri) tampak jelas di sudut kanan atas. Cakupan sendi: Fokus sendi bahu mencakup artikulasio glenohumeral dan artikulasio akromioklavikular.",
      "penetration": "Eksposi sangat baik memperlihatkan kavitas glenoidalis, prosesus korakoideus, akromion, kaput humeri, serta kontur jaringan lunak deltoid.",
      "inspiration": "Two Joints (Cakupan 2 Sendi): Fokus sendi bahu mencakup artikulasio glenohumeral dan artikulasio akromioklavikular.",
      "rotation": "Two Views (Proyeksi Ortogonal): Tampak proyeksi AP sendi bahu sinistra; sesuai Rule of Twos pada kecurigaan dislokasi bahu sangat disarankan dilengkapi proyeksi Scapular Y-view atau Axillary view untuk memastikan arah dislokasi anterior vs posterior.",
      "magnification": "Tidak menggunakan CTR (khusus foto toraks); perhatikan kesegarisan sumbu tulang pada AP dan Lateral.",
      "angulation": "Marker 'Sin' ( bahasa Latin Sinistra = Kiri) tampak jelas di sudut kanan atas.",
      "verdict": "Layak baca (memenuhi kriteria foto tulang/sendi)",
      "oralScript": "Foto polos sendi bahu sinistra proyeksi AP dengan marker Sin (sinistra) sesuai, eksposi cukup; layak baca dengan saran melengkapi proyeksi Scapular Y-view sesuai Rule of Twos."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_msk_alignment",
        "label": "Alignment (Kesegarisan Sendi - Temuan Utama!)",
        "abcdefTag": "A - Alignment",
        "status": "abnormal",
        "findingText": "Tampak gangguan berat kesegarisan (hilangnya kongruensi total) artikulasio glenohumeral sinistra: kaput humeri keluar seluruhnya dari kavitas glenoidalis skapula dan berpindah posisi ke arah INFEROMEDIAL tepat di bawah prosesus korakoideus (dislokasi bahu tipe ANTERIOR / SUBKORAKOID). Sendi akromioklavikular di superior masih tampak sejajar/kongruen.",
        "verbalScript": "Alignment: tampak dislokasi komplit artikulasio glenohumeral sinistra di mana kaput humeri keluar dari kavitas glenoidalis yang tampak kosong dan bergeser ke inferomedial tepat di bawah prosesus korakoideus, sesuai dislokasi bahu anterior (subkorakoid). Sendi akromioklavikular tetap kongruen."
      },
      {
        "taxonomyId": "core_msk_bone_density",
        "label": "Densitas & Trabekulasi Tulang",
        "abcdefTag": "B - Bone Density",
        "status": "normal",
        "findingText": "Densitas dan trabekulasi tulang dewasa muda dalam batas normal.",
        "verbalScript": "Densitas tulang dalam batas normal."
      },
      {
        "taxonomyId": "core_msk_cortex_periosteum",
        "label": "Korteks & Periosteum",
        "abcdefTag": "B - Cortex & Periosteum",
        "status": "abnormal",
        "findingText": "Korteks diafisis humerus proksimal, klavikula, dan akromion utuh; perlu kecermatan pada tepi superolateral kaput humeri dan tepi anteroinferior glenoid terhadap impaksi kortikal kecil (lesi Hill-Sachs / bony Bankart).",
        "verbalScript": "Korteks batang humerus, klavikula, dan akromion utuh; perlu dievaluasi ulang pascareduksi terhadap lesi impaksi Hill-Sachs pada aspek posterolateral kaput humeri maupun bony Bankart pada bibir inferior glenoid."
      },
      {
        "taxonomyId": "core_msk_fracture_lesion",
        "label": "Kelainan Tulang (Skrining Fraktur Kolum Kirurgikum / Tuberkulum Majus)",
        "abcdefTag": "B - Bone Integrity / Fracture",
        "status": "normal",
        "findingText": "Tidak tampak fraktur komplit pada kolum kirurgikum humerus, klavikula distal, maupun prosesus akromion (wajib dipastikan sebelum melakukan traksi reduksi tertutup!).",
        "verbalScript": "Kelainan tulang mayor: tidak tampak garis fraktur pada kolum kirurgikum humerus maupun klavikula."
      },
      {
        "taxonomyId": "core_msk_joint_space",
        "label": "Celah Sendi & Permukaan Artikular",
        "abcdefTag": "C - Cartilage / Joint Space",
        "status": "abnormal",
        "findingText": "Celah sendi glenohumeral normal menghilang karena fosa glenoidalis bagian atas-lateral tampak kosong dan kaput humeri tumpang tindih (overlap) dengan tepi bawah glenoid.",
        "verbalScript": "Celah sendi glenohumeral kehilangan kontak artikular normal (fosa glenoidalis kosong)."
      },
      {
        "taxonomyId": "core_msk_soft_tissue",
        "label": "Jaringan Lunak (Soft Tissue)",
        "abcdefTag": "S - Soft Tissue",
        "status": "abnormal",
        "findingText": "Kontur jaringan lunak lateral m. deltoid tampak mendatar/tertarik ke bawah (sesuai squaring of shoulder klinis) tanpa emfisema subkutis.",
        "verbalScript": "Jaringan lunak regio deltoid kiri tampak mendatar mengikuti pergeseran kaput humeri ke inferomedial, tanpa udara subkutis."
      }
    ],
    "ctrMeasurement": null,
    "rois": [
      {
        "id": "roi-m25-dislocated-head",
        "label": "Kaput Humeri Bergeser ke Inferomedial (Subkorakoid)",
        "category": "pathology",
        "taxonomyId": "core_msk_alignment",
        "x": 50.0,
        "y": 43.0,
        "r": 14.0,
        "finding": "Kaput humeri keluar dari mangkuk sendi dan terletak di inferomedial tepat di bawah prosesus korakoideus.",
        "teachingTip": "Pastikan mengecek kontur kaput humeri (lesi Hill-Sachs) dan tepi glenoid inferior (lesi Bankart) sebelum tindakan reduksi tertutup."
      },
      {
        "id": "roi-m25-empty-glenoid",
        "label": "Kavitas Glenoidalis Skapula Tampak Kosong",
        "category": "pathology",
        "taxonomyId": "core_msk_alignment",
        "x": 34.0,
        "y": 30.0,
        "r": 9.0,
        "finding": "Bagian superolateral fosa glenoidalis kehilangan kontak artikular dengan kaput humeri.",
        "teachingTip": "Pastikan mengecek kontur kaput humeri (lesi Hill-Sachs) dan tepi glenoid inferior (lesi Bankart) sebelum tindakan reduksi tertutup."
      },
      {
        "id": "roi-m25-coracoid",
        "label": "Prosesus Korakoideus (Patokan Posisi Subkorakoid)",
        "category": "anatomy",
        "taxonomyId": "core_msk_alignment",
        "x": 45.0,
        "y": 24.0,
        "r": 8.0,
        "finding": "Tonjolan tulang prosesus korakoideus skapula tempat kaput humeri berhenti di bawahnya.",
        "teachingTip": "Pastikan mengecek kontur kaput humeri (lesi Hill-Sachs) dan tepi glenoid inferior (lesi Bankart) sebelum tindakan reduksi tertutup."
      },
      {
        "id": "roi-m25-ac-joint",
        "label": "Sendi Akromioklavikular Tetap Kongruen",
        "category": "anatomy",
        "taxonomyId": "core_msk_joint_space",
        "x": 62.0,
        "y": 12.0,
        "r": 10.0,
        "finding": "Hubungan ujung distal klavikula dengan akromion skapula masih utuh tanpa dislokasi AC.",
        "teachingTip": "Pastikan mengecek kontur kaput humeri (lesi Hill-Sachs) dan tepi glenoid inferior (lesi Bankart) sebelum tindakan reduksi tertutup."
      },
      {
        "id": "roi-m25-marker-sin",
        "label": "Marker 'Sin' (Sinistra / Kiri)",
        "category": "anatomy",
        "taxonomyId": "adeq_msk_marker_side",
        "x": 86.0,
        "y": 7.0,
        "r": 5.0,
        "finding": "Penanda anatomis sisi kiri pasien.",
        "teachingTip": "Pastikan mengecek kontur kaput humeri (lesi Hill-Sachs) dan tepi glenoid inferior (lesi Bankart) sebelum tindakan reduksi tertutup."
      }
    ],
    "triageDeck": [
      {
        "cardId": "multi-25_ritual_id_req",
        "taxonomyId": "ritual_request_form_6items",
        "label": "Salam, konfirmasi identitas pasien & 6 komponen surat pengantar, serta pasang film sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Ritual pembuka universal (Lapis 1) pada seluruh stasiun radiologi OSCE KKD 3 FKUI sebelum menilai kelayakan teknis."
      },
      {
        "cardId": "multi-25_adeq_rule2",
        "taxonomyId": "adeq_msk_two_views",
        "label": "Memverifikasi kelayakan Rule of Twos (minimal 2 proyeksi AP/Lateral, cakupan sendi, marker sisi & eksposi korteks-soft tissue)",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Kelayakan baku foto tulang dan sendi FKUI agar angulasi dorsal/volar atau dislokasi sendi pasangan tidak terlewat."
      },
      {
        "cardId": "multi-25_core_msk_alignment",
        "taxonomyId": "core_msk_alignment",
        "label": "Evaluasi sistematis Alignment (Kesegarisan Sendi - Temuan Utama!)",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Alignment: tampak dislokasi komplit artikulasio glenohumeral sinistra di mana kaput humeri keluar dari kavitas glenoidalis yang tampak kosong dan bergeser ke inferomedial tepat di bawah prosesus korakoideus, sesuai dislokasi bahu anterior (subkorakoid). Sendi akromioklavikular tetap kongruen."
      },
      {
        "cardId": "multi-25_core_msk_bone_density",
        "taxonomyId": "core_msk_bone_density",
        "label": "Evaluasi sistematis Densitas & Trabekulasi Tulang",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Densitas tulang dalam batas normal."
      },
      {
        "cardId": "multi-25_core_msk_cortex_periosteum",
        "taxonomyId": "core_msk_cortex_periosteum",
        "label": "Evaluasi sistematis Korteks & Periosteum",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Korteks batang humerus, klavikula, dan akromion utuh; perlu dievaluasi ulang pascareduksi terhadap lesi impaksi Hill-Sachs pada aspek posterolateral kaput humeri maupun bony Bankart pada bibir inferior glenoid."
      },
      {
        "cardId": "multi-25_core_msk_fracture_lesion",
        "taxonomyId": "core_msk_fracture_lesion",
        "label": "Evaluasi sistematis Kelainan Tulang (Skrining Fraktur Kolum Kirurgikum / Tuberkulum Majus)",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Kelainan tulang mayor: tidak tampak garis fraktur pada kolum kirurgikum humerus maupun klavikula."
      },
      {
        "cardId": "multi-25_core_msk_joint_space",
        "taxonomyId": "core_msk_joint_space",
        "label": "Evaluasi sistematis Celah Sendi & Permukaan Artikular",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Celah sendi glenohumeral kehilangan kontak artikular normal (fosa glenoidalis kosong)."
      },
      {
        "cardId": "multi-25_cond_1",
        "taxonomyId": "core_msk_alignment",
        "label": "Identifikasi Dislokasi Glenohumeral ANTERIOR (Subkorakoid): kaput humeri bergeser ke inferomedial di bawah prosesus korakoideus + glenoid kosong",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Dislokasi anterior (95% kasus dislokasi bahu) - kaput humeri pindah ke medial-bawah di bawah korakoid. (Poin #1 dasar pembacaan foto tulang FKUI adalah Alignment (kesegarisan sendi).)"
      },
      {
        "cardId": "multi-25_cond_2",
        "taxonomyId": "core_msk_fracture_lesion",
        "label": "Konfirmasi ketiadaan fraktur kolum kirurgikum humerus & skrining lesi penyerta (Hill-Sachs / Bankart / avulsi tuberkulum majus)",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Kolum kirurgikum utuh sehingga aman dilakukan reduksi tertutup; evaluasi foto pascareduksi untuk bony Bankart & Hill-Sachs. (Melakukan traksi kasar bila terdapat fraktur kolum kirurgikum yang tak dikenali dapat memutus pleksus brakialis/arteri aksilaris!)"
      },
      {
        "cardId": "multi-25_cond_3",
        "taxonomyId": "adeq_msk_two_views",
        "label": "Rekomendasi proyeksi ortogonal kedua (Scapular Y-view / Axillary view) & foto kontrol pascareduksi",
        "layer": "cond",
        "isRequired": true,
        "bucket": "WAJIB_KONDISIONAL",
        "isCriticalTrap": false,
        "explanation": "Wajib dilaporkan karena temuan pada kasus ini: Scapular Y-view memastikan posisi anterior terhadap skapula; foto pascareduksi memastikan kongruensi kembali. (Standar klinis ortopedi dan *Two Views / Two Occasions*.)"
      },
      {
        "cardId": "trap_m25_posterior_disloc",
        "taxonomyId": "core_msk_alignment",
        "label": "Mendiagnosis Dislokasi Bahu POSTERIOR (light-bulb sign) dengan kaput humeri tetap sejajar setinggi glenoid",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Bedakan Anterior vs Posterior: Kaput Humeri Turun ke Inferomedial di Bawah Korakoid = ANTERIOR!: 95% dislokasi bahu adalah tipe ANTERIOR (kaput humeri bergeser jelas ke inferomedial di bawah prosesus korakoideus). Dislokasi posterior jarang (~2-4%, khas kejang/tersengat listrik) di mana kaput tetap setinggi glenoid berbentuk bola lampu (light-bulb sign). Kalimat tepat: \"Kaput humeri bergeser ke inferomedial di bawah prosesus korakoideus, sesuai Dislokasi Sendi Bahu Anterior (subkorakoid) sinistra.\""
      },
      {
        "cardId": "trap_m25_normal_intact",
        "taxonomyId": "core_msk_alignment",
        "label": "Melaporkan 'tulang dan sendi bahu kiri kesan intak dan normal' karena tidak tampak garis patahan korteks",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Kesalahan Fatal: Tidak Ada Fraktur Batang BUKAN Berarti Normal - Lihat ALIGNMENT Sendi!: Itulah sebabnya FKUI mewajibkan 'Alignment' sebagai item nomor #1 pada foto tulang! Meski batang humerus utuh, kaput humeri telah lepas keluar seluruhnya dari mangkuk glenoid. Kalimat tepat: \"Alignment abnormal: tampak dislokasi artikulasio glenohumeral sinistra tipe anterior.\""
      },
      {
        "cardId": "trap_m25_sin_marker",
        "taxonomyId": "adeq_msk_marker_side",
        "label": "Membaca marker 'Sin' sebagai singkatan 'Sinus' pada bahu kanan (dextra)",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Terminologi Radiologi: Marker 'Sin' = Sinistra (Kiri), 'Dx' = Dextra (Kanan)!: Selain R/L, banyak rumah sakit menggunakan singkatan Latin Dx (Dextra) dan Sin (Sinistra). Kalimat tepat: \"Marker Sin mengonfirmasi pemeriksaan pada bahu kiri (sinistra).\""
      },
      {
        "cardId": "trap_m25_cxr_pneumo",
        "taxonomyId": "cond_pneumothorax_tension_shift",
        "label": "Pendorongan trakea ke kontralateral dan nilai CTR jantung",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ: Ini Foto Sendi Bahu, Bukan Foto Toraks!: Gunakan 5+1 item wajib Foto Tulang & Sendi FKUI. Kalimat tepat: \"Evaluasi Alignment, Densitas, Korteks, Kelainan tulang, Celah sendi, dan Jaringan lunak.\""
      },
      {
        "cardId": "trap_m25_abd_ileus",
        "taxonomyId": "cond_ileus_afl_pattern",
        "label": "Step-ladder air-fluid level dan distribusi udara rektum",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ: Item Ini Khusus Foto Polos Abdomen!: Tidak relevan pada foto sendi bahu. Kalimat tepat: \"Gunakan sistematika Foto Muskuloskeletal.\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "core_msk_alignment",
        "label": "Identifikasi Dislokasi Glenohumeral ANTERIOR (Subkorakoid): kaput humeri bergeser ke inferomedial di bawah prosesus korakoideus + glenoid kosong",
        "expectedValue": "Dislokasi anterior (95% kasus dislokasi bahu) - kaput humeri pindah ke medial-bawah di bawah korakoid.",
        "whyMandatory": "Poin #1 dasar pembacaan foto tulang FKUI adalah Alignment (kesegarisan sendi)."
      },
      {
        "taxonomyId": "core_msk_fracture_lesion",
        "label": "Konfirmasi ketiadaan fraktur kolum kirurgikum humerus & skrining lesi penyerta (Hill-Sachs / Bankart / avulsi tuberkulum majus)",
        "expectedValue": "Kolum kirurgikum utuh sehingga aman dilakukan reduksi tertutup; evaluasi foto pascareduksi untuk bony Bankart & Hill-Sachs.",
        "whyMandatory": "Melakukan traksi kasar bila terdapat fraktur kolum kirurgikum yang tak dikenali dapat memutus pleksus brakialis/arteri aksilaris!"
      },
      {
        "taxonomyId": "adeq_msk_two_views",
        "label": "Rekomendasi proyeksi ortogonal kedua (Scapular Y-view / Axillary view) & foto kontrol pascareduksi",
        "expectedValue": "Scapular Y-view memastikan posisi anterior terhadap skapula; foto pascareduksi memastikan kongruensi kembali.",
        "whyMandatory": "Standar klinis ortopedi dan *Two Views / Two Occasions*."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Dislokasi Sendi Bahu (Artikulasio Glenohumeral) Anterior Tipe Subkorakoid Sinistra",
      "fkuiImpression": "Gambaran hilangnya kongruensi artikulasio glenohumeral sinistra dengan pergeseran kaput humeri ke arah inferomedial di bawah prosesus korakoideus (fosa glenoidalis kosong), sesuai dengan Dislokasi Sendi Bahu Anterior (Subkorakoid) Sinistra.",
      "differentialDiagnoses": [
        "Dislokasi glenohumeral anterior sinistra tipe subkorakoid (diagnosis utama - 95% kasus)",
        "Dislokasi glenohumeral anterior disertai lesi bony Bankart / impaksi Hill-Sachs (evaluasi detail pada foto pascareduksi)",
        "Fraktur-dislokasi bahu (disingkirkan karena kolum kirurgikum humerus tampak utuh)"
      ],
      "technicalLimitationNote": "Foto polos sendi bahu sinistra proyeksi AP dengan marker Sin (sinistra) sesuai, eksposi cukup; layak baca dengan saran melengkapi proyeksi Scapular Y-view sesuai Rule of Twos.",
      "immediateAction": "Kegawatdaruratan ortopedi! Wajib cek fungsi sensorik-motorik Nervus Aksilaris ('regimental badge area' deltoid lateral) & pulsasi a. radialis SEBELUM dan SESUDAH tindakan, lakukan reduksi tertutup segera dengan analgesik/sedasi adekuat, pasang sling, dan foto rontgen konfirmasi pascareduksi.",
      "fullOralScript": "Selamat pagi Dok, perkenalkan saya dokter jaga, izin membaca foto rontgen atas nama Tn. Kevin Pratama, 25 tahun, dengan klinis nyeri bahu kiri hebat dan deformitas epaulet sign. Dipasang sesuai marker Sin (sinistra). Ini adalah foto polos sendi bahu sinistra proyeksi AP, eksposi cukup; layak baca dengan saran melengkapi proyeksi Scapular Y-view sesuai Rule of Twos. Pada pembacaan sistematis 5 poin tulang FKUI: pertama, alignment tampak hilangnya kongruensi total artikulasio glenohumeral sinistra di mana kavitas glenoidalis tampak kosong dan kaput humeri bergeser ke inferomedial tepat di bawah prosesus korakoideus, sedangkan sendi akromioklavikular masih kongruen. Kedua, densitas tulang normal. Ketiga, celah sendi glenohumeral kehilangan kontak artikular normal. Keempat, kelainan tulang: tidak tampak fraktur mayor pada kolum kirurgikum humerus, klavikula, maupun akromion, namun perlu evaluasi foto pascareduksi terhadap lesi Hill-Sachs atau bony Bankart. Kelima, jaringan lunak deltoid lateral tampak mendatar tanpa udara subkutis. Kesan: Dislokasi sendi bahu (glenohumeral) anterior tipe subkorakoid sinistra. Wajib periksa fungsi nervus aksilaris sebelum dan sesudah reduksi tertutup. Terima kasih Dok.",
      "vivaQuestions": [
        {
          "question": "Saraf apa yang paling sering mengalami cedera regang pada dislokasi sendi bahu anterior dan bagaimana cara memeriksanya secara cepat sebelum reduksi?",
          "expectedAnswer": "Nervus Aksilaris (cabang C5-C6 yang melingkari kolum kirurgikum humerus). Cara periksa cepat di IGD: uji sensasi raba halus pada kulit aspek lateral atas bahu di atas otot deltoid ('regimental badge area' / lokasi lencana pangkat bahu) dan kontraksi isometrik m. deltoid."
        },
        {
          "question": "Apa yang dimaksud dengan lesi Hill-Sachs dan lesi Bankart pada dislokasi bahu anterior berulang?",
          "expectedAnswer": "Lesi Hill-Sachs adalah fraktur impaksi/cekungan kompresi pada aspek posterolateral kaput humeri karena membentur tepi keras glenoid depan saat terlepas; sedangkan lesi Bankart adalah robekan labrum glenoid anteroinferior (atau 'bony Bankart' bila ikut menyerpihkan tepi tulang glenoid anteroinferior)."
        }
      ]
    }
  },
  {
    "id": "multi-26",
    "number": 26,
    "title": "Foto Rontgen Genu Dextra AP Weight-Bearing Normal ('Tulang & Sendi Kesan Intak')",
    "blindTitle": "Kasus #26: Foto Polos Sendi Lutut Dextra - Pegal Lutut Kanan Pasca Lari Jarak Jauh",
    "subtitle": "Acuan Emas Penyamaan Persepsi FKUI (hlm. 43): Melatih Kalimat Wajib 'Tulang Kesan Intak' & Pembanding Langsung Kasus OA Genu (multi-22)",
    "organCategory": "muskuloskeletal",
    "modality": "Foto Rontgen Muskuloskeletal",
    "projection": "AP Berdiri (Weight-Bearing) Artikulasio Genu Dextra",
    "isEnrichment": false,
    "isEmergency": false,
    "difficulty": "mudah",
    "fkuiReferenceMatch": "Kontrol Pembanding Resmi Penguji Tulang FKUI (hlm. 43): Tulang & Sendi Kesan Intak pada Proyeksi AP Weight-Bearing",
    "image": {
      "localPath": "assets/cases/multi-26-normal-knee-intact.jpg",
      "filename": "multi-26-normal-knee-intact.jpg",
      "width": 989,
      "height": 1400,
      "markerText": "R + 'Weight Bearing' (Tampak sangat jelas di sudut kiri atas film - kaput fibula di kiri gambar = aspek lateral genu dextra).",
      "companionImage": null,
      "attribution": {
        "sourceTitle": "File:Knee plain X-ray weight bearing.jpg",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Knee_plain_X-ray_weight_bearing.jpg",
        "author": "Ptrump16",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
      }
    },
    "vignette": {
      "patientName": "Sdr. Andi Kurniawan",
      "age": 26,
      "sex": "Laki-laki",
      "dob": "08-05-2000",
      "mrn": "RM-03-880112",
      "examDate": "06-12-2026",
      "addressPhone": "Jl. Kramat Kwitang No. 21, Jakarta Pusat / 0813-7788-9900",
      "referringDoctor": "dr. Dimas, Sp.OT (0811-8899-0011)",
      "chiefComplaint": "Pegal ringan di lutut kanan setelah lari maraton 10 km kemarin, masih mampu berjalan menumpu beban penuh.",
      "historyBrief": "Pasien dewasa muda aktif ingin memastikan tidak ada retak tulang maupun pengapuran sendi pada lutut kanannya.",
      "physicalExam": "Genu dextra: gaya berjalan normal, tidak tampak bengkak maupun efusi (tes balotemen patela negatif), tidak ada nyeri tekan garis sendi maupun tulang (Ottawa Knee Rules negatif), ROM fleksi-ekstensi penuh 0-135 derajat , stabilitas valgus-varus & Lachman baik.",
      "vitals": {
        "bp": "118/74 mmHg",
        "hr": "70 x/menit",
        "rr": "16 x/menit",
        "temp": "36,5 C",
        "spo2": "99% udara ruang"
      },
      "clinicalIndication": "Evaluasi radiologis atas keluhan: Pegal ringan di lutut kanan setelah lari maraton 10 km kemarin, masih mampu berjalan menumpu beban penuh.",
      "requestedExamPosition": "Foto Rontgen Muskuloskeletal - Proyeksi AP Berdiri (Weight-Bearing) Artikulasio Genu Dextra",
      "doorPrompt": "Pasien laki-laki 26 tahun datang pasca olahraga lari untuk evaluasi lutut kanan. Lakukan pembacaan sistematis foto rontgen genu ini sesuai 5 poin wajib Foto Tulang FKUI dan sampaikan kesimpulan bakunya!"
    },
    "adequacy": {
      "framework": "Rule of Twos (Foto Tulang & Sendi)",
      "isAdequate": true,
      "ctrValid": false,
      "ctrInvalidReason": "Bukan foto toraks; evaluasi kelayakan menggunakan kaidah Rule of Twos (2 Proyeksi & 2 Sendi).",
      "projection": "AP Berdiri (Weight-Bearing) Artikulasio Genu Dextra",
      "position": "Tampak proyeksi AP berdiri (Weight-Bearing) berkualitas digital sangat tajam; pada evaluasi klinis penuh selalu dipasangkan dengan proyeksi Lateral.",
      "markerAndFov": "Marker R dan label posisi 'Weight Bearing' tampak jelas di sisi kanan pasien (kiri layar) - selaras dengan letak kaput fibula di aspek lateral (kiri layar). Cakupan sendi: Mencakup 1/3 distal femur, artikulasio genu, sendi tibiofibular proksimal, serta 1/3 proksimal tibia dan fibula.",
      "penetration": "Penetrasi dual-kontras sempurna: pola trabekula kondilus femur-tibia, garis korteks tajam, celah sendi, dan jaringan lunak terlihat jelas.",
      "inspiration": "Two Joints (Cakupan 2 Sendi): Mencakup 1/3 distal femur, artikulasio genu, sendi tibiofibular proksimal, serta 1/3 proksimal tibia dan fibula.",
      "rotation": "Two Views (Proyeksi Ortogonal): Tampak proyeksi AP berdiri (Weight-Bearing) berkualitas digital sangat tajam; pada evaluasi klinis penuh selalu dipasangkan dengan proyeksi Lateral.",
      "magnification": "Tidak menggunakan CTR (khusus foto toraks); perhatikan kesegarisan sumbu tulang pada AP dan Lateral.",
      "angulation": "Marker R dan label posisi 'Weight Bearing' tampak jelas di sisi kanan pasien (kiri layar) - selaras dengan letak kaput fibula di aspek lateral (kiri layar).",
      "verdict": "Layak baca (memenuhi kriteria foto tulang/sendi)",
      "oralScript": "Foto polos artikulasio genu dextra proyeksi AP berdiri (weight-bearing) dengan marker R sesuai, eksposi sangat baik; foto layak baca."
    },
    "systematicFindings": [
      {
        "taxonomyId": "core_msk_alignment",
        "label": "Alignment (Kesegarisan Tulang & Sendi)",
        "abcdefTag": "A - Alignment",
        "status": "normal",
        "findingText": "Kesegarisan aksis femorotibial normal (valgus fisiologis ringan +/- 5-7 derajat ), hubungan sendi femorotibial dan tibiofibular proksimal kongruen simetris tanpa dislokasi maupun subluksasi.",
        "verbalScript": "Alignment: kesegarisan tulang pembentuk sendi genu baik dan kongruen, tidak tampak dislokasi, subluksasi, maupun deformitas varus/valgus patologis."
      },
      {
        "taxonomyId": "core_msk_bone_density",
        "label": "Densitas & Trabekulasi Tulang",
        "abcdefTag": "B - Bone Density",
        "status": "normal",
        "findingText": "Densitas mineral tulang normal, pola garis trabekula di kondilus femur dan plateau tibia teratur, tidak tampak osteopenia maupun sklerosis subkondral patologis.",
        "verbalScript": "Densitas tulang: densitas mineral dan pola trabekulasi tulang dalam batas normal, tidak tampak sklerosis subkondral."
      },
      {
        "taxonomyId": "core_msk_cortex_periosteum",
        "label": "Korteks & Periosteum",
        "abcdefTag": "B - Cortex & Periosteum",
        "status": "normal",
        "findingText": "Korteks distal os femur, proksimal os tibia, kaput/proksimal os fibula, dan bayangan os patela tampak licin, utuh/kontinu tanpa reaksi periosteal.",
        "verbalScript": "Korteks: seluruh korteks femur distal, tibia proksimal, fibula proksimal, dan patela tampak kontinu dan licin tanpa reaksi periosteal."
      },
      {
        "taxonomyId": "core_msk_fracture_lesion",
        "label": "Kelainan Tulang (Kalimat Emas FKUI: 'Kesan Intak'!)",
        "abcdefTag": "B - Bone Integrity / Fracture",
        "status": "normal",
        "findingText": "Tulang-tulang pembentuk regio genu dextra yang tervisualisasi KESAN INTAK; tidak tampak garis fraktur maupun lesi osteolitik/osteoblastik.",
        "verbalScript": "Kelainan tulang: tulang-tulang yang tervisualisasi kesan intak, tidak tampak garis fraktur maupun lesi litik/blastik."
      },
      {
        "taxonomyId": "core_msk_joint_space",
        "label": "Celah Sendi & Permukaan Artikular",
        "abcdefTag": "C - Cartilage / Joint Space",
        "status": "normal",
        "findingText": "Lebar celah sendi femorotibial kompartemen medial dan lateral tampak terbuka lebar, seimbang, dan simetris pada posisi weight-bearing; permukaan artikular halus tanpa osteofit marginal, tanpa kista subkondral, dan tuberkulum eminentia interkondilaris normal (tidak meruncing).",
        "verbalScript": "Celah sendi: celah sendi femorotibial medial dan lateral tampak baik serta simetris; permukaan artikular licin tanpa osteofit marginal, erosi, maupun peruncingan eminentia interkondilaris."
      },
      {
        "taxonomyId": "core_msk_soft_tissue",
        "label": "Jaringan Lunak (Soft Tissue)",
        "abcdefTag": "S - Soft Tissue",
        "status": "normal",
        "findingText": "Bayangan otot dan jaringan lunak periartikular genu dextra tampak normal tanpa pembengkakan, kalsifikasi ekstraoseus, benda asing, maupun udara subkutis.",
        "verbalScript": "Jaringan lunak di sekitar sendi genu baik, tidak tampak pembengkakan maupun kalsifikasi patologis."
      }
    ],
    "ctrMeasurement": null,
    "rois": [
      {
        "id": "roi-m26-medial-joint-space",
        "label": "Celah Sendi Femorotibial Kompartemen Medial Lebar & Normal",
        "category": "anatomy",
        "taxonomyId": "core_msk_joint_space",
        "x": 68.0,
        "y": 48.0,
        "r": 8.0,
        "finding": "Bandingkan langsung dengan kasus multi-22: di sini celah kartilago kompartemen medial terbuka lebar, tepi kondilus licin tanpa osteofit maupun sklerosis!",
        "teachingTip": "Ingat pesan penguji FKUI untuk foto tulang normal: ucapkan tegas kata kunci \"tulang dan sendi yang tervisualisasi kesan intak, tidak tampak fraktur maupun dislokasi\"."
      },
      {
        "id": "roi-m26-lateral-joint-space",
        "label": "Celah Sendi Femorotibial Kompartemen Lateral Simetris",
        "category": "anatomy",
        "taxonomyId": "core_msk_joint_space",
        "x": 46.0,
        "y": 48.0,
        "r": 8.0,
        "finding": "Celah sendi lateral seimbang dengan medial pada posisi berdiri (weight-bearing).",
        "teachingTip": "Ingat pesan penguji FKUI untuk foto tulang normal: ucapkan tegas kata kunci \"tulang dan sendi yang tervisualisasi kesan intak, tidak tampak fraktur maupun dislokasi\"."
      },
      {
        "id": "roi-m26-patella-superposition",
        "label": "Superposisi Bayangan Os Patela Normal di Distal Femur",
        "category": "trap",
        "taxonomyId": "core_msk_joint_space",
        "x": 57.0,
        "y": 36.0,
        "r": 11.0,
        "finding": "Bayangan bulat halus os patela di garis tengah distal femur - struktur radioanatomi normal.",
        "teachingTip": "Ingat pesan penguji FKUI untuk foto tulang normal: ucapkan tegas kata kunci \"tulang dan sendi yang tervisualisasi kesan intak, tidak tampak fraktur maupun dislokasi\"."
      },
      {
        "id": "roi-m26-fibular-head",
        "label": "Kaput Fibula & Sendi Tibiofibular Proksimal Intak (Aspek Lateral)",
        "category": "anatomy",
        "taxonomyId": "core_msk_fracture_lesion",
        "x": 38.0,
        "y": 55.0,
        "r": 7.0,
        "finding": "Kaput fibula di kiri gambar selaras dengan marker R (sisi lateral lutut kanan).",
        "teachingTip": "Ingat pesan penguji FKUI untuk foto tulang normal: ucapkan tegas kata kunci \"tulang dan sendi yang tervisualisasi kesan intak, tidak tampak fraktur maupun dislokasi\"."
      },
      {
        "id": "roi-m26-marker-r",
        "label": "Marker R & Penanda Posisi 'Weight Bearing'",
        "category": "anatomy",
        "taxonomyId": "adeq_msk_marker_side",
        "x": 9.0,
        "y": 17.0,
        "r": 7.0,
        "finding": "Konfirmasi sisi kanan (dextra) dan posisi berdiri menumpu beban.",
        "teachingTip": "Ingat pesan penguji FKUI untuk foto tulang normal: ucapkan tegas kata kunci \"tulang dan sendi yang tervisualisasi kesan intak, tidak tampak fraktur maupun dislokasi\"."
      }
    ],
    "triageDeck": [
      {
        "cardId": "multi-26_ritual_id_req",
        "taxonomyId": "ritual_request_form_6items",
        "label": "Salam, konfirmasi identitas pasien & 6 komponen surat pengantar, serta pasang film sesuai marker R/L",
        "layer": "ritual",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Ritual pembuka universal (Lapis 1) pada seluruh stasiun radiologi OSCE KKD 3 FKUI sebelum menilai kelayakan teknis."
      },
      {
        "cardId": "multi-26_adeq_rule2",
        "taxonomyId": "adeq_msk_two_views",
        "label": "Memverifikasi kelayakan Rule of Twos (minimal 2 proyeksi AP/Lateral, cakupan sendi, marker sisi & eksposi korteks-soft tissue)",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Kelayakan baku foto tulang dan sendi FKUI agar angulasi dorsal/volar atau dislokasi sendi pasangan tidak terlewat."
      },
      {
        "cardId": "multi-26_core_msk_alignment",
        "taxonomyId": "core_msk_alignment",
        "label": "Evaluasi sistematis Alignment (Kesegarisan Tulang & Sendi)",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Alignment: kesegarisan tulang pembentuk sendi genu baik dan kongruen, tidak tampak dislokasi, subluksasi, maupun deformitas varus/valgus patologis."
      },
      {
        "cardId": "multi-26_core_msk_bone_density",
        "taxonomyId": "core_msk_bone_density",
        "label": "Evaluasi sistematis Densitas & Trabekulasi Tulang",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Densitas tulang: densitas mineral dan pola trabekulasi tulang dalam batas normal, tidak tampak sklerosis subkondral."
      },
      {
        "cardId": "multi-26_core_msk_cortex_periosteum",
        "taxonomyId": "core_msk_cortex_periosteum",
        "label": "Evaluasi sistematis Korteks & Periosteum",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Korteks: seluruh korteks femur distal, tibia proksimal, fibula proksimal, dan patela tampak kontinu dan licin tanpa reaksi periosteal."
      },
      {
        "cardId": "multi-26_core_msk_fracture_lesion",
        "taxonomyId": "core_msk_fracture_lesion",
        "label": "Evaluasi sistematis Kelainan Tulang (Kalimat Emas FKUI: 'Kesan Intak'!)",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Kelainan tulang: tulang-tulang yang tervisualisasi kesan intak, tidak tampak garis fraktur maupun lesi litik/blastik."
      },
      {
        "cardId": "multi-26_core_msk_joint_space",
        "taxonomyId": "core_msk_joint_space",
        "label": "Evaluasi sistematis Celah Sendi & Permukaan Artikular",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Celah sendi: celah sendi femorotibial medial dan lateral tampak baik serta simetris; permukaan artikular licin tanpa osteofit marginal, erosi, maupun peruncingan eminentia interkondilaris."
      },
      {
        "cardId": "multi-26_core_msk_soft_tissue",
        "taxonomyId": "core_msk_soft_tissue",
        "label": "Evaluasi sistematis Jaringan Lunak (Soft Tissue)",
        "layer": "core",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Item inti sistematis wajib pada organ muskuloskeletal: Jaringan lunak di sekitar sendi genu baik, tidak tampak pembengkakan maupun kalsifikasi patologis."
      },
      {
        "cardId": "multi-26_adeq_marker_side_extra",
        "taxonomyId": "adeq_msk_marker_side",
        "label": "Mencocokkan marker anatomis sisi kanan/kiri (Dextra/Sinistra) dan tanggal pemeriksaan pada label film",
        "layer": "adeq",
        "isRequired": true,
        "bucket": "WAJIB_INTI",
        "isCriticalTrap": false,
        "explanation": "Verifikasi sisi ekstremitas/organ wajib diucapkan di awal agar tidak terjadi kesalahan sisi klinis (wrong-site error)."
      },
      {
        "cardId": "trap_m26_patella_mass",
        "taxonomyId": "core_msk_bone_density",
        "label": "Melaporkan bayangan bulat agak lebih putih di tengah distal femur sebagai massa osteoblastik / sklerosis tumor",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": true,
        "explanation": "Jebakan Radioanatomi Normal: Itu Adalah Superposisi Bayangan OS PATELA Normal!: Pada proyeksi AP genu, tulang tempurung lutut (os patela) terproyeksi menumpuk tepat di tengah kondilus distal femur sehingga area tersebut tampak sedikit lebih radioopak berbatas halus bulat - itu adalah anatomi normal, bukan massa tulang! Kalimat tepat: \"Bayangan os patela terproyeksi normal di garis tengah distal femur; tulang kesan intak.\""
      },
      {
        "cardId": "trap_m26_fictitious_oa",
        "taxonomyId": "cond_oa_osteophytes",
        "label": "Melaporkan derajat Kellgren-Lawrence, ukuran kista subkondral (geode), dan arah angulasi fragmen distal",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Sub-Item Patologi Fiktif: Pada Foto Normal, Cukup Sebutkan Pertinent Negatives Inti & 'Kesan Intak'!: Celah sendi medial-lateral masih lebar simetris tanpa osteofit maupun fraktur, sehingga sub-atribut grading KL atau arah angulasi fraktur tidak relevan. Kalimat tepat: \"Celah sendi normal tanpa osteofit; tulang dan sendi regio genu dextra kesan intak.\""
      },
      {
        "cardId": "trap_m26_eminentia_spur",
        "taxonomyId": "core_msk_joint_space",
        "label": "Mengira dua tonjolan kecil halus di tengah plateau tibia sebagai osteofit patologis berat",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Kenali Anatomi Normal: Itu Adalah Tuberkulum Interkondilaris Medial & Lateral (Eminentia Intercondylaris)!: Secara anatomis normal, bagian tengah atas tibia memiliki dua bukit tempat perlekatan ACL/PCL (eminentia intercondylaris) yang tumpul halus. Baru disebut patologis (spiking) bila meruncing tajam disertai penyempitan celah sendi dan osteofit tepi seperti pada kasus multi-22. Kalimat tepat: \"Eminentia interkondilaris tampak dalam batas normal, tidak meruncing patologis.\""
      },
      {
        "cardId": "trap_m26_cxr_pira",
        "taxonomyId": "adeq_cxr_penetration",
        "label": "Menilai kelayakan PIRA (inspirasi iga ke-10 & rotasi klavikula) serta CTR jantung",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ: PIRA & CTR Khusus Foto Toraks!: Pada foto muskuloskeletal gunakan Rule of Twos dan 5+1 poin dasar Foto Tulang FKUI. Kalimat tepat: \"Gunakan Alignment, Densitas tulang, Korteks, Kelainan tulang ('kesan intak'), Celah sendi, dan Jaringan lunak.\""
      },
      {
        "cardId": "trap_m26_abd_bno",
        "taxonomyId": "core_abd_preperitoneal_fat",
        "label": "Preperitoneal fat line, psoas line, dan distribusi gas usus",
        "layer": "trap",
        "isRequired": false,
        "bucket": "JEBAKAN_TIDAK_RELEVAN",
        "isCriticalTrap": false,
        "explanation": "Salah Sistem Organ: Item Ini Khusus Foto Polos Abdomen!: Tidak relevan pada foto sendi lutut. Kalimat tepat: \"Gunakan daftar pelaporan Foto Tulang & Sendi.\""
      }
    ],
    "conditionalHighlights": [
      {
        "taxonomyId": "core_msk_fracture_lesion",
        "label": "Pengucapan Kata Kunci Wajib Penguji Tulang FKUI: \"Tulang & Sendi Kesan Intak\"",
        "expectedValue": "Korteks femur distal, tibia-fibula proksimal, dan patela utuh kontinu tanpa garis fraktur maupun lesi tulang.",
        "whyMandatory": "Sesuai catatan Penyamaan Persepsi OSCE FKUI hlm. 43, pada foto tulang normal penguji secara spesifik menilai kata kunci \"kesan intak\" (bukan sekadar mengurai nama anatomi tulang)."
      },
      {
        "taxonomyId": "core_msk_joint_space",
        "label": "Pembanding Celah Sendi Medial & Lateral Terbuka Lebar pada Posisi Weight-Bearing",
        "expectedValue": "Celah sendi femorotibial kompartemen medial dan lateral tampak lebar simetris tanpa osteofit, tanpa sklerosis subkondral, dan eminentia interkondilaris tumpul normal.",
        "whyMandatory": "Menjadi tolok ukur visual normal ketika membandingkan dengan penyempitan asimetris pada Osteoartritis Genu (Kasus #22)."
      }
    ],
    "conclusion": {
      "primaryDiagnosis": "Foto Genu Dextra Normal (Tulang dan Sendi Kesan Intak)",
      "fkuiImpression": "Tulang-tulang dan celah sendi regio artikulasio genu dextra yang tervisualisasi kesan intak; tidak tampak garis fraktur, dislokasi, maupun tanda osteoartritis.",
      "differentialDiagnoses": [
        "Gambaran radiologis tulang dan sendi genu dextra normal (kesan intak)",
        "Cedera jaringan lunak ringan / sprain ligamen atau meniskus (bila keluhan klinis menetap, dievaluasi secara klinis/USG/MRI karena struktur ligamen radiolusen pada X-ray)"
      ],
      "technicalLimitationNote": "Foto polos artikulasio genu dextra proyeksi AP berdiri (weight-bearing) dengan marker R sesuai, eksposi sangat baik; foto layak baca.",
      "immediateAction": "Reassurance bahwa tidak tampak fraktur maupun osteoartritis pada foto rontgen, terapi konservatif RICE/analgesik ringan bila sprain jaringan lunak, dan evaluasi ligamen/meniskus klinis.",
      "fullOralScript": "Selamat pagi Dok, perkenalkan saya dokter jaga, izin membaca foto rontgen atas nama Sdr. Andi Kurniawan, 26 tahun, dengan klinis pegal ringan lutut kanan pasca olahraga lari. Dipasang sesuai marker R di sisi kanan pasien. Ini adalah foto polos artikulasio genu dextra proyeksi AP berdiri (weight-bearing), eksposi sangat baik; foto layak baca. Pada pembacaan sistematis 5 poin tulang FKUI: pertama, alignment kesegarisan tulang dan sendi femorotibial serta tibiofibular proksimal baik dan kongruen, tidak tampak dislokasi maupun subluksasi. Kedua, densitas dan pola trabekulasi tulang dalam batas normal tanpa sklerosis subkondral. Ketiga, celah sendi femorotibial medial dan lateral tampak terbuka baik serta simetris dengan permukaan artikular licin tanpa osteofit maupun erosi. Keempat, kelainan tulang: korteks utuh, tulang-tulang pembentuk genu dextra yang tervisualisasi kesan intak, tidak tampak garis fraktur maupun lesi tulang. Kelima, jaringan lunak sekitar baik tanpa pembengkakan. Kesan: Tulang dan sendi regio genu dextra kesan intak, tidak tampak kelainan radiologis. Terima kasih Dok.",
      "vivaQuestions": [
        {
          "question": "Apa kata kunci wajib yang diharapkan penguji OSCE FKUI saat Anda menyimpulkan foto polos tulang yang tidak memiliki fraktur maupun lesi?",
          "expectedAnswer": "Menyebutkan secara eksplisit bahwa 'tulang-tulang yang tervisualisasi kesan INTAK, tidak tampak fraktur maupun dislokasi' setelah tetap menguraikan 5 poin dasar pembacaan foto tulang (Alignment, Densitas tulang, Celah sendi, Kelainan tulang, dan Jaringan lunak)."
        },
        {
          "question": "Sebutkan indikasi klinis kapan pasien trauma lutut akut perlu dibuatkan foto rontgen genu menurut Ottawa Knee Rules!",
          "expectedAnswer": "Foto rontgen genu diindikasikan bila memenuhi salah satu dari 5 kriteria Ottawa Knee Rules: (1) Usia >= 55 tahun, (2) Nyeri tekan terisolasi pada patela, (3) Nyeri tekan pada kaput fibula, (4) Tidak mampu memfleksikan lutut hingga 90 derajat , atau (5) Tidak mampu menumpu berat badan untuk berjalan 4 langkah saat di IGD."
        }
      ]
    }
  }
];

const CASE_BY_ID_MAP = new Map(CASES.map((caseObj) => [caseObj.id, caseObj]));

export function getCaseById(id) {
  if (typeof id !== 'string') return undefined;
  return CASE_BY_ID_MAP.get(id.trim());
}

export function getCasesByFilter({
  organCategory = 'all',
  difficulty = 'all',
  includeEnrichment = true,
  enrichmentOnly = false,
  query = '',
  emergencyOnly = false,
  bookmarkedIds = null
} = {}) {
  const normOrgan = String(organCategory || 'all').trim().toLowerCase();
  const normDiff = String(difficulty || 'all').trim().toLowerCase();
  const normQuery = String(query || '').trim().toLowerCase();
  const bookmarkSet = Array.isArray(bookmarkedIds) ? new Set(bookmarkedIds) : null;

  return CASES.filter((c) => {
    if (enrichmentOnly && !c.isEnrichment) {
      return false;
    }
    if (!includeEnrichment && c.isEnrichment) {
      return false;
    }

    if (normOrgan && normOrgan !== 'all' && normOrgan !== 'semua') {
      if (
        normOrgan === 'enrichment' ||
        normOrgan === 'pengayaan' ||
        normOrgan === 'abdomen-urologi' ||
        normOrgan === 'abdomen_urologi'
      ) {
        if (!c.isEnrichment) return false;
      } else if (normOrgan === 'core' || normOrgan === 'inti') {
        if (c.isEnrichment) return false;
      } else if (c.organCategory !== normOrgan) {
        return false;
      }
    }

    if (normDiff && normDiff !== 'all' && normDiff !== 'semua') {
      if (c.difficulty !== normDiff) return false;
    }

    if (emergencyOnly && !c.isEmergency) {
      return false;
    }

    if (bookmarkSet && !bookmarkSet.has(c.id)) {
      return false;
    }

    if (normQuery) {
      const haystack = [
        c.id,
        `kasus #${String(c.number).padStart(2, '0')}`,
        c.title,
        c.blindTitle,
        c.subtitle,
        c.organCategory,
        c.modality,
        c.projection,
        c.fkuiReferenceMatch,
        c.vignette?.patientName || '',
        c.vignette?.chiefComplaint || '',
        c.vignette?.clinicalIndication || '',
        c.conclusion?.primaryDiagnosis || '',
        c.conclusion?.fkuiImpression || ''
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normQuery)) {
        return false;
      }
    }

    return true;
  });
}
