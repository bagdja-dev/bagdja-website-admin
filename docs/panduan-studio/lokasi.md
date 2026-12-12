# Lokasi

> Menu: Operasional › Lokasi · Peran minimal: Pengamat (melihat), Editor (menambah & mengubah), Admin (menghapus) · Perlu fitur: Lokasi

## Ringkasan

Menu **Lokasi** dipakai untuk mencatat cabang, gudang, titik pickup, dan kantor bisnis Anda. Setiap lokasi bisa berisi alamat, kontak, titik peta, area asal pengiriman, dan kurir yang dipakai. Lokasi bisa ditampilkan di website agar pengunjung tahu alamat dan bisa membuka navigasi, dan bisa dipakai untuk menentukan produk tersedia di lokasi mana. Menu ini muncul bila fitur **Lokasi** aktif di menu **Fitur**.

## Isi halaman

- Kolom **Lokasi** – nama lokasi dan alamat (atau "Alamat belum diisi").
- Kolom **Tipe** – **Cabang**, **Gudang**, **Pickup**, atau **Kantor**.
- Kolom **Utama** – tanda **Lokasi utama** bila lokasi itu adalah lokasi utama.
- Kolom **Area pengiriman** – area asal pengiriman yang dipilih.
- Kolom **Status** – **Aktif** atau **Nonaktif**.
- Kolom **Tampilan website** – **Publik** atau **Privat**.
- Menu aksi per baris: **Edit** (Editor ke atas), **Jadikan lokasi utama** (Editor ke atas, hanya untuk tipe Cabang yang belum menjadi lokasi utama), dan **Hapus** (Admin ke atas).
- Kotak pencarian **Cari nama, alamat, atau area pengiriman...**, filter **Tipe** dan **Status**.
- Tombol **Tambah lokasi** (Editor ke atas). Di ponsel, daftar tampil sebagai kartu dan tombol tambah berada di kanan bawah layar.
- Tombol **Kirim ke Asisten AI** (hanya bila fitur Asisten AI aktif dan peran Anda Editor ke atas).

## Cara menggunakan

### Menambah Lokasi baru

1. Buka **Operasional › Lokasi**, lalu klik **Tambah lokasi**. Panel **Tambah lokasi** terbuka.
2. Di **Informasi lokasi**, isi:
   - **Nama lokasi** (wajib), misalnya "Cabang Kemang".
   - **Tipe lokasi**: **Cabang**, **Gudang**, **Pickup**, atau **Kantor**.
   - **Alamat**, **Kota**, **Provinsi**, **Kode pos**.
3. Di **Kontak & peta**, isi **Telepon**, **WhatsApp**, dan **Link Google Maps**. Link ini dipakai pengunjung untuk membuka navigasi.
4. Isi **Koordinat** (Latitude dan Longitude) bila ingin titik lokasi tampil di peta website (opsional). Lihat cara cepatnya di bagian berikut.
5. Di **Pengiriman**, cari dan pilih **Area asal pengiriman**, lalu centang **Kurir aktif** yang Anda pakai.
6. Di **Visibilitas**, atur **Tampilkan di website** dan **Lokasi aktif**.
7. Klik **Tambah lokasi**. Muncul pesan **Lokasi ditambahkan.**

### Mengambil koordinat Lokasi dari link Google Maps

1. Buka lokasi Anda di Google Maps lewat browser, lalu salin URL lengkap dari address bar (bukan link pendek "maps.app.goo.gl").
2. Tempel ke kolom **Link Google Maps**.
3. Klik **Ambil dari URL Maps** di samping judul **Koordinat**.
4. Kolom Latitude dan Longitude terisi otomatis.

Jika yang ditempel link pendek, muncul pesan "Link pendek Google Maps tidak dapat dibaca. Salin URL panjang dari address bar." Jika koordinat tidak ada di URL, muncul "Koordinat tidak ditemukan pada URL Google Maps." Anda tetap bisa mengisi Latitude dan Longitude secara manual.

### Mengatur area pengiriman dan kurir di Lokasi

1. Di panel lokasi, bagian **Pengiriman**, ketik nama kota atau kecamatan di **Area asal pengiriman**.
2. Tunggu daftar saran muncul, lalu klik area yang sesuai. Area ini dipakai sebagai titik asal perhitungan ongkir.
3. Di **Kurir aktif**, centang kurir yang ingin dipakai: **JNE**, **J&T Express**, **SiCepat**, **Pos Indonesia**, **TIKI**, **AnterAja**, **Wahana**, **Ninja Xpress**, **Lion Parcel**, **SAP Express**.
4. Jika tidak ada kurir yang dicentang, sistem memakai semua kurir default.
5. Klik **Simpan perubahan** atau **Tambah lokasi**.

### Menjadikan cabang sebagai Lokasi utama

1. Di daftar Lokasi, buka menu aksi pada lokasi bertipe **Cabang**.
2. Pilih **Jadikan lokasi utama**.
3. Muncul pesan "… menjadi lokasi utama." dan kolom **Utama** berpindah ke lokasi tersebut. Hanya satu lokasi yang menjadi lokasi utama.

