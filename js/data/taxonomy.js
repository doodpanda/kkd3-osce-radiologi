/**
 * Taksonomi Induk 4 Lapis Item Pelaporan, Tabel Referensi PA vs AP, 5 Densitas Sinar-X,
 * 7 Zona Tersembunyi ("Cek Terakhir"), 6 Komponen Surat Permintaan Radiologi, dan
 * 6 Tahap Counter & Rubrik 26 Poin Terbobot OSCE KKD 3 FKUI.
 */

export const RITUAL_ITEMS = [
  {
    id: 'ritual_greeting_intro',
    taxonomyId: 'ritual_greeting_intro',
    number: 1,
    layer: 'ritual',
    label: 'Salam, Perkenalan, Informed Consent & Cuci Tangan',
    title: 'Salam, Perkenalan, Informed Consent & Cuci Tangan',
    actionDetail: 'Menyapa penguji atau pasien simulasi dengan sopan, memperkenalkan nama dan peran mahasiswa kedokteran tingkat 3 FKUI, mengonfirmasi nama lengkap serta tanggal lahir pasien, menjelaskan tujuan pembacaan/pemeriksaan foto rontgen (informed consent), dan melakukan cuci tangan 6 langkah WHO bila ada kontak klinis.',
    description: 'Protokol pembuka wajib seluruh stasiun OSCE KKD 3 FKUI sebelum menyentuh berkas atau iluminator.',
    verbalScript: 'Selamat pagi Bapak/Ibu/Dok, perkenalkan saya [Nama], mahasiswa kedokteran tingkat 3 FKUI yang bertugas hari ini. Izin melakukan konfirmasi identitas dan pembacaan foto rontgen.',
    oralScript: 'Selamat pagi Bapak/Ibu/Dok, perkenalkan saya [Nama], mahasiswa kedokteran tingkat 3 FKUI yang bertugas hari ini. Izin melakukan konfirmasi identitas dan pembacaan foto rontgen.',
    commonMistake: 'Langsung menunjuk lightbox dan menyebutkan kelainan tanpa salam, perkenalan, dan konfirmasi identitas 2 parameter.'
  },
  {
    id: 'ritual_request_form_6items',
    taxonomyId: 'ritual_request_form_6items',
    number: 2,
    layer: 'ritual',
    label: 'Verifikasi Surat Pengantar Radiologi (6 Komponen Wajib FKUI)',
    title: 'Verifikasi Surat Pengantar Radiologi (6 Komponen Wajib FKUI)',
    actionDetail: 'Memeriksa kelengkapan 6 komponen wajib formulir permintaan radiologi sesuai panduan FKUI: (1) Nama pasien, (2) Umur/tanggal lahir pasien, (3) Klinis atau indikasi pemeriksaan (serta skrining kontraindikasi relatif kehamilan pada perempuan usia subur), (4) Alamat & nomor telepon pasien, (5) Nama dokter pengirim & nomor telepon dokter, dan (6) Jenis pemeriksaan radiologi beserta posisi/proyeksi yang diminta.',
    description: 'Memastikan korelasi klinis-radiologis dan keselamatan radiasi pasien sebelum membaca film.',
    verbalScript: 'Saya konfirmasi kelengkapan 6 komponen surat permintaan radiologi: nama pasien, usia/tanggal lahir, alamat dan nomor telepon pasien, nama serta kontak dokter pengirim, klinis/indikasi pemeriksaan tanpa kontraindikasi kehamilan, serta jenis dan proyeksi foto yang diminta telah sesuai.',
    oralScript: 'Saya konfirmasi kelengkapan 6 komponen surat permintaan radiologi: nama pasien, usia/tanggal lahir, alamat dan nomor telepon pasien, nama serta kontak dokter pengirim, klinis/indikasi pemeriksaan, serta jenis dan proyeksi foto yang diminta telah sesuai.',
    commonMistake: 'Membaca foto tanpa mengecek klinis/indikasi pasien sehingga kesan radiologis tidak terhubung dengan keluhan utama.'
  },
  {
    id: 'ritual_film_identity_match',
    taxonomyId: 'ritual_film_identity_match',
    number: 3,
    layer: 'ritual',
    label: 'Konfirmasi Kesesuaian Identitas & Tanggal pada Film Radiograf',
    title: 'Konfirmasi Kesesuaian Identitas & Tanggal pada Film Radiograf',
    actionDetail: 'Mencocokkan label tercetak pada film/layar iluminator: Nama pasien, Tanggal lahir (DOB) / Usia & Jenis kelamin, Nomor Rekam Medis (No. RM), serta Tanggal pengambilan foto agar tidak tertukar pasien atau tertukar antara foto lama dan baru.',
    description: 'Verifikasi patient-safety wajib pada pita identitas film sebelum memulai interpretasi.',
    verbalScript: 'Identitas pada film telah sesuai dengan rekam medis: atas nama [Nama Pasien], tanggal lahir [DOB], nomor RM [No. RM], tanggal pemeriksaan [Tanggal].',
    oralScript: 'Identitas pada film telah sesuai dengan rekam medis: atas nama [Nama Pasien], tanggal lahir [DOB], nomor RM [No. RM], tanggal pemeriksaan [Tanggal].',
    commonMistake: 'Lupa menyebutkan tanggal pemeriksaan atau tidak mencocokkan nama pada film dengan skenario pintu.'
  },
  {
    id: 'ritual_lightbox_mounting',
    taxonomyId: 'ritual_lightbox_mounting',
    number: 4,
    layer: 'ritual',
    label: 'Menyalakan Lightbox & Memasang Film Sesuai Marker R/L',
    title: 'Menyalakan Lightbox & Memasang Film Sesuai Marker R/L',
    actionDetail: 'Menyalakan iluminator (lightbox) terlebih dahulu, mencari marker anatomis (R/Dx atau L/Sin), lalu memasang foto dengan kranial di atas dan sisi kanan pasien (R) berada di sebelah kiri pemeriksa (marker L di sebelah kanan pemeriksa) seolah berhadapan langsung dengan pasien.',
    description: 'Orientasi anatomis baku pemasangan film radiografi konvensional di ruang OSCE.',
    verbalScript: 'Saya nyalakan iluminator dan memasang foto sesuai orientasi anatomis berhadapan dengan pasien: marker R (kanan pasien) berada di sisi kiri pemeriksa dan marker L (kiri pasien) berada di sisi kanan pemeriksa.',
    oralScript: 'Saya nyalakan iluminator dan memasang foto sesuai orientasi anatomis berhadapan dengan pasien: marker R berada di sisi kiri pemeriksa dan marker L di sisi kanan pemeriksa.',
    commonMistake: 'Terjebak ketika marker yang tercetak hanya huruf L di sudut kanan atas (seperti kasus ICU AP Supine FKUI) sehingga terbalik menyebut sisi dextra dan sinistra.'
  }
];

