# 🧑‍💼 RecruitAI — Frontend
_Antarmuka platform rekrutmen berbasis AI. Kandidat menganalisis CV, melihat lowongan yang cocok, lalu melamar. HR mengelola seluruh proses dari shortlist sampai onboarding. Dibangun dengan **Next.js**, **React**, **Supabase**, dan **Tailwind CSS**._

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![Supabase](https://img.shields.io/badge/Supabase-Auth-green?logo=supabase)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)

Backend-nya ada di repo terpisah: **Backend-Recruit-ai** (Express). Frontend ini tidak bisa berjalan penuh tanpanya.

---

## 📖 Gambaran Umum

**RecruitAI** punya dua peran dengan dashboard masing-masing:

- **Kandidat**: mengunggah CV, mendapat skor ATS dan saran, melihat lowongan yang cocok, melamar, memantau status lamaran, dan memilih jadwal interview.
- **HR**: memposting lowongan, menyaring pelamar, menjadwalkan interview, menyimpan evaluasi, mengirim offer letter, sampai onboarding.

Skor AI ditampilkan sebagai **saran**, bukan keputusan. Semua logika bisnis dan AI dijalankan di backend. Frontend hanya menampilkan dan mengirim permintaan dengan token login pengguna.

Aplikasi mendukung **tema terang dan gelap**, responsif dari layar ponsel sampai desktop, dan punya SEO lengkap di halaman publik.

---

## ✨ Fitur

**Untuk semua pengunjung**
- 🏠 **Landing page** dengan penjelasan fitur dan FAQ.
- 💼 **Lowongan dan perusahaan** → Cari dan saring lowongan, lihat profil perusahaan beserta lowongannya.
- 📰 **Blog** → Artikel karier dan teknologi.
- 🔑 **Akun** → Daftar dan masuk dengan email dan kata sandi, atau dengan Google. Pendaftar memilih peran (kandidat atau HR).

**Untuk kandidat**
- 📄 **Analisis CV** (`/analyze`) → Unggah PDF, dapatkan skor ATS dan saran. Butuh akun dengan email terverifikasi.
- 🎯 **Lowongan yang cocok** → Skor kecocokan CV dengan lowongan.
- 📨 **Lamaran** → Lamar dengan CV, pantau status dan riwayatnya, dan minta tinjauan manual untuk lamaran yang ditolak.
- ⭐ **Lowongan tersimpan** dan 📅 **kalender interview**, termasuk memilih slot yang ditawarkan HR.
- ✅ **Respons offer** → Terima atau tolak offer lewat tautan bertoken (`/offer-response/[id]`) tanpa perlu login.

**Untuk HR**
- 🧾 **Lowongan** → Buat, ubah, dan hapus lowongan.
- 👥 **Pelamar** → Daftar pelamar dengan tabel yang berubah jadi kartu di layar kecil, ubah status, ekspor CSV, aksi massal, tag dan catatan.
- 🗂 **Talent pool** → Cari kandidat dari seluruh pelamar.
- 📅 **Interview dan kalender** → Jadwalkan interview dengan editor teks kaya untuk detail, dan tawarkan beberapa slot ke kandidat.
- 📊 **Analitik** → Grafik ikhtisar dan per posisi.
- 📝 **Offer letter dan onboarding** → Surat offer dan dokumen onboarding dibuat sebagai PDF, lalu dikirim lewat email.
- 🤖 **Chatbot** → Tanya jawab tentang kandidat tanpa membuka satu per satu. Backend hanya mengirim alias, bukan nama asli, ke penyedia AI.

**Lainnya**
- 🔔 **Notifikasi** dan 🧭 **tur dashboard** untuk pengguna baru.
- 🌗 **Terang dan gelap** dengan token warna yang kontrasnya diperiksa otomatis.
- 🔎 **SEO** → Canonical, sitemap, robots, Open Graph, JSON-LD (`Organization`, `WebSite`, `Article`, `BreadcrumbList`, `JobPosting`), dan `noindex` untuk halaman privat.

---

## 🏗 Teknologi

**Frontend**
- Next.js 16 (App Router, Server Components, Server Actions) dan React 19
- Tailwind CSS 4, Radix UI, class-variance-authority, `next-themes`
- `framer-motion` lewat `LazyMotion`, `lucide-react`, `sonner` (toast)
- Tiptap (editor teks kaya), Recharts (grafik), `react-markdown`
- `react-hook-form` + Zod untuk formulir
- `pdf-lib` untuk membuat PDF, `pdfjs-dist` untuk membaca PDF di browser

**Auth dan data**
- Supabase Auth (`@supabase/ssr`), sesi disegarkan di `proxy.ts`
- Backend Express untuk AI, lamaran, interview, dan notifikasi

**Email**
- Gmail SMTP lewat `nodemailer` (Server Actions) untuk offer, rejection, dan onboarding
- Email verifikasi pendaftaran dikirim oleh **Supabase Auth**, bukan oleh pengaturan Gmail

**Alat bantu**
- TypeScript, ESLint, Lighthouse CI

---

## ⚡ Memulai

### ✅ Prasyarat
- Node.js `>= 20.9`
- Project [Supabase](https://supabase.com)
- Backend RecruitAI yang sudah berjalan

### 📥 Instalasi
```bash
git clone https://github.com/Alfin123-stack/Frontend-Recruit-ai.git
cd Frontend-Recruit-ai
npm install
```

### 🔐 Variabel lingkungan
Salin `.env.example` menjadi `.env.local`, lalu isi.

| Variabel | Keterangan |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Wajib. Supabase → Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY` | Wajib. Publishable key |
| `NEXT_PUBLIC_API_URL` | Wajib. Alamat backend, tanpa garis miring di akhir (lokal: `http://localhost:5000`) |
| `NEXT_PUBLIC_APP_URL` | Wajib. Alamat frontend ini, dipakai untuk tautan di email offer dan onboarding |
| `GMAIL_USER`, `GMAIL_APP_PASSWORD` | Hanya bila memakai email offer, rejection, dan onboarding. Pakai **App Password**, bukan kata sandi akun |
| `NEXT_PUBLIC_SITE_URL` | **Wajib di production.** Dipakai canonical, sitemap, robots, dan Open Graph |
| `NEXT_PUBLIC_SHOW_SAMPLE_REVIEWS` | Opsional. Biarkan kosong sampai ada data survei asli |

> Jangan pernah meng-commit `.env.local`. Variabel berawalan `NEXT_PUBLIC_` ikut tertanam di hasil build, jadi **butuh build ulang** setiap kali diubah.

### ▶️ Jalankan
```bash
npm run dev      # http://localhost:3000
```
Backend harus jalan lebih dulu di alamat `NEXT_PUBLIC_API_URL`.

---

## 🧩 Menyiapkan layanan

### Supabase
1. **Authentication → URL Configuration**: isi Site URL (`http://localhost:3000`) dan tambahkan Redirect URL `http://localhost:3000/auth/callback`, serta domain production-mu.
2. **Authentication → Providers → Email → Confirm email**: aktifkan. Analisis CV menolak akun yang emailnya belum terverifikasi.
3. **Authentication → Emails → SMTP Settings**: pasang SMTP sendiri untuk production, karena SMTP bawaan Supabase sangat dibatasi. Contoh Gmail: host `smtp.gmail.com`, port `465`, user `GMAIL_USER`, kata sandi `GMAIL_APP_PASSWORD`.
4. (Opsional) **Authentication → Providers → Google**: isi Client ID dan Secret agar tombol "Continue with Google" aktif.
5. Migrasi database dijalankan dari **repo backend**. Folder `docs/migrations/` di repo ini hanya berisi salinan migrasi bucket CV privat (`private-cv-bucket.sql`) sebagai referensi.

### Backend
Di project backend, isi `FRONTEND_URLS` dengan alamat frontend ini. Bila salah, browser memblokir permintaan lewat CORS.

---

## 🔁 Alur kerja

```
Pengunjung → Landing / Lowongan / Perusahaan / Blog (publik, SEO)
        │
        ▼
Daftar atau masuk (Supabase Auth) → pilih peran → /dashboard/candidate  atau  /dashboard/hr
        │
        ├─ Kandidat: /analyze → unggah CV → backend menganalisis → lihat skor dan saran
        │              → /jobs → lamar → /dashboard/candidate/applications (pantau status)
        │
        └─ HR: /dashboard/hr/jobs → /candidates → ubah status → /interviews → offer letter (PDF + email)
                                                                      │
                                           kandidat membuka tautan bertoken → /offer-response/[id]
```

**Proteksi halaman** (`proxy.ts`):
- Tamu yang membuka `/dashboard/*` atau `/analyze` diarahkan ke `/login`. Setelah masuk dengan email dan kata sandi, kandidat dikembalikan ke `/analyze` bila asalnya dari sana.
- Pengguna yang sudah login tidak bisa membuka `/login`, `/register`, `/forgot-password`.
- Kandidat tidak bisa membuka `/dashboard/hr` dan sebaliknya, dan keduanya diarahkan ke dashboard yang sesuai.
- Parameter `callbackUrl` hanya menerima daftar putih (`/analyze`), jadi tidak bisa dipakai untuk membelokkan pengguna ke halaman lain.

**Komunikasi dengan backend:** setiap permintaan membawa token sesi Supabase di header `Authorization: Bearer`. Pesan error dari backend (batas harian, email belum terverifikasi, AI sedang sibuk) ditampilkan apa adanya karena sudah aman dan spesifik.

---

## 🌐 Rute

| Rute | Keterangan |
|---|---|
| `/` | Landing page |
| `/jobs`, `/jobs/[id]` | Daftar dan detail lowongan |
| `/companies`, `/companies/[id]` | Daftar dan profil perusahaan |
| `/blog`, `/blog/[slug]` | Artikel |
| `/analyze` | Analisis CV. **Butuh login** |
| `/profile`, `/notifications` | Profil dan notifikasi. Privat |
| `/privacy`, `/terms` | Kebijakan privasi dan syarat |
| `/login`, `/register`, `/forgot-password` | Auth |
| `/onboarding/role` | Memilih peran setelah mendaftar |
| `/auth/callback` | Callback OAuth dan konfirmasi email |
| `/dashboard/candidate` | Ikhtisar, `applications`, `matches`, `saved`, `calendar` |
| `/dashboard/hr` | Ikhtisar, `jobs`, `candidates`, `talent`, `interviews`, `calendar`, `analytics` |
| `/offer-response/[id]` | Respons offer lewat tautan bertoken |
| `/sitemap.xml`, `/robots.txt`, manifest, gambar Open Graph | Dibuat otomatis |

Halaman dashboard, auth, onboarding, offer-response, profil, dan notifikasi memakai `noindex`.

---

## 🎨 Desain

Token warna (terang dan gelap) ada di `app/globals.css`. Palet utama hijau-teal dengan latar hangat, font **Besley** (judul) dan **Atkinson Hyperlegible Next** (isi), keduanya lewat `next/font`.

- **Kontras**: pasangan teks dan latar halaman auth diperiksa otomatis dengan `npm run check:contrast`. Skrip gagal bila ada token yang diubah sampai di bawah batas WCAG. Hindari menulis warna langsung (`#fff`, `text-ink` di atas warna utama). Pakai token (`bg-violet text-onpri`).
- **Responsif**: mobile-first. Sidebar dashboard menjadi drawer di bawah 1024 px, modal menjadi bottom sheet di bawah 640 px, tabel menjadi kartu di bawah `md`, dan input 16 px dengan target sentuh 44 px di perangkat sentuh. ESLint melarang `h-screen`, `min-h-screen`, `max-h-screen` (pakai varian `dvh`).
- **Performa**: `framer-motion` lewat `LazyMotion`, dan Tiptap, Recharts, chatbot, serta tur dashboard dimuat dengan `next/dynamic`. Pustaka PDF dimuat saat dibutuhkan.

---

## 🧱 Struktur Proyek

```
app/
  (main)/        halaman publik: landing, jobs, companies, blog, analyze, profile, notifications
  (auth)/        login, register, forgot-password
  (role)/        dashboard/candidate dan dashboard/hr
  auth/callback  callback OAuth
  offer-response respons offer bertoken
  onboarding/    pilih peran
actions/         Server Actions: offer, respons offer, onboarding, rejection (kirim email)
components/      UI per domain: auth, landing, jobs, companies, candidate, hr, navbar, topbar, ui, ...
hooks/           auth, dashboard, main (useAnalyzeFile, useJobApply, ...)
lib/
  api/ fetchers/ pemanggilan backend dan Supabase
  email/         transport Gmail dan template email
  pdf/           surat offer dan dokumen onboarding
  auth/          helper redirect setelah login
  seo/           metadata dan JSON-LD
constants/ types/ context/
proxy.ts         refresh sesi + proteksi rute
scripts/         check-contrast.mjs, ui-audit/
docs/            landing-claims.md, migrations/
```

---

## 🚀 Deploy (Vercel)

1. Push ke GitHub dan impor repo sebagai project baru di Vercel.
2. Isi semua variabel lingkungan di atas. `NEXT_PUBLIC_API_URL` berisi alamat backend (mis. `https://backend-kamu.vercel.app`), dan `NEXT_PUBLIC_SITE_URL` serta `NEXT_PUBLIC_APP_URL` berisi domain frontend.
3. Deploy. Setiap perubahan variabel `NEXT_PUBLIC_*` butuh **Redeploy**.
4. Tambahkan domain production ke Redirect URL (`https://domainmu/auth/callback`) dan Site URL di Supabase.
5. Di project backend, isi `FRONTEND_URLS` dengan domain frontend lalu redeploy.
6. Daftarkan `https://domainmu/sitemap.xml` di Google Search Console.
7. Uji alur: daftar, verifikasi email, analisis CV, melamar, lalu masuk sebagai HR dan ubah status lamaran.

---

## 📝 Catatan dan Batasan

- **Belum ada tes otomatis** untuk frontend. Pemeriksaan yang tersedia: ESLint, `npm run check:contrast`, Lighthouse CI, dan skrip audit UI di `scripts/ui-audit/`. Jalankan `npm run build` dan `npm run lint` sebelum deploy.
- **Agregat dashboard dihitung di browser** dan terpotong pada sekitar 1000 lamaran. Untuk perusahaan dengan pelamar lebih banyak, dibutuhkan endpoint agregat di backend.
- **Login Google** mengembalikan pengguna ke dashboard, bukan ke `/analyze`. Login email dan kata sandi mengembalikan ke `/analyze`.
- **Batas pemakaian AI**: satu akun dibatasi jumlah panggilan AI per hari (bawaan 30, diatur di backend). Saat batas habis, frontend menampilkan pesan dari backend.
- **Analisis CV butuh akun** dengan email terverifikasi. Halaman `/analyze` tidak masuk sitemap dan memakai `noindex`.
- **Data contoh di landing** (bagian ulasan) disembunyikan di production sampai `NEXT_PUBLIC_SHOW_SAMPLE_REVIEWS` diisi.
- Belum diuji dengan layanan asli: backend dan Supabase sebagian besar diuji dengan server tiruan (`scripts/ui-audit/mock-server.py`). Uji di staging sebelum production.

---

## 📜 Skrip

| Perintah | Keterangan |
|---|---|
| `npm run dev` | Menjalankan server pengembangan |
| `npm run build` | Build production |
| `npm start` | Menjalankan hasil build |
| `npm run lint` | Menjalankan ESLint |
| `npm run check:contrast` | Memeriksa kontras warna teks dan latar dari token tema |

**Audit UI** (opsional, butuh Python):
```bash
python3 scripts/ui-audit/mock-server.py &          # Supabase dan backend tiruan
npm run build && npx next start -p 3111
python3 scripts/ui-audit/responsive.py public "/,jobs,companies,blog,login,register" anon
python3 scripts/ui-audit/responsive.py hr "hr,hr/jobs,hr/candidates,hr/interviews,hr/calendar,hr/analytics"
python3 scripts/ui-audit/responsive.py candidate "candidate,candidate/applications,candidate/matches,candidate/saved,candidate/calendar"
```
Panduan audit kontras dan tema: `scripts/ui-audit/README.md`. Lighthouse CI (`lighthouserc.json`, `.github/workflows/lighthouse.yml`) menargetkan skor SEO dan Accessibility di atas 95.