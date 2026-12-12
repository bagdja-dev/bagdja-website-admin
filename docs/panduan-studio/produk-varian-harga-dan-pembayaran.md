# Varian, Harga, dan Penawaran (Produk dan Jasa)

> Menu: Jualan › Produk dan Jasa › editor item (bagian **Harga**, **Varian & stok**, **Setelah dipesan**) · Peran minimal: Editor (mengubah), Admin (menghapus varian tersimpan) · Perlu fitur: Produk dan Jasa; **Penawaran** untuk harga lewat penawaran

## Ringkasan
Panduan ini menjelaskan cara mengatur harga item, varian (ukuran, warna, dan pilihan lain dengan harga/stok berbeda), stok, serta pilihan **Harga lewat penawaran** di editor **Produk dan Jasa**. Varian hanya tersedia untuk **Produk fisik**. Pembagian pembayaran bertahap (DP dan pelunasan/termin) tidak diatur di editor item, melainkan saat Anda menetapkan harga final di menu **Penawaran**.

## Isi halaman
**Bagian Harga**
- **Harga** — harga item dalam Rupiah. Wajib diisi; isi 0 bila gratis. Tidak boleh negatif.
- Untuk item Acara labelnya **Harga per peserta** (berlaku sama untuk semua pilihan acara).
- Bila item punya varian, kolom harga diganti catatan "Harga diatur per varian di bagian Varian" beserta rentang harga yang tampil di website.
- Saklar **Harga lewat penawaran** — "Pelanggan minta penawaran dulu sebelum bayar." Tidak tersedia untuk Produk digital dan Acara.

**Bagian Varian & stok** (Produk fisik)
- Saklar varian di kepala bagian.
- Tanpa varian: **SKU** dan **Stok**.
- Dengan varian: **Jenis varian** (mis. Ukuran, Warna, Berat; maksimal 40 karakter), daftar varian (nama, harga, stok, SKU), tombol **Tambah varian**, dan tautan **Buka editor varian**.

**Bagian Setelah dipesan**
- **Batas konfirmasi pelanggan** (hari) — menentukan kapan Anda boleh menyelesaikan pesanan sendiri bila pelanggan tidak mengonfirmasi.

## Cara menggunakan
### Mengatur harga item di Produk dan Jasa
1. Buka item di **Produk dan Jasa** › bagian **Harga**.
2. Isi **Harga** (angka saja; isi 0 untuk item gratis).
3. Klik **Simpan**. Di daftar, kolom **Harga** menampilkan harga beserta satuannya, mis. "Rp 25.000 /cup" bila **Satuan** diisi di **Informasi dasar**.

### Menambah varian produk di Produk dan Jasa
1. Buka item **Produk fisik** › bagian **Varian & stok**.
2. Nyalakan saklar varian di kepala bagian.
3. Isi **Jenis varian**, mis. "Ukuran". Ini dipakai sebagai label pilihan di halaman produk.
4. Klik **Tambah varian**, isi nama (mis. "L") dan **Harga**, lalu **Simpan varian**.
5. Ulangi untuk varian lain. Nama varian tidak boleh kembar.
6. Klik **Simpan** di kanan atas untuk menyimpan item beserta variannya.

### Mengubah stok dan SKU varian di Produk dan Jasa
1. Klik salah satu varian di daftar varian.
2. Di jendela varian, pilih varian di **Daftar varian**, lalu klik **Edit**.
3. Ubah nama, **Harga**, **Stok** (kosongkan bila tidak memakai pengelolaan stok), dan **SKU (opsional)**.
4. Klik **Simpan varian**, lalu **Simpan** di editor item.
5. Untuk pengaturan lebih lengkap (foto, deskripsi, dll.), klik **Buka editor varian**. Tautan ini baru muncul setelah varian disimpan ("Simpan dulu untuk edit varian").

### Menghapus varian di Produk dan Jasa
1. Buka jendela varian, pilih varian, klik ikon tempat sampah, lalu **Simpan** di editor item.
2. Untuk menghapus semua varian sekaligus, matikan saklar varian. Studio memberi peringatan "Semua varian yang tersimpan akan dihapus saat kamu menekan Simpan."
3. Menghapus varian yang sudah tersimpan butuh peran Admin. Editor akan melihat pesan "Menghapus varian butuh role Admin."

