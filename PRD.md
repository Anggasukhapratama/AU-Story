# Product Requirements Document (PRD)
## Interactive iPhone AU Web App — "YuniAUAU"

**Versi:** 1.1 (Finalized untuk MVP)  
**Tanggal:** 26 November 2026  
**Status:** Disetujui — Siap Pembangunan  

---

## 1. Ringkasan Produk (Product Overview)

**YuniAUAU** adalah aplikasi web interaktif untuk membuat dan menikmati cerita **AU (*Alternate Universe*)** bergaya simulator **iPhone (iOS)** yang populer di X (Twitter) dan TikTok.

Alih-alih membaca *thread* statis, pembaca (*User*) akan merasakan pengalaman seolah-olah sedang **membuka dan mengintip langsung HP milik karakter cerita**—dimulai dari layar kunci (*Lock Screen*) ber-sandi hingga menjelajahi isi pesan (chat), galeri foto, catatan rahasia, dan riwayat panggilan.

Aplikasi ini memisahkan secara tegas antara:
1. **Tampilan User (Reader Mode):** Antarmuka simulator iPhone yang imersif untuk pembaca.
2. **Tampilan Admin (Story Builder / CMS):** Dashboard terpisah bagi penulis/admin untuk membuat cerita, mengatur sandi & tampilan HP, serta mengelola seluruh isi aplikasi di dalam HP tanpa perlu menyentuh kode.

---

## 2. Target Pengguna & Peran (User Roles)

| Peran | Deskripsi | Hak Akses |
| :--- | :--- | :--- |
| **User (Pembaca)** | Pengunjung yang membuka link cerita (misalnya dari X/TikTok). | Hanya dapat melihat & berinteraksi dengan cerita yang berstatus `Published` (tidak bisa mengedit data). |
| **Admin (Penulis / Creator)** | Pemilik/pembuat cerita AU. | Login ke panel admin terpisah; dapat membuat, mengedit, menghapus, melakukan *preview*, dan memublikasikan cerita. |

---

## 3. Arsitektur & Pemisahan Halaman

| Area | Route | Tampilan & Perilaku |
| :--- | :--- | :--- |
| **User — Daftar / Landing Cerita** | `/` | Opsional: menampilkan daftar cerita yang sudah dipublikasikan, atau langsung diarahkan ke cerita utama. |
| **User — Simulator iPhone** | `/story/[slug]` | *Mobile-first*. Di HP tampil *full-screen* layaknya iOS asli; di Desktop tampil di dalam bingkai (*mockup*) iPhone di tengah layar. |
| **Admin — Login** | `/admin/login` | Halaman autentikasi khusus admin (username/email & password). |
| **Admin — Dashboard & Editor** | `/admin/*` | Dashboard web responsif (sidebar + editor + live preview) yang hanya dapat diakses setelah login admin. |

---

## 4. Fitur Utama — Tampilan User (Simulator iPhone)

### 4.1. Lock Screen & Sistem Sandi (Passcode)
- **Tampilan iOS Realistis:** Status bar (jam fiktif cerita, sinyal, Wi-Fi, ikon baterai, Dynamic Island/notch), tanggal, wallpaper kustom, serta tombol senter & kamera (dekoratif/interaktif).
- **Notifikasi Layar Kunci:** Menampilkan 1–3 notifikasi *teaser* (misal: pesan WhatsApp masuk atau *missed call*) yang sekaligus dapat berfungsi sebagai pemancing rasa penasaran atau petunjuk sandi.
- **Layar Input Sandi:**
  - Mendukung PIN **4 digit** atau **6 digit** (sesuai pengaturan admin).
  - Animasi getar (*shake*) + pesan error halus saat sandi salah.
  - Tombol **"Petunjuk / Clue"** (opsional, bisa diaktifkan/dinonaktifkan admin) untuk membantu pembaca menebak sandi.
  - *State* terbuka tersimpan sementara di sesi browser agar pembaca tidak perlu memasukkan ulang sandi terus-menerus, namun tersedia tombol **Kunci HP** jika ingin mengulang dari Lock Screen.

### 4.2. Home Screen (Layar Utama)
- Wallpaper kustom berbeda dari Lock Screen.
- Grid ikon aplikasi khas iOS lengkap dengan **badge notifikasi merah** (menunjukkan jumlah item belum dibaca).
- **Dock bawah** untuk aplikasi utama (Phone, Messages/WhatsApp, Photos, Notes).
- Navigasi **Home Bar** di bagian bawah untuk kembali dari aplikasi ke Home Screen dengan animasi transisi mulus.

### 4.3. Aplikasi Inti di Dalam iPhone (MVP)

