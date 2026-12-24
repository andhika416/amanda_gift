# Amanda Gift

Website hadiah ulang tahun berbasis React + Vite.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

## Deploy ke Netlify

Proyek ini sudah menyertakan `netlify.toml` untuk konfigurasi build Vite dan `public/_redirects` agar URL internal SPA tidak menghasilkan 404.

1. Push repository ini ke GitHub/GitLab/Bitbucket.
2. Di Netlify, pilih **Add new site > Import an existing project**, lalu impor repository tersebut.
3. Pastikan pengaturan berikut digunakan:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
4. Klik **Deploy site**.

Tidak ada environment variable yang diperlukan untuk aplikasi ini.
