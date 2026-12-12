# Master Flow

> Menu: Operasional › Master Flow · Peran minimal: Pengamat (melihat), Editor (membuat & mengubah), Admin (menghapus) · Perlu fitur: Master Flow

## Ringkasan

**Master Flow** adalah SOP (alur kerja standar) yang bisa Anda pakai ulang di banyak produk atau jasa. Di dalamnya Anda mengatur urutan tahapan (step) pengerjaan, siapa yang menyelesaikan tiap step (Anda sebagai penjual atau pembeli), dan data apa yang harus diisi saat step selesai — misalnya nomor resi atau foto hasil kerja. Setelah dibuat, flow dipilih di produk lewat kolom **Alur pengerjaan**, sehingga pelanggan bisa memantau langkah pesanannya. Menu ini muncul bila fitur **Master Flow** aktif di menu **Fitur**.

## Isi halaman

Halaman daftar **Master Flow**:

- Kolom **Master Flow** – nama dan deskripsi flow.
- Kolom **Tahapan** – daftar step berurutan. Step tahap praorder diberi awalan **Praorder ·**. Jika belum ada step, tertulis **Belum ada step**.
- Kolom **Rilis bertahap** – total persentase pelepasan dana dan jumlah step, misalnya "60% · 4 step".
- Kolom **Status** – sakelar aktif/nonaktif (bisa diubah oleh Editor ke atas).
- Menu aksi per baris: **Edit** (Editor ke atas) dan **Hapus** (Admin ke atas).
- Kotak pencarian **Cari nama atau deskripsi flow...** dan filter status **Aktif** / **Nonaktif**.
- Tombol **Tambah flow** (Editor ke atas). Di ponsel, tombol ini tampil sebagai tombol bulat di kanan bawah.
- Tombol **Kirim ke Asisten AI** (hanya bila fitur Asisten AI aktif dan peran Anda Editor ke atas).

Halaman editor flow:

- Bagian **Informasi flow**: **Nama flow** (wajib), **Deskripsi**, sakelar **Flow aktif**, dan keterangan **Total pelepasan dana: …% / 100%**.
- Panel **Timeline flow** dengan dua fase: **Praorder** (tahap sebelum pesanan) dan **Pascaorder** (tahap setelah pesanan).
- Panel detail step yang sedang dipilih.
- Di kanan atas: status **Belum disimpan** / **Tersimpan**, tombol **Batal**, dan tombol **Buat flow** (flow baru) atau **Simpan perubahan** (flow lama).

## Cara menggunakan

### Membuat Master Flow baru

1. Buka **Operasional › Master Flow**, lalu klik **Tambah flow**.
2. Isi **Nama flow** (contoh: "Pengiriman standar") dan **Deskripsi** bila perlu.
3. Pastikan **Flow aktif** menyala. Flow nonaktif tidak bisa dipilih untuk produk.
4. Flow baru otomatis berisi satu step kosong di fase **Pascaorder**. Klik step tersebut di **Timeline flow** dan isi detailnya (lihat bagian berikutnya).
5. Tambahkan step lain bila perlu.
6. Klik **Buat flow**. Anda kembali ke daftar dan muncul pesan **Master Flow ditambahkan.**

### Menambah, mengurutkan, dan menghapus step Master Flow

1. Di panel **Timeline flow**, klik tombol **+** di samping step untuk menambah step baru tepat setelahnya.
2. Jika suatu fase masih kosong, klik **Tambah step** di fase itu (misalnya untuk mulai mengisi **Praorder**).
3. Untuk mengubah urutan, seret step dengan pegangan di sebelah kirinya, atau gunakan tombol panah naik/turun di panel detail step. Urutan hanya bisa diseret bila fase itu berisi minimal dua step.
4. Untuk menghapus step, klik ikon tempat sampah. Step terakhir yang tersisa di seluruh flow tidak bisa dihapus.
5. Di ponsel atau layar kecil, panel timeline tersembunyi. Ketuk tab **Timeline** di tepi kiri layar untuk membukanya.

### Mengisi detail step Master Flow

