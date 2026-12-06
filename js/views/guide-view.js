import {
  RITUAL_ITEMS,
  ADEQUACY_FRAMEWORKS,
  CORE_ITEMS_BY_ORGAN,
  CONDITIONAL_PATHOLOGY_RULES,
  PA_VS_AP_TABLE,
  FIVE_DENSITIES,
  SEVEN_HIDDEN_ZONES,
  REQUEST_FORM_6_ITEMS,
  OSCE_STATION_STAGES
} from '../data/taxonomy.js';
import { getCaseById } from '../data/cases.js';

const SYAIR_TEMPLATES = [
  {
    id: 'syair-cxr-normal',
    label: 'Toraks PA Normal',
    badge: 'Inti KKD 3 FKUI',
    badgeClass: 'badge-core',
    targetTime: '90 - 115 detik',
    sampleCaseId: 'cxr-01',
    summary: 'Kerangka lisan lengkap 11 poin Syair Final FKUI untuk foto polos toraks PA erect dewasa tanpa kelainan.',
    script: `1. SALAM, VERIFIKASI SURAT & PEMASANGAN LIGHTBOX:
"Selamat pagi Dok, perkenalkan saya [Nama Mahasiswa], izin melakukan pembacaan foto rontgen pasien. Enam komponen surat pengantar radiologi dan indikasi klinis [medical check-up / keluhan] telah sesuai. Saya nyalakan iluminator dan memasang film sesuai marker [R] di sisi kiri pemeriksa seolah berhadapan dengan pasien. Ini adalah foto polos toraks proyeksi [PA] posisi [berdiri / erect], atas nama [Tn./Ny. X], tanggal lahir [DD-MM-YYYY], nomor RM [No. RM], tanggal pemeriksaan [Tanggal]. Lapang pandang mencakup kedua apeks paru hingga kedua sudut kostofrenikus."

2. KELAYAKAN BACA (PIRA / PRIMA):
"Untuk kelayakan teknis: Penetrasi cukup, korpus vertebra torakal tampak samar di balik bayangan jantung. Inspirasi cukup, kubah diafragma kanan setinggi iga anterior ke-6 atau iga posterior ke-9 sampai ke-10. Rotasi tidak ada, jarak ujung medial kedua klavikula terhadap prosesus spinosus simetris dan skapula berada di luar lapang paru. Proyeksi PA sehingga tidak terjadi magnifikasi jantung dan CTR valid. Angulasi normal, klavikula memotong setinggi korpus vertebra torakal 3-4. Secara teknis foto layak dibaca."

3. PEMBACAAN SISTEMATIS (11 ITEM SYAIR FINAL):
- Jantung: posisi normal, kesan tidak membesar dengan CTR kurang dari 50% (sekitar [45-47%]), pinggang jantung normal, apeks jantung di atas diafragma kiri.
- Aorta: baik, tidak tampak elongasi, dilatasi, maupun kalsifikasi.
- Trakea: berada di tengah, tidak tampak deviasi, percabangan bronkus utama baik.
- Mediastinum superior: tidak melebar.
- Kedua hilus: kanan dan kiri tidak menebal, tidak melebar, posisi hilus kiri normal sedikit lebih tinggi dari kanan.
- Corakan bronkovaskular: distribusi dan kaliber baik (< 2/3 medial), tidak meningkat dan tidak tampak sefalisasi.
- Parenkim kedua paru: dibandingkan kanan dan kiri dari apeks, zona tengah, hingga basal bersih; tidak tampak infiltrat, konsolidasi, kavitas, garis fibrotik, nodul, maupun massa.
- Kedua hemidiafragma: kanan dan kiri melengkung licin normal, kanan lebih tinggi dari kiri, tidak tampak udara bebas subdiafragma.
- Pleura & sudut kostofrenikus: kedua sinus kostofrenikus dan kardiofrenikus kanan-kiri lancip; tidak tampak penebalan pleura, efusi, maupun garis pleura pneumotoraks.
- Tulang dinding toraks: klavikula, skapula, costae, dan vertebra torakal yang tervisualisasi kesan intak, tidak tampak garis fraktur maupun lesi tulang; sela iga simetris.
- Jaringan lunak & alat medis: jaringan lunak ekstratorakal baik tanpa emfisema subkutis, tidak tampak alat medis terpasang.

4. CEK TERAKHIR & KESAN OVERALL:
"Setelah mengecek ulang area apeks, retroklavikula, hilus, retrojantung, dan bawah diafragma: Kesan: Jantung dan paru dalam batas normal (tidak tampak kardiomegali maupun kelainan radiologis paru aktif pada foto toraks ini). Sekian pembacaan saya Dok, terima kasih."`
  },
  {
    id: 'syair-cxr-patologis',
    label: 'Toraks PA Patologis',
    badge: 'Inti KKD 3 FKUI',
    badgeClass: 'badge-core',
    targetTime: '110 - 140 detik',
    sampleCaseId: 'cxr-03',
    summary: 'Template adaptif saat ditemukan lesi parenkim atau pleura (TB berkavitas, konsolidasi pneumonia, efusi pleura, atau tension pneumothorax).',
    script: `1. PEMBUKA & KELAYAKAN PIRA:
"Selamat pagi Dok, saya [Nama Mahasiswa], izin membaca foto polos toraks proyeksi [PA] posisi [berdiri], atas nama [Tn./Ny. X], tanggal lahir [DOB], tanggal foto [Tanggal], klinis [batuk kronik / sesak napas]. Dipasang sesuai marker [R/L], lapang pandang lengkap dari kedua apeks hingga kedua sudut kostofrenikus. Penetrasi cukup, inspirasi cukup setinggi iga posterior 9-10, simetris tanpa rotasi, angulasi klavikula di T3, proyeksi PA sehingga CTR valid. Foto layak baca."

2. PEMBACAAN SISTEMATIS + SUB-ATRIBUT PATOLOGI KONDISIONAL:
- Jantung: [posisi normal dengan CTR < 50% / ATAU terdorong ke sisi kontralateral, batas jantung sisi lesi tertutup perselubungan].
- Aorta: tidak tampak elongasi, dilatasi, maupun kalsifikasi.
- Trakea & Mediastinum: [tetap berada di tengah / terdorong ke kontralateral / tertarik ke ipsilateral]; mediastinum superior tidak melebar.
- Kedua hilus & corakan bronkovaskular: [kedua hilus normal / tampak penebalan hilus sisi ...], corakan bronkovaskular paru sehat baik.
- Parenkim kedua paru: pada [lapang atas / tengah / bawah] paru [kanan / kiri] tampak [deskripsikan lesi utama + sub-item wajib: mis. kavitas soliter diameter 3,5 cm berdinding tebal tepi dalam rata tanpa air-fluid level disertai fibroinfiltrat satelit / ATAU konsolidasi homogen berbatas tegas fisura horizontalis dengan air bronchogram positif]. Parenkim paru sisi lainnya [bersih / tampak infiltrat bercak].
- Diafragma & Pleura: hemidiafragma sisi sehat licin dengan sudut kostofrenikus lancip; [pada sisi lesi tampak perselubungan homogen menumpulkan sudut kostofrenikus dengan meniscus sign / ATAU area hiperlusen avaskular dengan visceral pleural line].
- Tulang & Jaringan lunak: tulang-tulang dinding toraks kesan intak [sela iga simetris / melebar / menyempit]; jaringan lunak baik tanpa emfisema subkutis.

3. KESIMPULAN (KESAN OVERALL) & DDx:
"Kesan: Gambaran [temuan radiopatologis utama] di [lokasi anatomis & sisi], mengarah ke [suspek diagnosis utama, mis. Tuberkulosis Paru Aktif lesi luas berkavitas / Efusi Pleura ...]. Diagnosis banding: [DDx 1] atau [DDx 2]. [Jika Tension Pneumothorax: Merupakan kegawatdaruratan medis yang memerlukan dekompresi jarum segera dilanjutkan pemasangan WSD]. Terima kasih Dok."`
  },
  {
    id: 'syair-cxr-ap-kritis',
    label: 'Toraks AP Supine Kritis',
    badge: 'Jebakan Proyeksi FKUI',
    badgeClass: 'badge-emergency',
    targetTime: '100 - 130 detik',
    sampleCaseId: 'cxr-10',
    summary: 'Sesuai Kasus Proyektor Kelas FKUI (M/56 Syok Septik): waspada marker L AP SUPINE, skapula overlap, CTR tidak valid, batas jantung tertutup efusi masif, kalsifikasi aorta, & pipa ETT/NTT.',
    script: `1. ORIENTASI MARKER & IDENTIFIKASI PROYEKSI AP SUPINE:
"Selamat pagi Dok, saya [Nama Mahasiswa], izin membaca foto rontgen atas nama [Tn. X, usia], dengan klinis [sesak napas berat / syok septik di ICU]. Saya pasang sesuai marker anatomis [L AP SUPINE] sehingga sisi kanan pasien tetap di sebelah kiri pemeriksa. Ini adalah foto polos toraks proyeksi [AP] posisi [telentang / supine], tampak dari bayangan kedua skapula yang masih overlap menutupi lapang paru superolateral dan klavikula yang lebih horizontal berbentuk huruf V."

2. KELAYAKAN DENGAN CATATAN KETERBATASAN TEKNIS:
"Lapang pandang mencakup kedua apeks hingga kedua sudut kostofrenikus. Penetrasi cukup, inspirasi agak kurang karena posisi berbaring telentang, rotasi minimal. Proyeksi AP supine menyebabkan magnifikasi geometris jantung. Secara teknis foto memiliki keterbatasan proyeksi AP supine, namun tetap dibaca lengkap untuk evaluasi klinis akut."

3. PEMBACAAN SISTEMATIS & ALAT MEDIS:
- Jantung: ukuran jantung dan nilai CTR TIDAK DAPAT dievaluasi baik karena magnifikasi proyeksi AP maupun karena batas jantung [kanan/kiri] tertutup perselubungan masif; namun tampak siluet jantung terdorong ke arah [kontralateral].
- Aorta: tampak bayangan radioopak kurvilinier pada tepi knob aorta sesuai [kalsifikasi arkus aorta].
- Trakea & Alat Napas: trakea terdorong ke arah [kontralateral]. Tampak terpasang [pipa endotrakeal / nasotrakeal (ETT/NTT)] di lumen trakea dengan ujung berada sekitar 3-5 cm di atas karina.
- Parenkim, Diafragma & Pleura: pada hemitoraks [kanan/kiri] tampak perselubungan radioopak homogen masif yang menutupi hilus, hemidiafragma, serta sudut kostofrenikus sisi tersebut. Paru kontralateral tampak corakan ramai posisi supine tanpa konsolidasi fokal, sudut kostofrenikus kontralateral lancip.
- Tulang & Jaringan lunak: tulang dinding toraks kesan intak; jaringan lunak baik, tampak [kabel elektroda EKG / CVC] terpasang.

4. KESAN OVERALL + CATATAN TEKNIS:
"Kesan: Gambaran perselubungan homogen masif hemitoraks [dextra/sinistra] dengan pendorongan trakea dan jantung ke [kontralateral], mengarah ke Efusi Pleura [Dextra/Sinistra] Masif, disertai kalsifikasi arkus aorta serta terpasang [ETT/NTT/CVC] pada posisi baik. Catatan keterbatasan teknis: ukuran jantung (CTR) tidak dapat dievaluasi karena proyeksi AP supine dan tertutupnya batas jantung. Terima kasih Dok."`
  },
  {
    id: 'syair-msk-intak',
    label: 'Foto Tulang Normal (Intak)',
    badge: 'Inti KKD 3 FKUI',
    badgeClass: 'badge-core',
    targetTime: '60 - 80 detik',
    sampleCaseId: 'multi-26',
    summary: 'Menggunakan kata kunci wajib penguji FKUI ("tulang dan sendi kesan intak") pada pembacaan 5+1 item dasar foto polos tulang dan sendi.',
    script: `1. VERIFIKASI & RULE OF TWOS:
"Selamat pagi Dok, saya [Nama Mahasiswa], izin membaca foto polos regio [artikulasio genu / antebrachii / wrist] sisi [dextra / sinistra], proyeksi [AP dan Lateral], atas nama [Tn./Ny. X], tanggal pemeriksaan [Tanggal]. Marker sisi [R/L] sesuai, kondisi penetrasi sinar cukup memperlihatkan korteks, trabekula tulang, serta jaringan lunak sekitar, dan memenuhi cakupan tulang serta sendi yang dievaluasi. Secara teknis foto layak baca."

2. PEMBACAAN SISTEMATIS 5+1 ITEM WAJIB FOTO TULANG FKUI:
- Alignment (kesegarisan): sumbu kesegarisan tulang dan kedudukan tulang pembentuk sendi baik, tidak tampak angulasi, pergeseran, dislokasi, maupun subluksasi.
- Densitas tulang: mineralisasi dan pola trabekulasi tulang kesan baik dalam batas normal.
- Korteks & Periosteum: korteks tulang tampak utuh, licin, dan kontinu tanpa reaksi periosteal patologis.
- Kelainan tulang: tulang-tulang yang tervisualisasi kesan INTAK, tidak tampak garis fraktur maupun lesi litik atau blastik.
- Celah sendi: celah sendi tampak baik dan simetris, permukaan artikular licin reguler, tidak tampak penyempitan maupun osteofit.
- Jaringan lunak: jaringan lunak sekitar tulang dan sendi kesan baik, tidak tampak pembengkakan (soft tissue swelling), benda asing radioopak, maupun bayangan udara subkutis.

3. KESIMPULAN (KESAN OVERALL):
"Kesan: Tulang dan sendi regio [genu dextra] yang tervisualisasi kesan intak, tidak tampak garis fraktur, dislokasi, maupun kelainan radiologis. Terima kasih Dok."`
  },
  {
    id: 'syair-msk-fraktur',
    label: 'Foto Tulang Fraktur & OA',
    badge: 'Inti KKD 3 FKUI',
    badgeClass: 'badge-core',
    targetTime: '75 - 105 detik',
    sampleCaseId: 'multi-20',
    summary: ' Urutan deskripsi ortopedi-radiologi FKUI untuk fraktur tulang panjang/distal radius (Colles) serta varian 4 tanda kardinal LOSS pada Osteoartritis Genu.',
    script: `1. VERIFIKASI & RULE OF TWOS:
"Selamat pagi Dok, saya [Nama Mahasiswa], izin membaca foto polos regio [pergelangan tangan / wrist joint] sisi [sinistra / dextra] proyeksi [AP dan Lateral] atas nama [Ny. X, usia], klinis nyeri dan deformitas pasca jatuh menumpu telapak tangan. Marker [L/R] sesuai, tersedia dua proyeksi ortogonal, penetrasi memperlihatkan trabekula-korteks dan jaringan lunak dengan baik. Foto layak baca."

2. PEMBACAAN SISTEMATIS 5+1 ITEM FOTO TULANG:
- Alignment: tampak gangguan kesegarisan berupa [displacement dan angulasi fragmen distal ke arah dorsal (dinner-fork deformity) disertai radial shortening].
- Densitas tulang: [mineralisasi tulang baik / tampak osteopenia trabekular ringan sesuai usia].
- Korteks & Kelainan Tulang: tampak diskontinuitas korteks berupa [fraktur komplit garis transversal ekstraartikular pada metafisis 1/3 distal os radius sinistra], disertai [fraktur avulsi prosesus stiloideus os ulna sinistra / ulna intak]. Tulang karpal lainnya kesan intak, tanpa lesi litik/blastik patologis.
- Celah sendi: permukaan artikular radiokarpal [masih terjaga tanpa ekstensi garis fraktur intraartikular; evaluasi kesegarisan sendi radioulnar distal / DRUJ].
- Jaringan lunak: tampak pembengkakan jaringan lunak (soft tissue swelling) di aspek dorsal-lateral pergelangan tangan, tanpa lusensi udara subkutis maupun benda asing radioopak.

3. KESIMPULAN (KESAN OVERALL):
"Kesan: Fraktur komplit transversal ekstraartikular pada metafisis 1/3 distal os radius [sinistra] dengan displacement dan angulasi fragmen distal ke arah dorsal (sesuai gambaran Fraktur Colles [sinistra]), disertai [fraktur avulsi prosesus stiloideus ulna] dan pembengkakan jaringan lunak sekitar."

[Catatan Varian OA Genu: Laporkan 4 tanda LOSS yaitu penyempitan celah sendi femorotibial ASIMETRIS kompartemen medial, osteofit marginal + peruncingan eminentia interkondilaris, sklerosis subkondral, kista subkondral, alignment genu varum, tulang kesan intak tanpa fraktur -> Kesan: Osteoartritis Genu Kellgren-Lawrence Grade III-IV.]`
  }
];

