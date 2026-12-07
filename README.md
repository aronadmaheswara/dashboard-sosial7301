# Dashboard Statistik Sosial Selayar

PWA statis (GitHub Pages) dengan data di Google Sheet lewat Apps Script. Tanpa build, tanpa dependensi.

## 1. Pasang backend (Google Sheet + Apps Script)
1. Buat Google Sheet baru, lalu **Ekstensi → Apps Script**.
2. Tempel isi `apps-script/Code.gs`, simpan.
3. **Deploy → Deployment baru → Aplikasi web**. Jalankan sebagai: *Saya*. Akses: *Siapa saja*.
4. Salin URL yang berakhiran `/exec`.

## 2. Hubungkan frontend
Di `index.html`, isi `const API='…/exec'` (baris awal tag `<script>`).

## 3. Deploy ke GitHub Pages
1. Buat repo, unggah seluruh isi folder ini (kecuali boleh abaikan `apps-script/`).
2. **Settings → Pages → Deploy from a branch → main / (root)**.
3. Buka `https://USERNAME.github.io/NAMA-REPO/`. Di HP: menu browser → **Tambahkan ke layar utama** (PWA).
4. Ikon repo: **Settings → General → Social preview** → unggah `icons/icon-512.png`.

Tanpa `API`, aplikasi tetap jalan dalam mode lokal (data hanya di perangkat). Setelah mengubah Code.gs, buat **versi deployment baru**. Naikkan `V` di `sw.js` bila ingin memaksa cache baru.