export const ADEQUACY_FRAMEWORKS = {
  toraks: [
    {
      id: 'adeq_cxr_modality_projection',
      taxonomyId: 'adeq_cxr_modality_projection',
      framework: 'PIRA / PRIMA',
      code: 'MOD',
      label: 'Modalitas, Proyeksi (PA vs AP) & Posisi Pasien',
      title: 'Modalitas, Proyeksi (PA vs AP) & Posisi Pasien',
      criteria: 'Sebutkan modalitas foto polos toraks, proyeksi PA (skapula di luar lapang paru, klavikula miring ke mediodistal) atau AP (skapula overlap lapang paru, klavikula horizontal/V), serta posisi berdiri (erect) atau telentang (supine).',
      normalScript: 'Ini adalah foto polos toraks proyeksi PA dalam posisi berdiri (erect).',
      oralScript: 'Ini adalah foto polos toraks proyeksi [PA / AP], posisi [berdiri / telentang].',
      diagnosticImpact: 'Salah mengenali AP Supine sebagai PA Erect menyebabkan kesalahan fatal mendiagnosis kardiomegali semu atau luput mengenali efusi pleura yang merata di posterior.'
    },
    {
      id: 'adeq_cxr_marker_fov',
      taxonomyId: 'adeq_cxr_marker_fov',
      framework: 'PIRA / PRIMA',
      code: 'FOV',
      label: 'Marker Sisi & Kelengkapan Lapang Pandang (Field of View)',
      title: 'Marker Sisi & Kelengkapan Lapang Pandang (Field of View)',
      criteria: 'Marker R/L tampak jelas; lapang pandang mencakup kedua apeks paru di superior, kedua sudut kostofrenikus di inferior, serta dinding lateral toraks kanan dan kiri tanpa terpotong.',
      normalScript: 'Marker R/L sesuai dan lapang pandang mencakup kedua apeks paru hingga kedua sudut kostofrenikus tanpa terpotong.',
      oralScript: 'Marker sesuai dan lapang pandang mencakup kedua apeks paru hingga kedua sudut kostofrenikus.',
      diagnosticImpact: 'Sudut kostofrenikus terpotong membuat efusi pleura minimal tidak dapat disingkirkan; apeks terpotong membuat fokus TB awal luput.'
    },
    {
      id: 'adeq_cxr_penetration',
      taxonomyId: 'adeq_cxr_penetration',
      framework: 'PIRA / PRIMA',
      code: 'P',
      label: 'P - Penetrasi (Kondisi Sinar Eksposi)',
      title: 'P - Penetrasi (Kondisi Sinar Eksposi)',
      criteria: 'Adekuat bila korpus vertebra torakal atas (VTh 1-4) tampak jelas dan korpus vertebra torakal bawah beserta diskus intervertebralis tampak samar-samar di balik bayangan jantung.',
      normalScript: 'Penetrasi cukup, korpus vertebra torakal tampak samar-samar di balik bayangan jantung.',
      oralScript: 'Penetrasi cukup, korpus vertebra torakal tampak samar di balik bayangan jantung.',
      diagnosticImpact: 'Underpenetrated (terlalu putih) meniru infiltrat atau edema paru; overpenetrated (terlalu hitam) menghilangkan corakan vaskular/nodul halus.'
    },
    {
      id: 'adeq_cxr_inspiration',
      taxonomyId: 'adeq_cxr_inspiration',
      framework: 'PIRA / PRIMA',
      code: 'I',
      label: 'I - Inspirasi (Tinggi Kubah Diafragma terhadap Iga)',
      title: 'I - Inspirasi (Tinggi Kubah Diafragma terhadap Iga)',
      criteria: 'Adekuat bila puncak kubah hemidiafragma kanan berada setinggi iga anterior ke-6 atau iga posterior ke-9 sampai ke-10.',
      normalScript: 'Inspirasi cukup, kubah diafragma kanan setinggi iga anterior ke-6 atau iga posterior ke-9 hingga ke-10.',
      oralScript: 'Inspirasi cukup, diafragma kanan setinggi iga anterior ke-6 atau iga posterior ke-9 sampai ke-10.',
      diagnosticImpact: 'Inspirasi kurang (< 8 iga posterior) membuat jantung terdorong mendatar (pseudokardiomegali) dan pembuluh darah basal menumpuk menyerupai bronkopneumonia.'
    },
    {
      id: 'adeq_cxr_rotation',
      taxonomyId: 'adeq_cxr_rotation',
      framework: 'PIRA / PRIMA',
      code: 'R',
      label: 'R - Rotasi (Simetrisitas Klavikula-Spinosus)',
      title: 'R - Rotasi (Simetrisitas Klavikula-Spinosus)',
      criteria: 'Simetris (tanpa rotasi) bila jarak antara ujung medial klavikula kanan dan ujung medial klavikula kiri terhadap prosesus spinosus vertebra torakal sama panjang.',
      normalScript: 'Rotasi tidak ada, jarak ujung medial kedua klavikula terhadap prosesus spinosus simetris.',
      oralScript: 'Rotasi tidak ada, jarak ujung medial kedua klavikula ke prosesus spinosus seimbang.',
      diagnosticImpact: 'Rotasi pasien menyebabkan deviasi trakea semu, pelebaran mediastinum palsu, dan asimetri densitas antara hemitoraks kanan dan kiri.'
    },
    {
      id: 'adeq_cxr_magnification',
      taxonomyId: 'adeq_cxr_magnification',
      framework: 'PIRA / PRIMA',
      code: 'M',
      label: 'M - Magnifikasi & Validitas Pengukuran CTR',
      title: 'M - Magnifikasi & Validitas Pengukuran CTR',
      criteria: 'Proyeksi PA erect menempelkan dada depan ke detektor (jarak tabung ~180 cm) sehingga magnifikasi jantung minimal dan CTR valid. Proyeksi AP menimbulkan magnifikasi geometris jantung sehingga CTR TIDAK VALID untuk menegakkan kardiomegali.',
      normalScript: 'Proyeksi PA sehingga tidak terjadi magnifikasi jantung dan nilai CTR valid untuk dievaluasi.',
      oralScript: 'Proyeksi PA sehingga CTR valid [atau: Proyeksi AP menimbulkan magnifikasi bayangan jantung sehingga CTR tidak valid].',
      diagnosticImpact: 'Aturan mutlak FKUI: menghitung CTR > 50% pada foto AP Supine lalu mendiagnosis kardiomegali tanpa catatan magnifikasi adalah kesalahan konsep fatal.'
    },
    {
      id: 'adeq_cxr_angulation',
      taxonomyId: 'adeq_cxr_angulation',
      framework: 'PIRA / PRIMA',
      code: 'A',
      label: 'A - Angulasi Berkas Sinar (Proyeksi Klavikula di T3)',
      title: 'A - Angulasi Berkas Sinar (Proyeksi Klavikula di T3)',
      criteria: 'Normal bila batang klavikula mendatar miring ke mediodistal memotong korpus vertebra torakal ke-3 atau ke-4 (VTh 3-4), tidak terlempar di atas apeks (apikolordotik).',
      normalScript: 'Angulasi baik, klavikula terproyeksi setinggi vertebra torakal ke-3 dan tidak tampak gambaran apikolordotik.',
      oralScript: 'Angulasi normal, klavikula memotong setinggi T3 tanpa gambaran lordotik.',
      diagnosticImpact: 'Angulasi kranial (apikolordotik) mendistorsi bentuk jantung menjadi tampak terangkat (boot-shaped semu) dan mengaburkan batas basal.'
    },
    {
      id: 'adeq_cxr_verdict',
      taxonomyId: 'adeq_cxr_verdict',
      framework: 'PIRA / PRIMA',
      code: 'SIMPULAN',
      label: 'Kesimpulan Kelayakan Baca Foto Toraks',
      title: 'Kesimpulan Kelayakan Baca Foto Toraks',
      criteria: 'Tutup blok kelayakan dengan simpulan tegas apakah foto layak baca sepenuhnya atau tetap dibaca dengan menyebutkan catatan keterbatasan teknisnya.',
      normalScript: 'Secara keseluruhan foto layak untuk dibaca.',
      oralScript: 'Secara teknis foto layak dibaca [atau: layak dibaca dengan catatan keterbatasan proyeksi AP supine].',
      diagnosticImpact: 'Jangan pernah berhenti membaca di stasiun OSCE karena foto kurang layak; sebutkan keterbatasannya lalu tetap baca seluruh item sistematis sampai selesai.'
    }
  ],
  muskuloskeletal: [
    {
      id: 'adeq_msk_two_views',
      taxonomyId: 'adeq_msk_two_views',
      framework: 'Rule of Twos',
      code: '2 PROYEKSI',
      label: 'Two Views - Minimal Dua Proyeksi Ortogonal (AP & Lateral)',
      title: 'Two Views - Minimal Dua Proyeksi Ortogonal (AP & Lateral)',
      criteria: 'Foto tulang dan sendi wajib mencakup minimal 2 proyeksi tegak lurus (AP dan Lateral, atau ditambah Oblik pada tangan/pergelangan).',
      normalScript: 'Tersedia dua proyeksi ortogonal AP dan Lateral yang saling tegak lurus.',
      oralScript: 'Tersedia proyeksi AP dan Lateral sesuai kaidah Rule of Twos.',
      diagnosticImpact: 'Angulasi dorsal/volar (misalnya dinner-fork pada Fraktur Colles) atau subluksasi sendi dapat tampak normal semu bila hanya dinilai pada satu proyeksi AP.'
    },
    {
      id: 'adeq_msk_two_joints',
      taxonomyId: 'adeq_msk_two_joints',
      framework: 'Rule of Twos',
      code: '2 SENDI',
      label: 'Two Joints - Mencakup Sendi Proksimal dan Sendi Distal',
      title: 'Two Joints - Mencakup Sendi Proksimal dan Sendi Distal',
      criteria: 'Pada foto diafisis tulang panjang (antebrachii, cruris, humerus, femur), lapang pandang wajib mencakup sendi satu tingkat di proksimal dan satu tingkat di distal.',
      normalScript: 'Lapang pandang mencakup struktur tulang beserta sendi proksimal dan sendi distal terkait.',
      oralScript: 'Lapang pandang mencakup tulang serta sendi yang dievaluasi tanpa terpotong.',
      diagnosticImpact: 'Mencegah terlewatnya fraktur-dislokasi berpasangan seperti Monteggia (fraktur proksimal ulna + dislokasi kaput radii) atau Galeazzi (fraktur distal radius + dislokasi DRUJ).'
    },
    {
      id: 'adeq_msk_marker_side',
      taxonomyId: 'adeq_msk_marker_side',
      framework: 'Rule of Twos',
      code: 'MARKER R/L',
      label: 'Marker Sisi Ekstremitas (Dextra / Sinistra) & Pembanding',
      title: 'Marker Sisi Ekstremitas (Dextra / Sinistra) & Pembanding',
      criteria: 'Marker R (dextra) atau L (sinistra) wajib teridentifikasi jelas; pada anak dengan lempeng epifisis terbuka atau evaluasi pra/pasca-reduksi, perhatikan kebutuhan pembanding (Two Limbs / Two Occasions).',
      normalScript: 'Marker sisi anatomis tampak jelas dan sesuai dengan ekstremitas yang dikeluhkan pasien.',
      oralScript: 'Marker sisi [R / L] tampak jelas dan sesuai identitas pasien.',
      diagnosticImpact: 'Kesalahan menyebutkan sisi kanan atau kiri pada fraktur/dislokasi ekstremitas merupakan kesalahan fatal keselamatan pasien (wrong-site procedure).'
    },
    {
      id: 'adeq_msk_exposure_pos',
      taxonomyId: 'adeq_msk_exposure_pos',
      framework: 'Rule of Twos',
      code: 'PENETRASI',
      label: 'Penetrasi Dual-Kontras (Korteks-Trabekula & Jaringan Lunak)',
      title: 'Penetrasi Dual-Kontras (Korteks-Trabekula & Jaringan Lunak)',
      criteria: 'Kondisi sinar cukup untuk memperlihatkan batas korteks dan pola trabekula medula secara tajam sekaligus masih menampakkan bayangan jaringan lunak periartikular (dan posisi weight-bearing pada evaluasi celah sendi genu).',
      normalScript: 'Kondisi eksposi cukup memperlihatkan korteks, trabekula tulang, dan bayangan jaringan lunak sekitar; foto layak baca.',
      oralScript: 'Penetrasi cukup memperlihatkan struktur korteks-trabekula tulang dan jaringan lunak; secara teknis foto layak baca.',
      diagnosticImpact: 'Overexposure menghilangkan pembengkakan jaringan lunak atau fat pad sign; foto lutut non-weight-bearing menyamarkan derajat penyempitan celah sendi OA.'
    }
  ],
  abdomen: [
    {
      id: 'adeq_abd_positions',
      taxonomyId: 'adeq_abd_positions',
      framework: 'Abdomen Akut 3 Posisi',
      code: '3 POSISI',
      label: 'Kelengkapan Proyeksi 3 Posisi (AP Supine, Erect & LLD)',
      title: 'Kelengkapan Proyeksi 3 Posisi (AP Supine, Erect & LLD)',
      criteria: 'Kasus akut abdomen (kecurigaan ileus atau perforasi viskus) dievaluasi menggunakan 3 posisi: AP Supine (distribusi & kaliber usus), AP Erect/setengah duduk, dan Left Lateral Decubitus/LLD (air-fluid level & udara bebas).',
      normalScript: 'Tersedia foto polos abdomen dengan kejelasan posisi pengambilan pemeriksaan.',
      oralScript: 'Ini adalah foto polos abdomen posisi [Supine / Erect / 3 Posisi]; perhatikan kapabilitas evaluasi air-fluid level dan udara bebas sesuai posisi.',
      diagnosticImpact: 'Pada foto Supine tunggal, air-fluid level dan udara bebas subdiafragma volume kecil tidak dapat dinilai.'
    },
    {
      id: 'adeq_abd_marker_gravity',
      taxonomyId: 'adeq_abd_marker_gravity',
      framework: 'Abdomen Akut 3 Posisi',
      code: 'GRAVITASI',
      label: 'Marker Sisi (R/L) & Penanda Arah Gravitasi Posisi',
      title: 'Marker Sisi (R/L) & Penanda Arah Gravitasi Posisi',
      criteria: 'Marker R/L terpasang tepat beserta penanda sinar horizontal pada posisi Erect atau LLD.',
      normalScript: 'Marker anatomis R/L dan orientasi gravitasi foto teridentifikasi jelas.',
      oralScript: 'Marker sisi dan penanda posisi tegak/berbaring sesuai orientasi anatomis.',
      diagnosticImpact: 'Tanpa verifikasi marker dan gravitasi, udara fundus gaster normal di kiri dapat tertukar dengan pneumoperitoneum di kanan.'
    },
    {
      id: 'adeq_abd_fov',
      taxonomyId: 'adeq_abd_fov',
      framework: 'Abdomen Akut 3 Posisi',
      code: 'FOV',
      label: 'Lapang Pandang (Kubah Diafragma hingga Simfisis Pubis)',
      title: 'Lapang Pandang (Kubah Diafragma hingga Simfisis Pubis)',
      criteria: 'Batas superior wajib mencakup kedua kubah hemidiafragma (terutama posisi Erect), batas inferior mencakup simfisis pubis, dan batas lateral mencakup dinding abdomen/preperitoneal fat line.',
      normalScript: 'Lapang pandang mencakup kedua kubah hemidiafragma di superior hingga simfisis pubis di inferior serta kedua dinding lateral abdomen.',
      oralScript: 'Lapang pandang mencakup kubah diafragma hingga simfisis pubis dan kedua dinding lateral abdomen.',
      diagnosticImpact: 'Terpotongnya kubah diafragma menyebabkan pneumoperitoneum luput; terpotongnya kavum pelvis menyebabkan evaluasi udara rektum dan batu distal gagal.'
    },
    {
      id: 'adeq_abd_exposure_prep',
      taxonomyId: 'adeq_abd_exposure_prep',
      framework: 'Abdomen Akut 3 Posisi',
      code: 'EKSPOSI',
      label: 'Eksposi Sinar & Simetrisitas Kolumna Vertebralis',
      title: 'Eksposi Sinar & Simetrisitas Kolumna Vertebralis',
      criteria: 'Eksposi cukup memperlihatkan korpus/prosesus transversus vertebra lumbalis, garis psoas, kontur ginjal, dan preperitoneal fat line dengan vertebra lurus di garis tengah.',
      normalScript: 'Eksposi cukup memperlihatkan struktur tulang lumbosakral dan garis jaringan lunak retroperitoneal; secara teknis foto layak baca.',
      oralScript: 'Eksposi cukup, kolumna vertebralis simetris, secara teknis foto layak baca.',
      diagnosticImpact: 'Overexposure menghilangkan garis psoas, preperitoneal fat line, serta kalsifikasi tipis.'
    }
  ],
  urologi: [
    {
      id: 'adeq_abd_positions',
      taxonomyId: 'adeq_abd_positions',
      framework: 'BNO 1 Posisi (AP Supine)',
      code: 'POSISI',
      label: 'Proyeksi BNO 1 Posisi AP Telentang (Supine)',
      title: 'Proyeksi BNO 1 Posisi AP Telentang (Supine)',
      criteria: 'Untuk evaluasi batu saluran kemih (urolitiasis), cukup dilakukan foto BNO (Blass Nier Overzicht) 1 posisi AP Supine tanpa perlu posisi Erect/LLD kecuali dicurigai akut abdomen.',
      normalScript: 'Foto polos abdomen / BNO proyeksi AP posisi telentang (supine) sesuai indikasi evaluasi traktus urinarius.',
      oralScript: 'Ini adalah foto polos BNO 1 posisi proyeksi AP telentang (supine).',
      diagnosticImpact: 'Jangan melaporkan ada/tidaknya step-ladder air-fluid level pada foto BNO 1 posisi Supine karena berkas sinar vertikal tidak memperlihatkan batas udara-cairan.'
    },
    {
      id: 'adeq_abd_marker_gravity',
      taxonomyId: 'adeq_abd_marker_gravity',
      framework: 'BNO 1 Posisi (AP Supine)',
      code: 'MARKER R/L',
      label: 'Marker Sisi Anatomis (R / L) Tegas',
      title: 'Marker Sisi Anatomis (R / L) Tegas',
      criteria: 'Marker R (kanan pasien) berada di sisi kiri pemeriksa agar penentuan sisi batu ginjal/ureter kanan vs kiri akurat.',
      normalScript: 'Marker sisi R/L terpasang tepat sesuai orientasi anatomis pasien.',
      oralScript: 'Marker sisi terpasang tepat sesuai orientasi anatomis.',
      diagnosticImpact: 'Kesalahan membaca sisi marker pada nefrolitiasis/ureterolitiasis berisiko menyebabkan tindakan urologi salah sisi.'
    },
    {
      id: 'adeq_abd_fov',
      taxonomyId: 'adeq_abd_fov',
      framework: 'BNO 1 Posisi (AP Supine)',
      code: 'FOV BNO',
      label: 'Lapang Pandang Traktus Urinarius (VTh 11 - Bawah Simfisis Pubis)',
      title: 'Lapang Pandang Traktus Urinarius (VTh 11 - Bawah Simfisis Pubis)',
      criteria: 'Wajib mencakup kutub atas kedua ginjal (setinggi VTh 11-12) di superior hingga tepi bawah simfisis pubis di inferior.',
      normalScript: 'Lapang pandang mencakup proyeksi kutub atas kedua ginjal setinggi torakal bawah hingga tepi bawah simfisis pubis.',
      oralScript: 'Lapang pandang mencakup kutub atas kedua ginjal hingga tepi bawah simfisis pubis.',
      diagnosticImpact: 'Bila tepi bawah simfisis pubis terpotong, batu vesika urinaria, batu ureter distal, atau batu uretra posterior akan terlewat.'
    },
    {
      id: 'adeq_abd_exposure_prep',
      taxonomyId: 'adeq_abd_exposure_prep',
      framework: 'BNO 1 Posisi (AP Supine)',
      code: 'PERSIAPAN',
      label: 'Eksposi & Persiapan Usus (Fekal Material Minimal)',
      title: 'Eksposi & Persiapan Usus (Fekal Material Minimal)',
      criteria: 'Eksposi cukup menampakkan prosesus transversus vertebra lumbalis, psoas line, dan bayangan ginjal; pada BNO elektif, urus-urus yang baik meminimalkan bayangan skibala/udara kolon yang menutupi jalur ureter.',
      normalScript: 'Eksposi cukup dan bayangan udara/fekal kolon tidak mengaburkan proyeksi ginjal maupun jalur ureter; foto layak baca.',
      oralScript: 'Eksposi dan persiapan usus cukup sehingga kontur ginjal dan jalur ureter tervisualisasi baik; foto layak baca.',
      diagnosticImpact: 'Fekal material padat (skibala) atau eksposi berlebih dapat menyamarkan batu ureter ukuran kecil.'
    }
  ]
};

