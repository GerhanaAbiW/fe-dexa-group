# Dexa Group Employee Portal

Frontend Employee Portal untuk kebutuhan profil karyawan, presensi masuk/pulang, dan ringkasan kehadiran. Project dibangun menggunakan React, TypeScript strict, Tailwind CSS, React Query, dan Vite.

## Fitur

- Login dan registrasi karyawan.
- Route protection untuk halaman internal.
- Dashboard ringkasan kehadiran.
- Profil karyawan dan form pembaruan data.
- Presensi masuk dan pulang.
- Summary serta filter riwayat presensi.
- Layout responsif untuk desktop dan perangkat mobile.
- Integrasi API untuk login, registrasi, dashboard, profil, dan presensi.
- Generator service dan React Query hooks dari OpenAPI menggunakan Orval.

## Teknologi Utama

- React 19
- TypeScript dengan mode `strict`
- Vite
- Tailwind CSS 4
- React Router
- TanStack React Query
- React Hook Form dan Zod
- Orval untuk OpenAPI code generation
- ESLint dan Oxlint

## Prasyarat

Pastikan perangkat sudah memiliki:

- Node.js versi LTS aktif.
- npm yang tersedia bersama instalasi Node.js.
- Backend attendance dan monitoring Dexa Group.

Periksa instalasi dengan menjalankan:

```bash
node --version
npm --version
```

## Menjalankan Project

### 1. Masuk ke folder project

```bash
cd "D:\ReactJs Project\fe-dexa-group"
```

### 2. Install dependency

```bash
npm install
```

### 3. Siapkan environment variable

PowerShell:

```powershell
Copy-Item .env.example .env
```

Command Prompt:

```bat
copy .env.example .env
```

macOS atau Linux:

```bash
cp .env.example .env
```

Konfigurasi default:

```env
VITE_ATTENDANCE_API_URL=http://localhost:3001
VITE_MONITORING_API_URL=http://localhost:3002
VITE_MONITORING_ADMIN_API_KEY=
```

### 4. Jalankan development server

```bash
npm run dev
```

Buka URL yang ditampilkan Vite, biasanya:

```text
http://localhost:5173/login
```

## Akun Login Contoh

Field login sengaja selalu kosong ketika halaman dibuka. Gunakan akun contoh
dari kontrak OpenAPI berikut (backend harus memiliki seed akun yang sama):

```text
Email: employee@dexagroup.com
Password: Employee123!
```

Email dan password hanya didokumentasikan di README, tidak ditanam sebagai
nilai awal pada form atau source code frontend.

## Menghubungkan Backend

Ubah `.env` menjadi:

```env
VITE_ATTENDANCE_API_URL=http://localhost:3001
VITE_MONITORING_API_URL=http://localhost:3002
VITE_MONITORING_ADMIN_API_KEY=development-admin-key
```

Request attendance otomatis memakai bearer token dari
`localStorage.dexa_access_token`. Request monitoring otomatis mengirim
`x-admin-api-key` bila `VITE_MONITORING_ADMIN_API_KEY` diisi.

Endpoint monitoring dipakai saat registrasi karyawan, sehingga admin API key
wajib diisi jika halaman registrasi akan digunakan. Setelah karyawan dibuat,
frontend langsung login melalui attendance API.

> Variabel dengan prefix `VITE_` masuk ke bundle browser. Untuk production,
> jangan gunakan admin API key bernilai rahasia di frontend; akses monitoring
> sebaiknya diteruskan melalui BFF/API gateway yang melakukan autentikasi user.

Setelah mengubah `.env`, restart development server:

```bash
npm run dev
```

Pastikan backend mengizinkan CORS dari origin frontend, misalnya `http://localhost:5173`.

## Generate Service dari OpenAPI

Project menggunakan Orval untuk menghasilkan model/DTO TypeScript, request
service, query key, React Query hooks, serta kontrak validasi Zod berdasarkan
dua spesifikasi OpenAPI lokal:

