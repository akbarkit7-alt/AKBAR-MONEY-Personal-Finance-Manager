# AKBAR MONEY
**Personal Finance Manager — By AKBAR DIGITAL SOLUTION**

Aplikasi pencatatan dan pengelolaan keuangan pribadi berbahasa Indonesia. Paket ini berisi aplikasi web responsif dengan penyimpanan lokal berbasis IndexedDB, cadangan localStorage, serta fondasi PWA.

## Menjalankan aplikasi

1. Ekstrak ZIP ke folder.
2. Untuk mencoba tampilan, buka `index.html` di browser modern. Sebagian kemampuan PWA tidak aktif dari `file://`.
3. Untuk menguji instalasi PWA, unggah seluruh isi folder ke hosting HTTPS atau jalankan server lokal (localhost).
4. Buka alamat HTTPS/localhost melalui Chrome/Edge yang mendukung PWA. Gunakan menu browser **Tambahkan ke Layar Utama / Install app** bila tombol instalasi tidak muncul.

## Isi paket

- `index.html` — aplikasi utama.
- `manifest.json` — metadata PWA.
- `service-worker.js` — cache shell aplikasi dan strategi offline dasar.
- `icons/` — ikon aplikasi SVG dan PNG.
- `documentation/` — panduan penggunaan, instalasi, dan catatan pengujian.

## Penyimpanan dan privasi

Data transaksi disimpan pada perangkat/browser pengguna melalui IndexedDB dengan localStorage sebagai cadangan. Data tidak otomatis tersinkronisasi antarperangkat dan tidak dikirim ke server aplikasi. Pengguna perlu mengekspor cadangan secara berkala. Menghapus data situs/browser dapat menghapus data aplikasi.

## Catatan teknis penting

Tampilan menggunakan Tailwind CDN dan font Google sebagai sumber eksternal. Service worker mencoba menyimpan aset eksternal saat pemasangan, tetapi ketersediaan cache eksternal bergantung pada browser, jaringan, dan kebijakan penyedia. Karena itu, pengalaman offline penuh untuk semua gaya/font tidak dijamin. Untuk rilis komersial yang benar-benar mandiri, langkah berikutnya adalah mengompilasi Tailwind menjadi CSS lokal dan menghilangkan dependensi CDN.

## Harga katalog yang direncanakan

Harga normal Rp49.000; harga promo peluncuran Rp39.000. Harga ini merupakan keputusan katalog, bukan bukti bahwa semua fitur telah lolos pengujian di seluruh perangkat.