export const CORE_ITEMS_BY_ORGAN = {
  toraks: [
    {
      id: 'core_cxr_heart',
      taxonomyId: 'core_cxr_heart',
      order: 1,
      stepNumber: 1,
      abcdefTag: 'C - Cardiac',
      label: 'Jantung (Cor) & CTR',
      title: 'Jantung (Cor) & CTR',
      whatToAssess: 'Posisi jantung, ukuran dengan rumus CTR = (A + B) / C x 100% (hanya valid pada PA erect adekuat!), kontur batas kanan (atrium kanan), batas kiri (ventrikel kiri), pinggang jantung, dan letak apeks.',
      normalScript: 'Jantung posisi normal, kesan tidak membesar dengan nilai CTR kurang dari 50%, pinggang jantung normal, apeks di atas hemidiafragma kiri.',
      oralScript: 'Jantung posisi normal, kesan tidak membesar dengan CTR < 50% [atau: CTR tidak dapat dievaluasi pada proyeksi AP / batas tertutup].',
      abnormalKeywords: ['kardiomegali', 'CTR > 50%', 'apeks tertanam (LVH)', 'apeks terangkat boot-shaped (RVH)', 'double contour / pinggang mendatar (LAE)', 'terdorong', 'tertarik']
    },
    {
      id: 'core_cxr_aorta',
      taxonomyId: 'core_cxr_aorta',
      order: 2,
      stepNumber: 2,
      abcdefTag: 'C - Great Vessels',
      label: 'Aorta (Arkus / Knob Aorta)',
      title: 'Aorta (Arkus / Knob Aorta)',
      whatToAssess: 'Ukuran dan kontur tonjolan arkus aorta (aortic knob), jarak puncak arkus terhadap klavikula (elongasi), pelebaran/dilatasi, serta perkapuran (kalsifikasi) dinding.',
      normalScript: 'Aorta tidak tampak elongasi, tidak melebar (tidak dilatasi), dan tidak tampak kalsifikasi.',
      oralScript: 'Aorta baik, tidak tampak elongasi, dilatasi, maupun kalsifikasi.',
      abnormalKeywords: ['elongasi aorta', 'dilatasi aorta', 'kalsifikasi arkus aorta']
    },
    {
      id: 'core_cxr_trachea',
      taxonomyId: 'core_cxr_trachea',
      order: 3,
      stepNumber: 3,
      abcdefTag: 'A - Airway',
      label: 'Trakea & Percabangan Bronkus Utama',
      title: 'Trakea & Percabangan Bronkus Utama',
      whatToAssess: 'Posisi kolom udara radiolusen trakea terhadap garis tengah prosesus spinosus, kaliber lumen, sudut karina (normal 60-75 derajat), serta bronkus utama kanan dan kiri.',
      normalScript: 'Trakea berada relatif di tengah, lumen baik, tidak tampak deviasi maupun penyempitan.',
      oralScript: 'Trakea berada di tengah, tidak tampak deviasi ke kanan maupun ke kiri, percabangan bronkus utama baik.',
      abnormalKeywords: ['deviasi trakea', 'terdorong kontralateral', 'tertarik ipsilateral', 'pelebaran sudut karina']
    },
    {
      id: 'core_cxr_mediastinum',
      taxonomyId: 'core_cxr_mediastinum',
      order: 4,
      stepNumber: 4,
      abcdefTag: 'C - Mediastinum',
      label: 'Mediastinum Superior & Tengah',
      title: 'Mediastinum Superior & Tengah',
      whatToAssess: 'Lebar dan ketegasan kontur mediastinum superior serta tengah, garis paratrakeal, pergeseran mediastinum, atau udara bebas pneumomediastinum.',
      normalScript: 'Mediastinum superior tidak melebar, kontur tegas.',
      oralScript: 'Mediastinum superior tidak melebar dan tidak tampak pergeseran.',
      abnormalKeywords: ['pelebaran mediastinum', 'pergeseran mediastinum', 'massa mediastinum', 'pneumomediastinum']
    },
    {
      id: 'core_cxr_hila',
      taxonomyId: 'core_cxr_hila',
      order: 5,
      stepNumber: 5,
      abcdefTag: 'B/C - Hila',
      label: 'Kedua Hilus (Kanan & Kiri)',
      title: 'Kedua Hilus (Kanan & Kiri)',
      whatToAssess: 'Ukuran, densitas, ketegasan batas, dan posisi kedua hilus (normalnya hilus kiri terletak sedikit lebih tinggi 1-2 cm daripada hilus kanan).',
      normalScript: 'Kedua hilus kanan dan kiri tidak menebal, tidak melebar, dan posisi normal.',
      oralScript: 'Kedua hilus tidak tampak penebalan maupun pelebaran, posisi hilus kiri normal sedikit lebih tinggi dari kanan.',
      abnormalKeywords: ['penebalan hilus', 'limfadenopati hilus', 'hilus kabur (perihilar haze)', 'hilus tertarik ke kranial']
    },
    {
      id: 'core_cxr_bronchovascular',
      taxonomyId: 'core_cxr_bronchovascular',
      order: 6,
      stepNumber: 6,
      abcdefTag: 'B - Vessels',
      label: 'Corakan Bronkovaskular Kedua Paru',
      title: 'Corakan Bronkovaskular Kedua Paru',
      whatToAssess: 'Distribusi dan kaliber cabang pembuluh darah paru dari hilus meruncing ke perifer (< 2/3 medial lapang paru, kaliber basal > apeks pada posisi berdiri), serta pembedaan vaskuler ortograd dari nodul.',
      normalScript: 'Corakan bronkovaskular kedua paru baik, tidak meningkat dan tidak tampak sefalisasi.',
      oralScript: 'Corakan bronkovaskular kedua paru distribusi dan kalibernya baik, tidak meningkat maupun menghilang.',
      abnormalKeywords: ['corakan meningkat', 'sefalisasi / kranialisasi vaskular', 'avaskular perifer']
    },
    {
      id: 'core_cxr_parenchyma',
      taxonomyId: 'core_cxr_parenchyma',
      order: 7,
      stepNumber: 7,
      abcdefTag: 'B - Breathing / Lungs',
      label: 'Parenkim Paru Kanan & Kiri (Apeks - Tengah - Basal)',
      title: 'Parenkim Paru Kanan & Kiri (Apeks - Tengah - Basal)',
      whatToAssess: 'Perbandingan sistematis zig-zag kanan dan kiri dari lapang atas (apeks), lapang tengah, hingga lapang bawah terhadap konsolidasi, infiltrat, kavitas, garis fibrotik, nodul (< 3 cm), massa (>= 3 cm), pola interstisial/milier, atau atelektasis.',
      normalScript: 'Parenkim kedua paru dari apeks hingga basal bersih; tidak tampak infiltrat, konsolidasi, kavitas, nodul, massa, maupun atelektasis.',
      oralScript: 'Parenkim kedua paru kanan dan kiri dari apeks hingga basal bersih, tidak tampak infiltrat, konsolidasi, nodul, massa, maupun kavitas.',
      abnormalKeywords: ['infiltrat', 'konsolidasi', 'air bronchogram', 'kavitas', 'fibrokalsifikasi', 'nodul', 'massa', 'milier', 'atelektasis', 'bat-wing']
    },
    {
      id: 'core_cxr_diaphragm',
      taxonomyId: 'core_cxr_diaphragm',
      order: 8,
      stepNumber: 8,
      abcdefTag: 'D - Diaphragm',
      label: 'Kedua Hemidiafragma & Area Subdiafragma',
      title: 'Kedua Hemidiafragma & Area Subdiafragma',
      whatToAssess: 'Kelicinan kubah hemidiafragma kanan dan kiri (normal kanan lebih tinggi karena hepar), pendataran/depresi, elevasi/tenting, serta bayangan udara fundus gaster di kiri vs udara bebas subdiafragma patologis.',
      normalScript: 'Kedua hemidiafragma tampak licin melengkung normal, kanan lebih tinggi dari kiri, tidak tampak pendataran maupun udara bebas subdiafragma.',
      oralScript: 'Kedua hemidiafragma licin dengan lengkungan normal, tidak tampak pendataran, tenting, maupun udara bebas subdiafragma.',
      abnormalKeywords: ['diafragma mendatar / depresi', 'elevasi diafragma', 'tenting', 'tertutup perselubungan', 'udara bebas subdiafragma (crescent sign)']
    },
    {
      id: 'core_cxr_pleura_angles',
      taxonomyId: 'core_cxr_pleura_angles',
      order: 9,
      stepNumber: 9,
      abcdefTag: 'B/D - Pleura & Angles',
      label: 'Pleura, Sinus Kostofrenikus & Kardiofrenikus',
      title: 'Pleura, Sinus Kostofrenikus & Kardiofrenikus',
      whatToAssess: 'Ketajaman sudut kostofrenikus lateral dan kardiofrenikus medial kanan-kiri, garis pleura viseralis, meniscus sign cairan, batas udara-cairan horizontal, serta penebalan/kalsifikasi pleura.',
      normalScript: 'Kedua sinus kostofrenikus dan kardiofrenikus kanan serta kiri lancip; pleura tidak tampak penebalan, efusi, maupun pneumotoraks.',
      oralScript: 'Kedua sudut kostofrenikus dan kardiofrenikus kanan-kiri lancip; tidak tampak penebalan pleura, efusi, maupun garis pleura pneumotoraks.',
      abnormalKeywords: ['sudut kostofrenikus tumpul', 'meniscus sign', 'visceral pleural line', 'air-fluid level horizontal pleura', 'schwarte / kalsifikasi pleura']
    },
    {
      id: 'core_cxr_bones',
      taxonomyId: 'core_cxr_bones',
      order: 10,
      stepNumber: 10,
      abcdefTag: 'E - Bones',
      label: 'Tulang Dinding Toraks (Klavikula, Skapula, Costae, Vertebra)',
      title: 'Tulang Dinding Toraks (Klavikula, Skapula, Costae, Vertebra)',
      whatToAssess: 'Kontinuitas korteks klavikula, skapula, iga (costae) anterior dan posterior, vertebra torakal, humerus proksimal, serta lebar sela iga (menyempit/melebar). Wajib gunakan kata kunci "kesan intak" bila normal.',
      normalScript: 'Tulang-tulang dinding toraks yang tervisualisasi kesan intak, tidak tampak garis fraktur maupun lesi litik/blastik; sela iga simetris.',
      oralScript: 'Tulang-tulang dinding toraks meliputi klavikula, skapula, costae, dan vertebra torakal kesan intak, tidak tampak fraktur maupun lesi tulang.',
      abnormalKeywords: ['fraktur iga / klavikula', 'lesi litik / destruksi iga', 'sela iga menyempit (rib crowding)', 'sela iga melebar', 'skoliosis']
    },
    {
      id: 'core_cxr_soft_tissue_devices',
      taxonomyId: 'core_cxr_soft_tissue_devices',
      order: 11,
      stepNumber: 11,
      abcdefTag: 'F - Soft Tissue & Devices',
      label: 'Jaringan Lunak Ekstratorakal & Alat Medis Terpasang',
      title: 'Jaringan Lunak Ekstratorakal & Alat Medis Terpasang',
      whatToAssess: 'Jaringan lunak leher, aksila, dinding dada lateral (emfisema subkutis, pembengkakan, lipatan kulit/skin fold), serta identifikasi dan posisi ujung selang/alat medis (ETT/NTT, NGT, CVC, WSD, sadapan EKG).',
      normalScript: 'Jaringan lunak ekstratorakal kesan baik, tidak tampak pembengkakan maupun emfisema subkutis; tidak tampak alat medis terpasang.',
      oralScript: 'Jaringan lunak dinding toraks kesan baik tanpa emfisema subkutis [sebutkan jenis dan posisi ujung ETT/NGT/CVC/WSD/elektroda EKG bila terpasang].',
      abnormalKeywords: ['emfisema subkutis', 'lipatan kulit (skin fold)', 'ETT / NTT', 'NGT', 'CVC', 'WSD / chest tube', 'elektroda EKG']
    }
  ],
  muskuloskeletal: [
    {
      id: 'core_msk_alignment',
      taxonomyId: 'core_msk_alignment',
      order: 1,
      stepNumber: 1,
      abcdefTag: 'A - Alignment',
      label: 'Alignment (Kesegarisan Tulang & Kedudukan Sendi)',
      title: 'Alignment (Kesegarisan Tulang & Kedudukan Sendi)',
      whatToAssess: 'Sumbu panjang anatomis tulang dan kongruensi permukaan artikular sendi pada proyeksi AP dan Lateral terhadap angulasi, displacement/translasi, pemendekan (overriding/shortening), subluksasi, atau dislokasi.',
      normalScript: 'Alignment (kesegarisan) tulang dan hubungan sendi baik, tidak tampak dislokasi maupun subluksasi.',
      oralScript: 'Alignment kesegarisan tulang dan kedudukan sendi baik, tidak tampak dislokasi, subluksasi, maupun angulasi.',
      abnormalKeywords: ['angulasi dorsal / volar / varus / valgus', 'displacement', 'overriding / shortening', 'dislokasi', 'subluksasi', 'genu varum']
    },
    {
      id: 'core_msk_bone_density',
      taxonomyId: 'core_msk_bone_density',
      order: 2,
      stepNumber: 2,
      abcdefTag: 'B - Bone Density',
      label: 'Densitas & Pola Trabekulasi Tulang',
      title: 'Densitas & Pola Trabekulasi Tulang',
      whatToAssess: 'Mineralisasi tulang dan keteraturan trabekula medula terhadap osteopenia/osteoporosis difus atau sklerosis subkondral/fokal.',
      normalScript: 'Densitas dan pola trabekulasi tulang kesan baik dalam batas normal.',
      oralScript: 'Densitas dan trabekulasi tulang kesan baik.',
      abnormalKeywords: ['osteopenia / osteoporosis', 'sklerosis subkondral', 'osteosklerotik']
    },
    {
      id: 'core_msk_cortex_periosteum',
      taxonomyId: 'core_msk_cortex_periosteum',
      order: 3,
      stepNumber: 3,
      abcdefTag: 'B - Cortex & Periosteum',
      label: 'Korteks Tulang & Reaksi Periosteal',
      title: 'Korteks Tulang & Reaksi Periosteal',
      whatToAssess: 'Kontinuitas garis korteks sepanjang tulang (termasuk plastic bowing pada anak) dan ada/tidaknya reaksi periosteal (kalus penyembuhan atau reaksi agresif) serta status lempeng epifisis (physis).',
      normalScript: 'Korteks tulang tampak utuh, licin, dan kontinu; tidak tampak reaksi periosteal patologis.',
      oralScript: 'Korteks tulang tampak utuh kontinu tanpa diskontinuitas maupun reaksi periosteal.',
      abnormalKeywords: ['diskontinuitas korteks', 'plastic bowing', 'reaksi periosteal / kalus', 'lempeng epifisis terbuka (anak)']
    },
    {
      id: 'core_msk_fracture_lesion',
      taxonomyId: 'core_msk_fracture_lesion',
      order: 4,
      stepNumber: 4,
      abcdefTag: 'B - Bone Integrity / Fracture',
      label: 'Kelainan Tulang (Garis Fraktur / Lesi Litik-Blastik)',
      title: 'Kelainan Tulang (Garis Fraktur / Lesi Litik-Blastik)',
      whatToAssess: 'Identifikasi garis fraktur (nama tulang, sisi, segmen 1/3 proksimal/tengah/distal/metafisis, komplit vs inkomplit greenstick/buckle, arah garis transversal/oblik/spiral/kominutif) atau lesi litik/blastik. Bila normal wajib sebut "tulang kesan intak".',
      normalScript: 'Tulang-tulang yang tervisualisasi kesan intak, tidak tampak garis fraktur maupun lesi litik/blastik.',
      oralScript: 'Tulang yang tervisualisasi kesan intak, tidak tampak garis fraktur maupun lesi fokal tulang.',
      abnormalKeywords: ['fraktur komplit', 'fraktur inkomplit / greenstick', 'transversal / oblik / spiral / kominutif', 'avulsi', 'lesi osteolitik / osteoblastik']
    },
    {
      id: 'core_msk_joint_space',
      taxonomyId: 'core_msk_joint_space',
      order: 5,
      stepNumber: 5,
      abcdefTag: 'C - Cartilage / Joint Space',
      label: 'Celah Sendi & Permukaan Artikular',
      title: 'Celah Sendi & Permukaan Artikular',
      whatToAssess: 'Lebar celah sendi (simetris vs menyempit asimetris), kehalusan permukaan subkondral, osteofit marginal, peruncingan eminentia interkondilaris, kista subkondral (geode), erosi, atau keterlibatan fraktur intraartikular.',
      normalScript: 'Celah sendi tampak baik dan simetris, permukaan artikular licin tanpa osteofit maupun erosi.',
      oralScript: 'Celah sendi baik dan simetris, permukaan sendi reguler tanpa penyempitan maupun osteofit.',
      abnormalKeywords: ['penyempitan celah sendi asimetris', 'osteofit marginal', 'peruncingan eminentia interkondilaris', 'kista subkondral', 'intraartikular']
    },
    {
      id: 'core_msk_soft_tissue',
      taxonomyId: 'core_msk_soft_tissue',
      order: 6,
      stepNumber: 6,
      abcdefTag: 'S - Soft Tissue',
      label: 'Jaringan Lunak Sekitar (Soft Tissue)',
      title: 'Jaringan Lunak Sekitar (Soft Tissue)',
      whatToAssess: 'Ketebalan jaringan lunak periartikular/sekitar fraktur (soft tissue swelling), fat pad sign, benda asing radioopak, atau bayangan udara subkutis penanda fraktur terbuka.',
      normalScript: 'Jaringan lunak sekitar tulang dan sendi kesan baik, tidak tampak pembengkakan, kalsifikasi patologis, maupun udara subkutis.',
      oralScript: 'Jaringan lunak sekitar kesan baik, tidak tampak soft tissue swelling maupun udara subkutis.',
      abnormalKeywords: ['pembengkakan jaringan lunak (soft tissue swelling)', 'elevated fat pad', 'udara subkutis (fraktur terbuka)', 'benda asing radioopak']
    }
  ],
  abdomen: [
    {
      id: 'core_abd_preperitoneal_fat',
      taxonomyId: 'core_abd_preperitoneal_fat',
      order: 1,
      stepNumber: 1,
      abcdefTag: 'F - Flank / Preperitoneal Fat',
      label: 'Preperitoneal Fat Line Kanan & Kiri',
      title: 'Preperitoneal Fat Line Kanan & Kiri',
      whatToAssess: 'Garis radiolusen tipis lemak ekstraperitoneal di kedua dinding lateral (flank) abdomen kanan dan kiri.',
      normalScript: 'Preperitoneal fat line kanan dan kiri tampak tegas dan simetris.',
      oralScript: 'Preperitoneal fat line kanan dan kiri tampak jelas dan simetris.',
      abnormalKeywords: ['preperitoneal fat line suram / menghilang', 'peritonitis', 'asites']
    },
    {
      id: 'core_abd_psoas_line',
      taxonomyId: 'core_abd_psoas_line',
      order: 2,
      stepNumber: 2,
      abcdefTag: 'S - Soft Tissue / Psoas',
      label: 'Garis Muskulus Psoas (Psoas Line Kanan & Kiri)',
      title: 'Garis Muskulus Psoas (Psoas Line Kanan & Kiri)',
      whatToAssess: 'Batas tepi lateral m. psoas mayor kanan dan kiri yang berjalan miring inferolateral dari vertebra torakal bawah ke pelvis.',
      normalScript: 'Garis psoas kanan dan kiri tampak tegas serta simetris.',
      oralScript: 'Psoas line kanan dan kiri tampak jelas dan simetris [atau tertutup dilatasi udara usus].',
      abnormalKeywords: ['psoas line menghilang / tertutup', 'proses retroperitoneal']
    },
    {
      id: 'core_abd_renal_contour',
      taxonomyId: 'core_abd_renal_contour',
      order: 3,
      stepNumber: 3,
      abcdefTag: 'S - Solid Organ / Renal',
      label: 'Kontur Kedua Ginjal (Renal Outline)',
      title: 'Kontur Kedua Ginjal (Renal Outline)',
      whatToAssess: 'Posisi, ukuran (sekitar 3-3,5 korpus vertebra lumbal), dan batas tepi bayangan kedua ginjal di paravertebral lumbal atas.',
      normalScript: 'Kontur kedua ginjal kanan dan kiri tampak dalam batas normal, tidak membesar.',
      oralScript: 'Kontur kedua ginjal dalam batas normal [atau tertutup bayangan udara usus].',
      abnormalKeywords: ['pembesaran bayangan ginjal', 'hidronefrosis']
    },
    {
      id: 'core_abd_bowel_gas',
      taxonomyId: 'core_abd_bowel_gas',
      order: 4,
      stepNumber: 4,
      abcdefTag: 'A - Air Inside Bowel (3-6-9)',
      label: 'Distribusi Udara Usus & Kaliber Lumen (Aturan 3-6-9)',
      title: 'Distribusi Udara Usus & Kaliber Lumen (Aturan 3-6-9)',
      whatToAssess: 'Distribusi gas gaster, usus halus (< 3 cm), kolon (< 6 cm), sekum (< 9 cm) hingga kavum pelvis/rektum, serta pola lipatan valvulae conniventes (coiled-spring/herringbone) vs haustra.',
      normalScript: 'Distribusi udara usus merata hingga ke kavum pelvis/rektum; tidak tampak dilatasi usus halus maupun kolon serta tidak tampak penebalan dinding usus.',
      oralScript: 'Distribusi udara usus normal sampai ke kavum pelvis/rektum tanpa dilatasi loop usus.',
      abnormalKeywords: ['dilatasi usus halus > 3 cm sentral', 'coiled-spring / herringbone', 'dilatasi kolon > 6 cm', 'udara rektum menghilang']
    },
    {
      id: 'core_abd_air_fluid_level',
      taxonomyId: 'core_abd_air_fluid_level',
      order: 5,
      stepNumber: 5,
      abcdefTag: 'A - Air-Fluid Level',
      label: 'Gambaran Air-Fluid Level (Khusus Posisi Erect / LLD)',
      title: 'Gambaran Air-Fluid Level (Khusus Posisi Erect / LLD)',
      whatToAssess: 'Keberadaan, jumlah, dan susunan batas udara-cairan intraluminer pada posisi tegak atau LLD (step-ladder bertingkat vs memanjang sejajar). Tidak dinilai pada posisi Supine tunggal.',
      normalScript: 'Pada posisi tegak/LLD tidak tampak gambaran air-fluid level patologis.',
      oralScript: 'Tidak tampak gambaran air-fluid level patologis [atau tidak dapat dinilai pada posisi supine tunggal].',
      abnormalKeywords: ['multipel step-ladder air-fluid level', 'string of beads', 'long fluid levels']
    },
    {
      id: 'core_abd_free_air',
      taxonomyId: 'core_abd_free_air',
      order: 6,
      stepNumber: 6,
      abcdefTag: 'A - Extraluminal Free Air',
      label: 'Udara Bebas Ekstraluminer / Subdiafragma (Pneumoperitoneum)',
      title: 'Udara Bebas Ekstraluminer / Subdiafragma (Pneumoperitoneum)',
      whatToAssess: 'Lusensi bulan sabit (crescent sign) di bawah kubah hemidiafragma kanan/kiri pada posisi Erect, udara bebas perihepatik pada LLD, atau Rigler double-wall sign pada Supine.',
      normalScript: 'Tidak tampak gambaran udara bebas ekstraluminer maupun subdiafragma (tidak tampak pneumoperitoneum).',
      oralScript: 'Tidak tampak gambaran udara bebas subdiafragma maupun ekstraluminer.',
      abnormalKeywords: ['crescent sign subdiafragma kanan', 'pneumoperitoneum', 'Rigler sign']
    },
    {
      id: 'core_abd_radiopaque_calc',
      taxonomyId: 'core_abd_radiopaque_calc',
      order: 7,
      stepNumber: 7,
      abcdefTag: 'C - Calcifications / Stones',
      label: 'Bayangan Radioopak / Batu & Kalsifikasi Patologis',
      title: 'Bayangan Radioopak / Batu & Kalsifikasi Patologis',
      whatToAssess: 'Penelusuran bayangan radioopak sepanjang proyeksi ginjal (VL 1-3), jalur ureter (prosesus transversus VL, sakroiliaka, spina iskiadika), kavum pelvis suprasimfisis, dan hipokondrium kanan.',
      normalScript: 'Tidak tampak bayangan radioopak patologis/batu di sepanjang traktus urinarius maupun bilier.',
      oralScript: 'Tidak tampak bayangan batu radioopak sepanjang proyeksi traktus urinarius.',
      abnormalKeywords: ['batu radioopak', 'staghorn calculus', 'nefrolitiasis', 'ureterolitiasis', 'vesikolitiasis']
    },
    {
      id: 'core_abd_bones_soft_tissue',
      taxonomyId: 'core_abd_bones_soft_tissue',
      order: 8,
      stepNumber: 8,
      abcdefTag: 'B - Bones & Soft Tissue',
      label: 'Tulang Vertebra Lumbosakral, Pelvis & Jaringan Lunak',
      title: 'Tulang Vertebra Lumbosakral, Pelvis & Jaringan Lunak',
      whatToAssess: 'Korpus dan pedikel vertebra lumbalis, sakrum, tulang pelvis, sendi panggul, kurva skoliosis antalgik, serta jaringan lunak dinding abdomen.',
      normalScript: 'Tulang-tulang vertebra lumbosakral dan pelvis yang tervisualisasi kesan intak; jaringan lunak dinding abdomen baik.',
      oralScript: 'Tulang vertebra lumbosakral dan pelvis kesan intak, jaringan lunak dinding abdomen baik.',
      abnormalKeywords: ['skoliosis antalgik', 'spondilosis lumbalis', 'fraktur pelvis', 'lesi litik/blastik vertebra']
    }
  ],
  urologi: [
    {
      id: 'core_abd_preperitoneal_fat',
      taxonomyId: 'core_abd_preperitoneal_fat',
      order: 1,
      stepNumber: 1,
      abcdefTag: 'F - Preperitoneal Fat',
      label: 'Preperitoneal Fat Line Kanan & Kiri',
      title: 'Preperitoneal Fat Line Kanan & Kiri',
      whatToAssess: 'Ketegasan garis lemak ekstraperitoneal kanan dan kiri pada flank abdomen.',
      normalScript: 'Preperitoneal fat line kanan dan kiri tampak tegas dan simetris.',
      oralScript: 'Preperitoneal fat line kanan dan kiri tampak jelas dan simetris.',
      abnormalKeywords: ['pengaburan preperitoneal fat line']
    },
    {
      id: 'core_abd_psoas_line',
      taxonomyId: 'core_abd_psoas_line',
      order: 2,
      stepNumber: 2,
      abcdefTag: 'S - Psoas Line',
      label: 'Garis Muskulus Psoas (Psoas Line Kanan & Kiri)',
      title: 'Garis Muskulus Psoas (Psoas Line Kanan & Kiri)',
      whatToAssess: 'Ketegasan batas lateral m. psoas kanan dan kiri (pengaburan unilateral mengarah ke pionefrosis/hidronefrosis besar atau urinoma/abses retroperitoneal).',
      normalScript: 'Garis psoas kanan dan kiri tampak tegas dan simetris.',
      oralScript: 'Psoas line kanan dan kiri tampak tegas dan simetris.',
      abnormalKeywords: ['psoas line suram unilateral', 'abses psoas / pionefrosis']
    },
    {
      id: 'core_abd_renal_contour',
      taxonomyId: 'core_abd_renal_contour',
      order: 3,
      stepNumber: 3,
      abcdefTag: 'R - Renal Outline',
      label: 'Kontur & Ukuran Kedua Ginjal (VTh 12 - VL 3)',
      title: 'Kontur & Ukuran Kedua Ginjal (VTh 12 - VL 3)',
      whatToAssess: 'Posisi, ukuran panjang (normal 3-3,5 korpus vertebra lumbal), dan kontur tepi bayangan ginjal kanan serta kiri.',
      normalScript: 'Kontur dan ukuran kedua bayangan ginjal kanan serta kiri dalam batas normal.',
      oralScript: 'Kontur kedua ginjal tampak dalam batas normal [atau membesar pada sisi hidronefrosis].',
      abnormalKeywords: ['pembesaran bayangan ginjal', 'ginjal mengecil kronik']
    },
    {
      id: 'core_abd_radiopaque_calc',
      taxonomyId: 'core_abd_radiopaque_calc',
      order: 4,
      stepNumber: 4,
      abcdefTag: 'C - Urinary Tract Calculi',
      label: 'Bayangan Radioopak Sepanjang Traktus Urinarius',
      title: 'Bayangan Radioopak Sepanjang Traktus Urinarius',
      whatToAssess: 'Penelusuran cermat proyeksi ginjal (paravertebral VL 1-3), jalur kedua ureter (ujung prosesus transversus VL, sendi sakroiliaka, spina iskiadika), hingga vesika urinaria (suprasimfisis).',
      normalScript: 'Tidak tampak bayangan batu radioopak di sepanjang proyeksi traktus urinarius kanan maupun kiri.',
      oralScript: 'Tidak tampak bayangan radioopak patologis sepanjang proyeksi ginjal, ureter, maupun vesika urinaria.',
      abnormalKeywords: ['staghorn calculus', 'nefrolitiasis', 'ureterolitiasis setinggi VL', 'vesikolitiasis berlapis konsentris', 'flebolit pelvis']
    },
    {
      id: 'core_abd_bowel_gas',
      taxonomyId: 'core_abd_bowel_gas',
      order: 5,
      stepNumber: 5,
      abcdefTag: 'A - Bowel Gas & Prep',
      label: 'Distribusi Udara Usus & Fekal Material',
      title: 'Distribusi Udara Usus & Fekal Material',
      whatToAssess: 'Distribusi udara usus dan sisa fekal material (kolik renal akut dapat memicu refleks ileus paralitik lokal/sentinel loop).',
      normalScript: 'Distribusi udara usus dalam batas normal merata hingga kavum pelvis tanpa dilatasi patologis.',
      oralScript: 'Distribusi udara usus normal tanpa tanda dilatasi patologis.',
      abnormalKeywords: ['ileus paralitik refleks kolik renal', 'skibala / fekal material']
    },
    {
      id: 'core_abd_air_fluid_level',
      taxonomyId: 'core_abd_air_fluid_level',
      order: 6,
      stepNumber: 6,
      abcdefTag: 'A - Air-Fluid Level Note',
      label: 'Catatan Evaluasi Air-Fluid Level pada BNO Supine',
      title: 'Catatan Evaluasi Air-Fluid Level pada BNO Supine',
      whatToAssess: 'Kesadaran teknis bahwa pada BNO 1 posisi AP Supine, air-fluid level tidak dievaluasi.',
      normalScript: 'Air-fluid level tidak dievaluasi pada foto BNO 1 posisi AP Supine.',
      oralScript: 'Air-fluid level tidak dapat dinilai pada posisi supine tunggal.',
      abnormalKeywords: ['keterbatasan supine tunggal']
    },
    {
      id: 'core_abd_free_air',
      taxonomyId: 'core_abd_free_air',
      order: 7,
      stepNumber: 7,
      abcdefTag: 'A - Extraluminal Air',
      label: 'Udara Bebas Ekstraluminer / Emphysematous Sign',
      title: 'Udara Bebas Ekstraluminer / Emphysematous Sign',
      whatToAssess: 'Memastikan tidak ada lusensi udara abnormal di parenkim/sistem pelviokaliks ginjal (pielonefritis emfisematosa) maupun rongga peritoneum.',
      normalScript: 'Tidak tampak bayangan udara bebas ekstraluminer maupun udara patologis di parenkim ginjal.',
      oralScript: 'Tidak tampak gambaran udara patologis ekstraluminer.',
      abnormalKeywords: ['pielonefritis emfisematosa', 'Rigler sign']
    },
    {
      id: 'core_abd_bones_soft_tissue',
      taxonomyId: 'core_abd_bones_soft_tissue',
      order: 8,
      stepNumber: 8,
      abcdefTag: 'B - Bones & Pelvis',
      label: 'Tulang Lumbosakral, Pelvis & Jaringan Lunak',
      title: 'Tulang Lumbosakral, Pelvis & Jaringan Lunak',
      whatToAssess: 'Kelurusan vertebra lumbalis (skoliosis antalgik cekung ke sisi kolik ureter), keutuhan korpus/pedikel/pelvis, dan jaringan lunak.',
      normalScript: 'Tulang vertebra lumbosakral dan pelvis kesan intak; jaringan lunak dinding abdomen baik.',
      oralScript: 'Tulang-tulang vertebra lumbosakral dan pelvis yang tervisualisasi kesan intak.',
      abnormalKeywords: ['skoliosis lumbal antalgik', 'spondilosis lumbalis']
    }
  ]
};

