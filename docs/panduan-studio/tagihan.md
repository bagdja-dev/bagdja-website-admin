# Tagihan

> Menu: Keuangan › Tagihan · Peran minimal: Pengamat (untuk melihat), Editor (untuk menerbitkan) · Perlu fitur: Tagihan

## Ringkasan

Menu **Tagihan** mengumpulkan semua termin dan tagihan dari seluruh pesanan Anda di satu tempat. Termin adalah tagihan lanjutan untuk sebuah pesanan, misalnya pelunasan atau biaya tambahan yang muncul di tengah pengerjaan. Gunakan menu Tagihan untuk melihat tagihan mana yang masih harus diterbitkan, mana yang menunggu dibayar pelanggan, dan mana yang sudah lunas. Menu ini muncul bila fitur **Tagihan** aktif di menu **Fitur**.

## Isi halaman

- Angka kecil (badge) di samping menu **Tagihan** di sidebar menunjukkan jumlah tagihan yang berstatus **Menunggu diterbitkan**.
- Tab status di bagian atas:
  - **Semua**
  - **Menunggu diterbitkan** – tagihan sudah dijadwalkan tetapi belum dikirim ke pelanggan.
  - **Menunggu dibayar** – tagihan sudah diterbitkan dan menunggu pembayaran.
  - **Lunas** – tagihan sudah dibayar.
  - **Dibatalkan** – tagihan tidak berlaku lagi.
- Setiap kartu tagihan menampilkan:
  - Nama/label tagihan dan status.
  - **Waktu** – kapan tagihan dibuat.
  - **Produk** – produk atau jasa yang ditagihkan.
  - **Pembeli** – identitas pembeli.
  - **Nominal** – jumlah yang ditagihkan.
- Tombol di setiap kartu:
  - **Terbitkan** – hanya muncul untuk tagihan berstatus **Menunggu diterbitkan** dan hanya untuk peran Editor ke atas.
  - **Lihat order** – membuka detail pesanan asal tagihan.
- Navigasi halaman **Sebelumnya** / **Selanjutnya** bila tagihan lebih dari satu halaman (20 tagihan per halaman).

## Cara menggunakan

### Melihat daftar Tagihan per status

1. Buka **Keuangan › Tagihan**.
2. Klik tab status yang ingin dilihat, misalnya **Menunggu dibayar**.
3. Gunakan **Sebelumnya** / **Selanjutnya** di bawah daftar untuk berpindah halaman.

### Menerbitkan Tagihan ke pelanggan

1. Buka **Keuangan › Tagihan**, lalu klik tab **Menunggu diterbitkan**.
2. Periksa **Produk**, **Pembeli**, dan **Nominal** pada kartu tagihan.
3. Klik **Terbitkan**.
4. Setelah berhasil, tagihan pindah ke status **Menunggu dibayar** dan jumlah di badge menu Tagihan berkurang.

### Membuat Tagihan tambahan dari detail pesanan

Tagihan baru tidak dibuat dari menu Tagihan, melainkan dari detail pesanan.

1. Buka pesanan yang bersangkutan (lewat menu **Pesanan**, atau klik **Lihat order** dari kartu tagihan).
2. Di bagian tahapan pengerjaan pesanan, klik **+ Tagihan tambahan**.
3. Jika pesanan berisi lebih dari satu produk, pilih produknya di **Untuk produk**.
4. Isi **Label tagihan**, misalnya "Biaya bongkar atap".
5. Isi **Jumlah** dalam Rupiah, atau isi **% harga** — kolom yang satu akan terhitung otomatis dari harga item.
6. Bila tersedia, pilih **Muncul setelah langkah** untuk mengaitkan tagihan dengan satu langkah pengerjaan. Langkah berikutnya akan menunggu sampai tagihan ini lunas. Pilih **Tanpa jangkar (informasi saja)** jika tagihan tidak perlu menahan langkah apa pun.
7. Klik **Simpan tagihan**. Tagihan tersebut kemudian tampil di menu **Tagihan**.

### Membuka pesanan dari Tagihan

1. Di kartu tagihan, klik **Lihat order**.
2. Detail pesanan terbuka, lengkap dengan tahapan dan daftar termin pesanan tersebut.

## Tutorial: Bersih Kilat menagih biaya tambahan pembersihan

Bersih Kilat menjual jasa bersih rumah. Saat pengerjaan, tim menemukan karpet yang perlu dicuci khusus dan pelanggan setuju membayar biaya tambahan.

1. Admin Bersih Kilat membuka menu **Pesanan** dan memilih pesanan pelanggan tersebut.
2. Di tahapan pengerjaan, ia klik **+ Tagihan tambahan**.
3. Ia mengisi **Label tagihan** "Cuci karpet khusus" dan **Jumlah** Rp150.000.
4. Di **Muncul setelah langkah**, ia memilih langkah "Pembersihan selesai" agar langkah berikutnya menunggu pelunasan.
5. Ia klik **Simpan tagihan**.
6. Ia membuka **Keuangan › Tagihan** dan melihat badge angka 1 di menu Tagihan. Di tab **Menunggu diterbitkan** ada kartu "Cuci karpet khusus" dengan **Nominal** Rp150.000.
7. Ia klik **Terbitkan**. Kartu pindah ke tab **Menunggu dibayar**.
8. Setelah pelanggan membayar, tagihan tampil di tab **Lunas**.

## Pertanyaan umum

**Kenapa menu Tagihan tidak muncul?**
Fitur **Tagihan** belum aktif. Aktifkan di menu **Pengaturan › Fitur**.

**Kenapa tombol Terbitkan tidak ada?**
Tombol **Terbitkan** hanya muncul untuk tagihan berstatus **Menunggu diterbitkan**, dan hanya untuk peran **Editor**, **Admin**, atau **Pemilik**. Pengamat hanya bisa melihat daftar.

**Apa arti angka di samping menu Tagihan?**
Itu jumlah tagihan yang masih **Menunggu diterbitkan** — tagihan yang perlu Anda tindak lanjuti.

**Bagaimana cara membuat tagihan baru?**
Dari detail pesanan, lewat tombol **+ Tagihan tambahan**. Menu Tagihan hanya menampilkan dan menerbitkan tagihan yang sudah ada.

**Saat membuat tagihan tambahan muncul "Jumlah harus lebih dari 0." atau "Isi label tagihan." Kenapa?**
**Label tagihan** wajib diisi dan **Jumlah** harus lebih besar dari nol.

**Apa bedanya status Menunggu diterbitkan dan Menunggu dibayar?**
**Menunggu diterbitkan** berarti tagihan sudah dijadwalkan tetapi belum Anda kirim. Setelah Anda klik **Terbitkan**, statusnya menjadi **Menunggu dibayar** sampai pelanggan membayar dan statusnya menjadi **Lunas**.

**Muncul pesan "Gagal menerbitkan tagihan." Apa yang harus saya lakukan?**
Periksa koneksi Anda lalu coba klik **Terbitkan** lagi. Anda juga bisa membuka **Lihat order** untuk memeriksa kondisi pesanan.

## Terkait

- **Pesanan** – tempat membuat **+ Tagihan tambahan** dan melihat termin per pesanan.
- **Master Flow** – tahapan pengerjaan yang bisa menjadi jangkar tagihan.
- **Saldo** – tempat dana hasil pembayaran tercatat (khusus Pemilik).
- **Fitur** – untuk mengaktifkan fitur Tagihan.