```text
src/open-api/attendance-employee/openapi.json
src/open-api/monitoring-employee/openapi.json
```

Kemudian jalankan:

```bash
npm run generate:api
```

Output akan dibuat di:

```text
src/services/generated/
├── attendance/
│   ├── models/
│   ├── auth/
│   ├── profile/
│   └── attendances/
└── monitoring/
    ├── models/
    ├── employees/
    ├── attendances/
    └── notifications/

src/contracts/generated/
├── attendance/          # Kontrak Zod per tag/endpoint
└── monitoring/          # Kontrak Zod per tag/endpoint
```

File di dalam `src/services/generated` dan `src/contracts/generated` adalah
hasil generator dan tidak boleh diedit manual. `npm run dev` dan
`npm run build` menjalankan generator lebih dulu. Untuk generate terus-menerus
saat file OpenAPI berubah, jalankan `npm run generate:api:watch` di terminal
terpisah.

## Build Production

Buat production build dengan:

```bash
npm run build
```

Hasil build tersedia di folder `dist`.

Untuk memeriksa hasil production build secara lokal:

```bash
npm run preview
```

## Quality Check

Jalankan ESLint:

```bash
npm run lint
```

Jalankan pemeriksaan cepat menggunakan Oxlint:

```bash
npm run lint:fast
```

Jalankan seluruh validasi utama sebelum membuat pull request:

```bash
npm run lint
npm run lint:fast
npm run build
```

## Daftar Script

| Script | Kegunaan |
| --- | --- |
| `npm run dev` | Menjalankan development server Vite. |
| `npm run build` | Type-check dan membuat production build. |
| `npm run preview` | Menjalankan preview production build. |
| `npm run lint` | Menjalankan ESLint. |
| `npm run lint:fast` | Menjalankan Oxlint. |
| `npm run generate:api` | Membuat service, model, dan hooks dari OpenAPI. |
| `npm run generate:api:watch` | Generate ulang saat file OpenAPI berubah. |

## Struktur Folder

```text
src/
├── app/
│   ├── providers/       # Auth dan React Query providers
│   ├── router/          # Route dan route guard
│   └── app.tsx
├── assets/              # Logo dan gambar aplikasi
├── components/
│   ├── layout/          # Header, sidebar, dan application layout
│   └── ui/              # Button, input, dan modal
├── config/              # Environment configuration
├── features/
│   ├── auth/            # Login dan registrasi
│   ├── orders/          # Presensi dan summary kehadiran
│   └── users/           # Dashboard dan profil karyawan
├── hooks/               # Shared hooks
├── lib/                 # API client, query client, dan utilities
├── services/generated/  # Hasil OpenAPI code generation
├── types/               # Shared TypeScript types
├── main.tsx
└── styles.css           # Tailwind import dan theme tokens
```

## Troubleshooting

### Port 5173 sedang digunakan

Jalankan Vite menggunakan port lain:

```bash
npm run dev -- --port 5174
```

### Perubahan `.env` belum terbaca

Hentikan development server, lalu jalankan kembali `npm run dev`.

### Request API gagal

Periksa hal berikut:

- `VITE_ATTENDANCE_API_URL` dan `VITE_MONITORING_API_URL` mengarah ke service yang aktif.
- Endpoint backend menggunakan path yang sesuai.
- Konfigurasi CORS backend mengizinkan origin frontend.

Jika backend belum berjalan, halaman autentikasi akan menampilkan status
**Backend tidak terhubung** melalui health check otomatis. Semua request juga
memakai pesan error umum untuk status HTTP 400–599, termasuk pesan khusus 400,
401, 403, 404, 409, 422, 429, 500, 502, 503, dan 504.

### Generate OpenAPI gagal

Pastikan:

- Kedua file JSON di `src/open-api/` valid sebagai OpenAPI.
- Setiap endpoint memiliki `operationId` yang unik.
- Tag serta schema/reference pada OpenAPI backend valid.

### Dependency bermasalah

Install ulang dependency dengan:

```bash
npm install
```

Kemudian jalankan kembali quality check.