1. Klik step di **Timeline flow**.
2. Isi **Nama status** (wajib), misalnya "Produk dikirim".
3. Isi **Deskripsi** (opsional).
4. Isi **Estimasi hari** (opsional, bilangan bulat minimal 1).
5. Pilih **Diselesaikan oleh**:
   - **Admin / seller** – step diselesaikan oleh pihak Anda.
   - **Buyer** – step diselesaikan oleh pembeli.
6. Isi **Pelepasan dana (%)** bila ingin step ini melepas sebagian dana pesanan (opsional, 0,01–100). Total semua step dalam satu flow maksimal 100%.
7. Isi **Garansi (hari)** bila perlu. Kolom ini baru bisa diisi setelah **Pelepasan dana (%)** diisi, karena masa garansi hanya berlaku untuk step yang memiliki persentase rilis.

### Menambah form penyelesaian pada step Master Flow

Form penyelesaian berisi data yang harus diisi saat step diselesaikan.

1. Di detail step, buka bagian **Form penyelesaian · … field**, lalu klik **Tambah field**.
2. Di jendela yang terbuka, isi:
   - **Key** – kode singkat tanpa spasi, misalnya `no_resi`. Harus unik di dalam satu step.
   - **Label** – teks yang dilihat pengisi, misalnya "Nomor resi".
   - **Tipe field** – pilih salah satu: **Teks**, **Angka**, **Teks panjang**, **Pilihan**, **Tanggal**, **Tanggal & waktu**, **Dokumen PDF**, **Arsip ZIP**, **Foto**, **Video**, **Lokasi**.
3. Untuk tipe **Dokumen PDF**, **Arsip ZIP**, **Foto**, atau **Video**, atur **Maksimum file** (1–20 file, bawaan 5).
4. Untuk tipe **Pilihan**, isi **Daftar pilihan** dengan **+ Tambah opsi**. Minimal satu pilihan.
5. Untuk tipe **Tanggal** atau **Tanggal & waktu**, atur **Jadwal di kalender**: **Tidak tampil di kalender**, **Mulai jadwal**, atau **Selesai jadwal**. Tanggal yang dijadikan jadwal akan muncul di Kalender Studio dan kalender pembeli sebagai jadwal jasa.
6. Centang **Wajib diisi** bila field harus diisi.
7. Tambah field lain dengan **Tambah field** di bagian atas jendela, atau hapus field dengan ikon tempat sampah.
8. Klik **Simpan field**, lalu simpan flow dengan **Simpan perubahan** / **Buat flow**.

### Mengubah, menonaktifkan, atau menghapus Master Flow

1. Di daftar, klik nama flow atau pilih **Edit** untuk mengubahnya, lalu klik **Simpan perubahan**.
2. Untuk menonaktifkan tanpa menghapus, matikan sakelar di kolom **Status**.
3. Untuk menghapus (Admin ke atas), pilih **Hapus**, lalu konfirmasi **Hapus flow**. Produk yang memakai flow ini akan kehilangan tracking tahapan, dan tindakan ini tidak dapat dibatalkan.
4. Jika Anda klik **Batal** saat ada perubahan yang belum disimpan, Studio menanyakan **Tinggalkan tanpa menyimpan?** — pilih **Tetap di sini** untuk kembali mengedit.

### Mengirim Master Flow ke Asisten AI

1. Di daftar Master Flow, klik **Kirim ke Asisten AI**.
2. Jendela konfirmasi menjelaskan bahwa data alur layanan yang tampil di website (bahasa utama) akan disusun menjadi satu dokumen di folder **Otomatis** Asisten AI, serta kapan terakhir dikirim.
3. Klik **Kirim**.
4. Hasilnya: **Terkirim ke Asisten AI** (pertama kali), **Dokumen Asisten AI diperbarui** (dokumen lama diganti), atau **Tidak ada perubahan** (data sama dengan kiriman terakhir). Asisten AI bisa memakai data ini setelah selesai diindeks.

## Tutorial: Bersih Kilat membuat alur "Deep Cleaning Rumah"