export const CONDITIONAL_PATHOLOGY_RULES = [
  {
    id: 'cond_cavity',
    organCategory: 'toraks',
    isEnrichment: false,
    title: 'Kavitas Paru (TB Paru Aktif vs Abses Paru)',
    ifYouSee: 'Ruang radiolusen bulat/oval yang dikelilingi dinding cincin radioopak di parenkim paru',
    triggerVisual: 'Ruang radiolusen berdinding cincin radioopak di parenkim paru',
    mustReportItems: [
      { id: 'cond_cavity_location', taxonomyId: 'cond_cavity_location', label: 'Lokasi zona/lobus & sisi', detail: 'Apeks/subklavikula khas TB pascaprimer; segmen superior lobus bawah/posterior lobus atas khas abses aspirasi.' },
      { id: 'cond_cavity_count_size', taxonomyId: 'cond_cavity_count_size', label: 'Jumlah & diameter kavitas (cm)', detail: 'Soliter vs multipel beserta taksiran ukuran dalam sentimeter.' },
      { id: 'cond_cavity_wall_thickness', taxonomyId: 'cond_cavity_wall_thickness', label: 'Ketebalan dinding & tepi dalam (inner lining)', detail: 'Rata/halus (TB/abses drainase) vs berbenjol ireguler noduler (curiga karsinoma skuamosa nekrotik).' },
      { id: 'cond_cavity_afl', taxonomyId: 'cond_cavity_afl', label: 'Ada/tidaknya air-fluid level intrakavitas', detail: 'Air-fluid level horizontal tegas di dalam kavitas khas Abses Paru; kavitas TB umumnya kosong tanpa air-fluid level.' },
      { id: 'cond_cavity_surrounding', taxonomyId: 'cond_cavity_surrounding', label: 'Infiltrat fibroeksudatif / konsolidasi perifokal', detail: 'Bercak fibroinfiltrat & nodul satelit pada TB vs konsolidasi pneumonik padat di sekitar abses.' }
    ],
    keyDifferentialsNote: 'Kavitas TB Paru Aktif umumnya di apeks/lapang atas tanpa air-fluid level disertai fibroinfiltrat satelit; Abses Paru menampilkan air-fluid level mendatar tegas di dalam kavitas berdinding tebal.',
    exampleScript: 'Pada lapang atas paru kanan tampak kavitas soliter berdiameter sekitar 3,5 cm berdinding tebal dengan tepi dalam relatif rata, tanpa air-fluid level di dalamnya, dikelilingi bercak fibroinfiltrat.',
    primaryCaseId: 'cxr-03',
    relatedCaseIds: ['cxr-03', 'cxr-07']
  },
  {
    id: 'cond_consolidation',
    organCategory: 'toraks',
    isEnrichment: false,
    title: 'Konsolidasi & Infiltrat Alveolar (Pneumonia Lobaris vs Bronkopneumonia)',
    ifYouSee: 'Perselubungan radioopak homogen satu lobus atau bercak infiltrat patchy di parenkim paru',
    triggerVisual: 'Opasitas alveolar fokal lobaris atau bercak patchy multifokal',
    mustReportItems: [
      { id: 'cond_consolidation_distribution', taxonomyId: 'cond_consolidation_distribution', label: 'Distribusi anatomis & homogenitas', detail: 'Homogen terlokalisir satu lobus (Pneumonia Lobaris) vs bercak patchy inhomogen parakardial/basal bilateral (Bronkopneumonia).' },
      { id: 'cond_consolidation_border', taxonomyId: 'cond_consolidation_border', label: 'Batas lesi terhadap fisura interlobaris', detail: 'Batas tegas dibatasi fisura minor/mayor pada pneumonia lobaris vs batas kabur (fluffy) pada bronkopneumonia.' },
      { id: 'cond_consolidation_air_bronchogram', taxonomyId: 'cond_consolidation_air_bronchogram', label: 'Gambaran Air Bronchogram (+)', detail: 'Percabangan bronkus berisi udara tampak lusen kontras di tengah alveolus yang terisi eksudat.' },
      { id: 'cond_consolidation_no_volume_loss', taxonomyId: 'cond_consolidation_no_volume_loss', label: 'Pertinent negative: trakea & mediastinum tetap di tengah', detail: 'Tidak ada penarikan (menyingkirkan atelektasis) maupun pendorongan (menyingkirkan efusi masif).' }
    ],
    keyDifferentialsNote: 'Konsolidasi pneumonia mempertahankan volume paru (trakea tetap di tengah + air bronchogram positif), berbeda dari atelektasis (menarik trakea) dan efusi pleura (mendorong trakea).',
    exampleScript: 'Pada lapang atas paru kanan tampak konsolidasi homogen berbatas tegas oleh fisura horizontalis disertai gambaran air bronchogram positif, tanpa pergeseran trakea maupun mediastinum.',
    primaryCaseId: 'cxr-05',
    relatedCaseIds: ['cxr-05', 'cxr-06']
  },
  {
    id: 'cond_fibrocalcification',
    organCategory: 'toraks',
    isEnrichment: false,
    title: 'Fibrokalsifikasi & Sekuele TB Paru Lama (Old TB)',
    ifYouSee: 'Garis-garis fibrotik kaku disertai bercak kalsifikasi padat di apeks/pleura dengan tanda penyusutan volume',
    triggerVisual: 'Garis fibrotik kasar, plak kalsifikasi, dan retraksi struktur ke sisi lesi',
    mustReportItems: [
      { id: 'cond_fibro_components', taxonomyId: 'cond_fibro_components', label: 'Garis fibrotik & kalsifikasi padat tanpa kavitas/eksudat aktif', detail: 'Densitas setara tulang/kapur berbatas tajam tanpa infiltrat halus baru.' },
      { id: 'cond_fibro_retraction', taxonomyId: 'cond_fibro_retraction', label: 'Tanda retraksi volume kronik ipsilateral', detail: 'Penarikan trakea ke sisi lesi, elevasi hilus/diafragma (tenting), dan penyempitan sela iga (rib crowding).' },
      { id: 'cond_fibro_pleural_cap', taxonomyId: 'cond_fibro_pleural_cap', label: 'Penebalan / kalsifikasi pleura (schwarte / pleurosis calcarea)', detail: 'Plak kalsifikasi pleura apikal atau lateral akibat empiema/pleuritis TB lama.' }
    ],
    keyDifferentialsNote: 'Sekuele TB lama menarik trakea dan mempersempit sela iga ke sisi ipsilateral tanpa konsolidasi eksudatif aktif maupun kavitas baru.',
    exampleScript: 'Tampak garis-garis fibrotik kasar dan plak kalsifikasi pleura tebal di hemitoraks kanan disertai penarikan trakea ke kanan dan penyempitan sela iga kanan, sesuai sekuele TB lama.',
    primaryCaseId: 'cxr-04',
    relatedCaseIds: ['cxr-04']
  },
  {
    id: 'cond_mass_nodule',
    organCategory: 'toraks',
    isEnrichment: false,
    title: 'Nodul (< 3 cm) & Massa Paru (>= 3 cm)',
    ifYouSee: 'Opasitas bulat, oval, atau lobulated fokal di dalam parenkim paru',
    triggerVisual: 'Opasitas bulat/lobulated soliter atau multipel di parenkim paru',
    mustReportItems: [
      { id: 'cond_mass_size_cutoff', taxonomyId: 'cond_mass_size_cutoff', label: 'Klasifikasi ukuran baku FKUI (< 3 cm Nodul vs >= 3 cm Massa)', detail: 'Diameter >= 3 cm wajib dilaporkan sebagai Massa Paru (kecurigaan tinggi karsinoma paru).' },
      { id: 'cond_mass_margin', taxonomyId: 'cond_mass_margin', label: 'Karakteristik tepi lesi', detail: 'Bulat licin tegas vs lobulated/berspikula (corona radiata khas keganasan primer).' },
      { id: 'cond_mass_invasion', taxonomyId: 'cond_mass_invasion', label: 'Skrining tanda invasi sekunder', detail: 'Cek penebalan KGB hilus/mediastinum, destruksi tulang iga/vertebra sekitar, elevasi diafragma, dan efusi pleura.' }
    ],
    keyDifferentialsNote: 'Batas potong ukuran FKUI adalah 3 cm: di bawah 3 cm disebut nodul, sedangkan 3 cm atau lebih disebut massa paru yang sangat mengarah ke keganasan bronkogenik.',
    exampleScript: 'Pada zona tengah-bawah perifer paru kanan tampak opasitas massa berdiameter sekitar 6 cm (> 3 cm) berbentuk lobulated disertai penebalan hilus kanan, tulang iga sekitar masih intak.',
    primaryCaseId: 'cxr-08',
    relatedCaseIds: ['cxr-08']
  },
  {
    id: 'cond_miliary_interstitial',
    organCategory: 'toraks',
    isEnrichment: false,
    title: 'Pola Mikronoduler Difus (TB Milier vs Vaskuler Ortograd)',
    ifYouSee: 'Bintik-bintik kecil halus tersebar merata di seluruh lapang kedua paru',
    triggerVisual: 'Bercak titik halus 1-3 mm simetris dari apeks hingga basal bilateral',
    mustReportItems: [
      { id: 'cond_miliary_pattern', taxonomyId: 'cond_miliary_pattern', label: 'Morfologi mikronodul diskret seragam 1-3 mm (millet-seed)', detail: 'Ukuran seragam di jaringan interstisial kedua paru.' },
      { id: 'cond_miliary_distribution', taxonomyId: 'cond_miliary_distribution', label: 'Distribusi difus simetris apeks-tengah-basal bilateral', detail: 'Mencapai hingga 1/3 lateral perifer dan kedua apeks paru.' },
      { id: 'cond_miliary_vs_orthograde_vessel', taxonomyId: 'cond_miliary_vs_orthograde_vessel', label: 'Pembedaan dari vaskuler ortograd (end-on vessel)', detail: 'Vaskuler ortograd sangat putih tajam hanya di perihiler dekat cabang pembuluh darah; nodul milier lebih samar dan tersebar sampai ke tepi perifer.' }
    ],
    keyDifferentialsNote: 'Catatan dosen FKUI (FKUI-REF-3): Jangan keliru mengira potongan melintang pembuluh darah perihiler (vaskuler ortograd) sebagai nodul, dan jangan melewatkan titik halus milier di luar jalur pembuluh darah pada pasien HIV/TB.',
    exampleScript: 'Pada seluruh zona apeks, tengah, hingga basal kedua paru tampak bercak mikronoduler diskret ukuran seragam 1-3 mm tersebar difus simetris hingga perifer, mengarah ke TB Milier.',
    primaryCaseId: 'multi-16',
    relatedCaseIds: ['multi-16']
  },
  {
    id: 'cond_pleural_effusion',
    organCategory: 'toraks',
    isEnrichment: false,
    title: 'Efusi Pleura (Tegak Meniscus vs AP Supine Kritis)',
    ifYouSee: 'Perselubungan radioopak homogen di basal atau seluruh hemitoraks yang menutupi sudut kostofrenikus dan diafragma',
    triggerVisual: 'Sudut kostofrenikus tumpul dan perselubungan homogen hemitoraks bawah/masif',
    mustReportItems: [
      { id: 'cond_effusion_opacity_angle', taxonomyId: 'cond_effusion_opacity_angle', label: 'Perselubungan homogen menumpulkan sinus kostofrenikus & diafragma', detail: 'Silhouette sign positif menghilangkan kontur diafragma dan batas jantung sisi lesi.' },
      { id: 'cond_effusion_upper_border', taxonomyId: 'cond_effusion_upper_border', label: 'Meniscus Sign (garis cekung Ellis-Damoiseau) pada posisi tegak', detail: 'Batas atas cairan melengkung cekung naik ke dinding lateral; pada posisi AP supine cairan merata ke posterior tanpa meniscus tajam.' },
      { id: 'cond_effusion_mass_effect', taxonomyId: 'cond_effusion_mass_effect', label: 'Pendorongan trakea, jantung & mediastinum ke KONTRALATERAL', detail: 'Efek desak ruang mendorong struktur garis tengah menjauhi sisi efusi masif.' },
      { id: 'cond_effusion_supine_obscured_heart', taxonomyId: 'cond_effusion_supine_obscured_heart', label: 'Keterbatasan evaluasi ukuran jantung/CTR bila batas jantung tertutup', detail: 'Wajib laporkan ukuran jantung tidak dapat dievaluasi karena batasnya tertutup perselubungan (+ magnifikasi bila AP).' }
    ],
    keyDifferentialsNote: 'Efusi pleura masif MENDORONG trakea dan jantung ke sisi kontralateral; bila hemitoraks putih namun trakea TERTARIK ke sisi yang sama, diagnosisnya adalah atelektasis masif.',
    exampleScript: 'Tampak perselubungan radioopak homogen masif di hemitoraks kiri dengan meniscus sign yang menumpulkan sinus kostofrenikus kiri, menutupi batas kiri jantung, serta mendorong trakea dan jantung ke kanan.',
    primaryCaseId: 'cxr-10',
    relatedCaseIds: ['cxr-10']
  },
  {
    id: 'cond_hydropneumothorax',
    organCategory: 'toraks',
    isEnrichment: false,
    title: 'Hidropneumotoraks (Udara + Cairan di Kavum Pleura)',
    ifYouSee: 'Perselubungan cairan di basal hemitoraks dengan batas atas berupa garis mendatar lurus disertai area hitam avaskular di atasnya',
    triggerVisual: 'Garis air-fluid level horizontal lurus tegas di kavum pleura + visceral pleural line di superior',
    mustReportItems: [
      { id: 'cond_effusion_upper_border', taxonomyId: 'cond_effusion_upper_border', label: 'Batas udara-cairan HORIZONTAL LURUS TEGAS tanpa meniscus sign', detail: 'Kehadiran udara bebas intrapleura menghilangkan gaya kapiler cekung meniscus sehingga permukaan cairan rata sejajar gravitasi.' },
      { id: 'cond_pneumothorax_pleural_line', taxonomyId: 'cond_pneumothorax_pleural_line', label: 'Area hiperlusen avaskular superior & garis pleura viseralis', detail: 'Tampak tepi paru yang kolaps di medial dari ruang udara pleura.' },
      { id: 'cond_effusion_mass_effect', taxonomyId: 'cond_effusion_mass_effect', label: 'Evaluasi pergeseran trakea dan mediastinum ke kontralateral', detail: 'Menilai efek desak ruang gabungan udara dan cairan.' }
    ],
    keyDifferentialsNote: 'Jebakan klasik OSCE: jangan menyebut meniscus sign apabila batas atas cairan tampak mendatar lurus sejajar lantai dengan ruang hiperlusen avaskular di atasnya.',
    exampleScript: 'Pada hemitoraks kanan tampak area hiperlusen avaskular dengan visceral pleural line di superior dan perselubungan homogen di basal dengan batas udara-cairan horizontal lurus tegas tanpa meniscus sign, sesuai Hidropneumotoraks Dextra.',
    primaryCaseId: 'multi-15',
    relatedCaseIds: ['multi-15']
  },
  {
    id: 'cond_atelectasis',
    organCategory: 'toraks',
    isEnrichment: false,
    title: 'Atelektasis / Kolaps Paru',
    ifYouSee: 'Perselubungan radioopak homogen lobaris atau hemitoraks yang menarik struktur sekitarnya ke arah lesi',
    triggerVisual: 'Opasitas homogen disertai penarikan trakea, jantung, hilus, dan penyempitan sela iga',
    mustReportItems: [
      { id: 'cond_atelectasis_trachea_pull', taxonomyId: 'cond_atelectasis_trachea_pull', label: 'Penarikan trakea, jantung & mediastinum ke arah IPSILATERAL', detail: 'Tanda langsung kehilangan volume paru (volume loss) menuju sisi yang opak.' },
      { id: 'cond_atelectasis_rib_crowding', taxonomyId: 'cond_atelectasis_rib_crowding', label: 'Penyempitan sela iga (rib crowding) & elevasi hemidiafragma ipsilateral', detail: 'Dinding dada dan diafragma tertarik mengisi ruang paru yang kolaps.' },
      { id: 'cond_atelectasis_hyperinflation', taxonomyId: 'cond_atelectasis_hyperinflation', label: 'Hiperinflasi kompensatoar paru kontralateral & cek posisi ETT', detail: 'Pada pasien intubasi ICU, cek apakah ujung ETT masuk terlalu dalam ke bronkus utama kanan.' }
    ],
    keyDifferentialsNote: 'Kontras mutlak Hemitoraks Putih: Atelektasis MENARIK trakea & jantung ke sisi lesi (ipsilateral) + sela iga menyempit; Efusi Masif MENDORONG trakea & jantung menjauhi lesi (kontralateral) + sela iga melebar.',
    exampleScript: 'Tampak perselubungan radioopak homogen di seluruh hemitoraks kiri disertai penarikan trakea, pipa ETT, dan siluet jantung jauh ke arah kiri (ipsilateral) serta penyempitan sela iga kiri, sesuai Atelektasis Masif Paru Kiri.',
    primaryCaseId: 'cxr-09',
    relatedCaseIds: ['cxr-09']
  },
  {
    id: 'cond_pneumothorax',
    organCategory: 'toraks',
    isEnrichment: false,
    title: 'Pneumotoraks Simpleks vs Tension Pneumothorax [Gawat Darurat]',
    ifYouSee: 'Area sangat hitam (hiperlusen) di perifer hemitoraks tanpa corakan pembuluh darah paru',
    triggerVisual: 'Area hiperlusen avaskular perifer dibatasi garis putih tipis visceral pleural line',
    mustReportItems: [
      { id: 'cond_pneumothorax_avascular_lucency', taxonomyId: 'cond_pneumothorax_avascular_lucency', label: 'Area hiperlusen avaskular perifer & garis pleura viseralis tegas', detail: 'Membedakan pneumotoraks sejati dari lipatan kulit (skin fold) atau bula.' },
      { id: 'cond_pneumothorax_tension_shift', taxonomyId: 'cond_pneumothorax_tension_shift', label: 'Skrining tanda Tension #1: pendorongan trakea & jantung kontralateral', detail: 'Wajib disebut negatif pada pneumotoraks simpleks, dan wajib disebut positif kritis pada tension pneumothorax!' },
      { id: 'cond_pneumothorax_tension_diaphragm_ribs', taxonomyId: 'cond_pneumothorax_tension_diaphragm_ribs', label: 'Skrining tanda Tension #2: depresi/pendataran hemidiafragma & pelebaran sela iga', detail: 'Tekanan positif intrapleura menekan diafragma ke kaudal dan menghambat venous return.' },
      { id: 'cond_pneumothorax_subcut_emphysema', taxonomyId: 'cond_pneumothorax_subcut_emphysema', label: 'Cek fraktur iga, emfisema subkutis, & tindakan dekompresi jarum bila Tension', detail: 'Tension pneumothorax wajib disertai rekomendasi needle decompression segera sebelum WSD.' }
    ],
    keyDifferentialsNote: 'Pneumotoraks Simpleks memiliki trakea di tengah dan diafragma normal; Tension Pneumothorax mendorong trakea/jantung jauh ke kontralateral + menekan diafragma ke bawah dan mengancam nyawa.',
    exampleScript: 'Tampak area hiperlusen avaskular luas di hemitoraks kiri dengan kolaps paru kiri total ke arah hilus, pendorongan tegas trakea dan jantung ke kanan, serta depresi hemidiafragma kiri, sesuai Tension Pneumothorax Sinistra yang memerlukan dekompresi jarum segera.',
    primaryCaseId: 'cxr-12',
    relatedCaseIds: ['cxr-11', 'cxr-12']
  },
  {
    id: 'cond_cardiomegaly_edema',
    organCategory: 'toraks',
    isEnrichment: false,
    title: 'Kardiomegali & Edema Paru Akut Kardiogenik',
    ifYouSee: 'Siluet jantung melebar (CTR > 50% pada PA erect) dengan atau tanpa kabut perihiler bat-wing',
    triggerVisual: 'CTR > 50% pada foto PA erect, apeks bergeser, sefalisasi vaskular, atau bat-wing perihiler',
    mustReportItems: [
      { id: 'cond_cardio_ctr_value', taxonomyId: 'cond_cardio_ctr_value', label: 'Verifikasi proyeksi PA erect & sebutkan persentase CTR > 50%', detail: 'Jika proyeksi AP, sertakan catatan magnifikasi sebelum menilai ukuran jantung.' },
      { id: 'cond_cardio_apex_lvh_rvh', taxonomyId: 'cond_cardio_apex_lvh_rvh', label: 'Konfigurasi ruang jantung (apeks tertanam LVH vs terangkat RVH, pinggang jantung LAE) & aorta', detail: 'LVH + elongatio/kalsifikasi aorta sangat khas untuk Penyakit Jantung Hipertensi (HHD).' },
      { id: 'cond_edema_vascular_interstitial', taxonomyId: 'cond_edema_vascular_interstitial', label: 'Tanda bendungan vaskular & interstisial (Sefalisasi & Garis Kerley B)', detail: 'Pelebaran vaskular lobus atas dan garis horizontal pendek 1-2 cm tegak lurus pleura di basal perifer.' },
      { id: 'cond_edema_alveolar', taxonomyId: 'cond_edema_alveolar', label: 'Tanda edema alveolar akut (Bat-wing / Butterfly perihiler bilateral & efusi minimal)', detail: 'Opasitas perihiler simetris bilateral pada gagal jantung kiri akut.' }
    ],
    keyDifferentialsNote: 'Setiap melihat kardiomegali, wajib laporkan apakah paru masih bersih (kompensata, mis. HHD) atau sudah terdapat tanda bendungan gagal jantung kiri (sefalisasi, garis Kerley B, bat-wing edema paru).',
    exampleScript: 'Jantung membesar dengan CTR 65,7% dan apeks tertanam ke inferolateral kiri (konfigurasi LVH) disertai elongasi dan kalsifikasi arkus aorta, sementara parenkim paru belum tampak tanda edema paru.',
    primaryCaseId: 'cxr-13',
    relatedCaseIds: ['cxr-13', 'cxr-14', 'cxr-02']
  },
  {
    id: 'cond_pneumoperitoneum',
    organCategory: 'abdomen',
    isEnrichment: true,
    title: 'Pneumoperitoneum (Perforasi Organ Berongga) [Pengayaan]',
    ifYouSee: 'Bayangan radiolusen berbentuk bulan sabit tepat di bawah lengkung kubah hemidiafragma',
    triggerVisual: 'Crescent sign udara bebas di antara kubah hemidiafragma kanan dan permukaan atas hepar',
    mustReportItems: [
      { id: 'cond_pneumoperitoneum_sign_location', taxonomyId: 'cond_pneumoperitoneum_sign_location', label: 'Crescent sign lusensi bulan sabit subdiafragma kanan/kiri pada posisi Erect', detail: 'Paling spesifik di bawah hemidiafragma kanan di atas bayangan hepar.' },
      { id: 'cond_pneumoperitoneum_peritonitis_ileus', taxonomyId: 'cond_pneumoperitoneum_peritonitis_ileus', label: 'Evaluasi pengaburan preperitoneal fat line & ileus paralitik sekunder', detail: 'Menilai tanda peritonitis akibat kebocoran isi saluran cerna.' },
      { id: 'cond_pneumoperitoneum_urgency', taxonomyId: 'cond_pneumoperitoneum_urgency', label: 'Nyatakan kegawatdaruratan bedah akut (suspek perforasi viskus berongga)', detail: 'Bedakan dari udara fundus gaster normal di kiri dan Chilaiditi sign (interposisi kolon berhaustra).' }
    ],
    keyDifferentialsNote: 'Udara bulat di bawah hemidiafragma kiri pada orang sehat adalah gastric bubble lambung; sedangkan lusensi bulan sabit tipis tepat di bawah hemidiafragma kanan di atas hepar adalah Pneumoperitoneum patognomonik.',
    exampleScript: 'Pada area subdiafragma kanan posisi tegak tampak bayangan radiolusen berbentuk bulan sabit (crescent sign) di antara hemidiafragma kanan dan hepar, sesuai Pneumoperitoneum ec. suspek perforasi organ berongga.',
    primaryCaseId: 'multi-17',
    relatedCaseIds: ['multi-17']
  },
  {
    id: 'cond_ileus',
    organCategory: 'abdomen',
    isEnrichment: true,
    title: 'Ileus Obstruktif vs Ileus Paralitik [Pengayaan]',
    ifYouSee: 'Pelebaran lengkung-lengkung usus disertai air-fluid level pada foto abdomen akut',
    triggerVisual: 'Dilatasi usus halus sentral > 3 cm (coiled-spring/herringbone) dan step-ladder air-fluid level',
    mustReportItems: [
      { id: 'cond_ileus_caliber_segment', taxonomyId: 'cond_ileus_caliber_segment', label: 'Segmen usus & kaliber aturan 3-6-9 + corakan mukosa', detail: 'Usus halus sentral > 3 cm (valvulae conniventes menyeberang penuh: coiled-spring/herringbone) vs kolon perifer > 6 cm (haustra).' },
      { id: 'cond_ileus_afl_pattern', taxonomyId: 'cond_ileus_afl_pattern', label: 'Pola air-fluid level pada posisi Erect / LLD', detail: 'Pendek bertingkat (step-ladder) pada ileus obstruktif mekanik vs panjang sejajar pada ileus paralitik.' },
      { id: 'cond_ileus_distal_rectal_gas', taxonomyId: 'cond_ileus_distal_rectal_gas', label: 'Ada/tidaknya udara di kolon distal dan kavum pelvis/rektum', detail: 'Udara rektum menghilang pada ileus obstruktif komplit; tetap ada pada ileus paralitik.' },
      { id: 'cond_ileus_wall_perforation', taxonomyId: 'cond_ileus_wall_perforation', label: 'Eksklusi tanda perforasi (pneumoperitoneum negatif)', detail: 'Memastikan belum terjadi komplikasi perforasi strangulata.' }
    ],
    keyDifferentialsNote: 'Ileus Obstruktif Letak Tinggi ditandai dilatasi usus halus sentral (> 3 cm, coiled-spring/herringbone), step-ladder air-fluid level, dan menghilangnya udara di kavum pelvis/rektum.',
    exampleScript: 'Tampak dilatasi multipel lengkung usus halus sentral (> 3 cm) dengan herringbone appearance, multipel step-ladder air-fluid level pada posisi tegak, serta tidak tampak udara di kavum pelvis/rektum, sesuai Ileus Obstruktif Letak Tinggi.',
    primaryCaseId: 'multi-18',
    relatedCaseIds: ['multi-18']
  },
  {
    id: 'cond_urolithiasis',
    organCategory: 'urologi',
    isEnrichment: true,
    title: 'Urolitiasis Radioopak pada Foto BNO [Pengayaan]',
    ifYouSee: 'Bayangan radioopak padat di proyeksi paravertebral lumbal, jalur ureter, atau suprasimfisis',
    triggerVisual: 'Batu radioopak pencetak sistem pelviokaliks (staghorn) atau bulat/oval sepanjang traktus urinarius',
    mustReportItems: [
      { id: 'cond_stone_count_side', taxonomyId: 'cond_stone_count_side', label: 'Jumlah (tunggal/multipel) dan sisi anatomis (dextra/sinistra/mediana)', detail: 'Cocokkan ketat dengan marker R/L.' },
      { id: 'cond_stone_vertebral_level', taxonomyId: 'cond_stone_vertebral_level', label: 'Tinggi proyeksi terhadap penanda vertebra lumbalis/pelvis', detail: 'Ginjal paravertebral VL 1-3; ureter sepanjang prosesus transversus VL / sakroiliaka / spina iskiadika; buli di suprasimfisis.' },
      { id: 'cond_stone_size_shape', taxonomyId: 'cond_stone_size_shape', label: 'Ukuran & bentuk morfologi (mis. Staghorn calculus pencetak kaliks)', detail: 'Batu staghorn mencetak pelvis renalis dan kaliks mayor-minor.' },
      { id: 'cond_stone_renal_psoas', taxonomyId: 'cond_stone_renal_psoas', label: 'Evaluasi kontur bayangan ginjal, psoas line & skoliosis antalgik', detail: 'Menilai pembesaran bayangan ginjal akibat hidronefrosis sekunder.' }
    ],
    keyDifferentialsNote: 'Wajib sebutkan tinggi korpus vertebra lokasi batu (mis. paravertebral kiri setinggi VL 1-3) dan bedakan batu ureter distal dari flebolit vena pelvis.',
    exampleScript: 'Tampak bayangan radioopak besar bercabang menyerupai tanduk rusa (staghorn calculus) pada proyeksi ginjal kiri paravertebral setinggi korpus VL 1 sampai VL 3 disertai batu radioopak multipel pada kaliks ginjal kanan.',
    primaryCaseId: 'multi-19',
    relatedCaseIds: ['multi-19']
  },
  {
    id: 'cond_fracture',
    organCategory: 'muskuloskeletal',
    isEnrichment: false,
    title: 'Fraktur Tulang Panjang, Klavikula, Anak (Greenstick) & Dislokasi Sendi',
    ifYouSee: 'Diskontinuitas garis korteks tulang, pelengkungan korteks anak, atau hilangnya kontak permukaan sendi',
    triggerVisual: 'Garis fraktur korteks, angulasi/displacement fragmen, atau kaput tulang keluar dari mangkuk sendi',
    mustReportItems: [
      { id: 'cond_fx_bone_side', taxonomyId: 'cond_fx_bone_side', label: 'Nama tulang/sendi yang terkena + sisi (dextra/sinistra) + segmen anatomis', detail: 'Sebut 1/3 proksimal, 1/3 tengah (mid-shaft), 1/3 distal, metafisis, atau artikulasio.' },
      { id: 'cond_fx_completeness', taxonomyId: 'cond_fx_completeness', label: 'Keutuhan korteks (Komplit vs Inkomplit Greenstick/Torus) & arah garis fraktur', detail: 'Transversal, oblik, spiral, kominutif (>= 3 fragmen), atau avulsi; cek lempeng epifisis pada anak.' },
      { id: 'cond_fx_displacement_angulation', taxonomyId: 'cond_fx_displacement_angulation', label: 'Kedudukan fragmen DISTAL terhadap fragmen PROKSIMAL (angulasi, displacement, overriding)', detail: 'Konvensi mutlak ortopedi: Colles = angulasi fragmen distal ke DORSAL (dinner-fork); Smith = ke VOLAR.' },
      { id: 'cond_fx_adjacent_joints_ulna', taxonomyId: 'cond_fx_adjacent_joints_ulna', label: 'Evaluasi keterlibatan celah sendi (ekstra/intraartikular), tulang pasangan & 2 sendi', detail: 'Cek prosesus stiloideus ulna & DRUJ pada Colles; cek apeks paru pada fraktur klavikula; cek kaput humeri-glenoid pada dislokasi bahu.' },
      { id: 'cond_fx_soft_tissue', taxonomyId: 'cond_fx_soft_tissue', label: 'Pembengkakan jaringan lunak (soft tissue swelling) & eksklusi udara subkutis', detail: 'Udara bebas di jaringan lunak menandakan kecurigaan fraktur terbuka.' }
    ],
    keyDifferentialsNote: 'Ingat pesan penguji FKUI: jika tulang normal ucapkan tegas "tulang kesan intak"; jika ada fraktur/dislokasi, laporkan lengkap nama tulang + sisi + segmen + jenis komplit/inkomplit + arah garis + arah pergeseran fragmen distal.',
    exampleScript: 'Tampak fraktur komplit garis transversal ekstraartikular pada metafisis 1/3 distal os radius sinistra dengan displacement dan angulasi fragmen distal ke arah dorsal (Fraktur Colles sinistra) disertai fraktur avulsi prosesus stiloideus ulna dan soft tissue swelling.',
    primaryCaseId: 'multi-20',
    relatedCaseIds: ['multi-20', 'multi-21', 'multi-23', 'multi-24', 'multi-25', 'multi-26']
  },
  {
    id: 'cond_osteoarthritis',
    organCategory: 'muskuloskeletal',
    isEnrichment: false,
    title: 'Osteoartritis Sendi / OA Genu (Empat Tanda Kardinal LOSS)',
    ifYouSee: 'Penyempitan celah sendi lutut tidak simetris disertai taji tulang pada pasien dewasa/lansia',
    triggerVisual: 'Penyempitan celah sendi kompartemen medial, osteofit marginal, dan sklerosis subkondral',
    mustReportItems: [
      { id: 'cond_oa_joint_narrowing', taxonomyId: 'cond_oa_joint_narrowing', label: 'L - Loss of joint space (penyempitan celah sendi ASIMETRIS, terutama medial)', detail: 'Berbeda dari artritis reumatoid yang menyempit simetris disertai osteopenia dan erosi.' },
      { id: 'cond_oa_osteophytes', taxonomyId: 'cond_oa_osteophytes', label: 'O - Osteophytes (osteofit marginal & peruncingan eminentia interkondilaris)', detail: 'Taji tulang reaktif di tepi kondilus femur, plateau tibia, dan patela.' },
      { id: 'cond_oa_sclerosis', taxonomyId: 'cond_oa_sclerosis', label: 'S - Subchondral sclerosis & S - Subchondral cysts (geode)', detail: 'Peningkatan densitas putih tulang tepat di bawah kartilago sendi yang menipis.' },
      { id: 'cond_oa_alignment_kl', taxonomyId: 'cond_oa_alignment_kl', label: 'Alignment aksis (genu varum) & klasifikasi Kellgren-Lawrence (Grade I-IV)', detail: 'Tulang pembentuk sendi tetap intak tanpa garis fraktur akut.' }
    ],
    keyDifferentialsNote: 'Empat tanda kardinal radiologis OA adalah LOSS: Loss of joint space (asimetris), Osteophytes (+ spiking eminentia), Subchondral sclerosis, dan Subchondral cysts, lalu simpulkan derajat Kellgren-Lawrence.',
    exampleScript: 'Tampak penyempitan celah sendi femorotibial asimetris yang berat pada kompartemen medial disertai osteofit marginal, peruncingan eminentia interkondilaris, sklerosis subkondral, dan alignment genu varum, sesuai Osteoartritis Genu Sinistra Kellgren-Lawrence Grade III-IV.',
    primaryCaseId: 'multi-22',
    relatedCaseIds: ['multi-22', 'multi-26']
  }
];