### Mengubah, menyembunyikan, atau menghapus Lokasi

1. Klik nama lokasi atau pilih **Edit**, ubah data, lalu klik **Simpan perubahan**.
2. Untuk menyembunyikan dari website tanpa menghapus, matikan **Tampilkan di website** (kolom **Tampilan website** menjadi **Privat**).
3. Untuk menonaktifkan, matikan **Lokasi aktif**.
4. Untuk menghapus (Admin ke atas), pilih **Hapus**, lalu konfirmasi **Hapus lokasi**. Lokasi dihapus permanen dan tidak dapat dipulihkan.

### Mengirim Lokasi ke Asisten AI

1. Di daftar Lokasi, klik **Kirim ke Asisten AI**.
2. Jendela konfirmasi menjelaskan bahwa data lokasi yang tampil di website (bahasa utama) disusun menjadi satu dokumen di folder **Otomatis** Asisten AI, dan menampilkan kapan terakhir dikirim.
3. Klik **Kirim**.
4. Hasilnya: **Terkirim ke Asisten AI**, **Dokumen Asisten AI diperbarui**, **Tidak ada perubahan**, atau **Dokumen dihapus** (bila tidak ada lagi lokasi yang tampil di website). Asisten AI bisa memakai data ini setelah selesai diindeks.

## Tutorial: Kopi Senja menambahkan dua cabang

1. Pemilik Kopi Senja membuka **Operasional › Lokasi** dan klik **Tambah lokasi**.
2. Ia mengisi **Nama lokasi** "Kopi Senja Kemang", **Tipe lokasi** **Cabang**, alamat lengkap, **Kota** "Jakarta Selatan", dan **WhatsApp** cabang.
3. Ia menyalin URL Google Maps lengkap kedai, menempelnya di **Link Google Maps**, lalu klik **Ambil dari URL Maps**. Koordinat terisi otomatis.
4. Di **Area asal pengiriman**, ia mengetik "Mampang" dan memilih area yang muncul, lalu mencentang **JNE** dan **SiCepat** di **Kurir aktif**.
5. **Tampilkan di website** dan **Lokasi aktif** dibiarkan menyala. Ia klik **Tambah lokasi**.
6. Ia mengulang langkah yang sama untuk "Kopi Senja Depok".
7. Di daftar, ia memilih **Jadikan lokasi utama** pada "Kopi Senja Kemang". Kolom **Utama** kini menampilkan **Lokasi utama** di baris tersebut.
8. Ia klik **Kirim ke Asisten AI** lalu **Kirim**, sehingga asisten di website bisa menjawab pertanyaan "Cabang Kopi Senja ada di mana saja?".

## Pertanyaan umum

**Kenapa pilihan "Jadikan lokasi utama" tidak muncul?**
Pilihan ini hanya ada untuk lokasi bertipe **Cabang** yang belum menjadi lokasi utama, dan hanya untuk peran Editor ke atas.

**Kenapa tombol simpan tidak bisa diklik?**
**Nama lokasi** wajib diisi. Tombol simpan tidak aktif selama nama masih kosong.

**Muncul pesan "Isi latitude dan longitude keduanya, atau kosongkan keduanya." Apa maksudnya?**
Koordinat harus lengkap berpasangan. Isi Latitude dan Longitude sekaligus, atau kosongkan keduanya. Latitude harus antara -90 dan 90, Longitude antara -180 dan 180.

**Kenapa link Google Maps saya tidak bisa dibaca?**
Link pendek (maps.app.goo.gl) tidak bisa dibaca. Buka link itu di browser, lalu salin URL panjang dari address bar.

**Bagaimana jika saya tidak memilih kurir?**
Jika tidak ada kurir yang dicentang, sistem memakai semua kurir default.

**Apa bedanya "Tampilkan di website" dan "Lokasi aktif"?**
**Tampilkan di website** menentukan lokasi tampil di website publik atau tidak (**Publik**/**Privat**). **Lokasi aktif** menentukan status lokasi (**Aktif**/**Nonaktif**).

**Kenapa saya tidak bisa menghapus lokasi?**
Menghapus lokasi hanya bisa dilakukan oleh **Admin** atau **Pemilik**. Editor bisa menambah dan mengubah, sedangkan Pengamat hanya melihat.

**Tombol Kirim ke Asisten AI tidak ada. Kenapa?**
Tombol ini hanya tampil bila fitur **Asisten AI** aktif dan peran Anda Editor ke atas.

## Terkait

- **Produk dan Jasa** – memilih produk tersedia di lokasi mana (**Tersedia di lokasi**).
- **Partner** – partner berperan penyedia bisa diberi **Lokasi layanan** dari daftar lokasi ini.
- **Asisten AI** – menerima data lokasi lewat **Kirim ke Asisten AI**.
- **Fitur** – untuk mengaktifkan fitur Lokasi.
