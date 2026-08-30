# Generated API services

Folder `attendance/` dan `monitoring/` dibuat penuh oleh Orval dari dua file di
`src/open-api/`. Jangan mengubah file hasil generate secara manual.

Jalankan `npm run generate:api` setelah kontrak backend berubah. Perintah ini
menghasilkan ulang model/DTO TypeScript, request service, query key, hook React
Query, serta kontrak Zod di `src/contracts/generated` berdasarkan tag dan
`operationId` di OpenAPI.