export const PA_VS_AP_TABLE = [
  {
    id: 'pa_ap_position',
    parameter: 'Posisi Klinis Pasien',
    paErect: 'Pasien kooperatif berdiri tegak (erect) menghadap detektor, tangan bertolak pinggang dan bahu diputar ke depan.',
    apSupine: 'Pasien sakit berat, sesak napas berat, syok, atau di ICU sehingga tidak mampu berdiri (berbaring telentang / supine atau setengah duduk).',
    pa: 'Berdiri tegak (erect) menghadap kaset, bahu diputar ke depan.',
    ap: 'Telentang (supine) atau semi-erect di tempat tidur IGD/ICU.',
    clinicalImplication: 'Adanya kabel monitor EKG, pipa ETT/NTT, atau CVC sering menjadi petunjuk foto diambil secara AP portable.'
  },
  {
    id: 'pa_ap_scapula',
    parameter: 'Bayangan Skapula',
    paErect: 'Terlempar keluar ke arah lateral sehingga TIDAK menutupi lapangan paru.',
    apSupine: 'Menutupi (overlap) lapangan paru bagian superolateral kanan dan kiri.',
    pa: 'Di luar lapangan paru (tidak overlap).',
    ap: 'Overlap menutupi lapangan paru.',
    clinicalImplication: 'Penanda anatomis nomor satu yang langsung dilihat penguji FKUI untuk membedakan PA vs AP.'
  },
  {
    id: 'pa_ap_clavicle',
    parameter: 'Posisi & Bentuk Klavikula',
    paErect: 'Mendatar miring ke arah mediodistal menyilang lapangan atas paru setinggi korpus VTh 3-4.',
    apSupine: 'Tampak lebih horizontal atau membentuk huruf V dan terproyeksi tinggi mendekati apeks paru.',
    pa: 'Miring mendatar setinggi VTh 3-4.',
    ap: 'Berbentuk huruf V / horizontal tinggi di apeks.',
    clinicalImplication: 'Membantu membedakan proyeksi AP/lordotik dari PA standar.'
  },
  {
    id: 'pa_ap_heart_ctr',
    parameter: 'Ukuran Jantung & Validitas CTR',
    paErect: 'Jantung di anterior dekat dengan detektor (jarak tabung ~180 cm) sehingga ukuran sesuai anatomis dan perhitungan CTR VALID (normal dewasa <= 50%).',
    apSupine: 'Jantung jauh dari kaset di punggung dan jarak tabung dekat sehingga bayangan jantung mengalami MAGNIFIKASI; perhitungan CTR TIDAK VALID.',
    pa: 'Ukuran akurat; CTR <= 50% valid.',
    ap: 'Termagnifikasi (membesar semu); CTR TIDAK valid.',
    clinicalImplication: 'Aturan emas FKUI: dilarang menegakkan diagnosis kardiomegali semata dari CTR > 50% pada foto proyeksi AP.'
  },
  {
    id: 'pa_ap_diaphragm',
    parameter: 'Letak Diafragma & Lapang Bawah Paru',
    paErect: 'Kubah diafragma letak normal rendah (setinggi VTh 8-10 / iga posterior 9-10); sudut kostofrenikus dan basal paru tampak bersih jelas.',
    apSupine: 'Diafragma terdorong lebih tinggi ke kranial oleh organ abdomen saat berbaring; lapang bawah paru tampak lebih putih/padat.',
    pa: 'Letak rendah optimal (iga posterior 9-10), basal bersih.',
    ap: 'Letak tinggi (< 8 iga posterior), basal tampak lebih putih.',
    clinicalImplication: 'Efusi pleura pada posisi AP supine menyebar merata ke posterior (veiling opacity) tanpa membentuk meniscus sign tajam.'
  },
  {
    id: 'pa_ap_ribs',
    parameter: 'Visibilitas Costae (Tulang Iga)',
    paErect: 'Costae bagian belakang (iga posterior) tampak lebih tajam dan dominan.',
    apSupine: 'Costae bagian depan (iga anterior) tampak relatif lebih jelas.',
    pa: 'Costae posterior lebih jelas.',
    ap: 'Costae anterior lebih jelas.',
    clinicalImplication: 'Gunakan iga posterior (horizontal dekat vertebra) dan iga anterior (miring ke inferomedial) untuk menghitung derajat inspirasi.'
  },
  {
    id: 'pa_ap_vessels_gastric',
    parameter: 'Corakan Bronkovaskular & Udara Gaster',
    paErect: 'Kaliber vaskular basal > apeks karena gravitasi berdiri; sering tampak udara fundus gaster (gastric bubble) dengan air-fluid level di bawah diafragma kiri.',
    apSupine: 'Corakan bronkovaskular tampak lebih ramai/meningkat ke kranial akibat redistribusi posisi berbaring; batas udara-cairan gaster jarang tampak tegas.',
    pa: 'Normal (basal > apeks), gastric bubble jelas.',
    ap: 'Tampak lebih ramai/redistribusi ke atas.',
    clinicalImplication: 'Jangan terburu-buru mendiagnosis sefalisasi gagal jantung pada foto AP supine murni tanpa tanda klinis dan edema interstisial/alveolar.'
  }
];

