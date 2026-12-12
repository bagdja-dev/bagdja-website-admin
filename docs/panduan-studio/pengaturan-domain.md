# Pengaturan – Domain

> Menu: Pengaturan › Pengaturan › tab Domain · Peran minimal: Admin · Perlu fitur: selalu tersedia

## Ringkasan
Tab **Domain** mengatur alamat website Anda di internet. Setiap website punya **Alamat bawaan** gratis dari platform, dan Anda bisa memasang **Domain sendiri** seperti www.bisnisku.com. Di tab yang sama tersedia alamat **Sitemap Google** dan pengaturan verifikasi **Google Search Console** agar website lebih mudah ditemukan di Google. Hanya Admin dan Pemilik yang dapat membuka tab ini.

## Isi halaman
Tab **Domain** berisi empat kartu:
- **Alamat bawaan** – alamat gratis dari platform, tombol **Salin**, dan tombol **Ubah alamat**. Alamat ini selalu aktif walau Anda memasang domain sendiri.
- **Domain sendiri** – status **Belum dipasang**, **Menunggu verifikasi**, atau **Aktif**; kolom **Domain**, tombol **Pasang domain**, **Verifikasi sekarang**, dan **Lepas domain**; tabel record DNS (kolom **Tipe**, **Nama**, **Nilai**) beserta tombol **Salin**.
- **Sitemap Google** – alamat sitemap website, tombol **Salin**, dan langkah mendaftarkannya.
- **Google Search Console** – kolom **Nama file verifikasi**, **Isi file verifikasi**, tombol **Simpan verifikasi**.

## Cara menggunakan

### Mengubah alamat bawaan website
1. Buka **Pengaturan › Pengaturan › Domain**.
2. Di kartu **Alamat bawaan**, klik **Ubah alamat**.
3. Ketik alamat baru. Hanya huruf kecil, angka, dan tanda hubung (-), maksimal 63 karakter.
4. Tunggu keterangan di bawah kolom: **Alamat tersedia.**, **Sudah dipakai website lain.**, atau **Hanya huruf kecil, angka, dan tanda hubung.**
5. Bila tersedia, klik **Simpan alamat**, lalu **Ya, ubah alamat** pada konfirmasi.
6. Link lama berhenti bekerja. Bagikan ulang alamat baru ke pelanggan.