const REFERRAL_AUDIT_SCENARIOS = [
  {
    id: 'ref-case-01',
    shortLabel: 'Kasus 1: Suspek TB Paru',
    title: 'Kasus Meja 1: Pasien Batuk Berdahak 2 Bulan & Keringat Malam',
    clinicalContext:
      'Laki-laki 42 tahun (Tn. Hendra Wijaya, lahir 12-05-1983, Jl. Kramat Jaya No. 14 Jakpus, Telp 0813-7712-9001) datang ke poliklinik dr. Rina Kartika (Ext. Poli 402) dengan batuk berdahak kehijauan sejak 2 bulan, penurunan BB 5 kg, dan ronki basah halus di apeks kanan. Pasien mampu berdiri kooperatif. Berikut draf surat pengantar yang ditulis koas:',
    draftFields: {
      a_name: 'Tn. Hendra (tanpa nama belakang & tanpa No. RM)',
      b_age: '42 tahun (Laki-laki, 12-05-1983)',
      c_clinical: '- (dikosongkan)',
      d_patient_contact: 'Jl. Kramat Jaya No. 14, Jakarta Pusat / 0813-7712-9001',
      e_doctor_contact: 'dr. Rina (tanpa nomor telepon dokter & belum diparaf)',
      f_exam_pos: 'Mohon Rontgen Dada',
      g_contra_note: 'Pasien laki-laki dewasa kooperatif, tidak ada kontraindikasi kehamilan.'
    },
    defectiveIds: ['req_patient_name', 'req_clinical_indication', 'req_doctor_contact', 'req_exam_and_projection'],
    revisionOptions: [
      {
        id: 'opt-a',
        text: 'Lengkapi nama lengkap + No. RM, isi klinis (batuk 2 bulan, turun BB, ronki apeks kanan, suspek TB paru), cantumkan nama lengkap + No. telp/paraf dr. Rina Kartika, dan tulis spesifik: Foto Polos Toraks Proyeksi PA Posisi Berdiri (Erect).',
        isCorrect: true
      },
      {
        id: 'opt-b',
        text: 'Biarkan kolom klinis kosong agar radiolog membaca objektif tanpa bias, cukup ubah permintaan menjadi Foto Polos Toraks Proyeksi AP Supine.',
        isCorrect: false
      },
      {
        id: 'opt-c',
        text: 'Tambahkan permintaan BNO 3 Posisi dan pasang apron timbal toraks penuh.',
        isCorrect: false
      }
    ],
    teachingSummary:
      'Pada draf ini terdapat 4 kekurangan berdasarkan 6 komponen wajib FKUI (hlm. 40): (a) nama pasien belum lengkap dengan No. RM, (c) kolom klinis/indikasi kosong padahal radiolog wajib mengkorelasikan temuan apeks dengan suspek TB paru, (e) nomor telepon dan paraf dokter pengirim belum ada, serta (f) "Rontgen Dada" tidak menyebutkan proyeksi dan posisi baku yaitu Foto Polos Toraks Proyeksi PA Erect.'
  },
  {
    id: 'ref-case-02',
    shortLabel: 'Kasus 2: Kehamilan Trimester I',
    title: 'Kasus Meja 2: Perempuan 27 Tahun Hamil 9 Minggu (Trimester I) dengan Sesak Berat Akut',
    clinicalContext:
      'Ny. Nadia Putri (27 tahun, lahir 04-09-1998, No. RM 25-8831, Jl. Matraman Dalam No. 7 Jaktim, Telp 0812-5540-1122) dibawa ke IGD oleh suaminya karena sesak napas mendadak, nyeri dada kanan tajam, SpO2 89%, suara napas kanan menghilang (suspek pneumotoraks spontan/berat). Pasien sedang hamil anak pertama usia kehamilan 9 minggu (Trimester I). Berikut draf surat pengantar IGD:',
    draftFields: {
      a_name: 'Ny. Nadia Putri (No. RM: 25-8831)',
      b_age: '27 tahun (Perempuan, 04-09-1998)',
      c_clinical: 'Sesak napas akut, SpO2 89%, suara napas kanan menurun, suspek pneumotoraks dextra.',
      d_patient_contact: 'Jl. Matraman Dalam No. 7, Jakarta Timur / 0812-5540-1122',
      e_doctor_contact: 'dr. Fajar Pratama (Dokter Jaga IGD - Telp 0811-2209-445, Tertanda)',
      f_exam_pos: 'Foto Toraks (tanpa spesifikasi proyeksi/posisi)',
      g_contra_note: 'Status kehamilan belum dicatat, belum ada penjelasan manfaat-risiko radiasi (informed consent khusus), dan belum meminta pelindung apron timbal abdomen-pelvis!'
    },
    defectiveIds: ['req_exam_and_projection', 'req_pregnancy_safety'],
    revisionOptions: [
      {
        id: 'opt-a',
        text: 'Batalkan mutlak semua pemeriksaan sinar-X karena kehamilan Trimester I adalah kontraindikasi absolut pada kondisi apa pun.',
        isCorrect: false
      },
      {
        id: 'opt-b',
        text: 'Catat kehamilan 9 minggu (kontraindikasi relatif), pertimbangkan USG toraks bedside bila tersedia; jika sinar-X mutlak diperlukan karena gawat darurat mengancam nyawa (manfaat > risiko), mintakan informed consent khusus, wajib pasang pelindung apron timbal (lead shield) abdomen-pelvis + kolimasi ketat, dan tulis proyeksi spesifik (Foto Polos Toraks PA Erect / AP Semi-erect sesuai toleransi pasien).',
        isCorrect: true
      },
      {
        id: 'opt-c',
        text: 'Langsung lakukan foto toraks berulang 3 posisi tanpa pelindung timbal karena dosis sinar-X toraks selalu aman pada organogenesis.',
        isCorrect: false
      }
    ],
    teachingSummary:
      'Sesuai Penyamaan Persepsi OSCE FKUI hlm. 40 (Bagian A.1): Kehamilan (terutama Trimester I masa organogenesis) merupakan KONTRAINDIKASI RELATIF utama sinar-X karena risiko teratogenik radiasi pengion. Namun pada kegawatdaruratan pengancam nyawa tidak ada kontraindikasi absolut: pemeriksaan hanya dikerjakan bila manfaat klinis jauh melebihi risiko, dengan informed consent khusus, pencatatan status hamil pada pengantar, pemakaian apron timbal (lead shield) pelindung abdomen-pelvis, serta spesifikasi proyeksi yang jelas.'
  },
  {
    id: 'ref-case-03',
    shortLabel: 'Kasus 3: Trauma Pergelangan Tangan',
    title: 'Kasus Meja 3: Jatuh Menumpu Telapak Tangan Kanan (Suspek Fraktur Colles)',
    clinicalContext:
      'Ny. Ratna Sari (61 tahun, lahir 21-01-1964, No. RM 25-1094, Jl. Cempaka Putih Tengah No. 22 Jakpus, Telp 0815-9902-3310) jatuh terpeleset di kamar mandi dengan posisi menumpu telapak tangan kanan. Tampak bengkak dan deformitas menyerupai garpu makan (dinner-fork) pada pergelangan tangan kanan, neurovaskular distal baik. Pengirim: dr. Dimas, Sp.OT (Telp 0812-3344-5566). Periksa draf surat berikut:',
    draftFields: {
      a_name: 'Ny. Ratna Sari (No. RM: 25-1094)',
      b_age: '- (umur dan tanggal lahir terlewat)',
      c_clinical: 'Nyeri, bengkak, dan dinner-fork deformity pergelangan tangan kanan pasca jatuh FOOSH; suspek fraktur distal radius dextra.',
      d_patient_contact: '- (alamat dan nomor telepon pasien belum ditulis)',
      e_doctor_contact: 'dr. Dimas, Sp.OT (Telp 0812-3344-5566, Tertanda)',
      f_exam_pos: 'Foto Polos Wrist 1 Posisi AP (tanpa sisi dextra/sinistra dan tanpa proyeksi Lateral!)',
      g_contra_note: 'Pasien perempuan 61 tahun pascamenopause, tidak ada kontraindikasi kehamilan.'
    },
    defectiveIds: ['req_patient_age', 'req_patient_contact', 'req_exam_and_projection'],
    revisionOptions: [
      {
        id: 'opt-a',
        text: 'Lengkapi usia (61 tahun, lahir 21-01-1964), lengkapi alamat & nomor telepon pasien, serta perbaiki permintaan sesuai Rule of Twos menjadi: Foto Polos Wrist Joint / Antebrachii Distal DEXTRA Proyeksi AP dan Lateral.',
        isCorrect: true
      },
      {
        id: 'opt-b',
        text: 'Cukup tambahkan sisi Dextra pada proyeksi AP saja karena proyeksi Lateral tidak diperlukan pada kecurigaan Fraktur Colles.',
        isCorrect: false
      },
      {
        id: 'opt-c',
        text: 'Ubah menjadi Foto Polos Humerus Sinistra Proyeksi Oblik.',
        isCorrect: false
      }
    ],
    teachingSummary:
      'Tiga komponen krusial bermasalah: (b) usia pasien wajib dicantumkan (penting juga menilai osteopenia usia lanjut), (d) alamat & nomor telepon pasien wajib ada pada standar 6 item FKUI, dan (f) permintaan foto tulang/sendi wajib mencantumkan SISI EKSTREMITAS (Dextra) untuk mencegah wrong-site error serta minimal DUA PROYEKSI ORTOGONAL (AP dan Lateral) agar angulasi dorsal khas Fraktur Colles terlihat jelas.'
  },
  {
    id: 'ref-case-04',
    shortLabel: 'Kasus 4: Syok Septik di ICU',
    title: 'Kasus Meja 4: Pasien Syok Septik & Terintubasi Tidak Mampu Berdiri',
    clinicalContext:
      'Tn. Darmawan Putra (56 tahun, lahir 09-11-1969, No. RM 25-7740, Jl. Salemba Raya No. 40, Telp keluarga 0811-7008-221) dirawat di ICU dalam kondisi syok septik dengan vasopresor, kesadaran somnolen, baru saja dipasang pipa nasotrakeal/endotrakeal (NTT/ETT), perkusi hemitoraks kanan pekak masif. Periksa draf surat rontgen berikut:',
    draftFields: {
      a_name: 'Tn. Darmawan Putra (No. RM: 25-7740)',
      b_age: '56 tahun (Laki-laki, 09-11-1969)',
      c_clinical: 'Syok septik, sesak napas, suara napas kanan menghilang & pekak; evaluasi suspek efusi pleura dextra masif dan evaluasi posisi ujung NTT/ETT.',
      d_patient_contact: 'Jl. Salemba Raya No. 40 / Telp Keluarga: 0811-7008-221',
      e_doctor_contact: '- (nama dokter, ekstensi ICU, dan tanda tangan kosong)',
      f_exam_pos: 'Foto Polos Toraks Proyeksi PA Posisi Berdiri (Erect) di ruang radiologi',
      g_contra_note: 'Pasien laki-laki kritis tidak stabil untuk mobilisasi berdiri.'
    },
    defectiveIds: ['req_doctor_contact', 'req_exam_and_projection'],
    revisionOptions: [
      {
        id: 'opt-a',
        text: 'Paksa pasien berdiri dengan bantuan perawat agar nilai CTR tetap dapat dihitung secara valid.',
        isCorrect: false
      },
      {
        id: 'opt-b',
        text: 'Lengkapi nama lengkap + nomor ekstensi/telepon & tanda tangan dokter ICU, dan sesuaikan posisi dengan kondisi hemodinamik kritis pasien menjadi: Foto Polos Toraks Proyeksi AP Posisi Telentang (Supine) Portable / Bedside.',
        isCorrect: true
      },
      {
        id: 'opt-c',
        text: 'Tunda seluruh foto rontgen sampai pasien sembuh dari syok septik minggu depan.',
        isCorrect: false
      }
    ],
    teachingSummary:
      'Sesuai catatan kelas FKUI (Kasus Proyektor #2 Syok Septik): pasien syok/terintubasi tidak stabil untuk berdiri sehingga permintaan wajib disesuaikan menjadi Foto Polos Toraks Proyeksi AP Supine Portable (bedside), disertai pencantuman nama dan nomor telepon dokter pengirim agar temuan kritis efusi masif atau malposisi ETT dapat segera dilaporkan.'
  }
];