export const FIVE_DENSITIES = [
  {
    order: 1,
    id: 'density_air',
    name: 'Udara (Air / Gas)',
    label: '1. Udara (Paling Radiolusen)',
    radiographicTerm: 'Radiolusen (Hitam Pekat)',
    appearance: 'Hitam pekat karena hampir seluruh berkas sinar-X menembus tanpa diserap hingga menghitamkan detektor/film.',
    grayHex: '#090D12',
    examples: 'Parenkim paru normal berisi udara, lumen trakea dan bronkus utama, gastric bubble lambung, udara lumen usus.',
    clinicalExamples: 'Patologis: Pneumotoraks (udara bebas avaskular di pleura), Pneumoperitoneum (crescent sign subdiafragma), Emfisema subkutis, Kavitas kosong.',
    fkuiNote: 'Urutan ke-1 paling radiolusen pada catatan kelas KKD Radiologi FKUI.'
  },
  {
    order: 2,
    id: 'density_fat',
    name: 'Lemak (Fat)',
    label: '2. Lemak (Abu-abu Gelap)',
    radiographicTerm: 'Radiolusen Menengah (Abu-abu Gelap)',
    appearance: 'Abu-abu gelap (sedikit lebih terang dari udara, namun lebih gelap dibanding otot dan cairan).',
    grayHex: '#2C3540',
    examples: 'Lapisan lemak subkutis dinding dada dan aksila, bantalan lemak perirenal (memperjelas kontur ginjal), preperitoneal fat line abdomen.',
    clinicalExamples: 'Patologis: Menghilangnya preperitoneal fat line pada peritonitis/apendisitis, atau terangkatnya bantalan lemak siku (elevated fat pad sign) pada fraktur okulta.',
    fkuiNote: 'Kontras alami lemak memungkinkan batas otot psoas dan kontur ginjal terlihat pada foto BNO.'
  },
  {
    order: 3,
    id: 'density_fluid',
    name: 'Cairan (Fluid / Water)',
    label: '3. Cairan (Radioopak Abu-abu Putih)',
    radiographicTerm: 'Radioopak Menengah (Putih Abu-abu)',
    appearance: 'Putih keabu-abuan homogen karena menyerap sinar-X lebih banyak daripada lemak dan udara.',
    grayHex: '#8E9AA8',
    examples: 'Darah di dalam ruang jantung dan pembuluh darah besar (aorta, arteri/vena pulmonalis), isi cairan di lambung/kandung kemih.',
    clinicalExamples: 'Patologis: Efusi pleura, hemotoraks, eksudat intra-alveolar pada konsolidasi pneumonia atau edema paru, cairan intraluminer ileus.',
    fkuiNote: 'Cairan memiliki densitas sinar-X yang setara dengan jaringan lunak sehingga memunculkan Silhouette Sign bila bersinggungan.'
  },
  {
    order: 4,
    id: 'density_soft_tissue',
    name: 'Jaringan Lunak (Soft Tissue / Organ Padat)',
    label: '4. Jaringan Lunak (Setara Cairan)',
    radiographicTerm: 'Radioopak Menengah (Setara Cairan)',
    appearance: 'Putih keabu-abuan setara densitas cairan; batas antara cairan dan organ padat hilang bila bersentuhan langsung.',
    grayHex: '#9BA7B4',
    examples: 'Otot jantung (miokardium), kubah otot diafragma, parenkim hepar, muskulus psoas, otot dinding dada, bayangan mammae.',
    clinicalExamples: 'Patologis: Massa/nodul tumor paru padat, konsolidasi atelektasis, pembengkakan jaringan lunak (soft tissue swelling) sekitar fraktur.',
    fkuiNote: 'Dasar fisika Silhouette Sign: efusi basal kiri menghapus batas kiri jantung dan diafragma kiri karena densitasnya identik.'
  },
  {
    order: 5,
    id: 'density_bone_metal',
    name: 'Tulang / Kalsium (& Logam Paling Putih)',
    label: '5. Tulang / Kalsium & Logam (Paling Radioopak)',
    radiographicTerm: 'Sangat Radioopak (Putih Terang)',
    appearance: 'Putih terang tegas pada korteks tulang/kalsifikasi karena nomor atom kalsium tinggi; logam/kontras tampak putih cemerlang paling padat.',
    grayHex: '#EEF3F8',
    examples: 'Klavikula, skapula, costae, vertebra, tulang ekstremitas; diikuti densitas logam pada marker R/L, elektroda EKG, kawat sternotomi, dan garis radiopak selang medis.',
    clinicalExamples: 'Patologis: Kalsifikasi arkus aorta, plak kalsifikasi pleura (bekas TB), batu saluran kemih radioopak (staghorn/kalsium oksalat), sklerosis subkondral OA.',
    fkuiNote: 'Urutan ke-5 paling dense pada catatan kelas FKUI (udara -> lemak -> cairan -> soft tissue -> tulang/logam).'
  }
];