### Memasang domain sendiri
1. Di kartu **Domain sendiri**, isi kolom **Domain**, misalnya `www.bisnisku.com` (tanpa https://).
2. Klik **Pasang domain**. Muncul pesan **Domain tersimpan.** dan status menjadi **Menunggu verifikasi**.
3. Studio menampilkan tabel record DNS (**Tipe**, **Nama**, **Nilai**). Salin setiap nilai dengan tombol **Salin**.
4. Masuk ke penyedia domain Anda (tempat Anda membeli domain), lalu tambahkan record tersebut persis seperti di tabel.
5. Kembali ke Studio dan klik **Verifikasi sekarang**. Bila berhasil, muncul **Domain terverifikasi dan aktif.** dan status menjadi **Aktif**.
6. Bila muncul **Belum terverifikasi.**, tunggu beberapa menit lalu klik **Verifikasi sekarang** lagi. Perubahan di penyedia domain bisa butuh waktu.

### Mengaktifkan HTTPS untuk domain sendiri
Studio menampilkan petunjuk **Aktifkan HTTPS lewat Cloudflare milikmu**:
1. Daftarkan domain di akun Cloudflare Anda.
2. Aktifkan proxy (awan oranye).
3. Set mode SSL/TLS ke **Full**.

HTTPS domain sendiri diurus lewat akun Cloudflare Anda, bukan dari Studio.

### Melepas domain sendiri
1. Di kartu **Domain sendiri**, klik **Lepas domain**.
2. Pada konfirmasi **Lepas domain sendiri?**, klik **Ya, lepas domain**.
3. Domain dilepas dan verifikasinya direset. Website tetap bisa dibuka lewat **Alamat bawaan**.

### Mendaftarkan sitemap ke Google
1. Di kartu **Sitemap Google**, klik **Salin** di samping alamat sitemap.
2. Buka Google Search Console dan pilih properti domain website Anda.
3. Pilih menu **Sitemaps**, tempel alamat tadi, lalu klik **Kirim**.

Sitemap diperbarui otomatis. Alamatnya memakai domain sendiri bila sudah terverifikasi; bila belum, memakai alamat bawaan.

### Memverifikasi website di Google Search Console
1. Di Google Search Console, pilih metode verifikasi **file HTML** dan unduh file yang diberikan Google.
2. Di Studio, isi **Nama file verifikasi** dengan nama file tersebut, misalnya `google9bbe81680154a078.html`.
3. Isi **Isi file verifikasi** dengan isi file, misalnya `google-site-verification: google9bbe81680154a078.html`.
4. Klik **Simpan verifikasi**. Studio menampilkan alamat file yang bisa Anda buka untuk memastikan.
5. Kembali ke Google Search Console dan klik verifikasi.

Untuk menghapus verifikasi, kosongkan kedua kolom lalu klik **Simpan verifikasi**.

## Tutorial: Bersih Kilat memasang domain www.bersihkilat.id
1. Admin Bersih Kilat membuka **Pengaturan › Pengaturan**, tab **Domain** langsung terbuka.
2. Di kartu **Domain sendiri** (status **Belum dipasang**), ia mengetik `www.bersihkilat.id` di kolom **Domain** lalu klik **Pasang domain**.
3. Status berubah menjadi **Menunggu verifikasi** dan tabel record DNS muncul.
4. Ia membuka panel penyedia domainnya, menambahkan record dari tabel satu per satu memakai tombol **Salin**.
5. Sepuluh menit kemudian ia klik **Verifikasi sekarang**. Muncul pesan **Domain terverifikasi dan aktif.** dan status menjadi **Aktif**.
6. Ia mendaftarkan domain ke Cloudflare, menyalakan proxy, dan memilih SSL/TLS **Full** sesuai petunjuk.
7. Di kartu **Sitemap Google**, alamat sitemap kini memakai `https://www.bersihkilat.id/sitemap.xml`. Ia menyalinnya dan mengirimkannya di Google Search Console.

## Pertanyaan umum

**Kenapa tombol Simpan alamat tidak aktif?**
Tombol aktif hanya bila keterangan menunjukkan **Alamat tersedia.** Alamat yang sama dengan sekarang, sudah dipakai website lain, atau mengandung huruf besar/simbol tidak bisa disimpan.

**Apakah alamat bawaan hilang setelah saya memasang domain sendiri?**
Tidak. **Alamat bawaan** selalu aktif. Namun bila Anda mengubah alamat bawaan, link lama berhenti bekerja.

**Muncul "Format domain tidak valid". Apa yang salah?**
Pastikan formatnya seperti `www.bisnisku.com`: tanpa spasi, tanpa garis miring di akhir. Awalan `https://` boleh diketik, Studio akan membuangnya otomatis.

**Sudah menambahkan record DNS tapi tetap "Belum terverifikasi". Kenapa?**
Perubahan di penyedia domain bisa butuh beberapa menit hingga lebih lama. Periksa kembali bahwa **Nama** dan **Nilai** sama persis dengan tabel, tunggu sebentar, lalu klik **Verifikasi sekarang** lagi.

**Tabel record DNS bertuliskan "Belum tersedia dari server". Apa yang harus dilakukan?**
Nilai record belum siap. Muat ulang halaman beberapa saat lagi. Bila ada pesan gagal memuat, klik **Coba lagi**.

**Kenapa tombol Simpan verifikasi tidak aktif dan muncul peringatan merah?**
Nama file harus berawalan `google` dan berakhiran `.html`, dan isi file harus persis `google-site-verification: <nama file>`. Salin keduanya apa adanya dari Google.

**Siapa yang bisa mengubah domain?**
Admin dan Pemilik, karena tab ini berada di menu **Pengaturan**.

## Terkait
- **Pengaturan**: tab Umum (status website, hapus website).
- **Pengaturan – Aplikasi Android**: aplikasi memakai domain sendiri bila sudah terverifikasi.
- **Pengaturan – Bahasa**: bahasa tambahan memakai alamat /kode-bahasa.
- **Statistik**: memantau kunjungan setelah website ditemukan di Google.
