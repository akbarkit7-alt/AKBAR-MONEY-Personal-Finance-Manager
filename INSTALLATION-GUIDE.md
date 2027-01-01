# Panduan Instalasi PWA

## Persyaratan
- Hosting HTTPS atau `localhost` untuk service worker.
- Browser modern yang mendukung manifest dan service worker.

## Deploy
1. Unggah semua file dan folder dalam paket tanpa mengubah struktur relatifnya.
2. Pastikan `index.html`, `manifest.json`, `service-worker.js`, dan folder `icons/` berada pada direktori yang sama/benar.
3. Buka situs melalui HTTPS.
4. Muat ulang halaman. Service worker akan mencoba mendaftarkan cache aplikasi.
5. Gunakan opsi Install/Tambahkan ke Layar Utama pada browser.

## Penting
Membuka file HTML langsung dari penyimpanan (`file://`) hanya untuk pratinjau dan bukan cara menguji instalasi PWA. Beberapa browser hanya mengizinkan service worker pada HTTPS atau localhost.

Pembaruan aplikasi: setelah file baru diunggah, naikkan nama cache di `service-worker.js` agar browser mengunduh shell versi baru.