export const SEVEN_HIDDEN_ZONES = [
  {
    number: 1,
    id: 'hidden_apices',
    zone: 'Kedua Apeks Paru',
    label: '1. Apeks Paru Kanan & Kiri',
    title: 'Kedua Apeks Paru',
    whatToLookFor: 'Infiltrat fibroeksudatif awal, kavitas kecil, garis pleura pneumotoraks apikal minimal, atau massa sulkus superior (tumor Pancoast) beserta erosi iga ke-1/2.',
    description: 'Sering tertutup bayangan tulang iga atas dan jaringan lunak leher bawah.',
    missedPathologies: ['TB paru lesi minimal apikal', 'Pneumotoraks apikal kecil', 'Tumor Pancoast'],
    checkPrompt: 'Sudahkah membandingkan kejernihan kedua apeks paru kanan dan kiri secara simetris?'
  },
  {
    number: 2,
    id: 'hidden_retroclavicular',
    zone: 'Area Retroklavikula',
    label: '2. Area Retroklavikula',
    title: 'Area Retroklavikula',
    whatToLookFor: 'Nodul soliter atau fokus infiltrat kecil yang bersembunyi tepat di balik persilangan batang klavikula dan iga pertama.',
    description: 'Superposisi tulang klavikula dan persendian kostokondral pertama sering menyamarkan nodul < 2 cm.',
    missedPathologies: ['Nodul paru soliter tersembunyi', 'Fokus Ghon/infiltrat subklavikula', 'Fraktur klavikula nondislokasi'],
    checkPrompt: 'Sudahkah menelusuri parenkim paru tepat di belakang bayangan klavikula kanan dan kiri?'
  },
  {
    number: 3,
    id: 'hidden_hila',
    zone: 'Kedua Hilus',
    label: '3. Kedua Hilus (Asimetri & Posisi)',
    title: 'Kedua Hilus',
    whatToLookFor: 'Penebalan lobulated KGB hilus, massa karsinoma bronkogenik sentral, atau penarikan hilus ke arah kranial (normal: hilus kiri sedikit lebih tinggi 1-2 cm dari kanan).',
    description: 'Area pertemuan arteri pulmonalis, vena, bronkus, dan KGB yang padat sehingga massa sentral mudah terlewat.',
    missedPathologies: ['Limfadenopati hilus TB/limfoma', 'Massa tumor paru sentral', 'Retraksi hilus pada TB lama / atelektasis'],
    checkPrompt: 'Apakah densitas, ketebalan, dan tinggi relatif hilus kiri dibanding kanan sudah normal?'
  },
  {
    number: 4,
    id: 'hidden_retrocardiac',
    zone: 'Area Retrojantung (Retrocardiac)',
    label: '4. Area Retrojantung (Di Balik Bayangan Jantung)',
    title: 'Area Retrojantung (Retrocardiac)',
    whatToLookFor: 'Konsolidasi atau atelektasis lobus inferior kiri (sail sign di belakang jantung), kavitas retrokardiak, atau air-fluid level hernia hiatal.',
    description: 'Bayangan putih ventrikel kiri yang besar di hemitoraks kiri bawah sering menutupi patologi lobus bawah kiri.',
    missedPathologies: ['Pneumonia lobus inferior kiri retrokardiak', 'Atelektasis lobus bawah kiri', 'Hernia hiatal gaster'],
    checkPrompt: 'Sudahkah mengamati densitas di balik bayangan jantung kiri (gunakan mode Invert bila perlu)?'
  },
  {
    number: 5,
    id: 'hidden_subdiaphragmatic',
    zone: 'Area Bawah Diafragma (Subdiaphragmatic)',
    label: '5. Area Bawah Diafragma (Subdiafragma)',
    title: 'Area Bawah Diafragma',
    whatToLookFor: 'Lusensi bulan sabit udara bebas intraperitoneal (crescent sign pneumoperitoneum) tepat di bawah kubah hemidiafragma kanan di atas hepar, serta posisi ujung NGT di gaster.',
    description: 'Kegawatdaruratan perforasi viskus berongga sering pertama kali tertangkap pada tepi bawah foto polos toraks tegak.',
    missedPathologies: ['Pneumoperitoneum (perforasi ulkus/viskus)', 'Abses subfrenik', 'Malposisi ujung NGT'],
    checkPrompt: 'Pastikan tidak ada bulan sabit hitam udara bebas tepat di bawah kubah diafragma kanan!'
  },
  {
    number: 6,
    id: 'hidden_devices',
    zone: 'Alat & Selang Medis Terpasang',
    label: '6. Alat & Selang Medis (Lines, Tubes & Leads)',
    title: 'Alat & Selang Medis Terpasang',
    whatToLookFor: 'Ujung pipa ETT/NTT (ideal 3-5 cm di atas karina, jangan masuk bronkus utama kanan!), ujung CVC di vena kava superior, ujung NGT di bawah diafragma, WSD, pacemaker, dan kabel elektroda EKG.',
    description: 'Mencegah satisfaction of search pada foto ICU/IGD kritis (seperti kasus rujukan FKUI-REF-2 dan FKUI-REF-4).',
    missedPathologies: ['Intubasi selektif bronkus kanan penyebab atelektasis kiri', 'NGT melingkar di esofagus/bronkus', 'Artefak sadapan EKG dikira lesi'],
    checkPrompt: 'Jika tampak selang atau kabel, sudahkah ditelusuri jenis alat dan letak ujung distalnya?'
  },
  {
    number: 7,
    id: 'hidden_prior_films',
    zone: 'Perbandingan dengan Foto Lama & Tulang Tepi',
    label: '7. Perbandingan Foto Lama & Korteks Iga Tepi',
    title: 'Perbandingan Foto Lama & Tulang Tepi',
    whatToLookFor: 'Membandingkan progresivitas/resolusi lesi bila skenario menyediakan foto terdahulu, serta menyapu cepat korteks iga lateral, klavikula, dan jaringan lunak aksila.',
    description: 'Langkah penutup resmi pada infografik Cek Terakhir Penyamaan Persepsi OSCE FKUI (hlm. 45).',
    missedPathologies: ['Fraktur iga lateral/posterior halus', 'Emfisema subkutis aksila', 'Perubahan ukuran nodul dibanding foto lama'],
    checkPrompt: 'Sudahkah menyapu tulang tepi, jaringan lunak, dan membandingkan riwayat foto sebelumnya bila tersedia?'
  }
];