### Menjual item dengan Harga lewat penawaran
1. Pastikan fitur **Penawaran** aktif. Bila belum, saklar terkunci dan ada tautan **Aktifkan di menu Fitur**.
2. Di bagian **Harga**, isi harga mulai (harga perkiraan terendah).
3. Nyalakan **Harga lewat penawaran**.
4. Klik **Simpan**. Di daftar, item ditandai "perlu penawaran" dan harganya tampil sebagai "Mulai Rp …".
5. Permintaan pelanggan untuk item ini masuk ke menu **Penawaran**. Di sana Anda menetapkan **Harga final** dan, bila perlu, membaginya menjadi termin (mis. DP dan Pelunasan).

### Mengatur Batas konfirmasi pelanggan
1. Di bagian **Setelah dipesan**, isi **Batas konfirmasi pelanggan** dalam hari (minimal 1), atau kosongkan.
2. Bila diisi: jika pelanggan tidak mengonfirmasi pesanan diterima dalam batas ini, Anda boleh menyelesaikan pesanan sendiri dan dana cair ke Saldo (tombol **Selesaikan pesanan** di detail pesanan).
3. Bila dikosongkan: pesanan yang berisi item ini tidak bisa diselesaikan sepihak.

## Tutorial: Kopi Senja menjual biji kopi dalam beberapa ukuran
1. Pemilik Kopi Senja menambah **Produk fisik** "Biji Kopi Gayo" dan mengisi foto serta deskripsi.
2. Di **Varian & stok**, menyalakan saklar varian dan mengisi **Jenis varian** "Berat".
3. Klik **Tambah varian**: "250 gram" harga 85.000 › **Simpan varian**. Lalu "500 gram" harga 160.000 › **Simpan varian**.
4. Klik "250 gram" di daftar, **Edit**, mengisi **Stok** 20 dan **SKU (opsional)** "GAYO-250", lalu **Simpan varian**. Hal yang sama untuk "500 gram" dengan stok 10.
5. Bagian **Harga** kini menampilkan "Harga diatur per varian" dengan rentang "Rp 85.000 – 160.000".
6. Di **Pengiriman**, mengisi **Berat (gram)** 550 untuk perhitungan ongkir.
7. Klik **Simpan**. Di daftar **Produk dan Jasa**, "Biji Kopi Gayo" tampil dengan "2 varian", harga Rp 85.000 – 160.000, dan stok total 30. Klik panah di sebelahnya untuk melihat kedua varian.

## Pertanyaan umum
**Kenapa jasa saya tidak bisa punya varian?**
Varian hanya tersedia untuk **Produk fisik**. Untuk jasa dengan beberapa tingkat harga, buat item jasa terpisah atau gunakan **Harga lewat penawaran**.

**Apakah varian bisa punya varian lagi?**
Tidak. Varian hanya satu tingkat; editor varian tidak menampilkan bagian **Varian & stok**.

**Kenapa muncul "Tambahkan minimal satu varian atau matikan varian"?**
Saklar varian menyala tetapi belum ada varian. Tambahkan varian atau matikan saklarnya. Pastikan juga **Jenis varian** terisi dan setiap varian punya nama dan harga.

**Kenapa saklar Harga lewat penawaran tidak bisa dinyalakan?**
Fitur **Penawaran** belum aktif. Aktifkan di menu **Fitur**. Saklar ini juga tidak tersedia untuk Produk digital dan Acara.

**Di mana saya mengatur DP dan pelunasan?**
Tidak di editor item. Untuk item dengan **Harga lewat penawaran**, buka permintaannya di menu **Penawaran**, isi **Harga final**, lalu centang **Atur termin pembayaran**. Untuk Acara, DP diatur lewat **DP per peserta** di bagian **Peserta & pilihan acara**.

**Stok saya diisi apa?**
**Stok** harus angka bulat 0 atau lebih. Kosongkan bila Anda tidak ingin mengelola stok. Stok 0 tampil sebagai **Habis** di daftar.

**Apakah harga sama di semua bahasa?**
Ya. Harga, stok, dan SKU sama di semua bahasa; yang diterjemahkan hanya nama, deskripsi, dan isian SEO.

## Terkait
- **Produk dan Jasa** — panduan utama editor item.
- **Penawaran** — menetapkan harga final dan termin pembayaran.
- **Pesanan** — tombol **Selesaikan pesanan** yang memakai **Batas konfirmasi pelanggan**.
- **Fitur** — mengaktifkan **Penawaran**.