const AUDIT_CHECKLIST_CRITERIA = [
  { id: 'req_patient_name', code: 'a', label: 'a. Nama lengkap pasien (& No. RM)' },
  { id: 'req_patient_age', code: 'b', label: 'b. Umur & tanggal lahir pasien' },
  { id: 'req_clinical_indication', code: 'c', label: 'c. Klinis / indikasi pemeriksaan' },
  { id: 'req_patient_contact', code: 'd', label: 'd. Alamat & nomor telepon pasien' },
  { id: 'req_doctor_contact', code: 'e', label: 'e. Nama, nomor telepon & paraf dokter pengirim' },
  { id: 'req_exam_and_projection', code: 'f', label: 'f. Jenis pemeriksaan, sisi anatomis & posisi/proyeksi tepat' },
  { id: 'req_pregnancy_safety', code: 'Kontraindikasi', label: 'Skrining kehamilan (Trimester I), informed consent risiko-manfaat & pelindung apron timbal' }
];

const OPAQUE_HEMITHORAX_ROWS = [
  {
    sign: 'Arah Trakea, Jantung & Mediastinum',
    effusion: 'TERDORONG ke sisi Kontralateral (menjauhi putih)',
    atelectasis: 'TERTARIK ke sisi Ipsilateral (mendekati putih)',
    consolidation: 'Tetap berada di Tengah (Midline)'
  },
  {
    sign: 'Lebar Sela Iga (Intercostal Space)',
    effusion: 'Melebar pada sisi sakit',
    atelectasis: 'Menyempit (Rib Crowding) pada sisi sakit',
    consolidation: 'Normal & simetris kanan-kiri'
  },
  {
    sign: 'Posisi Kubah Hemidiafragma',
    effusion: 'Tertekan ke bawah / tertutup perselubungan cairan',
    atelectasis: 'Terangkat / elevasi ke kranial',
    consolidation: 'Ketinggian normal (tertutup bila lobus inferior)'
  },
  {
    sign: 'Batas Atas & Air Bronchogram',
    effusion: 'Meniscus sign cekung ke atas (tegak); Air bronchogram (-)',
    atelectasis: 'Pergeseran fisura tegas; Air bronchogram (-) bila obstruksi bronkus sentral total',
    consolidation: 'Dibatasi fisura anatomis; Air bronchogram (+) khas'
  }
];

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatScriptWithPlaceholders(rawText, highlightVars) {
  const escaped = escapeHtml(rawText);
  if (!highlightVars) return escaped;
  return escaped.replace(
    /\[([^\]]+)\]/g,
    '<span class="script-placeholder-var">[$1]</span>'
  );
}

