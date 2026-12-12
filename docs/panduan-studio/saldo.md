# Saldo

> Menu: Keuangan › Saldo · Peran minimal: Pemilik · Perlu fitur: selalu tersedia

## Ringkasan

Menu **Saldo** menampilkan saldo akun Anda di Bagdja Studio: berapa dana yang bisa dipakai, berapa yang masih tertahan karena pesanan belum selesai, dan riwayat semua uang masuk dan keluar. Saldo ini **dipakai bersama untuk semua website yang Anda miliki**, jadi angkanya sama di website mana pun yang sedang Anda buka. Hanya **Pemilik** website yang bisa melihat menu Saldo; Admin, Editor, dan Pengamat tidak melihat menu ini di sidebar. Dari sini Anda bisa mengisi saldo (**Topup**) dan menarik dana (**Tarik dana**).

## Isi halaman

- Tombol **Perbarui** (kanan atas): memuat ulang saldo dan riwayat mutasi.
- Kartu **Bisa dipakai**: saldo yang dapat Anda gunakan atau tarik. Di kartu ini ada tombol **Topup** dan **Tarik dana**, serta keterangan "Penarikan diproses di Bagdja Pay dengan PIN kamu."
- Kartu **Tertahan escrow**: dana pesanan yang belum selesai. Dana ini cair otomatis ke saldo setelah pesanan dikonfirmasi selesai. Tautan **Lihat pesanan berjalan** membuka menu Pesanan yang sedang diproses.
- Bagian **Riwayat mutasi**: daftar transaksi saldo, dengan filter:
  - **Semua** – semua mutasi.
  - **Masuk** – dana yang menambah saldo (tanda **+**, warna hijau).
  - **Keluar** – dana yang mengurangi saldo (tanda **−**).
  - **Escrow** – mutasi dana tertahan dan pencairannya (ikon gembok).
- Setiap baris mutasi menampilkan jenis transaksi, keterangan singkat, nominal, dan tanggal (tanggal tidak tampil di layar ponsel yang sempit). Klik baris untuk melihat rinciannya.
- Tombol **Muat lebih banyak** di bawah daftar bila masih ada mutasi lama.

Jenis mutasi yang mungkin Anda lihat antara lain: **Topup Saldo**, **Hasil Penjualan**, **Dana Escrow Masuk**, **Dana Pesanan Dicairkan**, **Transfer Masuk**, **Pendapatan Subscription**, **Pendapatan Lisensi**, **Pembayaran**, **Biaya Transaksi**, **Biaya Platform**, **Dana Ditahan (Escrow)**, **Pelepasan Dana Escrow**, **Biaya Escrow**, **Penarikan Dana**, **Biaya Subscription**, **Biaya Lisensi**, dan **Biaya Admin**.

## Cara menggunakan

### Mengisi saldo (Topup Saldo)

1. Buka **Keuangan › Saldo**.
2. Klik **Topup** di kartu **Bisa dipakai**. Jendela **Top up saldo** terbuka.
3. Isi **Jumlah top up**, atau klik salah satu tombol di **Pilih nominal cepat** (Rp100.000, Rp500.000, Rp1.000.000, Rp2.000.000, Rp5.000.000, Rp10.000.000).
4. Klik **Lanjut ke pembayaran**. Anda diarahkan ke halaman pembayaran.
5. Selesaikan pembayaran. Setelah kembali ke Studio, muncul pemberitahuan **Pembayaran berhasil!** atau **Pembayaran gagal atau dibatalkan.**
6. Halaman Saldo memperbarui saldo dan riwayat secara otomatis selama beberapa saat. Bila belum berubah, klik **Perbarui**.

Minimum top up adalah **Rp10.000**. Jika jumlah di bawah itu, muncul pesan "Minimum top up Rp10.000." dan Anda tidak bisa melanjutkan.

### Menarik dana dari Saldo (Tarik dana)

1. Buka **Keuangan › Saldo**.
2. Klik **Tarik dana**. Anda diarahkan ke halaman penarikan di **Bagdja Pay**.
3. Ikuti langkah di Bagdja Pay. Penarikan dikonfirmasi dengan **PIN** Anda di sana.
4. Setelah kembali ke Studio, muncul pemberitahuan **Pengajuan penarikan berhasil dikirim.**
5. Status penarikan akan diperbarui di **Riwayat mutasi** (jenis **Penarikan Dana**).

Catatan: pengaturan rekening tujuan dan PIN dilakukan di Bagdja Pay, bukan di halaman Saldo Studio.

### Melihat rincian mutasi saldo