1. **Messages / WhatsApp (Chat)**
   - Daftar percakapan personal dan grup, lengkap dengan foto profil, nama kontak, cuplikan pesan terakhir, jam, dan indikator *unread*.
   - Ruang obrolan dengan *bubble chat* kiri (lawan bicara) & kanan (pemilik HP), pembatas tanggal (*Today*, *Yesterday*, tanggal kustom), timestamp, status centang, serta dukungan pesan berupa **teks** dan **gambar**.
   - *(Opsional Phase 2)* Efek pesan masuk *real-time* + bunyi/banner notifikasi saat pembaca sedang membuka HP.

2. **Photos (Galeri)**
   - Tampilan grid foto bergaya iOS Photos, dikelompokkan berdasarkan Album (misal: *Recents*, *Favorites*, *Screenshots*, *Hidden*).
   - Tampilan *lightbox* (fullscreen) dengan tanggal pengambilan foto dan *caption* cerita.
   - Dukungan **Album Tersembunyi (Hidden)** yang bisa dikunci dengan sandi terpisah untuk menyimpan *plot twist*.

3. **Notes (Catatan)**
   - Daftar catatan karakter dengan judul, cuplikan isi, dan tanggal edit.
   - Halaman detail catatan untuk curhatan, *diary*, daftar (*checklist*), atau pesan rahasia.
   - Dukungan **Catatan Terkunci (Locked Note)** dengan PIN khusus (opsional).

4. **Phone (Riwayat Panggilan & Kontak)**
   - Tab **Recents:** Daftar panggilan masuk, keluar, dan tak terjawab (*missed call* berwarna merah) lengkap dengan waktu & durasi.
   - Tab **Contacts:** Daftar kontak karakter beserta foto, nomor fiktif, dan catatan singkat.

### 4.4. Aplikasi Tambahan (Phase 2 — Pengembangan Lanjutan)
- **Social Media Mini (X / Instagram):** Profil karakter, postingan foto/tweet, kolom komentar, dan DM fiktif.
- **Voice Memos / Music:** Rekaman suara karakter (audio `.mp3`/`.wav`) atau lagu pengiring suasana.
- **Calendar / Reminders:** Pengingat tanggal penting yang juga bisa menjadi petunjuk sandi.

---

## 5. Fitur Utama — Tampilan Admin (Story Builder / CMS)

### 5.1. Autentikasi & Keamanan Admin
- Login menggunakan kredensial admin (`email/username` + `password` terenkripsi).
- Proteksi semua route `/admin/*` dan API mutasi (`POST`, `PUT`, `DELETE`) agar tidak bisa diakses oleh user biasa.

### 5.2. Manajemen Cerita (Story Management)
- Daftar seluruh cerita AU beserta status (`Draft` / `Published`) dan tombol salin link (`/story/[slug]`).
- Fitur **Buat Cerita Baru**, **Edit**, **Hapus**, dan **Ubah Status Publikasi**.

### 5.3. Pengaturan HP & Lock Screen (Device Settings)
- Identitas cerita: Judul cerita, slug URL, nama pemilik HP.
- Kustomisasi visual: Upload Wallpaper Lock Screen & Home Screen, atur jam/tanggal fiktif di status bar, level baterai.
- Pengaturan keamanan cerita: Aktif/nonaktif sandi, pilihan 4 atau 6 digit, nilai sandi, teks *Clue*, serta daftar notifikasi di Lock Screen.

### 5.4. Editor Konten per Aplikasi
- **Chat Builder:**
  - Kelola daftar kontak/grup obrolan.
  - Tambah, edit, hapus, dan urutkan pesan (*drag & drop* atau tombol naik/turun).
  - Pilih pengirim (Pemilik HP / Kontak / Anggota Grup), tipe pesan (Teks / Gambar), dan waktu pesan.
- **Gallery Manager:**
  - Upload gambar, beri *caption* & tanggal fiktif, masukkan ke album tertentu, serta opsi kunci album (*Hidden*).
- **Notes Editor:**
  - Buat/edit catatan, atur tanggal, dan opsi mengunci catatan dengan sandi tambahan.
- **Call Log & Contacts Manager:**
  - Tambah riwayat panggilan (masuk/keluar/missed, waktu, durasi) dan data kontak.

### 5.5. Live Preview
- Tombol **Preview HP** di dalam Admin Panel sehingga penulis bisa langsung menguji tampilan Lock Screen, sandi, dan isi aplikasi sebelum cerita dipublikasikan ke publik.

---

## 6. Alur Pengguna (User Flows)

### 6.1. Alur Pembaca (User)
1. Pembaca mengklik link cerita dari X/TikTok (misal: `domain.com/story/hp-yuni`).
2. Muncul tampilan **iPhone Lock Screen** dengan wallpaper & notifikasi *teaser*.
3. Pembaca menggeser/mengetuk layar untuk membuka → muncul layar **Input Sandi**.
4. Jika salah, layar bergetar; pembaca bisa melihat tombol **Clue** (jika diaktifkan).
5. Jika benar, layar terbuka ke **Home Screen** iPhone.
6. Pembaca bebas membuka aplikasi (Chat, Galeri, Notes, Phone) untuk merangkai cerita.