1. Admin Bersih Kilat membuka **Operasional › Master Flow** dan klik **Tambah flow**.
2. Ia mengisi **Nama flow** "Deep Cleaning Rumah" dan **Deskripsi** "Dipakai untuk paket bersih rumah lengkap".
3. Di **Timeline flow**, ia klik **Tambah step** di fase **Praorder**, memberi **Nama status** "Survei lokasi", **Diselesaikan oleh** **Admin / seller**.
4. Ia menambah field **Tanggal & waktu** berlabel "Jadwal survei" dengan **Jadwal di kalender** = **Mulai jadwal**, lalu klik **Simpan field**.
5. Di fase **Pascaorder**, ia mengisi step pertama "Pembersihan dikerjakan", **Estimasi hari** 1, **Pelepasan dana (%)** 50, dan form field **Foto** berlabel "Foto hasil kerja" dengan **Wajib diisi**.
6. Ia klik **+** untuk menambah step "Pelanggan konfirmasi selesai", **Diselesaikan oleh** **Buyer**, **Pelepasan dana (%)** 50 dan **Garansi (hari)** 3.
7. Keterangan menunjukkan **Total pelepasan dana: 100% / 100%**. Ia klik **Buat flow**.
8. Di daftar, kolom **Tahapan** menampilkan "Praorder · Survei lokasi", "Pembersihan dikerjakan", "Pelanggan konfirmasi selesai", dan kolom **Rilis bertahap** "100% · 3 step".
9. Ia membuka **Produk dan Jasa**, memilih paket deep cleaning, dan memilih "Deep Cleaning Rumah" di **Alur pengerjaan**.
10. Terakhir ia klik **Kirim ke Asisten AI** agar asisten bisa menjelaskan alur layanan ke calon pelanggan.

## Pertanyaan umum

**Apa bedanya Praorder dan Pascaorder?**
**Praorder** berisi step sebelum pesanan, misalnya survei atau konsultasi. **Pascaorder** berisi step setelah pesanan, misalnya pengerjaan dan pengiriman. Di daftar, step praorder diberi awalan **Praorder ·**.

**Kenapa muncul "Total persentase rilis (…%) tidak boleh melebihi 100%."?**
Jumlah **Pelepasan dana (%)** semua step dalam satu flow melebihi 100%. Kurangi persentase di beberapa step.

**Kenapa kolom Garansi (hari) tidak bisa diisi?**
Kolom ini aktif hanya jika **Pelepasan dana (%)** pada step itu sudah diisi.

**Kenapa flow saya tidak bisa dipilih di produk?**
Flow sedang nonaktif. Nyalakan sakelar **Status** di daftar atau **Flow aktif** di editor.

**Kenapa saya tidak bisa menghapus step?**
Setiap flow minimal harus memiliki satu step, jadi step terakhir tidak bisa dihapus.

**Muncul pesan "Setiap field harus memiliki key dan label." atau "Key field … tidak boleh duplikat dalam satu step." Apa artinya?**
Setiap field di form penyelesaian wajib memiliki **Key** dan **Label**, dan **Key** tidak boleh sama dengan field lain di step yang sama.

**Bisakah dua field tanggal sama-sama menjadi "Mulai jadwal"?**
Tidak. Dalam satu step hanya boleh ada satu field tanggal sebagai **Mulai jadwal** dan satu sebagai **Selesai jadwal**.

**Kenapa saya hanya bisa melihat flow tetapi tidak bisa mengubahnya?**
Peran Anda **Pengamat**. Membuat dan mengubah Master Flow butuh peran **Editor** ke atas; menghapus butuh **Admin** ke atas. Tombol **Kirim ke Asisten AI** juga hanya tampil untuk Editor ke atas dan bila fitur Asisten AI aktif.

## Terkait

- **Produk dan Jasa** – memilih flow lewat kolom **Alur pengerjaan**.
- **Pesanan** – tempat step flow dijalankan dan diselesaikan.
- **Tagihan** – tagihan tambahan bisa dikaitkan dengan step flow.
- **Kalender** – menampilkan tanggal dari field yang diatur sebagai jadwal.
- **Asisten AI** – menerima data flow lewat **Kirim ke Asisten AI**.
