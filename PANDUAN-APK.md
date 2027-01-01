# Membuat APK AKBAR MONEY

1. Ekstrak ZIP. Buka https://app.netlify.com/drop lalu seret folder AKBAR-MONEY-FINAL. Buat akun gratis agar situsnya tetap aktif, lalu salin alamat https-nya.
2. Buka alamat itu di Chrome HP. Di sini aplikasi sudah bisa dipasang (menu ⋮ > Instal aplikasi).
3. Untuk file APK: buka https://www.pwabuilder.com, tempel alamat tadi, pilih Package for stores > Android.
4. Isi Package ID, misalnya com.akbardigital.money (jangan diubah setelah rilis), lalu unduh.
5. Di ZIP hasil unduhan: file .apk untuk dipasang langsung, .aab untuk Play Store.
6. Simpan file signing key dan kata sandinya. Tanpa itu aplikasi tidak bisa diperbarui.
7. Agar bilah alamat hilang: salin assetlinks.json dari ZIP tersebut ke folder .well-known/ di dalam AKBAR-MONEY-FINAL, lalu unggah ulang ke situs yang sama.