1. Di **Riwayat mutasi**, pilih filter yang diinginkan (**Semua**, **Masuk**, **Keluar**, atau **Escrow**).
2. Klik baris mutasi untuk membuka rinciannya.
3. Untuk pencairan dana pesanan yang dipotong biaya, rincian menampilkan **Nilai pesanan**, **Biaya platform**, **Biaya aplikasi** (bila ada), dan jumlah bersih **Diterima** atau **Dilepas**. Ringkasan potongan juga terlihat di baris mutasi, misalnya "Dipotong biaya platform Rp…".
4. Untuk mutasi lain, rincian menampilkan **Waktu** dan **Keterangan**.
5. Bila mutasi berasal dari pesanan, klik **Lihat pesanan →** untuk membuka detail pesanan tersebut.

## Tutorial: Kopi Senja mengisi saldo lalu memantau dana pesanan

Kopi Senja menjual paket biji kopi lewat website dan ingin memantau uang hasil penjualannya.

1. Pemilik Kopi Senja masuk ke Studio dan membuka **Keuangan › Saldo**.
2. Ia melihat kartu **Bisa dipakai** berisi Rp0 dan kartu **Tertahan escrow** berisi Rp350.000 — itu dana dari pesanan yang masih dikirim.
3. Ia klik **Lihat pesanan berjalan** untuk mengecek pesanan mana yang belum selesai, lalu kembali ke Saldo.
4. Untuk keperluan lain, ia klik **Topup**, memilih **Rp100.000** di **Pilih nominal cepat**, lalu klik **Lanjut ke pembayaran** dan membayar.
5. Setelah kembali, muncul **Pembayaran berhasil!**. Beberapa detik kemudian saldo **Bisa dipakai** menjadi Rp100.000 dan muncul mutasi **Topup Saldo** di filter **Masuk**.
6. Dua hari kemudian pembeli mengonfirmasi pesanan diterima. Di **Riwayat mutasi** filter **Escrow**, muncul mutasi pencairan. Ia klik barisnya dan melihat **Nilai pesanan**, potongan **Biaya platform**, serta jumlah **Diterima**.
7. Ia klik **Tarik dana**, menyelesaikan penarikan dengan PIN di Bagdja Pay, lalu kembali ke Studio dan melihat pemberitahuan **Pengajuan penarikan berhasil dikirim.**

## Pertanyaan umum

**Kenapa menu Saldo tidak muncul di sidebar saya?**
Menu Saldo hanya tampil untuk **Pemilik** website. Jika peran Anda Admin, Editor, atau Pengamat, minta Pemilik untuk mengecek saldo.

**Kenapa saldo saya sama di semua website?**
Saldo terikat pada akun Anda, bukan pada satu website. Saldo dipakai bersama untuk semua website yang Anda miliki.

**Apa bedanya "Bisa dipakai" dan "Tertahan escrow"?**
**Bisa dipakai** adalah dana yang sudah bisa Anda gunakan atau tarik. **Tertahan escrow** adalah dana pesanan yang belum selesai; dana ini cair otomatis ke saldo setelah pesanan dikonfirmasi selesai.

**Berapa minimal top up?**
Rp10.000. Di bawah itu tombol **Lanjut ke pembayaran** akan menampilkan pesan "Minimum top up Rp10.000."

**Saya sudah bayar top up tapi saldo belum bertambah. Apa yang harus dilakukan?**
Setelah kembali dari halaman pembayaran, Studio mencoba memperbarui saldo otomatis selama sekitar 30 detik. Jika saldo belum berubah, klik **Perbarui**. Jika muncul **Pembayaran gagal atau dibatalkan.**, silakan coba top up lagi.

**Di mana saya mengatur rekening bank dan PIN penarikan?**
Penarikan diproses di **Bagdja Pay** dengan PIN Anda. Klik **Tarik dana** untuk membuka Bagdja Pay; halaman Saldo di Studio tidak menyediakan pengaturan rekening atau PIN.

**Muncul pesan "Gagal membuka halaman penarikan." Kenapa?**
Studio tidak berhasil membuka halaman penarikan. Coba klik **Tarik dana** lagi beberapa saat kemudian.

**Kenapa nominal yang saya terima lebih kecil dari nilai pesanan?**
Pencairan dana pesanan bisa dipotong biaya. Klik mutasinya di **Riwayat mutasi** untuk melihat **Nilai pesanan**, **Biaya platform**, **Biaya aplikasi**, dan jumlah **Diterima**.

## Terkait

- **Pesanan** – sumber dana tertahan dan hasil penjualan.
- **Tagihan** – termin pembayaran pesanan yang perlu diterbitkan.
- **Master Flow** – pengaturan pelepasan dana per tahapan pengerjaan.
