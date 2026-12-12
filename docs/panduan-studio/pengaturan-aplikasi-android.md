# Pengaturan – Aplikasi Android

> Menu: Pengaturan › Pengaturan › tab Android · Peran minimal: Admin · Perlu fitur: Aplikasi Android

## Ringkasan
Tab **Android** membantu Anda membuat aplikasi Android dari website bisnis Anda. Aplikasi ini membuka website Anda (lewat HTTPS) dalam bentuk aplikasi yang bisa dipasang di HP, lengkap dengan nama, icon, dan layar pembuka sendiri. Anda bisa membuat file **APK** untuk dicoba atau dipasang langsung, dan file **AAB** untuk diunggah ke Google Play Store. Hanya Admin dan Pemilik yang bisa membuka tab ini, dan fitur **Aplikasi Android** harus aktif di menu **Fitur**.

## Isi halaman
Bagian atas menampilkan ringkasan **Aplikasi Android**: status **Konfigurasi tersimpan** atau **Belum dikonfigurasi**, label **Build sedang berjalan** bila ada, **Nama aplikasi**, **Package name**, dan jumlah **Riwayat build**.

Di bawahnya ada empat bagian bernomor:
- **01 Konfigurasi** (Identitas & tampilan) – nama, package name, alamat website, versi, mode tampilan, dan warna.
- **02 Aset aplikasi** (Icon & splash) – icon aplikasi dan gambar layar pembuka.
- **03 Signing** (Keystore & fingerprint) – file kunci untuk build release dan sidik jari sertifikat.
- **04 Build** (Buat & unduh aplikasi) – memulai build dan riwayat hasilnya.

Kartu **Simpan perubahan** tampil di bawah bagian 01–03 (dan di bagian 04 bila ada perubahan yang belum disimpan) dengan tombol **Buat konfigurasi** (pertama kali) atau **Simpan perubahan**.

## Cara menggunakan

### Mengisi konfigurasi aplikasi Android
1. Buka **Pengaturan › Pengaturan › Android**, bagian **01 Konfigurasi**.
2. Isi kolom:
   - **Nama aplikasi** – tampil di bawah icon di HP (wajib, maks. 50 karakter).
   - **Package name** – nama unik aplikasi dengan format seperti `com.namabisnis.app` (wajib). Kolom ini **dikunci setelah build release pertama yang berhasil**, jadi pilih dengan cermat.
   - **Target URL** – alamat website yang dibuka aplikasi, diisi otomatis setelah konfigurasi disimpan. Memakai domain sendiri bila sudah terverifikasi; bila belum, memakai alamat bawaan.
   - **Versi** (misalnya `1.0.0`) dan **Version code** (angka bulat mulai 1).
   - **Mode tampilan** – **Standar**, **Layar penuh**, atau **Layar penuh sticky**.
   - **Warna status bar (atas)**, **Warna latar splash**, **Warna navigation bar (bawah)**, serta pilihan **Garis pemisah di atas navigation bar** dan warnanya.
3. Klik **Buat konfigurasi** (pertama kali) atau **Simpan perubahan**. Muncul pesan **Perubahan Android tersimpan.**

### Mengunggah icon dan splash screen aplikasi Android
Konfigurasi harus disimpan dulu sebelum mengunggah gambar.
1. Buka bagian **02 Aset aplikasi**.
2. Di **App icon**, klik **Unggah gambar**. Gunakan PNG, JPEG, atau WebP, persegi, minimal 512 × 512 piksel, maks. 5 MB, dengan sedikit ruang kosong di tepi.
3. Di **Splash screen image**, klik **Unggah gambar**. Latar transparan disarankan; gambar tampil di tengah di atas **Warna latar splash**. Maks. 5 MB.
4. Gambar langsung tersimpan saat diunggah. Gunakan **Ganti gambar** atau **Hapus** untuk mengubahnya.

### Memasang keystore untuk build release Android
Keystore hanya wajib untuk build **Release** (APK Release dan AAB untuk Play Store). Build **APK Debug** tidak membutuhkannya.
1. Buka bagian **03 Signing**.
2. Pilih **File keystore** (.jks, .p12, atau .pfx; maks. 10 MB).
3. Isi **Key alias**, **Keystore password**, dan **Key password**.
4. Klik **Simpan perubahan**. Setelah berhasil, label berubah menjadi **Keystore terpasang**.
5. Simpan cadangan file keystore dan password di tempat aman. Bila hilang, Anda tidak bisa menerbitkan update aplikasi dengan identitas yang sama.