export const REQUEST_FORM_6_ITEMS = [
  {
    number: 1,
    code: 'a',
    id: 'req_patient_name',
    label: 'Nama Lengkap Pasien (& Identitas Rekam Medis)',
    title: '1. Nama Pasien',
    detail: 'Nama lengkap pasien minimal dua kata disertai nomor rekam medis sebagai pembeda identitas unik.',
    description: 'Mencegah tertukarnya pemeriksaan dan hasil bacaan antar-pasien.',
    exampleGood: 'Tn. Ahmad Suryadi (No. RM: RM-2025-44812)',
    exampleBad: 'Tn. Ahmad (tanpa nama lengkap dan tanpa nomor RM)',
    contraindicationNote: null
  },
  {
    number: 2,
    code: 'b',
    id: 'req_patient_age',
    label: 'Umur Pasien (& Tanggal Lahir / Jenis Kelamin)',
    title: '2. Umur & Tanggal Lahir Pasien',
    detail: 'Usia pasien dalam tahun (atau bulan pada bayi/anak) disertai tanggal lahir dan jenis kelamin.',
    description: 'Penting untuk interpretasi radioanatomi sesuai usia (timus anak, lempeng epifisis terbuka, elongasi aorta lansia) serta skrining usia subur.',
    exampleGood: '34 tahun (Lahir: 18-04-1991, Perempuan)',
    exampleBad: 'Dewasa (tanpa angka usia dan tanggal lahir)',
    contraindicationNote: null
  },
  {
    number: 3,
    code: 'c',
    id: 'req_clinical_indication',
    label: 'Klinis / Indikasi Pemeriksaan (& Skrining Kontraindikasi Kehamilan)',
    title: '3. Klinis / Indikasi & Skrining Kontraindikasi',
    detail: 'Ringkasan keluhan utama, durasi, temuan pemeriksaan fisik kunci, dan diagnosis kerja/suspek klinis, disertai verifikasi kontraindikasi relatif (status kehamilan/HPHT pada perempuan usia subur).',
    description: 'Memungkinkan radiolog mengkorelasikan bayangan radiologis dengan kondisi klinis dan menjamin manfaat pemeriksaan melebihi risiko radiasi pengion.',
    exampleGood: 'Sesak napas memberat 3 hari, demam 38,6 C, perkusi hemitoraks kiri redup & suara napas menurun; suspek efusi pleura sinistra ec. parapneumonik/TB. Pasien tidak sedang hamil (HPHT 1 minggu lalu).',
    exampleBad: 'Mohon rontgen dada (kolom klinis dikosongkan / tidak menanyakan status kehamilan pada pasien perempuan usia subur)',
    contraindicationNote: 'Kontraindikasi Sinar-X (Penyamaan Persepsi FKUI hlm. 40): Tidak ada kontraindikasi absolut pada kondisi gawat darurat pengancam nyawa; kontraindikasi relatif utama adalah KEHAMILAN (terutama trimester I karena risiko teratogenik radiasi pengion pada janin). Hanya dilakukan bila manfaat klinis jauh melebihi risiko, dengan informed consent khusus dan pelindung apron timbal (lead shield) abdomen-pelvis.'
  },
  {
    number: 4,
    code: 'd',
    id: 'req_patient_contact',
    label: 'Alamat & Nomor Telepon Pasien',
    title: '4. Alamat & Nomor Telepon Pasien',
    detail: 'Alamat domisili dan nomor telepon aktif pasien atau keluarga penanggung jawab yang dapat dihubungi segera.',
    description: 'Wajib tercantum pada standar surat permintaan FKUI (hlm. 40) untuk pelacakan dan pelaporan nilai kritis (critical value notification).',
    exampleGood: 'Jl. Salemba Tengah No. 18, Jakarta Pusat / Telp: 0812-8834-1902',
    exampleBad: 'Jakarta (tanpa alamat lengkap dan tanpa nomor telepon)',
    contraindicationNote: null
  },
  {
    number: 5,
    code: 'e',
    id: 'req_doctor_contact',
    label: 'Nama Dokter Pengirim, Nomor Telepon Dokter & Tanda Tangan',
    title: '5. Nama & Nomor Telepon Dokter Pengirim',
    detail: 'Nama lengkap dokter yang meminta pemeriksaan, nomor telepon/ekstensi ruangan yang aktif, serta tanda tangan/paraf.',
    description: 'Memungkinkan radiolog atau radiografer menghubungi dokter pengirim segera bila ditemukan kegawatdaruratan (mis. tension pneumothorax atau pneumoperitoneum) atau klarifikasi posisi.',
    exampleGood: 'dr. Pratama Adi, Sp.PD - Telp/IGD: 0811-9021-331 (Tertanda)',
    exampleBad: 'Dokter Jaga (tanpa nama jelas dan tanpa nomor telepon dokter)',
    contraindicationNote: null
  },
  {
    number: 6,
    code: 'f',
    id: 'req_exam_and_projection',
    label: 'Jenis Pemeriksaan Radiologi, Regio/Sisi, serta Posisi/Proyeksi',
    title: '6. Jenis Pemeriksaan & Proyeksi/Posisi',
    detail: 'Spesifikasi modalitas, organ/regio anatomis beserta sisi (dextra/sinistra), dan proyeksi/posisi pengambilan foto yang tepat.',
    description: 'Menentukan protokol pemotretan radiografer (mis. PA Erect untuk CTR/udara bebas vs AP dan Lateral untuk fraktur ekstremitas vs Abdomen 3 Posisi untuk ileus).',
    exampleGood: 'Foto Polos Toraks Proyeksi PA Posisi Berdiri (Erect) [atau: Foto Polos Wrist Joint Sinistra Proyeksi AP dan Lateral]',
    exampleBad: 'Rontgen tangan / Rontgen dada (tanpa menyebut sisi kanan/kiri dan tanpa menyebut proyeksi/posisi)',
    contraindicationNote: null
  }
];

export const OSCE_STATION_STAGES = [
  {
    stageIndex: 0,
    id: 'stage_0_prep_request',
    code: 'Tahap 0',
    title: 'Tahap 0: Salam, Identitas & 6 Item Surat',
    shortTitle: 'Salam & Surat',
    timeLabel: '0:00 - 0:40',
    startSec: 0,
    endSec: 40,
    durationSec: 40,
    maxRawScore: 2,
    weight: 1,
    maxWeightedScore: 2,
    description: 'Salam, perkenalan diri, konfirmasi 2 identitas pasien (nama & tanggal lahir), informed consent, pengecekan 6 komponen wajib surat permintaan radiologi & kontraindikasi kehamilan, serta cuci tangan WHO.',
    criteriaScore2: 'Melakukan salam/perkenalan, konfirmasi identitas (nama & DOB), verifikasi indikasi/6 item surat pengantar, dan cuci tangan secara lengkap.',
    criteriaScore1: 'Melakukan sebagian persiapan (misalnya langsung mengonfirmasi nama tanpa verifikasi indikasi klinis/surat pengantar atau lupa cuci tangan).',
    criteriaScore0: 'Tidak melakukan salam, konfirmasi identitas, maupun verifikasi klinis sama sekali (langsung menunjuk foto).',
    checklistPrompts: [
      'Salam, perkenalan & konfirmasi Nama + Tanggal Lahir pasien',
      'Cek 6 komponen surat pengantar radiologi & kontraindikasi kehamilan',
      'Informed consent & cuci tangan 6 langkah WHO'
    ]
  },
  {
    stageIndex: 1,
    id: 'stage_1_mounting_verify',
    code: 'Tahap 1',
    title: 'Tahap 1: Lightbox, Marker R/L & Pembuka',
    shortTitle: 'Pasang & Pembuka',
    timeLabel: '0:40 - 1:15',
    startSec: 40,
    endSec: 75,
    durationSec: 35,
    maxRawScore: 2,
    weight: 2,
    maxWeightedScore: 4,
    description: 'Menyalakan iluminator (lightbox), memasang film sesuai orientasi marker R/L (R di kiri pemeriksa), memeriksa lapang pandang tidak terpotong, dan mengucapkan Kalimat Pembuka baku FKUI.',
    criteriaScore2: 'Menyalakan lightbox, orientasi marker R/L benar, mengecek kelengkapan lapang pandang, dan mengucapkan kalimat pembuka lengkap (modalitas, proyeksi, posisi, identitas film, tanggal).',
    criteriaScore1: 'Kalimat pembuka kurang lengkap (misalnya lupa menyebutkan tanggal pemeriksaan, posisi pasien, atau kelengkapan lapang pandang).',
    criteriaScore0: 'Salah memasang/membaca orientasi sisi marker R/L atau tidak menyebutkan modalitas dan proyeksi pemeriksaan.',
    checklistPrompts: [
      'Nyalakan iluminator & pasang film sesuai marker R/L (R di kiri pemeriksa)',
      'Ucapkan Kalimat Pembuka lengkap (modalitas, proyeksi, posisi, identitas, tanggal)',
      'Pastikan lapang pandang (FOV) tidak terpotong'
    ]
  },
  {
    stageIndex: 2,
    id: 'stage_2_adequacy',
    code: 'Tahap 2',
    title: 'Tahap 2: Kelayakan PIRA / Rule of Twos',
    shortTitle: 'Kelayakan Foto',
    timeLabel: '1:15 - 2:05',
    startSec: 75,
    endSec: 125,
    durationSec: 50,
    maxRawScore: 2,
    weight: 2,
    maxWeightedScore: 4,
    description: 'Menilai kelayakan teknis secara sistematis: PIRA/PRIMA + justifikasi PA vs AP & validitas CTR (Toraks), Rule of Twos (Tulang), atau kelengkapan posisi & diafragma-simfisis (Abdomen/BNO), ditutup simpulan layak baca.',
    criteriaScore2: 'Menyebutkan seluruh parameter kelayakan sesuai modalitas secara akurat, menjelaskan alasan proyeksi PA vs AP / validitas CTR, dan menyatakan simpulan layak baca beserta catatan keterbatasan bila ada.',
    criteriaScore1: 'Menyebutkan kelayakan secara parsial (misalnya hanya menyebut penetrasi dan inspirasi tanpa rotasi/angulasi/validitas CTR).',
    criteriaScore0: 'Melewatkan penilaian kelayakan baca, atau terjebak menyatakan CTR valid pada foto AP Supine, atau berhenti membaca karena menyebut foto tidak layak.',
    checklistPrompts: [
      'Evaluasi P-I-R-M-A (Toraks) / Rule of Twos (Tulang) / Posisi (BNO)',
      'Jelaskan alasan PA vs AP dan validitas evaluasi CTR',
      'Nyatakan simpulan foto layak baca (dengan/tanpa catatan keterbatasan)'
    ]
  },
  {
    stageIndex: 3,
    id: 'stage_3_systematic_core',
    code: 'Tahap 3',
    title: 'Tahap 3: Baca Sistematis Organ',
    shortTitle: 'Baca Sistematis',
    timeLabel: '2:05 - 4:30',
    startSec: 125,
    endSec: 270,
    durationSec: 145,
    maxRawScore: 2,
    weight: 3,
    maxWeightedScore: 6,
    description: 'Melaporkan seluruh item anatomis inti secara runtut kanan-kiri tanpa ada yang terlewat (11 item Syair Final Toraks, 6 item Foto Tulang termasuk kata kunci "intak" bila normal, atau 8 item Foto Abdomen/BNO), baik struktur normal maupun abnormal.',
    criteriaScore2: 'Membaca runtut dan mencakup >= 85% seluruh struktur inti organ (kanan dan kiri, termasuk pertinent normals seperti tulang kesan intak dan jaringan lunak).',
    criteriaScore1: 'Membaca sebagian struktur inti (50-84%) atau melompat-lompat langsung ke lesi sehingga beberapa organ normal terlewat.',
    criteriaScore0: 'Hanya menunjuk lesi utama tanpa melakukan pembacaan sistematis struktur organ lainnya (< 50% item inti).',
    checklistPrompts: [
      'Sebutkan berurutan seluruh item inti organ (11 Toraks / 6 Tulang / 8 BNO)',
      'Selalu bandingkan sisi kanan dan kiri',
      'Sebutkan struktur yang normal (pertinent normal, mis. tulang kesan intak)'
    ]
  },
  {
    stageIndex: 4,
    id: 'stage_4_conditional_pathology',
    code: 'Tahap 4',
    title: 'Tahap 4: Lesi Kondisional & 7 Zona Cek Terakhir',
    shortTitle: 'Detail Lesi & 7 Zona',
    timeLabel: '4:30 - 5:45',
    startSec: 270,
    endSec: 345,
    durationSec: 75,
    maxRawScore: 2,
    weight: 3,
    maxWeightedScore: 6,
    description: 'Mendeskripsikan kelainan utama dan sekunder dengan terminologi radiopatologis baku FKUI ("Jika melihat X, wajib lapor Y": lokasi, ukuran, batas/meniscus/air bronchogram/pleural line, arah dorong vs tarik, arah fragmen distal, alat medis terpasang) serta menyapu 7 zona tersembunyi.',
    criteriaScore2: 'Mengidentifikasi temuan utama dan sekunder secara tepat sisi dengan terminologi radiologi baku beserta atribut pembeda wajib dan evaluasi alat medis/7 zona tersembunyi.',
    criteriaScore1: 'Mengenali kelainan utama tetapi deskripsi morfologi kurang lengkap, memakai istilah awam (mis. "putih semua"), atau melewatkan temuan sekunder/alat medis.',
    criteriaScore0: 'Gagal mengenali kelainan utama, salah menyebutkan sisi kanan/kiri kelainan, atau terbalik arah pergeseran/konsep patologi kritis.',
    checklistPrompts: [
      'Rinci sub-atribut wajib patologi (lokasi, batas, ukuran, tanda dorong/tarik/angulasi)',
      'Evaluasi posisi alat/selang medis bila terpasang',
      'Sapu cepat 7 zona tersembunyi (apeks, retroklavikula, hilus, retrojantung, bawah diafragma, alat, foto lama)'
    ]
  },
  {
    stageIndex: 5,
    id: 'stage_5_impression_closing',
    code: 'Tahap 5',
    title: 'Tahap 5: Kesan, DDx & Penutup',
    shortTitle: 'Kesan & Penutup',
    timeLabel: '5:45 - 7:00',
    startSec: 345,
    endSec: 420,
    durationSec: 75,
    maxRawScore: 2,
    weight: 2,
    maxWeightedScore: 4,
    description: 'Merumuskan Kesan Overall berformat baku FKUI ("Gambaran [temuan] di [lokasi/sisi], mengarah ke [diagnosis utama]"), menyebutkan 1-2 diagnosis banding relevan, catatan keterbatasan teknik bila AP, tindakan segera bila gawat darurat, dan menutup stasiun dengan sopan.',
    criteriaScore2: 'Menyampaikan Kesan Overall dan suspek diagnosis utama dengan tepat, menyertakan diagnosis banding/catatan keterbatasan/tindakan gawat darurat yang relevan, serta menutup secara komunikatif.',
    criteriaScore1: 'Hanya berhenti pada deskripsi morfologi tanpa menyimpulkan diagnosis, atau menyebut diagnosis benar tanpa diagnosis banding/tindakan gawat darurat yang krusial.',
    criteriaScore0: 'Tidak menyampaikan kesimpulan/kesan radiologis atau menyimpulkan diagnosis yang salah total/membahayakan pasien.',
    checklistPrompts: [
      'Ucapkan Kesan Overall baku (temuan utama + lokasi/sisi + suspek diagnosis)',
      'Sebutkan 1-2 diagnosis banding relevan & tindakan segera bila gawat darurat',
      'Sampaikan catatan keterbatasan teknik (bila AP) & salam penutup'
    ]
  }
];
