# Tim

> Menu: Pengaturan › Tim · Peran minimal: Pengamat untuk melihat, Admin untuk mengelola · Perlu fitur: selalu tersedia

## Ringkasan
Menu **Tim** dipakai untuk mengajak rekan kerja ikut mengelola website dan mengatur hak akses masing-masing. Setiap anggota punya satu peran: **Pemilik**, **Admin**, **Editor**, atau **Pengamat**. Admin dan Pemilik dapat mengundang anggota lewat email, mengubah peran, dan mengeluarkan anggota. Anggota lain hanya dapat melihat daftar anggota tim.

## Isi halaman
Di bagian atas ada tab (beserta jumlahnya):
- **Anggota** – daftar anggota tim, terbuka pertama kali.
- **Undangan** – undangan yang belum diterima. Tab ini hanya tampil untuk Admin dan Pemilik.

**Tab Anggota** (judul **Tim**)
- Kolom **Anggota** (email), **Role**, **Status** (**Aktif**/**Nonaktif**), **Bergabung**, dan tombol aksi.
- Pencarian **Cari email atau role...** dan filter **Status**.
- Tombol **Undang anggota** (Admin dan Pemilik).

**Tab Undangan** (judul **Undangan tim**)
- Kolom **Email**, **Role**, **Dikirim**, **Kedaluwarsa**, dan aksi **Batalkan undangan**.
- Pencarian **Cari email undangan...**.

## Peran dan hak akses
Peran tersusun dari yang paling rendah ke paling tinggi: **Pengamat** → **Editor** → **Admin** → **Pemilik**. Setiap peran mendapat semua hak peran di bawahnya.

Ringkasan di formulir undangan:
- **Admin** – kelola tim dan pengaturan website.
- **Editor** – kelola dan ubah konten.
- **Pengamat** – melihat informasi tanpa mengubahnya.

Rincian per kegiatan:

| Kegiatan | Pengamat | Editor | Admin | Pemilik |
|---|:-:|:-:|:-:|:-:|
| Membuka Studio dan melihat data (produk, pesanan, statistik, dll.) | Ya | Ya | Ya | Ya |
| Melihat daftar anggota **Tim** | Ya | Ya | Ya | Ya |
| Membuka **Inbox Chat** dan membalas pelanggan | Ya | Ya | Ya | Ya |
| Menambah dan mengubah konten: produk & jasa, kategori, FAQ, blog, halaman, portofolio, lokasi, Master Flow, partner, Digital Asset | – | Ya | Ya | Ya |
| Mengatur urutan (produk, kategori, FAQ, halaman) | – | Ya | Ya | Ya |
| Mengelola **Penawaran** dan memproses **Pesanan** | – | Ya | Ya | Ya |
| Menerbitkan termin terjadwal di **Tagihan** | – | Ya | Ya | Ya |
| Check-in peserta gathering | – | Ya | Ya | Ya |
| Membuka **Asisten AI**: unggah dokumen, **Uji Tanya**, tombol **Kirim ke Asisten AI** | – | Ya | Ya | Ya |
| Menghapus data (produk, kategori produk, FAQ, artikel, halaman, lokasi, Master Flow, proyek portofolio, klien) dan menonaktifkan partner | – | – | Ya | Ya |
| **Refund ke pembeli…** di detail pesanan | – | – | Ya | Ya |
| Aksi gathering seperti **Mulai acara**, **Tandai selesai**, **Cairkan dana** | – | – | Ya | Ya |
| Mengganti template, menyimpan tema dan pengaturan footer di **Tampilan Website** | – | – | Ya | Ya |
| Menu **Pengaturan** (domain, bahasa, Android, status website) | – | – | Ya | Ya |
| **Siapkan Asisten AI** dan mengubah tab **Pengaturan** Asisten AI | – | – | Ya | Ya |
| Mengundang anggota, mengubah peran, mengeluarkan anggota, melihat tab **Undangan** | – | – | Ya | Ya |
| Mengubah **Identitas** (nama, logo, kontak bisnis) di **Tampilan Website** | – | – | – | Ya |
| Menyalakan atau mematikan fitur di menu **Fitur** | – | – | – | Ya |
| Menu **Saldo** | – | – | – | Ya |
| Halaman **Langganan** (kartu **Paket** › **Upgrade** di sidebar) | – | – | – | Ya |
| Menghapus website (**Zona bahaya** di **Pengaturan › Umum**) | – | – | – | Ya |

Catatan: menu lain juga baru muncul bila fiturnya aktif di menu **Fitur**. Peran **Pemilik** tidak bisa diberikan lewat undangan dan tidak bisa diubah atau dikeluarkan dari halaman **Tim**.

## Cara menggunakan

### Mengundang anggota tim
1. Buka **Pengaturan › Tim**.
2. Klik **Undang anggota**.
3. Di panel **Undang anggota tim**, isi **Email** rekan kerja.
4. Pilih **Role**: **Admin**, **Editor** (pilihan bawaan), atau **Pengamat**.
5. Klik **Kirim undangan**.
6. Halaman pindah ke tab **Undangan** dan muncul pesan **Undangan berhasil dikirim.** Undangan dikirim ke email tersebut dan tampil di daftar sampai diterima atau kedaluwarsa.

### Mengubah peran anggota tim
1. Di tab **Anggota**, cari anggota yang ingin diubah.
2. Pada kolom **Role**, pilih peran baru (**Admin**, **Editor**, atau **Pengamat**).
3. Perubahan langsung tersimpan. Bila gagal, muncul pesan **Gagal mengubah role anggota** dan peran kembali seperti semula.

### Mengeluarkan anggota dari tim
1. Di tab **Anggota**, buka menu aksi pada baris anggota.
2. Pilih **Hapus dari tim**.
3. Pada konfirmasi **Hapus anggota dari tim?**, klik **Hapus anggota**. Akses anggota tersebut ke website langsung dicabut.

### Membatalkan undangan tim
1. Buka tab **Undangan**.
2. Pada baris undangan, pilih **Batalkan undangan**.
3. Klik **Batalkan undangan** pada konfirmasi. Undangan tidak bisa dipakai lagi.

## Tutorial: Kopi Senja menambah kasir dan admin media sosial
Pemilik Kopi Senja ingin Dimas (pengelola media sosial) bisa mengubah menu dan blog, dan Sari (kasir) cukup bisa melihat pesanan dan membalas chat.

1. Pemilik membuka **Pengaturan › Tim** dan klik **Undang anggota**.
2. Ia mengisi **Email** `dimas@kopisenja.id`, memilih **Role** **Editor**, lalu klik **Kirim undangan**. Muncul **Undangan berhasil dikirim.**
3. Ia klik **Undang anggota** lagi, mengisi `sari@kopisenja.id`, memilih **Pengamat**, lalu **Kirim undangan**.
4. Di tab **Undangan**, kedua email tampil lengkap dengan tanggal **Dikirim** dan **Kedaluwarsa**.
5. Setelah Dimas dan Sari menerima undangan dari email, nama mereka muncul di tab **Anggota**.
6. Sebulan kemudian Dimas juga mengurus domain. Pemilik mengubah **Role** Dimas menjadi **Admin** langsung dari kolom **Role**, sehingga Dimas kini bisa membuka menu **Pengaturan**.

## Pertanyaan umum

**Kenapa saya tidak melihat tombol Undang anggota?**
Hanya Admin dan Pemilik yang bisa mengundang anggota. Editor dan Pengamat hanya dapat melihat daftar anggota.

**Kenapa tab Undangan tidak muncul?**
Tab **Undangan** hanya tampil untuk Admin dan Pemilik.

**Muncul pesan "Undangan tersimpan, tetapi email gagal dikirim." Apa artinya?**
Undangan sudah tercatat di tab **Undangan**, tetapi email undangan tidak terkirim. Coba lagi nanti; bila perlu batalkan undangan lalu undang ulang.

**Bisakah saya menjadikan seseorang Pemilik?**
Tidak dari halaman **Tim**. Pilihan peran saat mengundang dan mengubah peran hanya **Admin**, **Editor**, dan **Pengamat**.

**Kenapa peran Pemilik tidak bisa diubah atau dihapus?**
Baris Pemilik selalu terkunci di halaman **Tim**: perannya hanya ditampilkan sebagai teks dan tidak ada tombol **Hapus dari tim**.

**Apa bedanya Admin dan Pemilik?**
Admin dapat mengelola tim, pengaturan website, dan menghapus data. Hanya Pemilik yang dapat mengubah **Identitas** bisnis, menyalakan fitur di menu **Fitur**, membuka **Saldo** dan **Langganan**, serta menghapus website.

**Undangan sudah lewat tanggal Kedaluwarsa. Bagaimana?**
Batalkan undangan lama lalu kirim undangan baru dengan **Undang anggota**.

## Terkait
- **Pengaturan**: hanya untuk Admin dan Pemilik.
- **Fitur**: Pemilik mengaktifkan menu yang dibutuhkan tim.
- **Langganan**: dikelola Pemilik.
- **Inbox Chat**: semua anggota tim dapat membalas pelanggan.
- **Asisten AI**: untuk Editor ke atas.