### Menambahkan fingerprint Google Play App Signing
1. Di bagian **03 Signing**, salin fingerprint SHA-256 dari Google Play Console.
2. Tempel di kolom **Fingerprint Google Play App Signing (satu per baris)**.
3. Klik **Simpan perubahan**. Fingerprint release dari build Anda sendiri ditambahkan otomatis setelah build berhasil.
4. Untuk berhenti mempercayai sebuah fingerprint, klik **Pensiunkan** lalu **Ya, pensiunkan**.

### Membuat build aplikasi Android
1. Pastikan semua perubahan sudah disimpan.
2. Buka bagian **04 Build**.
3. Pilih **Output build**:
   - **AAB Release (Play Store)** – untuk diunggah ke Google Play.
   - **APK Release (instal langsung)** – untuk dibagikan dan dipasang langsung.
   - **APK Debug (testing, tanpa keystore)** – untuk mencoba.
4. Klik **Mulai build**. Muncul pesan **Build masuk antrean.**
5. Pantau progresnya di riwayat. Status diperbarui otomatis setiap 5 detik. Klik **Segarkan** untuk memuat ulang.
6. Setelah status **Berhasil**, klik **Unduh** untuk mengambil file aplikasinya.

## Tutorial: Bersih Kilat membuat aplikasi untuk dicoba di HP
1. Pemilik Bersih Kilat mengaktifkan **Aplikasi Android** di menu **Fitur**.
2. Admin membuka **Pengaturan › Pengaturan › Android**. Ringkasan menunjukkan **Belum dikonfigurasi**.
3. Di **01 Konfigurasi**, ia mengisi **Nama aplikasi** "Bersih Kilat", **Package name** `id.bersihkilat.app`, membiarkan **Versi** `1.0.0` dan **Version code** `1`, lalu memilih warna biru untuk status bar.
4. Ia klik **Buat konfigurasi**. Status berubah menjadi **Konfigurasi tersimpan** dan **Target URL** terisi alamat website.
5. Di **02 Aset aplikasi**, ia mengunggah logo persegi 1024 × 1024 sebagai **App icon** dan logo transparan sebagai **Splash screen image**.
6. Di **04 Build**, ia memilih **APK Debug (testing, tanpa keystore)** dan klik **Mulai build**.
7. Beberapa menit kemudian status menjadi **Berhasil**. Ia klik **Unduh**, memasang APK di HP-nya, dan aplikasi "Bersih Kilat" membuka website lengkap dengan icon dan layar pembuka.

## Pertanyaan umum

**Kenapa tab Android menampilkan "Fitur Aplikasi Android belum aktif"?**
Fitur **Aplikasi Android** belum diaktifkan. Klik **Buka Fitur**. Hanya Pemilik yang dapat mengaktifkan fitur.

**Kenapa tombol Mulai build tidak bisa diklik?**
Beberapa penyebabnya: konfigurasi belum disimpan, ada perubahan yang belum disimpan ("Ada perubahan yang belum disimpan. Simpan dulu sebelum memulai build."), build lain sedang berjalan, atau Anda memilih build Release tetapi keystore belum terpasang ("Build release butuh keystore yang sudah tersimpan.").

**Kenapa kolom Package name tidak bisa diubah?**
Package name dikunci setelah build release pertama yang berhasil, karena mengubahnya akan membuat aplikasi dianggap aplikasi lain oleh Play Store.

**Muncul "Periksa isian." saat menyimpan. Apa yang salah?**
Baca pesan di bawahnya. Contoh aturan: nama aplikasi maks. 50 karakter, package name berformat `com.contoh.website`, version code bilangan bulat 1 sampai 2.100.000.000, semua warna berformat hex seperti `#0F172A`, dan alias serta kedua password wajib diisi bila mengunggah keystore.

**App icon ditolak. Kenapa?**
App icon harus berupa gambar persegi minimal 512 × 512 piksel, format PNG/JPEG/WebP, maks. 5 MB.

**Muncul "Sebagian langkah gagal." Apakah datanya hilang?**
Tidak. Penyimpanan dilakukan berurutan: konfigurasi, keystore, lalu fingerprint. Langkah yang sudah berhasil tetap tersimpan. Perbaiki langkah yang gagal (ditampilkan di kartu **Simpan perubahan**), lalu simpan lagi.

**Apakah aplikasi otomatis berubah bila website saya diperbarui?**
Aplikasi membuka website Anda secara online, jadi isi yang tampil mengikuti website. Perubahan nama, icon, atau warna aplikasi memerlukan build baru.

## Terkait
- **Pengaturan**: tab Domain, Bahasa, dan Umum.
- **Pengaturan – Domain**: aplikasi memakai domain sendiri bila sudah terverifikasi.
- **Fitur**: mengaktifkan Aplikasi Android.
- **Tampilan Website › Identitas**: logo website (icon aplikasi diunggah terpisah).
