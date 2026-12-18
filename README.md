# INDUSTRIALO

---
## Pembuat

Proyek ini dibuat oleh:
- **Panji Jalu Hengkara** (051)
- **Daffi Insani** (055)
- **Ganendra Samudera Putra Purwanto** (049)

---

**INDUSTRIALO** adalah game *production optimization deckbuilder* berbasis web (Node.js, Express, EJS, dan Sequelize/SQLite). Pemain merakit kombinasi *material batch*, memanfaatkan **Technique Modules**, menerapkan **SOP Work Orders**, dan menaklukkan target **Boss Blinds** yang terus meningkat di setiap ronde.

---

## Info Singkat Game

- **Judul:** INDUSTRIALO
- **Genre:** Strategy / Production Optimization Deckbuilder
- **Platform:** Web (berjalan secara lokal melalui browser)
- **Arsitektur:** Express.js + EJS Templates + SQLite (Sequelize)
- **Komponen Utama:**
  - **Main Menu (`/`):** Gerbang utama menuju arena permainan, Compendium, dan Run History.
  - **Shift Floor (`/play`):** Arena utama tempat pemain menjalankan shift, mengatur urutan kartu, dan mencapai kuota skor.
  - **Compendium (`/cards`):** Database statis (*read-only*) berisi daftar kartu, kategori, biaya, dan efek modifier.
  - **Run History (`/results`):** Riwayat hasil permainan (otomatis & manual) lengkap dengan catatan (*notes*) untuk evaluasi permainan.

---

## Step Bermain (Cara Bermain)

1. **Mulai Shift:** Dari halaman menu utama (**INDUSTRIALO**), klik tombol **▶ START SHIFT** untuk masuk ke *Shift Floor*.
2. **Perhatikan Target Kuota:** Di setiap ronde (*Round / Blind*), periksa target skor yang harus dicapai sebelum jumlah *hands* habis.
3. **Pilih Kartu Material:** Klik kartu material di tangan (*hand*) untuk membentuk kombinasi *batch* produksi terbaik.
4. **Atur Urutan Kartu (Opsional namun Penting):**
   - Geser (*drag-and-drop*) atau gunakan tombol panah **`◀` / `▶`** pada **Tech Cards** dan **Material Cards**.
   - Urutan ini sangat memengaruhi skor akhir karena efek kartu dijalankan secara berurutan dari **kiri ke kanan**.
5. **Mainkan Batch:** Tekan tombol untuk mengeksekusi *hand* yang dipilih. Perhatikan panel **Live Play Calculation** (berlatar biru untuk perhitungan **Profit**) untuk melihat akumulasi **Profit × Mult**.
6. **Selesaikan Ronde / Belanja Upgrade:** Jika skor memenuhi kuota sebelum *hands* habis, kamu lanjut ke fase berikutnya untuk membeli/menambah **Technique**, **SOP**, atau **Voucher** guna memperkuat *deck*.
7. **Menghadapi Game Over & Evaluasi:**
   - Jika *hands* habis sebelum kuota tercapai, layar **Shift Quota Missed — Game Over** akan muncul dan hasil *run* akan tercatat otomatis ke **Run History**.
   - Kamu bisa langsung menekan **↻ Start New Run** untuk mencoba lagi atau **Main Menu** untuk kembali ke beranda.
   - Buka halaman **Run History** untuk menambahkan catatan refleksi (*notes*) pada *run* yang kalah atau menambah log kustom.

---

## Mekanik yang Ada

- **Skema Skor (Profit × Mult):** Setiap kombinasi material menghasilkan nilai dasar **Profit** (dengan indikator visual berwarna biru) dan pengali **Mult**, yang kemudian dimodifikasi oleh kartu **Technique** dan efek lainnya.
- **Eksekusi Kiri ke Kanan (*Left-to-Right Order*):** Pemain dapat menyusun ulang posisi kartu **Tech** dan **Material** menggunakan *drag-and-drop* maupun tombol `◀` / `▶` untuk mengoptimalkan urutan *trigger* efek.
- **Technique Modules:** Kartu unik yang memberikan efek tambahan (*ability hooks*) saat *hand* dieksekusi.
- **SOP Work Orders & Facility Vouchers:** Kartu pendukung untuk meningkatkan efisiensi, profit, dan performa *shift*.
- **Standard & Final Boss Blinds:** Tantangan berkala dengan aturan khusus yang diimplementasikan menggunakan struktur OOP (`game/oop.js`).
- **Compendium Statis (Read-Only):** Seluruh katalog kartu ditampilkan dari database relasional Sequelize (`CardCategory` & `CardItem`) tanpa fitur tambah/ubah/hapus kartu di antarmuka.
- **Hybrid Run History (CRUD):**
  - Pencatatan otomatis (*AUTO*) saat *run* berakhir kalah.
  - Penambahan log manual (*MANUAL*).
  - Pengeditan catatan (*inline notes*) untuk introspeksi strategi.
  - Penghapusan entri riwayat *run*.

---

## Cara Menjalankan Proyek

1. Ekstrak folder **`Industrialo`**.
2. Buka terminal di dalam folder `Industrialo`.
3. Install dependensi:
   ```bash
   npm install
   ```
4. Jalankan server:
   ```bash
   npm start
   ```
   *(atau `node server.js`)*
5. Buka browser dan akses:
   ```
   http://localhost:3000
   ```

---