export function renderGuideView(containerEl, { initialSection = null, navigate } = {}) {
  if (!containerEl) {
    return { destroy() {} };
  }

  const state = {
    activeMatrixLayer: 'layer-1',
    activeAdeqOrgan: 'toraks',
    ctrA: 5.2,
    ctrB: 8.6,
    ctrC: 29.0,
    ctrProjMode: 'pa-erect',
    activeCoreOrgan: 'toraks',
    coreThoraxSort: 'syair',
    condOrganFilter: 'all',
    condSearchQuery: '',
    selectedDensityId: FIVE_DENSITIES[0]?.id || 'density_air',
    checkedHiddenZones: new Set(),
    activeHiddenZoneId: SEVEN_HIDDEN_ZONES[0]?.id || 'hidden_apices',
    activeSyairId: SYAIR_TEMPLATES[0].id,
    highlightSyairPlaceholders: true,
    copiedSyairId: null,
    activeReferralTab: 'audit',
    activeScenarioId: REFERRAL_AUDIT_SCENARIOS[0].id,
    selectedDefects: new Set(),
    selectedRevisionOpt: '',
    auditResult: null,
    builderFields: {
      patientName: '',
      patientAge: '',
      clinicalIndication: '',
      patientContact: '',
      doctorContact: '',
      examAndProjection: '',
      pregnancyScreened: false,
      isPregnantEmergency: false,
      leadShieldRequested: false
    },
    builderFeedback: null
  };

  let copyTimeoutId = null;

  function safeNavigate(route, params = {}) {
    if (typeof navigate === 'function') {
      navigate(route, params);
    } else {
      const qs = params.caseId ? `?case=${encodeURIComponent(params.caseId)}` : '';
      window.location.hash = `#${route}${qs}`;
    }
  }

  function renderCaseQuickButtons(caseIds = []) {
    if (!Array.isArray(caseIds) || caseIds.length === 0) return '';
    return caseIds
      .map((cid) => {
        const cObj = typeof getCaseById === 'function' ? getCaseById(cid) : null;
        const shortNum = cObj ? `#${String(cObj.number).padStart(2, '0')}` : cid.toUpperCase();
        const label = cObj ? `Latih Kasus ${shortNum}` : `Latih ${cid}`;
        return `
          <button type="button" class="btn btn-secondary btn-sm" data-jump-route="kasus" data-jump-case="${escapeHtml(cid)}">
            ${escapeHtml(label)}
          </button>
          <button type="button" class="btn btn-ghost btn-sm" data-jump-route="triage" data-jump-case="${escapeHtml(cid)}">
            Triage ${escapeHtml(shortNum)}
          </button>
        `;
      })
      .join('');
  }

  /* ========================================================================
     Sub-renderers per Interactive Panel
     ======================================================================== */

  function renderMatrixLayerContent() {
    if (state.activeMatrixLayer === 'layer-1') {
      return `
        <div class="callout callout-info" style="margin-bottom: var(--space-4);">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M12 16v-4M12 8h.01"></path>
          </svg>
          <div>
            <strong>Lapis 1 Berlaku Universal:</strong> Keempat langkah pra-baca di bawah selalu diucapkan sama persis baik saat Anda menghadapi Foto Toraks, Foto Tulang/Sendi, maupun Foto Polos Abdomen/BNO.
          </div>
        </div>
        <div class="grid-2">
          ${RITUAL_ITEMS.map(
            (item) => `
              <article class="card-elevated" style="display: flex; flex-direction: column; justify-content: space-between; gap: var(--space-3);">
                <div>
                  <div style="display: flex; align-items: center; justify-content: space-between; gap: var(--space-2); margin-bottom: var(--space-2);">
                    <span class="badge badge-core">Langkah Pra-Baca #${item.number}</span>
                    <span class="font-mono" style="font-size: var(--text-xs); color: var(--text-muted);">${escapeHtml(item.id)}</span>
                  </div>
                  <h3 style="font-size: var(--text-base); margin-bottom: var(--space-2);">${escapeHtml(item.title)}</h3>
                  <p style="font-size: var(--text-sm); color: var(--text-secondary);">${escapeHtml(item.actionDetail)}</p>
                </div>
                <div>
                  <div style="padding: var(--space-3); background: var(--bg-app); border-radius: var(--radius-sm); border: 1px solid var(--border-subtle); margin-bottom: var(--space-2);">
                    <div style="font-size: var(--text-xs); font-weight: 700; color: var(--accent-primary); margin-bottom: 4px;">Kalimat Lisan Baku FKUI:</div>
                    <div style="font-size: var(--text-xs); font-style: italic; color: var(--text-primary);">"${escapeHtml(item.verbalScript)}"</div>
                  </div>
                  <div style="font-size: var(--text-xs); color: var(--score-0-text);">
                    <strong>Jebakan Pengurang Nilai:</strong> ${escapeHtml(item.commonMistake)}
                  </div>
                </div>
              </article>
            `
          ).join('')}
        </div>
      `;
    }

    if (state.activeMatrixLayer === 'layer-2') {
      const adeqItems = ADEQUACY_FRAMEWORKS[state.activeAdeqOrgan] || ADEQUACY_FRAMEWORKS.toraks;
      const ratioPct = state.ctrC > 0 ? (((state.ctrA + state.ctrB) / state.ctrC) * 100).toFixed(1) : '0.0';
      const numericRatio = Number(ratioPct);

      let ctrVerdictHtml = '';
      if (state.ctrProjMode === 'ap-supine') {
        ctrVerdictHtml = `
          <div class="callout callout-danger" style="margin-top: var(--space-3);">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"></path>
              <line x1="12" y1="9" x2="12" y2="13"></line>
              <line x1="12" y1="17" x2="12.01" y2="17"></line>
            </svg>
            <div>
              <strong>CTR TIDAK VALID (Proyeksi AP / Supine):</strong> Meskipun rasio terukur <span class="font-mono">${ratioPct}%</span>, pada proyeksi AP jantung berada jauh dari kaset sehingga mengalami magnifikasi geometris. Ucapkan: <em>"Ukuran jantung sulit dievaluasi dengan CTR karena proyeksi AP menyebabkan magnifikasi."</em>
            </div>
          </div>
        `;
      } else if (state.ctrProjMode === 'silhouette-obscured') {
        ctrVerdictHtml = `
          <div class="callout callout-warn" style="margin-top: var(--space-3);">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            <div>
              <strong>CTR TIDAK DAPAT DIEVALUASI (Silhouette Sign Efusi/Konsolidasi):</strong> Bila batas kanan atau kiri jantung tertutup perselubungan masif (seperti Kasus Proyektor #2 FKUI), titik A atau B tidak terlihat. Laporkan: <em>"Batas jantung tertutup perselubungan sehingga CTR tidak dapat dievaluasi, namun tampak jantung terdorong ke kontralateral."</em>
            </div>
          </div>
        `;
      } else {
        const isCardiomegaly = numericRatio > 50;
        ctrVerdictHtml = `
          <div class="callout ${isCardiomegaly ? 'callout-warn' : 'callout-success'}" style="margin-top: var(--space-3);">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 6 9 17l-5-5"></path>
            </svg>
            <div>
              <strong>CTR VALID pada PA Erect (<span class="font-mono">${ratioPct}%</span>):</strong> ${
                isCardiomegaly
                  ? 'Nilai CTR > 50% memenuhi kriteria radiologis Kardiomegali dewasa. Lanjutkan mengecek letak apeks (LVH vs RVH), pinggang jantung (LAE), aorta, dan tanda bendungan paru!'
                  : 'Nilai CTR <= 50% menunjukkan ukuran jantung dalam batas normal pada proyeksi PA erect dengan inspirasi cukup.'
              }
            </div>
          </div>
        `;
      }

      return `
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-3); margin-bottom: var(--space-4);">
          <div style="display: flex; flex-wrap: wrap; gap: var(--space-2);" role="group" aria-label="Pilih modalitas untuk Lapis 2 Kelayakan">
            <button type="button" class="tab-btn ${state.activeAdeqOrgan === 'toraks' ? 'is-active' : ''}" aria-pressed="${state.activeAdeqOrgan === 'toraks'}" data-adeq-organ="toraks">Toraks (PIRA / PRIMA)</button>
            <button type="button" class="tab-btn ${state.activeAdeqOrgan === 'muskuloskeletal' ? 'is-active' : ''}" aria-pressed="${state.activeAdeqOrgan === 'muskuloskeletal'}" data-adeq-organ="muskuloskeletal">Tulang &amp; Sendi (Rule of Twos)</button>
            <button type="button" class="tab-btn ${state.activeAdeqOrgan === 'abdomen' ? 'is-active' : ''}" aria-pressed="${state.activeAdeqOrgan === 'abdomen'}" data-adeq-organ="abdomen">Abdomen 3 Posisi (Pengayaan)</button>
            <button type="button" class="tab-btn ${state.activeAdeqOrgan === 'urologi' ? 'is-active' : ''}" aria-pressed="${state.activeAdeqOrgan === 'urologi'}" data-adeq-organ="urologi">BNO Urologi 1 Posisi (Pengayaan)</button>
          </div>
        </div>

        <div class="grid-2" style="margin-bottom: var(--space-6);">
          ${adeqItems
            .map(
              (item) => `
                <article class="card-elevated">
                  <div style="display: flex; align-items: center; justify-content: space-between; gap: var(--space-2); margin-bottom: var(--space-2);">
                    <span class="badge badge-core badge-mono">${escapeHtml(item.code)}</span>
                    <span style="font-size: var(--text-xs); color: var(--text-muted);">${escapeHtml(item.framework)}</span>
                  </div>
                  <h3 style="font-size: var(--text-base); margin-bottom: var(--space-2);">${escapeHtml(item.title)}</h3>
                  <p style="font-size: var(--text-xs); color: var(--text-secondary); margin-bottom: var(--space-3);">${escapeHtml(item.criteria)}</p>
                  <div style="padding: var(--space-2) var(--space-3); background: var(--bg-app); border-radius: var(--radius-xs); border: 1px solid var(--border-subtle); font-size: var(--text-xs); margin-bottom: var(--space-2);">
                    <strong style="color: var(--accent-primary);">Ucapkan:</strong> "${escapeHtml(item.oralScript)}"
                  </div>
                  <p style="font-size: var(--text-xs); color: var(--score-1-text); margin: 0;">
                    <strong>Implikasi Jebakan:</strong> ${escapeHtml(item.diagnosticImpact)}
                  </p>
                </article>
              `
            )
            .join('')}
        </div>

        ${
          state.activeAdeqOrgan === 'toraks'
            ? `
              <div class="card-elevated" style="margin-bottom: var(--space-5);">
                <div class="card-header">
                  <div>
                    <h3 class="card-title">Tabel Resmi Pembeda Proyeksi Foto Toraks PA Erect vs AP Supine</h3>
                    <p class="card-subtitle">Pertanyaan wajib nomor 1 diskusi kelas reguler KKD Radiologi FKUI ("What is the projection of the exam? Why?")</p>
                  </div>
                  <button type="button" class="btn btn-secondary btn-sm" data-jump-route="kasus" data-jump-case="cxr-02">Buka Contoh Kasus AP (#02)</button>
                </div>
                <div class="clinical-table-wrap">
                  <table class="clinical-table">
                    <thead>
                      <tr>
                        <th>Parameter Anatomi / Teknis</th>
                        <th>Proyeksi PA (Posteroanterior) Erect</th>
                        <th>Proyeksi AP (Anteroposterior) / Supine</th>
                        <th>Catatan Klinis Penguji FKUI</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${PA_VS_AP_TABLE.map(
                        (row) => `
                          <tr>
                            <td><strong>${escapeHtml(row.parameter)}</strong></td>
                            <td>${escapeHtml(row.paErect)}</td>
                            <td>${escapeHtml(row.apSupine)}</td>
                            <td style="color: var(--text-secondary); font-size: var(--text-xs);">${escapeHtml(row.clinicalImplication)}</td>
                          </tr>
                        `
                      ).join('')}
                    </tbody>
                  </table>
                </div>
              </div>

              <div class="card-elevated">
                <div class="card-header">
                  <div>
                    <h3 class="card-title">Simulator Rumus &amp; Validitas CTR: (A + B) / C x 100%</h3>
                    <p class="card-subtitle">Uji kapan angka CTR boleh dipakai menegakkan kardiomegali dan kapan dilarang oleh rubrik FKUI</p>
                  </div>
                  <span class="badge badge-mono" style="font-size: var(--text-sm);">CTR = ${ratioPct}%</span>
                </div>

                <div style="display: flex; flex-wrap: wrap; gap: var(--space-2); margin-bottom: var(--space-4);" role="group" aria-label="Kondisi proyeksi simulasi CTR">
                  <button type="button" class="tab-btn ${state.ctrProjMode === 'pa-erect' ? 'is-active' : ''}" aria-pressed="${state.ctrProjMode === 'pa-erect'}" data-ctr-mode="pa-erect">Proyeksi PA Erect Adekuat</button>
                  <button type="button" class="tab-btn ${state.ctrProjMode === 'ap-supine' ? 'is-active' : ''}" aria-pressed="${state.ctrProjMode === 'ap-supine'}" data-ctr-mode="ap-supine">Proyeksi AP / Supine</button>
                  <button type="button" class="tab-btn ${state.ctrProjMode === 'silhouette-obscured' ? 'is-active' : ''}" aria-pressed="${state.ctrProjMode === 'silhouette-obscured'}" data-ctr-mode="silhouette-obscured">Batas Jantung Tertutup Efusi</button>
                </div>

                <div class="grid-3">
                  <div class="form-group" style="margin-bottom: 0;">
                    <label for="slider-ctr-a" class="form-label">Jarak A (Midline ke Batas Kanan): <span class="font-mono">${state.ctrA.toFixed(1)} cm</span></label>
                    <input id="slider-ctr-a" type="range" min="2.5" max="10.0" step="0.1" value="${state.ctrA}">
                  </div>
                  <div class="form-group" style="margin-bottom: 0;">
                    <label for="slider-ctr-b" class="form-label">Jarak B (Midline ke Batas Kiri): <span class="font-mono">${state.ctrB.toFixed(1)} cm</span></label>
                    <input id="slider-ctr-b" type="range" min="5.0" max="15.0" step="0.1" value="${state.ctrB}">
                  </div>
                  <div class="form-group" style="margin-bottom: 0;">
                    <label for="slider-ctr-c" class="form-label">Diameter Dalam Toraks C: <span class="font-mono">${state.ctrC.toFixed(1)} cm</span></label>
                    <input id="slider-ctr-c" type="range" min="22.0" max="36.0" step="0.5" value="${state.ctrC}">
                  </div>
                </div>
                ${ctrVerdictHtml}
              </div>
            `
            : ''
        }
      `;
    }

    if (state.activeMatrixLayer === 'layer-3') {
      const rawCoreList = CORE_ITEMS_BY_ORGAN[state.activeCoreOrgan] || CORE_ITEMS_BY_ORGAN.toraks;
      const sortedCoreList =
        state.activeCoreOrgan === 'toraks' && state.coreThoraxSort === 'abcdef'
          ? [...rawCoreList].sort((a, b) => String(a.abcdefTag).localeCompare(String(b.abcdefTag)))
          : rawCoreList;

      const isEnrichmentOrgan = state.activeCoreOrgan === 'abdomen' || state.activeCoreOrgan === 'urologi';

      return `
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-3); margin-bottom: var(--space-4);">
          <div style="display: flex; flex-wrap: wrap; gap: var(--space-2);" role="group" aria-label="Pilih organ untuk Lapis 3 Item Inti">
            <button type="button" class="tab-btn ${state.activeCoreOrgan === 'toraks' ? 'is-active' : ''}" aria-pressed="${state.activeCoreOrgan === 'toraks'}" data-core-organ="toraks">Toraks Inti FKUI (11 Item)</button>
            <button type="button" class="tab-btn ${state.activeCoreOrgan === 'muskuloskeletal' ? 'is-active' : ''}" aria-pressed="${state.activeCoreOrgan === 'muskuloskeletal'}" data-core-organ="muskuloskeletal">Tulang &amp; Sendi Inti FKUI (6 Item)</button>
            <button type="button" class="tab-btn ${state.activeCoreOrgan === 'abdomen' ? 'is-active' : ''}" aria-pressed="${state.activeCoreOrgan === 'abdomen'}" data-core-organ="abdomen">Abdomen Akut (8 Item - Pengayaan)</button>
            <button type="button" class="tab-btn ${state.activeCoreOrgan === 'urologi' ? 'is-active' : ''}" aria-pressed="${state.activeCoreOrgan === 'urologi'}" data-core-organ="urologi">BNO Urologi (8 Item - Pengayaan)</button>
          </div>

          ${
            state.activeCoreOrgan === 'toraks'
              ? `
                <div style="display: flex; align-items: center; gap: var(--space-2);" role="group" aria-label="Urutan baca foto toraks">
                  <button type="button" class="btn ${state.coreThoraxSort === 'syair' ? 'btn-primary' : 'btn-secondary'} btn-sm" data-thorax-sort="syair">Urutan Syair Final (1-11)</button>
                  <button type="button" class="btn ${state.coreThoraxSort === 'abcdef' ? 'btn-primary' : 'btn-secondary'} btn-sm" data-thorax-sort="abcdef"> Kelompok A-B-C-D-E-F</button>
                </div>
              `
              : ''
          }
        </div>

        ${
          isEnrichmentOrgan
            ? `
              <div class="callout callout-warn" style="margin-bottom: var(--space-4);">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M12 16v-4M12 8h.01"></path>
                </svg>
                <div>
                  <strong>Catatan Cakupan Kurikulum (Pengayaan Lintas-Organ):</strong> Dokumen Penyamaan Persepsi OSCE KKD 3 FKUI berfokus inti pada <strong>Foto Toraks</strong> dan <strong>Foto Tulang/Sendi</strong>. Daftar 8 item Foto Abdomen/BNO ini disediakan sebagai pembanding agar Anda tidak mencampuradukkan item abdomen (seperti psoas line atau aturan usus 3-6-9) saat membaca foto toraks atau tulang.
                </div>
              </div>
            `
            : ''
        }

        <div class="clinical-table-wrap">
          <table class="clinical-table">
            <thead>
              <tr>
                <th style="width: 72px;">Urutan</th>
                <th style="width: 22%;">Struktur Anatomi &amp; Tag</th>
                <th style="width: 28%;">Apa yang Dinilai Secara Sistematis</th>
                <th style="width: 28%;">Kalimat Pelaporan Normal (Pertinent Normal)</th>
                <th>Kata Kunci Abnormal (Pemicu Lapis 4)</th>
              </tr>
            </thead>
            <tbody>
              ${sortedCoreList
                .map(
                  (item) => `
                    <tr>
                      <td>
                        <span class="badge badge-core badge-mono">#${String(item.stepNumber).padStart(2, '0')}</span>
                      </td>
                      <td>
                        <strong>${escapeHtml(item.title)}</strong>
                        <div style="margin-top: 4px;">
                          <span class="badge badge-mono">${escapeHtml(item.abcdefTag)}</span>
                        </div>
                      </td>
                      <td style="color: var(--text-secondary); font-size: var(--text-xs);">${escapeHtml(item.whatToAssess)}</td>
                      <td style="font-size: var(--text-xs); font-style: italic;">"${escapeHtml(item.normalScript)}"</td>
                      <td>
                        <div style="display: flex; flex-wrap: wrap; gap: 4px;">
                          ${(item.abnormalKeywords || [])
                            .map((kw) => `<span class="badge" style="font-weight: 500;">${escapeHtml(kw)}</span>`)
                            .join('')}
                        </div>
                      </td>
                    </tr>
                  `
                )
                .join('')}
            </tbody>
          </table>
        </div>

        ${
          state.activeCoreOrgan === 'muskuloskeletal'
            ? `
              <div class="card-elevated" style="margin-top: var(--space-5);">
                <h3 style="font-size: var(--text-base); margin-bottom: var(--space-2);">Ringkasan Klasifikasi Fraktur Tulang Panjang (Penyamaan Persepsi FKUI Hlm. 43-44)</h3>
                <div class="grid-2" style="font-size: var(--text-xs); color: var(--text-secondary);">
                  <div>
                    <p><strong>1. Keutuhan Korteks:</strong> Fraktur Komplit (menembus kedua sisi korteks) vs Fraktur Inkomplit khas anak (<em>Greenstick</em>: satu korteks patah, sisi lawan melengkung; <em>Torus/Buckle</em>: tekukan kompresi metafisis; <em>Fissura</em>).</p>
                    <p><strong>2. Arah Garis &amp; Fragmen:</strong> Transversal (tegak lurus), Oblik (miring), Spiral (melingkar akibat torsi), Kominutif (>= 3 fragmen), Segmental, Avulsi.</p>
                  </div>
                  <div>
                    <p><strong>3. Konvensi Kedudukan Fragmen:</strong> Selalu sebut posisi <strong>fragmen DISTAL terhadap fragmen PROKSIMAL</strong> (undisplaced vs angulasi dorsal/volar/varus/valgus, translasi, overriding/shortening).</p>
                    <p><strong>4. Eponim Klasik Ujian:</strong> <strong>Colles</strong> (distal radius + angulasi dorsal <em>dinner-fork</em>) vs <strong>Smith</strong> (angulasi volar); <strong>Monteggia</strong> (fraktur proksimal ulna + dislokasi kaput radii) vs <strong>Galeazzi</strong> (fraktur distal radius + dislokasi DRUJ).</p>
                  </div>
                </div>
              </div>
            `
            : ''
        }
      `;
    }

    // Layer 4: Conditional Pathology ("Jika melihat X, WAJIB laporkan Y!")
    const thoraxRuleCount = CONDITIONAL_PATHOLOGY_RULES.filter((r) => r.organCategory === 'toraks').length;
    const mskRuleCount = CONDITIONAL_PATHOLOGY_RULES.filter((r) => r.organCategory === 'muskuloskeletal').length;
    const enrichRuleCount = CONDITIONAL_PATHOLOGY_RULES.filter((r) => Boolean(r.isEnrichment)).length;
    const query = state.condSearchQuery.trim().toLowerCase();
    const filteredRules = CONDITIONAL_PATHOLOGY_RULES.filter((rule) => {
      if (state.condOrganFilter === 'toraks' && rule.organCategory !== 'toraks') return false;
      if (state.condOrganFilter === 'muskuloskeletal' && rule.organCategory !== 'muskuloskeletal') return false;
      if (state.condOrganFilter === 'enrichment' && !rule.isEnrichment) return false;

      if (!query) return true;
      const haystack = [
        rule.title,
        rule.ifYouSee,
        rule.keyDifferentialsNote,
        rule.exampleScript,
        ...(rule.mustReportItems || []).map((m) => `${m.label} ${m.detail}`)
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });

    return `
      <div class="card-elevated" style="margin-bottom: var(--space-5);">
        <h3 style="font-size: var(--text-base); margin-bottom: var(--space-2);">Tabel Kontras Emas OSCE: "Hemitoraks Putih (Opaque Hemithorax)"</h3>
        <p style="font-size: var(--text-xs); color: var(--text-secondary); margin-bottom: var(--space-3);">
          Pembeda utama yang selalu ditanyakan penguji ketika satu sisi lapang paru tampak radioopak luas: perhatikan arah trakea, jantung, dan lebar sela iga!
        </p>
        <div class="clinical-table-wrap">
          <table class="clinical-table">
            <thead>
              <tr>
                <th>Tanda Pembeda Radiologis</th>
                <th>Efusi Pleura Masif</th>
                <th>Atelektasis Masif</th>
                <th>Konsolidasi Pneumonia Lobaris</th>
              </tr>
            </thead>
            <tbody>
              ${OPAQUE_HEMITHORAX_ROWS.map(
                (r) => `
                  <tr>
                    <td><strong>${escapeHtml(r.sign)}</strong></td>
                    <td>${escapeHtml(r.effusion)}</td>
                    <td>${escapeHtml(r.atelectasis)}</td>
                    <td>${escapeHtml(r.consolidation)}</td>
                  </tr>
                `
              ).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div style="display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: var(--space-3); margin-bottom: var(--space-4);">
        <div style="display: flex; flex-wrap: wrap; gap: var(--space-2);" role="group" aria-label="Filter organ aturan kondisional">
          <button type="button" class="tab-btn ${state.condOrganFilter === 'all' ? 'is-active' : ''}" aria-pressed="${state.condOrganFilter === 'all'}" data-cond-filter="all">Semua Paket (${CONDITIONAL_PATHOLOGY_RULES.length})</button>
          <button type="button" class="tab-btn ${state.condOrganFilter === 'toraks' ? 'is-active' : ''}" aria-pressed="${state.condOrganFilter === 'toraks'}" data-cond-filter="toraks">Toraks Inti (${thoraxRuleCount})</button>
          <button type="button" class="tab-btn ${state.condOrganFilter === 'muskuloskeletal' ? 'is-active' : ''}" aria-pressed="${state.condOrganFilter === 'muskuloskeletal'}" data-cond-filter="muskuloskeletal">Tulang &amp; Sendi Inti (${mskRuleCount})</button>
          <button type="button" class="tab-btn ${state.condOrganFilter === 'enrichment' ? 'is-active' : ''}" aria-pressed="${state.condOrganFilter === 'enrichment'}" data-cond-filter="enrichment">Pengayaan Abdomen/Uro (${enrichRuleCount})</button>
        </div>

        <div style="min-width: min(100%, 290px); flex: 0 1 340px;">
          <label for="cond-search-input" class="form-label" style="display: block; margin-bottom: 4px; font-size: var(--text-xs);">Cari patologi atau tanda (mis. meniscus, kavitas, Colles):</label>
          <input id="cond-search-input" type="search" class="form-input" placeholder="Ketik kata kunci patologi..." value="${escapeHtml(state.condSearchQuery)}">
        </div>
      </div>

      ${
        filteredRules.length === 0
          ? `
            <div class="empty-state">
              <h3 class="state-title">Tidak Ditemukan Paket Kondisional</h3>
              <p class="state-desc">Tidak ada aturan "Jika Melihat X, Wajib Laporkan Y" yang cocok dengan kata kunci "${escapeHtml(state.condSearchQuery)}" pada filter saat ini.</p>
              <div class="state-actions">
                <button type="button" class="btn btn-primary" id="btn-reset-cond-filter">Reset Filter &amp; Pencarian</button>
              </div>
            </div>
          `
          : `
            <div class="grid-2">
              ${filteredRules
                .map(
                  (rule) => `
                    <article class="card-elevated" style="display: flex; flex-direction: column; justify-content: space-between; gap: var(--space-3);">
                      <div>
                        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-2); margin-bottom: var(--space-2);">
                          <span class="badge ${rule.isEnrichment ? 'badge-enrichment' : 'badge-core'}">
                            ${rule.isEnrichment ? 'Pengayaan Lintas-Organ' : `Inti FKUI - ${rule.organCategory.toUpperCase()}`}
                          </span>
                          <span class="font-mono" style="font-size: var(--text-xs); color: var(--text-muted);">${escapeHtml(rule.id)}</span>
                        </div>
                        <h3 style="font-size: var(--text-base); margin-bottom: var(--space-2);">${escapeHtml(rule.title)}</h3>
                        <div style="padding: var(--space-2) var(--space-3); background: var(--accent-subtle); border: 1px solid var(--badge-core-border); border-radius: var(--radius-xs); font-size: var(--text-xs); margin-bottom: var(--space-3);">
                          <strong>Jika Melihat:</strong> ${escapeHtml(rule.ifYouSee)}
                        </div>
                        <div style="font-size: var(--text-xs); font-weight: 700; margin-bottom: 6px;">WAJIB Laporkan Sub-Item Berikut:</div>
                        <ul style="margin: 0 0 var(--space-3) 0; padding-left: 1.15rem; font-size: var(--text-xs); color: var(--text-secondary); display: flex; flex-direction: column; gap: 6px;">
                          ${(rule.mustReportItems || [])
                            .map(
                              (sub) =>
                                `<li><strong style="color: var(--text-primary);">${escapeHtml(sub.label)}:</strong> ${escapeHtml(sub.detail)}</li>`
                            )
                            .join('')}
                        </ul>
                        <p style="font-size: var(--text-xs); color: var(--score-1-text); margin-bottom: var(--space-2);">
                          <strong>Pembeda Kunci:</strong> ${escapeHtml(rule.keyDifferentialsNote)}
                        </p>
                      </div>

                      <div>
                        <div style="padding: var(--space-2) var(--space-3); background: var(--bg-app); border-radius: var(--radius-xs); border: 1px solid var(--border-subtle); font-size: var(--text-xs); font-style: italic; margin-bottom: var(--space-3);">
                          "${escapeHtml(rule.exampleScript)}"
                        </div>
                        <div style="display: flex; flex-wrap: wrap; gap: var(--space-2);">
                          ${renderCaseQuickButtons(rule.relatedCaseIds)}
                        </div>
                      </div>
                    </article>
                  `
                )
                .join('')}
            </div>
          `
      }
    `;
  }

  function renderDensityAndHiddenZonesSection() {
    const selectedDensity =
      FIVE_DENSITIES.find((d) => d.id === state.selectedDensityId) || FIVE_DENSITIES[0];
    const activeZone =
      SEVEN_HIDDEN_ZONES.find((z) => z.id === state.activeHiddenZoneId) || SEVEN_HIDDEN_ZONES[0];

    const hotspotCoords = [
      { id: 'hidden_apices', num: 1, cx: 88, cy: 42 },
      { id: 'hidden_retroclavicular', num: 2, cx: 152, cy: 56 },
      { id: 'hidden_hila', num: 3, cx: 118, cy: 98 },
      { id: 'hidden_retrocardiac', num: 4, cx: 144, cy: 142 },
      { id: 'hidden_subdiaphragmatic', num: 5, cx: 78, cy: 174 },
      { id: 'hidden_devices', num: 6, cx: 120, cy: 66 },
      { id: 'hidden_prior_films', num: 7, cx: 196, cy: 118 }
    ];

    return `
      <div class="grid-2">
        <!-- 5 Radiographic Densities Strip -->
        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">Spektrum 5 Densitas Dasar Sinar-X</h2>
              <p class="card-subtitle">Dari paling radiolusen (hitam pekat) hingga paling radioopak (putih cemerlang) sesuai catatan kuliah KKD Radiologi FKUI</p>
            </div>
          </div>

          <div class="density-strip" role="group" aria-label="Pilih salah satu dari 5 densitas dasar radiologi">
            ${FIVE_DENSITIES.map((d) => {
              const isSelected = d.id === selectedDensity.id;
              const chipTextColor = d.order <= 2 ? '#EDF2F7' : '#0B0F14';
              return `
                <button type="button" class="density-swatch-btn" aria-pressed="${isSelected}" data-density-id="${escapeHtml(d.id)}">
                  <div class="density-chip-preview" style="background-color: ${escapeHtml(d.grayHex)}; color: ${chipTextColor};">
                    <span>#${d.order}</span>
                    <span>${d.order === 1 ? 'LUSEN' : d.order === 5 ? 'OPAK' : ''}</span>
                  </div>
                  <div>
                    <div style="font-size: var(--text-xs); font-weight: 700;">${escapeHtml(d.name)}</div>
                    <div style="font-size: 0.7rem; color: var(--text-muted); margin-top: 2px;">${escapeHtml(d.radiographicTerm)}</div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>

          <div class="card-elevated">
            <div style="display: flex; align-items: center; justify-content: space-between; gap: var(--space-2); margin-bottom: var(--space-2);">
              <h3 style="font-size: var(--text-base); margin: 0;">${escapeHtml(selectedDensity.label)}</h3>
              <span class="badge badge-mono">${escapeHtml(selectedDensity.radiographicTerm)}</span>
            </div>
            <p style="font-size: var(--text-sm); color: var(--text-secondary);">${escapeHtml(selectedDensity.appearance)}</p>
            <p style="font-size: var(--text-xs); margin-bottom: var(--space-2);">
              <strong>Struktur Anatomis Normal:</strong> ${escapeHtml(selectedDensity.examples)}
            </p>
            <p style="font-size: var(--text-xs); margin-bottom: var(--space-2);">
              <strong>Contoh Temuan Patologis:</strong> ${escapeHtml(selectedDensity.clinicalExamples)}
            </p>
            <div class="callout callout-info" style="font-size: var(--text-xs);">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 16v-4M12 8h.01"></path>
              </svg>
              <div>${escapeHtml(selectedDensity.fkuiNote)}</div>
            </div>
          </div>
        </div>

        <!-- 7 Hidden Zones ("Cek Terakhir") -->
        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">Cek Terakhir: 7 Zona Tersembunyi FKUI</h2>
              <p class="card-subtitle">Pindai cepat 15 detik sebelum mengucapkan Kesan Overall agar bebas jebakan Satisfaction of Search (hlm. 45)</p>
            </div>
            <span class="badge badge-core badge-mono">${state.checkedHiddenZones.size}/7 Zona Dicek</span>
          </div>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 195px), 1fr)); gap: var(--space-3); align-items: start; margin-bottom: var(--space-3);">
            <!-- Illuminator Schematic SVG -->
            <div style="background: var(--bg-lightbox); border: 1px solid var(--border-strong); border-radius: var(--radius-sm); padding: var(--space-2);">
              <div class="font-mono" style="display: flex; justify-content: space-between; font-size: 0.68rem; color: var(--text-muted-on-lightbox); margin-bottom: 4px;">
                <span>[R] DEXTRA</span>
                <span>CEK 7 ZONA</span>
                <span>[L] SINISTRA</span>
              </div>
              <svg viewBox="0 0 240 210" width="240" height="210" style="width: 100%; height: auto; display: block;" role="img" aria-label="Peta skematik 7 zona tersembunyi pada foto toraks">
                <!-- Lung fields & cardiac silhouette schematic -->
                <rect x="8" y="8" width="224" height="194" rx="6" fill="#0A0E14" stroke="#253140" stroke-width="1.5"></rect>
                <path d="M112 26 C75 28, 46 62, 44 152 C68 140, 95 144, 112 156 Z" fill="#141C26" stroke="#38495E" stroke-width="1.4"></path>
                <path d="M128 26 C165 28, 194 62, 196 152 C172 140, 145 144, 128 156 Z" fill="#141C26" stroke="#38495E" stroke-width="1.4"></path>
                <!-- Trachea -->
                <rect x="116" y="18" width="8" height="68" rx="3" fill="#070A0F" stroke="#4E6580" stroke-width="1"></rect>
                <!-- Clavicles -->
                <path d="M52 48 Q84 56 113 58" fill="none" stroke="#7F93A8" stroke-width="2.5"></path>
                <path d="M188 48 Q156 56 127 58" fill="none" stroke="#7F93A8" stroke-width="2.5"></path>
                <!-- Heart silhouette -->
                <path d="M110 88 C98 98, 96 135, 102 154 L158 154 C166 132, 154 96, 126 88 Z" fill="#2A3748" stroke="#587291" stroke-width="1.3"></path>
                <!-- Diaphragm domes -->
                <path d="M42 156 Q78 136 116 158" fill="none" stroke="#9FB0C2" stroke-width="2"></path>
                <path d="M124 162 Q160 144 198 160" fill="none" stroke="#9FB0C2" stroke-width="2"></path>

                ${hotspotCoords
                  .map((pt) => {
                    const isActive = pt.id === activeZone.id;
                    const isChecked = state.checkedHiddenZones.has(pt.id);
                    const fillCol = isActive ? '#22B8CF' : isChecked ? '#2FB344' : '#19222D';
                    const textCol = isActive ? '#061317' : '#EDF2F7';
                    return `
                      <g data-zone-hotspot="${pt.id}" role="button" tabindex="0" aria-label="Zona tersembunyi ${pt.num}">
                        <circle cx="${pt.cx}" cy="${pt.cy}" r="${isActive ? 12 : 10}" fill="${fillCol}" stroke="#EDF2F7" stroke-width="1.6"></circle>
                        <text x="${pt.cx}" y="${pt.cy + 4}" text-anchor="middle" fill="${textCol}" font-family="IBM Plex Mono, monospace" font-size="10" font-weight="700">${pt.num}</text>
                      </g>
                    `;
                  })
                  .join('')}
              </svg>
            </div>

            <!-- Active Zone Detail Box -->
            <div class="card-elevated">
              <div style="display: flex; align-items: center; justify-content: space-between; gap: var(--space-2); margin-bottom: var(--space-2);">
                <span class="badge badge-core">Zona #${activeZone.number}</span>
                <button type="button" class="btn ${state.checkedHiddenZones.has(activeZone.id) ? 'btn-primary' : 'btn-secondary'} btn-sm" data-toggle-zone="${escapeHtml(activeZone.id)}">
                  ${state.checkedHiddenZones.has(activeZone.id) ? 'Sudah Dicek' : 'Tandai Sudah Cek'}
                </button>
              </div>
              <h3 style="font-size: var(--text-base); margin-bottom: var(--space-1);">${escapeHtml(activeZone.title)}</h3>
              <p style="font-size: var(--text-xs); color: var(--text-secondary); margin-bottom: var(--space-2);">${escapeHtml(activeZone.whatToLookFor)}</p>
              <div style="font-size: var(--text-xs); margin-bottom: var(--space-2);">
                <strong>Sering Luput:</strong> ${(activeZone.missedPathologies || []).map(escapeHtml).join(' | ')}
              </div>
              <div style="font-size: var(--text-xs); color: var(--accent-primary); font-weight: 600;">
                Pertanyaan Mandiri: ${escapeHtml(activeZone.checkPrompt)}
              </div>
            </div>
          </div>

          <div style="display: flex; flex-wrap: wrap; gap: var(--space-1);" role="group" aria-label="Daftar 7 zona tersembunyi">
            ${SEVEN_HIDDEN_ZONES.map((z) => {
              const isSelected = z.id === activeZone.id;
              const isDone = state.checkedHiddenZones.has(z.id);
              return `
                <button type="button" class="btn ${isSelected ? 'btn-primary' : 'btn-secondary'} btn-sm" data-select-zone="${escapeHtml(z.id)}">
                  <span>${z.number}. ${escapeHtml(z.zone)}</span>
                  ${isDone ? '<span class="font-mono">[OK]</span>' : ''}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderSyairFinalSection() {
    const activeTpl =
      SYAIR_TEMPLATES.find((t) => t.id === state.activeSyairId) || SYAIR_TEMPLATES[0];

    return `
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Template Skrip Lisan "Syair Final" FKUI Siap Ucap</h2>
            <p class="card-subtitle">Susunan kalimat sistematis berbahasa Indonesia medis baku FKUI agar bicara lancar di bawah 2,5 menit tanpa kehilangan poin rubrik</p>
          </div>
          <label class="checkbox-card" style="padding: var(--space-2) var(--space-3); min-height: 44px; align-items: center;">
            <input type="checkbox" id="chk-highlight-vars" ${state.highlightSyairPlaceholders ? 'checked' : ''}>
            <span style="font-size: var(--text-xs); font-weight: 600;">Sorot [Variabel Kasus]</span>
          </label>
        </div>

        <div class="tabs" role="tablist" aria-label="Pilih template Syair Final">
          ${SYAIR_TEMPLATES.map((tpl) => {
            const selected = tpl.id === activeTpl.id;
            return `
              <button type="button" class="tab-btn ${selected ? 'is-active' : ''}" role="tab" aria-selected="${selected}" data-syair-id="${escapeHtml(tpl.id)}">
                ${escapeHtml(tpl.label)}
              </button>
            `;
          }).join('')}
        </div>

        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-3); margin-bottom: var(--space-3);">
          <div>
            <div style="display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2); margin-bottom: 4px;">
              <span class="badge ${activeTpl.badgeClass}">${escapeHtml(activeTpl.badge)}</span>
              <span class="badge badge-mono">Target Bicara: ${escapeHtml(activeTpl.targetTime)}</span>
            </div>
            <p style="font-size: var(--text-sm); color: var(--text-secondary); margin: 0;">${escapeHtml(activeTpl.summary)}</p>
          </div>

          <div style="display: flex; flex-wrap: wrap; gap: var(--space-2);">
            <button type="button" class="btn btn-primary" id="btn-copy-syair">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="9" y="9" width="13" height="13" rx="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
              </svg>
              <span>${state.copiedSyairId === activeTpl.id ? 'Tersalin ke Papan Klip' : 'Salin Skrip Lisan'}</span>
            </button>
            <button type="button" class="btn btn-secondary" data-jump-route="kasus" data-jump-case="${escapeHtml(activeTpl.sampleCaseId)}">
              Buka Kasus Contoh
            </button>
            <button type="button" class="btn btn-secondary" data-jump-route="simulasi" data-jump-case="${escapeHtml(activeTpl.sampleCaseId)}">
              Uji di Counter OSCE
            </button>
          </div>
        </div>

        <div class="script-code-box">${formatScriptWithPlaceholders(
          activeTpl.script,
          state.highlightSyairPlaceholders
        )}</div>
      </div>
    `;
  }

  function renderReferralFormSection() {
    const activeScenario =
      REFERRAL_AUDIT_SCENARIOS.find((s) => s.id === state.activeScenarioId) ||
      REFERRAL_AUDIT_SCENARIOS[0];

    return `
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">6 Komponen Wajib Surat Permintaan Radiologi &amp; Skrining Kontraindikasi</h2>
            <p class="card-subtitle">Materi resmi Bagian A.1 &amp; A.2 Penyamaan Persepsi OSCE KKD 3 FKUI (hlm. 40): kelengkapan surat pengantar dan keselamatan radiasi kehamilan</p>
          </div>
        </div>

        <!-- Reference Grid of 6 Official Items -->
        <div class="grid-3" style="margin-bottom: var(--space-4);">
          ${REQUEST_FORM_6_ITEMS.map(
            (item) => `
              <div class="card-elevated" style="padding: var(--space-3);">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px;">
                  <span class="badge badge-core badge-mono">Komponen (${escapeHtml(item.code)})</span>
                </div>
                <h3 style="font-size: var(--text-sm); margin-bottom: 4px;">${escapeHtml(item.title)}</h3>
                <p style="font-size: var(--text-xs); color: var(--text-secondary); margin-bottom: 8px;">${escapeHtml(item.detail)}</p>
                <div style="font-size: 0.72rem; color: var(--score-2-text);"><strong>Tepat:</strong> ${escapeHtml(item.exampleGood)}</div>
              </div>
            `
          ).join('')}
        </div>

        <div class="callout callout-warn" style="margin-bottom: var(--space-5);">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"></path>
            <line x1="12" y1="9" x2="12" y2="13"></line>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
          <div>
            <strong>Kaidah Indikasi &amp; Kontraindikasi Sinar-X FKUI (Hlm. 40):</strong> Tidak ada kontraindikasi absolut pada kegawatdaruratan pengancam nyawa. <strong>Kontraindikasi relatif utama adalah KEHAMILAN (khususnya Trimester I)</strong> karena efek teratogenik radiasi pengion pada organogenesis janin. Pada pasien hamil, utamakan modalitas non-pengion (USG/MRI); bila sinar-X mutlak diperlukan karena darurat medis (manfaat &gt; risiko), wajib lakukan <strong>informed consent khusus</strong> dan pasang <strong>pelindung apron timbal (lead shield) abdomen-pelvis</strong>.
          </div>
        </div>

        <!-- Mode Switcher: Audit Flawed Referral vs Interactive Builder -->
        <div class="tabs" role="tablist" aria-label="Mode latihan surat permintaan radiologi">
          <button type="button" class="tab-btn ${state.activeReferralTab === 'audit' ? 'is-active' : ''}" role="tab" aria-selected="${state.activeReferralTab === 'audit'}" data-ref-tab="audit">
            Simulasi Audit Draf Surat Cacat (4 Kasus Ujian)
          </button>
          <button type="button" class="tab-btn ${state.activeReferralTab === 'builder' ? 'is-active' : ''}" role="tab" aria-selected="${state.activeReferralTab === 'builder'}" data-ref-tab="builder">
            Susun Mandiri Surat Permintaan Radiologi
          </button>
        </div>

        ${
          state.activeReferralTab === 'audit'
            ? renderReferralAuditDrill(activeScenario)
            : renderReferralBuilderMode()
        }
      </div>
    `;
  }

  function renderReferralAuditDrill(scenario) {
    return `
      <div>
        <div style="display: flex; flex-wrap: wrap; gap: var(--space-2); margin-bottom: var(--space-4);" role="group" aria-label="Pilih skenario audit surat rontgen">
          ${REFERRAL_AUDIT_SCENARIOS.map((sc) => {
            const active = sc.id === scenario.id;
            return `
              <button type="button" class="btn ${active ? 'btn-primary' : 'btn-secondary'} btn-sm" data-scenario-id="${escapeHtml(sc.id)}">
                ${escapeHtml(sc.shortLabel)}
              </button>
            `;
          }).join('')}
        </div>

        <div class="workbench-split">
          <!-- Left: Simulated Clinical Referral Form Paper -->
          <div class="referral-paper">
            <div class="referral-paper-header">
              <div>
                <div class="font-mono" style="font-size: var(--text-xs); color: var(--text-muted);">FORMULIR INSTALASI RADIOLOGI - SIMULASI KKD 3</div>
                <h3 style="font-size: var(--text-base); margin: 2px 0 0;">${escapeHtml(scenario.title)}</h3>
              </div>
              <span class="badge badge-enrichment">Draf Untuk Diaudit</span>
            </div>

            <p style="font-size: var(--text-xs); color: var(--text-secondary); margin-bottom: var(--space-4);">
              <strong>Skenario Klinis Sebenarnya:</strong> ${escapeHtml(scenario.clinicalContext)}
            </p>

            <div class="referral-field-grid">
              <div class="referral-field-box">
                <div style="font-size: 0.7rem; color: var(--text-muted); font-weight: 700;">(a) NAMA PASIEN &amp; NO. RM</div>
                <div style="font-size: var(--text-sm); margin-top: 2px;">${escapeHtml(scenario.draftFields.a_name)}</div>
              </div>
              <div class="referral-field-box">
                <div style="font-size: 0.7rem; color: var(--text-muted); font-weight: 700;">(b) UMUR &amp; TANGGAL LAHIR</div>
                <div style="font-size: var(--text-sm); margin-top: 2px;">${escapeHtml(scenario.draftFields.b_age)}</div>
              </div>
              <div class="referral-field-box" style="grid-column: 1 / -1;">
                <div style="font-size: 0.7rem; color: var(--text-muted); font-weight: 700;">(c) KLINIS / INDIKASI PEMERIKSAAN</div>
                <div style="font-size: var(--text-sm); margin-top: 2px;">${escapeHtml(scenario.draftFields.c_clinical)}</div>
              </div>
              <div class="referral-field-box">
                <div style="font-size: 0.7rem; color: var(--text-muted); font-weight: 700;">(d) ALAMAT &amp; TELP PASIEN</div>
                <div style="font-size: var(--text-sm); margin-top: 2px;">${escapeHtml(scenario.draftFields.d_patient_contact)}</div>
              </div>
              <div class="referral-field-box">
                <div style="font-size: 0.7rem; color: var(--text-muted); font-weight: 700;">(e) NAMA, TELP &amp; PARAF DOKTER</div>
                <div style="font-size: var(--text-sm); margin-top: 2px;">${escapeHtml(scenario.draftFields.e_doctor_contact)}</div>
              </div>
              <div class="referral-field-box" style="grid-column: 1 / -1;">
                <div style="font-size: 0.7rem; color: var(--text-muted); font-weight: 700;">(f) JENIS PEMERIKSAAN &amp; POSISI/PROYEKSI</div>
                <div style="font-size: var(--text-sm); font-weight: 700; margin-top: 2px;">${escapeHtml(scenario.draftFields.f_exam_pos)}</div>
              </div>
              <div class="referral-field-box" style="grid-column: 1 / -1;">
                <div style="font-size: 0.7rem; color: var(--text-muted); font-weight: 700;">CATATAN SKRINING KONTRAINDIKASI &amp; PROTEKSI RADIASI</div>
                <div style="font-size: var(--text-xs); margin-top: 2px;">${escapeHtml(scenario.draftFields.g_contra_note)}</div>
              </div>
            </div>
          </div>

          <!-- Right: Student Audit Checklist & Revision Selector -->
          <div>
            <h3 style="font-size: var(--text-base); margin-bottom: var(--space-2);">1. Tandai Komponen yang KURANG / SALAH pada Draf di Samping</h3>
            <p style="font-size: var(--text-xs); color: var(--text-secondary); margin-bottom: var(--space-3);">
              Centang semua komponen yang belum memenuhi standar 6 item surat permintaan radiologi &amp; keselamatan radiasi FKUI:
            </p>

            <div style="display: flex; flex-direction: column; gap: var(--space-2); margin-bottom: var(--space-4);">
              ${AUDIT_CHECKLIST_CRITERIA.map((crit) => {
                const checked = state.selectedDefects.has(crit.id);
                return `
                  <label class="checkbox-card">
                    <input type="checkbox" data-defect-id="${escapeHtml(crit.id)}" ${checked ? 'checked' : ''}>
                    <span style="font-size: var(--text-sm);">${escapeHtml(crit.label)}</span>
                  </label>
                `;
              }).join('')}
            </div>

            <h3 style="font-size: var(--text-base); margin-bottom: var(--space-2);">2. Pilih Tindakan Revisi Surat yang Paling Tepat</h3>
            <div style="display: flex; flex-direction: column; gap: var(--space-2); margin-bottom: var(--space-4);">
              ${scenario.revisionOptions
                .map((opt) => {
                  const selected = state.selectedRevisionOpt === opt.id;
                  return `
                    <label class="checkbox-card">
                      <input type="radio" name="referral-revision-choice" value="${escapeHtml(opt.id)}" ${selected ? 'checked' : ''}>
                      <span style="font-size: var(--text-xs); line-height: 1.5;">${escapeHtml(opt.text)}</span>
                    </label>
                  `;
                })
                .join('')}
            </div>

            <div style="display: flex; flex-wrap: wrap; gap: var(--space-2);">
              <button type="button" class="btn btn-primary" id="btn-submit-referral-audit">Periksa Audit Surat Pengantar</button>
              <button type="button" class="btn btn-ghost" id="btn-reset-referral-audit">Ulangi Kasus Ini</button>
            </div>

            ${state.auditResult ? renderAuditFeedbackPanel(scenario, state.auditResult) : ''}
          </div>
        </div>
      </div>
    `;
  }

  function renderAuditFeedbackPanel(scenario, result) {
    const isPerfect = result.score === result.maxScore;
    return `
      <div class="card-elevated" style="margin-top: var(--space-4); border-color: ${isPerfect ? 'var(--score-2)' : 'var(--score-1)'};">
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-2); margin-bottom: var(--space-2);">
          <h4 style="font-size: var(--text-base); margin: 0;">Hasil Evaluasi Audit Surat Rontgen</h4>
          <span class="badge ${isPerfect ? 'badge-score-2' : 'badge-score-1'} badge-mono">Skor: ${result.score}/${result.maxScore} Tepat</span>
        </div>
        <p style="font-size: var(--text-xs); color: var(--text-secondary); margin-bottom: var(--space-3);">
          ${escapeHtml(scenario.teachingSummary)}
        </p>
        <ul style="margin: 0; padding-left: 1.15rem; font-size: var(--text-xs); display: flex; flex-direction: column; gap: 4px;">
          ${result.itemBreakdown
            .map(
              (row) => `
                <li style="color: ${row.correct ? 'var(--score-2-text)' : 'var(--score-0-text)'};">
                  <strong>[${row.correct ? 'TEPAT' : 'MELESET'}]</strong> ${escapeHtml(row.label)}: ${escapeHtml(row.note)}
                </li>
              `
            )
            .join('')}
        </ul>
      </div>
    `;
  }

  function renderReferralBuilderMode() {
    const bf = state.builderFields;
    return `
      <div class="card-elevated">
        <h3 style="font-size: var(--text-base); margin-bottom: var(--space-1);">Latihan Menyusun Sendiri 6 Komponen Surat Permintaan Radiologi</h3>
        <p style="font-size: var(--text-xs); color: var(--text-secondary); margin-bottom: var(--space-4);">
          <strong>Tugas Skenario:</strong> Susun surat permintaan radiologi lengkap untuk <strong>Ny. Sinta Maharani</strong>, perempuan <strong>29 tahun (Lahir 14-08-1996, No. RM 25-9920)</strong>, alamat <strong>Jl. Diponegoro No. 71 Jakarta Pusat (Telp 0812-7788-9900)</strong>, dikirim oleh <strong>dr. Andi Wijaya (IGD RSCM Telp 0811-3344-9988)</strong> dengan keluhan <strong>sesak napas dan demam tinggi 4 hari disertai redup basal paru kiri (suspek efusi pleura sinistra parapneumonik)</strong>. Pasien kooperatif mampu berdiri, sedang <strong>hamil 10 minggu (Trimester I)</strong> dengan kondisi hipoksemia akut yang memerlukan konfirmasi radiologis segera.
        </p>

        <form id="form-referral-builder" novalidate>
          <div class="grid-2">
            <div class="form-group">
              <label for="bld-name" class="form-label">(a) Nama Lengkap Pasien &amp; No. RM</label>
              <input id="bld-name" type="text" class="form-input" placeholder="Contoh: Ny. Sinta Maharani (No. RM: 25-9920)" value="${escapeHtml(bf.patientName)}">
            </div>
            <div class="form-group">
              <label for="bld-age" class="form-label">(b) Umur, Tanggal Lahir &amp; Jenis Kelamin</label>
              <input id="bld-age" type="text" class="form-input" placeholder="Contoh: 29 tahun (14-08-1996, Perempuan)" value="${escapeHtml(bf.patientAge)}">
            </div>
          </div>

          <div class="form-group">
            <label for="bld-clinical" class="form-label">(c) Klinis / Indikasi Pemeriksaan &amp; Status Kehamilan</label>
            <textarea id="bld-clinical" class="form-textarea" style="min-height: 84px;" placeholder="Tuliskan keluhan utama, temuan PF kunci, suspek diagnosis, serta keterangan hamil 10 minggu dengan indikasi gawat darurat...">${escapeHtml(bf.clinicalIndication)}</textarea>
          </div>

          <div class="grid-2">
            <div class="form-group">
              <label for="bld-patient-contact" class="form-label">(d) Alamat &amp; Nomor Telepon Pasien</label>
              <input id="bld-patient-contact" type="text" class="form-input" placeholder="Contoh: Jl. Diponegoro No. 71 Jakpus / 0812-7788-9900" value="${escapeHtml(bf.patientContact)}">
            </div>
            <div class="form-group">
              <label for="bld-doc-contact" class="form-label">(e) Nama Dokter Pengirim, Nomor Telepon &amp; Paraf</label>
              <input id="bld-doc-contact" type="text" class="form-input" placeholder="Contoh: dr. Andi Wijaya - Telp 0811-3344-9988 (Tertanda)" value="${escapeHtml(bf.doctorContact)}">
            </div>
          </div>

          <div class="form-group">
            <label for="bld-exam-proj" class="form-label">(f) Jenis Pemeriksaan Radiologi &amp; Posisi/Proyeksi Spesifik</label>
            <input id="bld-exam-proj" type="text" class="form-input" placeholder="Contoh: Foto Polos Toraks Proyeksi PA Posisi Berdiri (Erect)" value="${escapeHtml(bf.examAndProjection)}">
          </div>

          <div class="grid-2" style="margin-bottom: var(--space-4);">
            <label class="checkbox-card">
              <input type="checkbox" id="bld-consent" ${bf.isPregnantEmergency ? 'checked' : ''}>
              <span style="font-size: var(--text-xs);">Telah dilakukan edukasi manfaat &gt; risiko radiasi Trimester I &amp; <strong>Informed Consent Khusus</strong></span>
            </label>
            <label class="checkbox-card">
              <input type="checkbox" id="bld-shield" ${bf.leadShieldRequested ? 'checked' : ''}>
              <span style="font-size: var(--text-xs);">Wajib pasang <strong>Pelindung Apron Timbal (Lead Shield) Abdomen-Pelvis</strong> &amp; kolimasi ketat</span>
            </label>
          </div>

          <div style="display: flex; flex-wrap: wrap; gap: var(--space-2);">
            <button type="submit" class="btn btn-primary">Validasi Kelengkapan 6 Komponen FKUI</button>
            <button type="button" class="btn btn-secondary" id="btn-prefill-builder">Isi Contoh Jawaban Sempurna</button>
          </div>
        </form>

        ${
          state.builderFeedback
            ? `
              <div class="callout ${state.builderFeedback.allValid ? 'callout-success' : 'callout-warn'}" style="margin-top: var(--space-4);">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <path d="M12 16v-4M12 8h.01"></path>
                </svg>
                <div>
                  <strong>Skor Kelengkapan Formulir: ${state.builderFeedback.passedCount}/${state.builderFeedback.checks.length} Komponen Terpenuhi</strong>
                  <ul style="margin: 6px 0 0; padding-left: 1.15rem; font-size: var(--text-xs);">
                    ${state.builderFeedback.checks
                      .map(
                        (c) =>
                          `<li style="color: ${c.ok ? 'var(--score-2-text)' : 'var(--score-0-text)'};">[${c.ok ? 'LENGKAP' : 'KURANG'}] ${escapeHtml(c.message)}</li>`
                      )
                      .join('')}
                  </ul>
                </div>
              </div>
            `
            : ''
        }
      </div>
    `;
  }

  function renderRubricStagesSection() {
    return `
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Matriks Pembobotan Rubrik 26 Poin &amp; Alur Counter 7 Menit</h2>
            <p class="card-subtitle">Setiap tahap dinilai pada skala 0 / 1 / 2 dikalikan bobot kompetensi penguji FKUI (Total Bobot 13 = Maksimal 26 Poin, Ambang Lulus >= 70% tanpa kesalahan fatal)</p>
          </div>
          <button type="button" class="btn btn-primary" data-jump-route="simulasi">Mulai Simulasi Station OSCE</button>
        </div>

        <div class="clinical-table-wrap">
          <table class="clinical-table">
            <thead>
              <tr>
                <th>Tahap &amp; Alokasi Waktu</th>
                <th>Komponen Penilaian</th>
                <th>Bobot</th>
                <th>Kriteria Skor Maksimal (Skor 2)</th>
              </tr>
            </thead>
            <tbody>
              ${OSCE_STATION_STAGES.map(
                (st) => `
                  <tr>
                    <td>
                      <strong>${escapeHtml(st.title)}</strong>
                      <div style="margin-top: 4px;"><span class="badge badge-mono">${escapeHtml(st.timeLabel)}</span></div>
                    </td>
                    <td style="font-size: var(--text-xs); color: var(--text-secondary);">${escapeHtml(st.description)}</td>
                    <td><span class="badge badge-core badge-mono">x${st.weight} (Maks ${st.maxWeightedScore})</span></td>
                    <td style="font-size: var(--text-xs);">${escapeHtml(st.criteriaScore2)}</td>
                  </tr>
                `
              ).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderAll() {
    containerEl.innerHTML = `
      <nav class="tabs" aria-label="Lompat ke bagian panduan">
        <a href="#panduan?section=matriks" class="tab-btn" data-guide-jump="section-matriks">1. Matriks 4 Lapis Reporting Items</a>
        <a href="#panduan?section=densitas-zona" class="tab-btn" data-guide-jump="section-densitas-zona">2. 5 Densitas &amp; 7 Zona Cek Terakhir</a>
        <a href="#panduan?section=syair-final" class="tab-btn" data-guide-jump="section-syair-final">3. Skrip Lisan Syair Final</a>
        <a href="#panduan?section=surat-permintaan" class="tab-btn" data-guide-jump="section-surat-permintaan">4. Latihan 6 Item Surat Rontgen</a>
        <a href="#panduan?section=rubrik-26" class="tab-btn" data-guide-jump="section-rubrik-26">5. Rubrik 26 Poin &amp; Counter</a>
      </nav>

      <!-- Section 1: 4-Layer Reporting Items Matrix Explorer -->
      <section id="section-matriks" class="guide-section">
        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">Eksplorator Matriks 4 Lapis Item Pelaporan Radiologi FKUI</h2>
              <p class="card-subtitle">Pahami mengapa item pelaporan berubah mengikuti modalitas, proyeksi, organ, dan kelainan yang tampak di layar iluminator</p>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-jump-route="triage">Latih Triage Kartu Sekarang</button>
          </div>

          <div class="tabs" role="tablist" aria-label="Pilih lapis taksonomi pelaporan">
            <button type="button" class="tab-btn ${state.activeMatrixLayer === 'layer-1' ? 'is-active' : ''}" role="tab" aria-selected="${state.activeMatrixLayer === 'layer-1'}" data-matrix-layer="layer-1">
              Lapis 1: Ritual Universal (4)
            </button>
            <button type="button" class="tab-btn ${state.activeMatrixLayer === 'layer-2' ? 'is-active' : ''}" role="tab" aria-selected="${state.activeMatrixLayer === 'layer-2'}" data-matrix-layer="layer-2">
              Lapis 2: Kelayakan &amp; PA vs AP
            </button>
            <button type="button" class="tab-btn ${state.activeMatrixLayer === 'layer-3' ? 'is-active' : ''}" role="tab" aria-selected="${state.activeMatrixLayer === 'layer-3'}" data-matrix-layer="layer-3">
              Lapis 3: Item Inti Organ (11 / 6 / 8)
            </button>
            <button type="button" class="tab-btn ${state.activeMatrixLayer === 'layer-4' ? 'is-active' : ''}" role="tab" aria-selected="${state.activeMatrixLayer === 'layer-4'}" data-matrix-layer="layer-4">
              Lapis 4: Jika Melihat X, Lapor Y! (${CONDITIONAL_PATHOLOGY_RULES.length})
            </button>
          </div>

          <div id="matrix-layer-panel">
            ${renderMatrixLayerContent()}
          </div>
        </div>
      </section>

      <!-- Section 2: 5 X-Ray Densities & 7 Hidden Zones -->
      <section id="section-densitas-zona" class="guide-section">
        ${renderDensityAndHiddenZonesSection()}
      </section>

      <!-- Section 3: Copyable Syair Final Templates -->
      <section id="section-syair-final" class="guide-section">
        ${renderSyairFinalSection()}
      </section>

      <!-- Section 4: 6-Item Radiology Request Form & Contraindication Quiz -->
      <section id="section-surat-permintaan" class="guide-section">
        ${renderReferralFormSection()}
      </section>

      <!-- Section 5: 26-Point Weighted Rubric -->
      <section id="section-rubrik-26" class="guide-section">
        ${renderRubricStagesSection()}
      </section>
    `;
  }

  /* ========================================================================
     Audit & Builder Grading Logic
     ======================================================================== */

  function evaluateCurrentAuditScenario() {
    const scenario =
      REFERRAL_AUDIT_SCENARIOS.find((s) => s.id === state.activeScenarioId) ||
      REFERRAL_AUDIT_SCENARIOS[0];
    const expectedSet = new Set(scenario.defectiveIds);

    let score = 0;
    const itemBreakdown = AUDIT_CHECKLIST_CRITERIA.map((crit) => {
      const shouldFlag = expectedSet.has(crit.id);
      const userFlagged = state.selectedDefects.has(crit.id);
      const correct = shouldFlag === userFlagged;
      if (correct) score += 1;

      let note = '';
      if (shouldFlag && userFlagged) {
        note = 'Berhasil Anda identifikasi sebagai komponen yang kurang/keliru pada draf.';
      } else if (shouldFlag && !userFlagged) {
        note = 'Terlewat! Komponen ini sebenarnya bermasalah/belum lengkap pada draf surat.';
      } else if (!shouldFlag && userFlagged) {
        note = 'Komponen ini sebenarnya sudah tertulis lengkap dan benar pada draf.';
      } else {
        note = 'Sudah lengkap pada draf dan tepat tidak Anda tandai cacat.';
      }

      return { label: crit.label, correct, note };
    });

    const chosenOpt = scenario.revisionOptions.find((o) => o.id === state.selectedRevisionOpt);
    const revCorrect = Boolean(chosenOpt && chosenOpt.isCorrect);
    if (revCorrect) score += 1;

    itemBreakdown.push({
      label: 'Pilihan Tindakan Revisi Surat',
      correct: revCorrect,
      note: revCorrect
        ? 'Revisi yang Anda pilih sudah sesuai kaidah Penyamaan Persepsi FKUI.'
        : 'Pilih opsi revisi yang melengkapi seluruh komponen wajib dan mematuhi keselamatan radiasi/proyeksi.'
    });

    state.auditResult = {
      score,
      maxScore: AUDIT_CHECKLIST_CRITERIA.length + 1,
      itemBreakdown
    };
  }

  function validateBuilderSubmission() {
    const bf = state.builderFields;
    const checks = [
      {
        ok: bf.patientName.trim().split(/\s+/).length >= 2 && /\d/.test(bf.patientName),
        message: '(a) Nama lengkap pasien beserta Nomor Rekam Medis (No. RM).'
      },
      {
        ok: /\d{2}/.test(bf.patientAge) && /(tahun|thn|1996|perempuan|wanita)/i.test(bf.patientAge),
        message: '(b) Umur pasien dalam tahun disertai tanggal lahir / jenis kelamin.'
      },
      {
        ok:
          bf.clinicalIndication.trim().length >= 20 &&
          /(sesak|demam|efusi|paru)/i.test(bf.clinicalIndication) &&
          /(hamil|trimester|gravida|minggu)/i.test(bf.clinicalIndication),
        message: '(c) Klinis/indikasi pemeriksaan lengkap beserta pencatatan status kehamilan 10 minggu.'
      },
      {
        ok: bf.patientContact.trim().length >= 10 && bf.patientContact.replace(/\D/g, '').length >= 6,
        message: '(d) Alamat domisili dan nomor telepon aktif pasien.'
      },
      {
        ok: /(dr\.|dokter)/i.test(bf.doctorContact) && bf.doctorContact.replace(/\D/g, '').length >= 5,
        message: '(e) Nama dokter pengirim dan nomor telepon dokter yang dapat dihubungi.'
      },
      {
        ok:
          /(toraks|thorax)/i.test(bf.examAndProjection) &&
          /\b(pa|posteroanterior)\b/i.test(bf.examAndProjection) &&
          /(erect|berdiri|tegak)/i.test(bf.examAndProjection),
        message: '(f) Spesifikasi modalitas + regio + proyeksi & posisi: Foto Polos Toraks Proyeksi PA Erect.'
      },
      {
        ok: bf.isPregnantEmergency && bf.leadShieldRequested,
        message: 'Proteksi Radiasi Kehamilan Trimester I: Informed consent manfaat > risiko dan permintaan Apron Timbal (Lead Shield) abdomen-pelvis.'
      }
    ];

    const passedCount = checks.filter((c) => c.ok).length;
    state.builderFeedback = {
      passedCount,
      allValid: passedCount === checks.length,
      checks
    };
  }

  /* ========================================================================
     Delegated Event Listeners (Clean & Memory-Safe)
     ======================================================================== */

  function syncBuilderInputsFromDom() {
    const nameEl = containerEl.querySelector('#bld-name');
    if (!nameEl) return;
    state.builderFields.patientName = nameEl.value;
    state.builderFields.patientAge = containerEl.querySelector('#bld-age')?.value || '';
    state.builderFields.clinicalIndication = containerEl.querySelector('#bld-clinical')?.value || '';
    state.builderFields.patientContact = containerEl.querySelector('#bld-patient-contact')?.value || '';
    state.builderFields.doctorContact = containerEl.querySelector('#bld-doc-contact')?.value || '';
    state.builderFields.examAndProjection = containerEl.querySelector('#bld-exam-proj')?.value || '';
    state.builderFields.isPregnantEmergency = Boolean(containerEl.querySelector('#bld-consent')?.checked);
    state.builderFields.leadShieldRequested = Boolean(containerEl.querySelector('#bld-shield')?.checked);
  }

  function handleContainerClick(event) {
    const jumpGuideLink = event.target.closest('[data-guide-jump]');
    if (jumpGuideLink) {
      event.preventDefault();
      const secId = jumpGuideLink.getAttribute('data-guide-jump');
      const targetEl = containerEl.querySelector(`#${secId}`);
      targetEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    const jumpRouteBtn = event.target.closest('[data-jump-route]');
    if (jumpRouteBtn) {
      const targetRoute = jumpRouteBtn.getAttribute('data-jump-route');
      const caseId = jumpRouteBtn.getAttribute('data-jump-case');
      safeNavigate(targetRoute, caseId ? { caseId } : {});
      return;
    }

    const matrixTab = event.target.closest('[data-matrix-layer]');
    if (matrixTab) {
      state.activeMatrixLayer = matrixTab.getAttribute('data-matrix-layer');
      renderAll();
      return;
    }

    const adeqBtn = event.target.closest('[data-adeq-organ]');
    if (adeqBtn) {
      state.activeAdeqOrgan = adeqBtn.getAttribute('data-adeq-organ');
      renderAll();
      return;
    }

    const ctrModeBtn = event.target.closest('[data-ctr-mode]');
    if (ctrModeBtn) {
      state.ctrProjMode = ctrModeBtn.getAttribute('data-ctr-mode');
      renderAll();
      return;
    }

    const coreOrganBtn = event.target.closest('[data-core-organ]');
    if (coreOrganBtn) {
      state.activeCoreOrgan = coreOrganBtn.getAttribute('data-core-organ');
      renderAll();
      return;
    }

    const thoraxSortBtn = event.target.closest('[data-thorax-sort]');
    if (thoraxSortBtn) {
      state.coreThoraxSort = thoraxSortBtn.getAttribute('data-thorax-sort');
      renderAll();
      return;
    }

    const condFilterBtn = event.target.closest('[data-cond-filter]');
    if (condFilterBtn) {
      state.condOrganFilter = condFilterBtn.getAttribute('data-cond-filter');
      renderAll();
      return;
    }

    if (event.target.closest('#btn-reset-cond-filter')) {
      state.condOrganFilter = 'all';
      state.condSearchQuery = '';
      renderAll();
      return;
    }

    const densityBtn = event.target.closest('[data-density-id]');
    if (densityBtn) {
      state.selectedDensityId = densityBtn.getAttribute('data-density-id');
      renderAll();
      return;
    }

    const hotspotEl = event.target.closest('[data-zone-hotspot]');
    if (hotspotEl) {
      const zId = hotspotEl.getAttribute('data-zone-hotspot');
      state.activeHiddenZoneId = zId;
      state.checkedHiddenZones.add(zId);
      renderAll();
      return;
    }

    const selectZoneBtn = event.target.closest('[data-select-zone]');
    if (selectZoneBtn) {
      state.activeHiddenZoneId = selectZoneBtn.getAttribute('data-select-zone');
      renderAll();
      return;
    }

    const toggleZoneBtn = event.target.closest('[data-toggle-zone]');
    if (toggleZoneBtn) {
      const zId = toggleZoneBtn.getAttribute('data-toggle-zone');
      if (state.checkedHiddenZones.has(zId)) {
        state.checkedHiddenZones.delete(zId);
      } else {
        state.checkedHiddenZones.add(zId);
      }
      renderAll();
      return;
    }

    const syairTab = event.target.closest('[data-syair-id]');
    if (syairTab) {
      state.activeSyairId = syairTab.getAttribute('data-syair-id');
      renderAll();
      return;
    }

    if (event.target.closest('#btn-copy-syair')) {
      const tpl = SYAIR_TEMPLATES.find((t) => t.id === state.activeSyairId) || SYAIR_TEMPLATES[0];
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(tpl.script).catch(() => {});
      }
      state.copiedSyairId = tpl.id;
      renderAll();
      if (copyTimeoutId) window.clearTimeout(copyTimeoutId);
      copyTimeoutId = window.setTimeout(() => {
        state.copiedSyairId = null;
        renderAll();
      }, 2200);
      return;
    }

    const refTabBtn = event.target.closest('[data-ref-tab]');
    if (refTabBtn) {
      syncBuilderInputsFromDom();
      state.activeReferralTab = refTabBtn.getAttribute('data-ref-tab');
      renderAll();
      return;
    }

    const scenarioBtn = event.target.closest('[data-scenario-id]');
    if (scenarioBtn) {
      state.activeScenarioId = scenarioBtn.getAttribute('data-scenario-id');
      state.selectedDefects = new Set();
      state.selectedRevisionOpt = '';
      state.auditResult = null;
      renderAll();
      return;
    }

    if (event.target.closest('#btn-submit-referral-audit')) {
      evaluateCurrentAuditScenario();
      renderAll();
      return;
    }

    if (event.target.closest('#btn-reset-referral-audit')) {
      state.selectedDefects = new Set();
      state.selectedRevisionOpt = '';
      state.auditResult = null;
      renderAll();
      return;
    }

    if (event.target.closest('#btn-prefill-builder')) {
      state.builderFields = {
        patientName: 'Ny. Sinta Maharani (No. RM: 25-9920)',
        patientAge: '29 tahun (Lahir: 14-08-1996, Perempuan)',
        clinicalIndication:
          'Sesak napas dan demam tinggi 4 hari, perkusi basal hemitoraks kiri redup; suspek efusi pleura sinistra ec. parapneumonik. Pasien hamil 10 minggu (Trimester I) dengan indikasi gawat darurat hipoksemia.',
        patientContact: 'Jl. Diponegoro No. 71 Jakarta Pusat / Telp: 0812-7788-9900',
        doctorContact: 'dr. Andi Wijaya - IGD RSCM Telp: 0811-3344-9988 (Tertanda)',
        examAndProjection: 'Foto Polos Toraks Proyeksi PA Posisi Berdiri (Erect)',
        pregnancyScreened: true,
        isPregnantEmergency: true,
        leadShieldRequested: true
      };
      validateBuilderSubmission();
      renderAll();
    }
  }

  function handleContainerChange(event) {
    if (event.target.id === 'chk-highlight-vars') {
      state.highlightSyairPlaceholders = event.target.checked;
      renderAll();
      return;
    }

    const defectAttr = event.target.getAttribute('data-defect-id');
    if (defectAttr) {
      if (event.target.checked) {
        state.selectedDefects.add(defectAttr);
      } else {
        state.selectedDefects.delete(defectAttr);
      }
      return;
    }

    if (event.target.name === 'referral-revision-choice') {
      state.selectedRevisionOpt = event.target.value;
    }
  }

  function handleContainerInput(event) {
    if (event.target.id === 'cond-search-input') {
      const cursorPos = event.target.selectionStart;
      state.condSearchQuery = event.target.value;
      const matrixPanel = containerEl.querySelector('#matrix-layer-panel');
      if (matrixPanel) {
        matrixPanel.innerHTML = renderMatrixLayerContent();
        const restoredInput = containerEl.querySelector('#cond-search-input');
        if (restoredInput) {
          restoredInput.focus();
          if (typeof cursorPos === 'number') {
            restoredInput.setSelectionRange(cursorPos, cursorPos);
          }
        }
      }
      return;
    }

    if (
      event.target.id === 'slider-ctr-a' ||
      event.target.id === 'slider-ctr-b' ||
      event.target.id === 'slider-ctr-c'
    ) {
      if (event.target.id === 'slider-ctr-a') state.ctrA = Number(event.target.value);
      if (event.target.id === 'slider-ctr-b') state.ctrB = Number(event.target.value);
      if (event.target.id === 'slider-ctr-c') state.ctrC = Number(event.target.value);
      const focusedId = event.target.id;
      const matrixPanel = containerEl.querySelector('#matrix-layer-panel');
      if (matrixPanel) {
        matrixPanel.innerHTML = renderMatrixLayerContent();
        containerEl.querySelector(`#${focusedId}`)?.focus();
      }
    }
  }

  function handleContainerSubmit(event) {
    if (event.target.id === 'form-referral-builder') {
      event.preventDefault();
      syncBuilderInputsFromDom();
      validateBuilderSubmission();
      renderAll();
    }
  }

  function handleContainerKeydown(event) {
    const hotspotEl = event.target.closest('[data-zone-hotspot]');
    if (hotspotEl && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      const zId = hotspotEl.getAttribute('data-zone-hotspot');
      state.activeHiddenZoneId = zId;
      state.checkedHiddenZones.add(zId);
      renderAll();
    }
  }

  renderAll();

  containerEl.addEventListener('click', handleContainerClick);
  containerEl.addEventListener('change', handleContainerChange);
  containerEl.addEventListener('input', handleContainerInput);
  containerEl.addEventListener('submit', handleContainerSubmit);
  containerEl.addEventListener('keydown', handleContainerKeydown);

  if (initialSection) {
    const sectionMap = {
      matriks: 'section-matriks',
      'lapis-4': 'section-matriks',
      densitas: 'section-densitas-zona',
      'densitas-zona': 'section-densitas-zona',
      'syair-final': 'section-syair-final',
      syair: 'section-syair-final',
      'surat-permintaan': 'section-surat-permintaan',
      surat: 'section-surat-permintaan',
      'rubrik-26': 'section-rubrik-26',
      rubrik: 'section-rubrik-26'
    };

    if (initialSection === 'lapis-4') {
      state.activeMatrixLayer = 'layer-4';
      renderAll();
    }

    const resolvedId = sectionMap[String(initialSection).toLowerCase()] || `section-${initialSection}`;
    requestAnimationFrame(() => {
      const targetEl = containerEl.querySelector(`#${resolvedId}`);
      targetEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  return {
    destroy() {
      if (copyTimeoutId) {
        window.clearTimeout(copyTimeoutId);
        copyTimeoutId = null;
      }
      containerEl.removeEventListener('click', handleContainerClick);
      containerEl.removeEventListener('change', handleContainerChange);
      containerEl.removeEventListener('input', handleContainerInput);
      containerEl.removeEventListener('submit', handleContainerSubmit);
      containerEl.removeEventListener('keydown', handleContainerKeydown);
    }
  };
}
