# Portofolio

> Menu: Website › Portofolio · Peran minimal: Pengamat (melihat); menambah dan mengedit: Editor; hapus massal: Admin · Perlu fitur: selalu tersedia

## Ringkasan
Menu **Portofolio** dipakai untuk memamerkan hasil kerja atau proyek yang pernah Anda kerjakan, lengkap dengan foto, video, deskripsi, tag, dan kategori. Cocok untuk usaha jasa seperti renovasi, desain, fotografi, atau kebersihan. Proyek berstatus **Terbit** bisa ditampilkan di website lewat section **Portofolio Proyek** di editor halaman. Data portofolio juga bisa dikirim ke Asisten AI agar asisten bisa menceritakan pengalaman bisnis Anda kepada pelanggan.

## Isi halaman
**Daftar Portofolio**:
- Kolom **Proyek** (nama, judul, dan alamat), **Status** (**Terbit**/**Draft**), **URL eksternal**, dan tombol **Edit**.
- Filter **Status**: **Semua status**, **Terbit**, **Draft**.
- Kotak **Cari proyek**.
- Tombol **Tambah proyek**, **Kelola kategori**, dan **Kirim ke Asisten AI** (bila tersedia).
- Centang proyek untuk aksi massal **Hapus**.

**Editor proyek**:
- Baris atas: tautan kembali ke **Portofolio**, sakelar **Terbit**, tombol **Hapus** (proyek yang sudah ada), dan **Simpan**.
- Kiri: **Nama proyek**, **Judul**, **Slug**, **Excerpt**, **Detail**, **Tag**, **Foto proyek**, **Video proyek**, **Aset 3D**.
- Kanan: **Bahasa**, **Kategori proyek**, **Project URL eksternal**. Di layar kecil, panel ini dibuka lewat tombol **Pengaturan** di tepi kanan layar.

**Kategori Portofolio** (lewat **Kelola kategori**):
- Kolom **Kategori**, **Visibilitas** (**Publik**/**Internal**), **Status** (**Aktif**/**Nonaktif**), aksi **Edit**, dan tombol **Tambah kategori**.

## Cara menggunakan
### Menambah proyek portofolio
1. Buka menu **Portofolio**, klik **Tambah proyek**.
2. Isi **Nama proyek** (nama internal untuk mengenali proyek di daftar; tidak berubah saat bahasa diganti).
3. Isi **Judul** (yang tampil di website). **Slug** (alamat) terisi otomatis dari judul.
4. Isi **Excerpt** (ringkasan, maks. 500 karakter) dan **Detail** (cerita lengkap dengan teks berformat).
5. Tambahkan **Tag**: ketik lalu tekan Enter atau koma. Maksimal 20 tag, masing-masing maks. 100 karakter.
6. Atur sakelar **Terbit** bila proyek siap tampil.
7. Klik **Simpan**. Muncul pesan "Proyek ditambahkan." dan halaman berpindah ke editor proyek tersebut.

Tombol **Simpan** nonaktif bila **Nama proyek** atau **Judul** kosong, atau saat file masih diunggah.

### Menambah foto, video, dan aset 3D ke proyek portofolio
- **Foto proyek**: klik **Tambah foto**. Maksimal 4 foto per proyek, masing-masing PNG, JPG, WebP, atau GIF maks. 5 MB. Foto pertama menjadi sampul. Isi **Teks alternatif** dan **Keterangan** di bawah tiap foto; klik **Hapus foto** untuk membuang.
- **Video proyek**: klik **Unggah video**. MP4, WebM, atau MOV, maks. 15 MB. Gunakan **Ganti video** atau **Hapus video** bila perlu.
- **Aset 3D**: klik **Unggah aset 3D**. Format GLB atau GLTF, maks. 50 MB. Klik **Buka aset 3D** untuk mengecek.
- Klik **Simpan** setelah selesai.

### Memberi kategori dan link pada proyek portofolio
1. Di panel kanan, buka pilihan **Kategori proyek** dan centang satu atau beberapa kategori. Angka di pojok menunjukkan jumlah kategori terpilih.
2. Bila belum ada kategori, klik **Kelola kategori** untuk membuatnya dulu.
3. Isi **Project URL eksternal** bila proyek punya tautan sendiri (misalnya website klien).
4. Klik **Simpan**.

### Mengisi proyek portofolio dalam bahasa lain
1. Pastikan bahasa lain sudah aktif di **Pengaturan** › **Bahasa** (bila belum, pilihan **Bahasa** nonaktif).
2. Di panel kanan, pilih **Bahasa**.
3. Isi **Judul**, **Slug**, **Excerpt**, **Detail**, dan sakelar **Terbit** untuk bahasa itu.
4. Klik **Simpan** sebelum berpindah ke bahasa lain. Setiap kali **Simpan**, yang disimpan adalah isi bahasa yang sedang dipilih.

### Mengedit proyek portofolio
1. Di daftar **Portofolio**, klik **Edit** pada proyek.
2. Ubah isi yang diperlukan, lalu klik **Simpan** ("Proyek diperbarui.").

### Menghapus proyek portofolio
- Dari editor: klik **Hapus**. Proyek langsung dihapus tanpa dialog konfirmasi, lalu Anda kembali ke daftar.
- Dari daftar: centang proyek, klik **Hapus** (hanya Admin dan Pemilik), lalu konfirmasi **Hapus** pada dialog **Hapus proyek terpilih?**.

### Mengelola kategori portofolio
1. Di daftar **Portofolio**, klik **Kelola kategori**.
2. Klik **Tambah kategori** (atau **Edit** pada kategori yang ada).
3. Isi **Nama kategori**. **Slug** mengikuti nama sampai Anda mengubahnya sendiri.
4. Di **Konten per bahasa**, pilih **Bahasa** lalu isi **Deskripsi** untuk tiap bahasa.
5. Atur **Tampil di website publik** dan **Aktif**.
6. Klik **Tambah kategori** atau **Simpan perubahan**.

Kategori tidak bisa dihapus dari halaman ini; matikan **Aktif** atau **Tampil di website publik** bila tidak ingin dipakai.

### Mengirim portofolio ke Asisten AI
1. Pastikan proyek yang ingin diketahui Asisten AI sudah **Terbit**.
2. Di daftar **Portofolio**, klik **Kirim ke Asisten AI**.
3. Dialog **Kirim portofolio ke Asisten AI?** menjelaskan bahwa data portofolio yang tampil di website (bahasa utama) disusun menjadi satu dokumen di folder **Otomatis**, dan menunjukkan kapan terakhir dikirim.
4. Klik **Kirim**. Hasilnya: "Terkirim ke Asisten AI", "Dokumen Asisten AI diperbarui", "Tidak ada perubahan", atau "Dokumen dihapus" (bila tidak ada lagi proyek yang tampil di website).

Kiriman berikutnya mengganti dokumen yang sama. Pengiriman tidak otomatis, jadi klik lagi setiap kali portofolio berubah.

### Menampilkan portofolio di website
Buka **Tampilan Website** › **Halaman**, edit halaman, klik **Tambah**, lalu pilih **Portofolio Proyek** (kategori **Cerita & Konten**). Di section ini Anda bisa memilih proyek tertentu atau kategori, mengatur **Jumlah proyek**, **Tata letak**, dan menampilkan excerpt, tahun, tag, atau klien. Hanya proyek **Terbit** yang bisa dipilih.

## Tutorial: Portofolio renovasi "Bersih Kilat"
1. Editor Bersih Kilat membuka **Portofolio** › **Kelola kategori** › **Tambah kategori**, membuat kategori "Kantor" dan "Rumah".
2. Ia kembali ke **Portofolio**, klik **Tambah proyek**.
3. **Nama proyek**: "Kantor PT Maju – Jan 2026"; **Judul**: "Deep Cleaning Kantor 300 m²".
4. Ia mengisi **Excerpt**, menulis cerita di **Detail**, dan menambah tag "deep cleaning", "kantor".
5. Ia mengunggah 4 foto sebelum-sesudah di **Foto proyek** dan memilih kategori "Kantor".
6. Ia menyalakan **Terbit**, lalu **Simpan**.
7. Di **Tampilan Website**, ia menambah section **Portofolio Proyek** ke Beranda dan klik **Simpan**.
8. Terakhir, ia klik **Kirim ke Asisten AI** › **Kirim** agar Asisten AI bisa menyebut proyek ini saat pelanggan bertanya.

## Pertanyaan umum
**Kenapa tombol Kirim ke Asisten AI tidak ada?**
Tombol hanya muncul bila fitur **Asisten AI** aktif di menu **Fitur** dan peran Anda minimal Editor.

**Kenapa terjemahan saya hilang setelah ganti bahasa?**
**Simpan** hanya menyimpan isi bahasa yang sedang dipilih. Simpan dulu sebelum mengganti pilihan **Bahasa**.

**Kenapa saya tidak bisa menambah foto kelima?**
Batasnya 4 foto per proyek. Hapus salah satu foto bila ingin menggantinya.

**Video saya ditolak. Kenapa?**
Video harus MP4, WebM, atau MOV dengan ukuran maksimal 15 MB.

**Proyek tidak muncul di pilihan section Portofolio Proyek. Kenapa?**
Hanya proyek berstatus **Terbit** yang bisa dipilih. Nyalakan **Terbit** di editor proyek lalu **Simpan**.

**Apa beda Nama proyek dan Judul?**
**Nama proyek** untuk pengenal internal di Studio dan sama di semua bahasa. **Judul** yang tampil di website dan bisa berbeda per bahasa.

**Muncul "Maksimal 20 tag per proyek." Apa yang harus dilakukan?**
Hapus tag yang kurang penting dengan tanda × pada tag, lalu tambahkan yang baru.

## Terkait
- Tampilan Website: Halaman dan Section – section **Portofolio Proyek** dan **Klien**.
- **Partner** – data klien untuk section **Klien**.
- **Asisten AI** – folder **Otomatis** berisi dokumen hasil **Kirim ke Asisten AI**.
- **Pengaturan** › **Bahasa** – menambah bahasa konten.
