# Panduan Deploy YuniAUAU ke Vercel

Proyek ini sudah dikonfigurasi agar siap langsung di-deploy ke **Vercel** (termasuk database PostgreSQL, upload gambar/audio kompatibel serverless, dan pembuatan akun admin + cerita demo otomatis saat pertama kali dibuka).

## Langkah-langkah Deploy

### 1. Push Proyek ke GitHub
1. Buat repository baru di GitHub (misal: `yuniauau`).
2. Di folder proyek `f:\YuniAUAU`, jalankan:
   ```bash
   git init
   git add .
   git commit -m "Initial commit YuniAUAU"
   git branch -M main
   git remote add origin https://github.com/USERNAME_KAMU/yuniauau.git
   git push -u origin main
   ```

### 2. Import ke Vercel
1. Buka [vercel.com](https://vercel.com) dan login dengan GitHub.
2. Klik **Add New... → Project**, lalu pilih repository `yuniauau`.
3. Jangan klik Deploy dulu — pasang database terlebih dahulu di langkah berikutnya (atau pasang setelah deploy lalu Redeploy).

### 3. Pasang Database PostgreSQL Gratis (Neon / Supabase)
Karena Vercel tidak mendukung SQLite lokal, kamu butuh PostgreSQL gratis:
- **Cara Termudah (Neon langsung dari Vercel):**
  1. Di dashboard proyek Vercel, buka tab **Storage** → klik **Create Database** → pilih **Neon (Serverless Postgres)**.
  2. Ikuti wizard-nya sampai selesai — Vercel akan otomatis mengisi Environment Variable `DATABASE_URL`.
- **Alternatif (Supabase):**
  1. Buat project gratis di [supabase.com](https://supabase.com).
  2. Salin **Connection String (URI)** (pilih mode Transaction/Session Pooler) ke Environment Variable `DATABASE_URL` di Vercel.

### 4. Atur Environment Variables di Vercel
Di **Settings → Environment Variables**, pastikan variabel berikut terisi:
- `DATABASE_URL` — otomatis terisi jika pakai Neon di Vercel (atau tempel dari Supabase).
- `SESSION_SECRET` — isi string acak panjang (misal: `yuni-auau-secret-2026-random-998877`).
- `ADMIN_USERNAME` *(opsional)* — default `admin`.
- `ADMIN_PASSWORD` *(opsional)* — default `admin123` (disarankan ganti dengan password kuat sebelum online!).

### 5. Deploy!
Klik **Deploy** (atau **Redeploy** setelah menambah `DATABASE_URL`).
- Vercel otomatis menjalankan `prisma generate && prisma db push && next build`.
- Saat pertama kali membuka website (`/` atau `/admin/login`), sistem otomatis membuat akun admin dan 1 cerita demo (`hp-yuni`).