### 6.2. Alur Penulis (Admin)
1. Admin membuka `/admin/login` dan masuk ke Dashboard.
2. Admin membuat cerita baru (atau memilih cerita yang ada).
3. Admin mengatur profil HP, wallpaper, sandi, clue, dan notifikasi Lock Screen.
4. Admin mengisi konten di tab **Chat**, **Galeri**, **Notes**, dan **Panggilan**.
5. Admin mengklik **Live Preview** untuk mengecek hasil.
6. Admin mengubah status menjadi **Published** dan menyalin link untuk dibagikan ke X.

---

## 7. Kebutuhan Non-Fungsional (Non-Functional Requirements)

- **Responsivitas:** Tampilan User wajib terasa natural di layar smartphone (9:16) maupun rapi dalam bingkai iPhone di layar desktop.
- **Performa & Aset:** Gambar dioptimalkan agar loading cepat meski pembaca membuka dari jaringan seluler.
- **Estetika & Animasi:** Menggunakan tipografi bersih menyerupai iOS (`-apple-system`, `SF Pro`, `Inter`), efek *glassmorphism* (`backdrop-blur`), dan transisi halus.
- **Keamanan Data:** Sandi cerita diverifikasi dengan aman; route admin terlindungi autentikasi.

---

## 8. Rekomendasi Tech Stack

Untuk kemudahan pengembangan, tampilan yang mulus, dan kesiapan *deployment*:

- **Framework Full-Stack:** Next.js (App Router) + TypeScript
- **Styling & Animasi:** Tailwind CSS + Framer Motion (untuk animasi buka app, swipe lock screen, shake passcode) + Lucide Icons
- **Database:** SQLite dengan Prisma ORM (cepat untuk lokal/MVP) — mudah dimigrasi ke PostgreSQL / Supabase saat siap online
- **Penyimpanan Media (Gambar):** Lokal (`public/uploads`) untuk pengembangan awal, atau Cloudinary / Supabase Storage untuk produksi
- **Autentikasi Admin:** Session cookie / JWT dengan hashing password (`bcryptjs`)

---

## 9. Roadmap Pengembangan

### Phase 1 — MVP (Fondasi & Fitur Inti)
- [ ] Setup proyek, database schema, dan autentikasi Admin.
- [ ] Simulator iPhone (User): Lock Screen + Passcode + Clue, Home Screen, navigasi iOS.
- [ ] 4 Aplikasi Inti User: **Chat (WhatsApp/Messages)**, **Photos (Galeri)**, **Notes**, **Phone (Call Log & Contacts)**.
- [ ] Admin Panel lengkap untuk CRUD Cerita, Device Settings, dan 4 Aplikasi Inti + Live Preview.

### Phase 2 — Fitur Imersif Lanjutan
- [ ] Album *Hidden* & *Locked Notes* dengan sandi terpisah.
- [ ] Aplikasi tambahan: **Fake X / Instagram** & **Voice Memos (Audio)**.
- [ ] Efek notifikasi & pesan masuk otomatis (*timed notification*) saat pembaca sedang menjelajah HP.

### Phase 3 — Polish & Publikasi
- [ ] Fitur multi-HP dalam satu cerita (ganti sudut pandang karakter).
- [ ] Optimasi Open Graph (OG Thumbnail) agar link tampil menarik saat dibagikan ke X.
- [ ] Deployment online (Vercel + Supabase/PostgreSQL).

---

## 10. Keputusan Final (Disetujui)

1. **Gaya Aplikasi Chat:** **iMessage** khas iOS (bubble biru/abu-abu, timestamp, dukungan gambar).
2. **Aplikasi MVP di Dalam iPhone:** Lengkap sesuai standar AU viral di X:
   - **iMessage (Messages)** — Chat personal & grup.
   - **Photos (Galeri)** — Album foto + Album *Hidden* (opsional kunci sandi).
   - **Notes (Catatan)** — Catatan harian + *Locked Note* (opsional kunci sandi).
   - **Phone** — Riwayat panggilan (*Recents*) & daftar kontak (*Contacts*).
   - **X (Twitter)** — Profil karakter & cuitan (*tweets*/balasan).
   - **Instagram** — Profil karakter, grid foto, *caption*, jumlah *likes*, dan komentar.
   - **Voice Memos** — Rekaman suara rahasia karakter (upload audio/durasi).
3. **Database Awal:** **SQLite** lokal (menggunakan Prisma ORM) agar cepat dijalankan dan diuji terlebih dahulu.
4. **Jumlah Cerita:** Mendukung banyak cerita (multi-HP) dengan masing-masing link unik (`/story/[slug]`), dilengkapi 1 cerita demo bawaan (*seed data*) agar langsung bisa dicoba.
