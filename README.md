# Iluminator KKD 3 - Simulator OSCE Radiologi & Tilik Sistematis FKUI

Aplikasi web statis murni (HTML5 + CSS3 + ES Modules tanpa *build step*) untuk latihan mandiri **Station Radiologi OSCE KKD 3 FKUI**, dirancang langsung dari dokumen resmi *Penyamaan Persepsi OSCE KKD 3 FKUI* dan materi *Diskusi KKD Radiologi*.

## Fitur Utama

1. **Bank Kasus & Cara Baca Terpandu (26 Kasus Foto Rontgen Asli, 27 Radiograf)**:
   - **16 Kasus Toraks Inti FKUI**: Normal PA, Kurang Layak Baca (AP Supine/Inspirasi Kurang/Pseudo-kardiomegali), TB Paru Aktif Berkavitas, Bekas TB/Schwarte, Pneumonia Lobaris, Bronkopneumonia, Abses Paru, Massa Paru, Atelektasis Masif, Efusi Pleura Masif (PA Erect + pembanding AP Supine ICU), Pneumotoraks Simpleks, *Tension Pneumothorax*, Kardiomegali LVH, Edema Paru Akut, Hidropneumotoraks, dan TB Milier.
   - **7 Kasus Tulang & Sendi (Muskuloskeletal) Inti FKUI**: Fraktur Colles, Fraktur Klavikula, Osteoartritis Genu, Fraktur Spiral Humerus, Fraktur *Greenstick* Anak, Dislokasi Bahu Anterior, dan Kontrol Lutut Normal (*"Kesan Intak"*).
   - **3 Kasus Pengayaan Lintas-Organ (Abdomen & Urologi)**: Pneumoperitoneum, Ileus Obstruktif Letak Tinggi, dan Nefrolitiasis Bilateral/Staghorn pada BNO.
   - **Meja Baca Iluminator PACS Interaktif**: *Zoom/Pan*, *Film Negatif (Invert)*, *Windowing* kecerahan & kontras, pembanding 2 film berdampingan, kaliper interaktif **CTR = (A + B) / C**, cek orientasi pemasangan *marker* `R/L`, serta pin anotasi anatomi & patologi (ROI).

2. **Latihan Memilih Item Pelaporan (Triage 4 Lapis)**:
   - Melatih pembedaan antara **Item Wajib Inti** (Ritual, Kelayakan `PIRA`/`PRIMA` atau *Rule of Twos*, 11 item Toraks / 6 item Tulang / 8 item BNO), **Sub-Item Wajib Kondisional** (*"Jika melihat X, wajib laporkan Y!"*), dan **Jebakan Proyeksi / Salah Organ** (mis. larangan menggunakan CTR pada proyeksi AP Supine).

3. **Simulasi Station OSCE Berwaktu + Counter 6 Tahap + Penguji AI**:
   - *Counter* stasiun (7 menit standar OSCE, 8 menit, 3 menit *speed drill*, atau *stopwatch*) dengan tombol Jeda/Lanjut dan bel audio Web Audio API.
   - Memandu penuh dari **Tahap 0 (Salam, Identifikasi Nama + Tanggal Lahir, Informed Consent, 6 Komponen Surat Permintaan, Cuci Tangan)** hingga **Tahap 5 (Kesan Overall, DDx, Cek 7 Zona Tersembunyi, Penutup)**.
   - Dikte suara bahasa Indonesia (*Web Speech API*) + penilaian otomatis skala **26 Poin Terbobot FKUI (`0 / 1 / 2` x bobot)** oleh **Penguji AI (Nebius OpenAI-compatible API)** beserta sesi tanya-jawab lisan (*Viva Voce*) dan *fallback* rubrik deterministik lokal saat luring (*offline*).

4. **Panduan Syair Final & Audit 6 Komponen Surat Permintaan Radiologi**:
   - Eksplorator matriks 4 lapis, spektrum 5 densitas sinar-X, skema 7 zona tersembunyi (*Cek Terakhir*), skrip lisan *Syair Final* siap ucap, serta latihan audit surat pengantar rontgen & skrining kontraindikasi kehamilan.

## Menjalankan Secara Lokal

Cukup jalankan peladen HTTP statis apa pun di direktori proyek:

```bash
python3 -m http.server 8090
# Buka http://localhost:8090
```

## Hosting Statis (Cloudflare Pages / Vercel / Netlify / GitHub Pages)

Seluruh aplikasi adalah berkas statis murni (`index.html`, `css/`, `js/`, `assets/cases/`). Berkas PDF/ZIP materi kuliah sudah dikecualikan melalui `.gitignore` dan `.vercelignore`.

- **Cloudflare Pages**: `npx wrangler pages deploy . --project-name=kkd3-osce-radiologi`
- **Vercel**: `vercel --prod`
- **Netlify Drop**: Tarik folder berisi `index.html`, `css/`, `js/`, dan `assets/` langsung ke `app.netlify.com/drop`.

> **Catatan Keamanan API Key**: Untuk kemudahan pemakaian langsung secara lokal/privat, konfigurasi awal endpoint Nebius tersimpan di `js/state.js` dan dapat diubah kapan saja melalui tombol **Pengaturan AI** di kanan atas aplikasi (`localStorage`). Jika Anda ingin mempublikasikan repositori ke GitHub publik, kosongkan string `DEFAULT_API_KEY` di `js/state.js` terlebih dahulu lalu masukkan *key* melalui menu **Pengaturan AI** di peramban Anda.
