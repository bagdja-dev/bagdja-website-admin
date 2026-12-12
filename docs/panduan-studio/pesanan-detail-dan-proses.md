# Detail Pesanan dan Proses Pengerjaan (Pesanan)

> Menu: Jualan › Pesanan › klik satu pesanan · Peran minimal: Pengamat (melihat), Editor (menandai langkah, menerbitkan tagihan, menugaskan vendor, menyelesaikan pesanan), Admin (refund) · Perlu fitur: Pesanan

## Ringkasan
Halaman detail pesanan adalah tempat Anda memproses satu pesanan dari dibayar sampai selesai. Anda melihat status pembayaran, menandai langkah pengerjaan yang menjadi giliran Anda, menerbitkan tagihan termin, menugaskan vendor, melihat data pengiriman, dan memantau dana yang sudah cair ke Saldo. Langkah pengerjaan berasal dari **Alur pengerjaan** yang dipasang di produk, dan alur ini juga terlihat oleh pembeli.

## Isi halaman
**Kepala halaman**
- Nomor pesanan dan waktu dibuat, tombol kembali ke **Pesanan**.
- Tombol **Chat pembeli** dan menu **⋯** berisi **Cetak / simpan PDF**, **Salin nomor pesanan**, dan **Refund ke pembeli…** (Admin ke atas, hanya saat dana masih ditahan).
- Di HP, tombol-tombol ini pindah ke bar bawah.

**Ringkasan** — nama pembeli, status pembayaran (mis. **Dibayar · dana ditahan**, **Dibayar · sebagian cair**), status pengerjaan (mis. "Langkah 2/4 · giliranmu", "menunggu pembeli", **Pengerjaan selesai**), label **Praorder** bila ada, dan **Total pesanan** atau **Total proyek** (bila memakai termin).

**Kartu status** (muncul sesuai keadaan)
- **Menunggu pembayaran** — pembeli belum membayar; tombol **Salin link pembayaran**.
- **Pembeli mengajukan komplain** — sengketa; tombol **Chat pembeli** dan **Refund ke pembeli…**.
- **Langkah berikutnya · giliranmu** — formulir langkah dan tombol **Tandai selesai** (atau **Tandai selesai & ajukan cair X%**).
- **Menunggu pembeli** — pembeli perlu mengisi langkah atau mengonfirmasi pesanan; tombol **Ingatkan lewat chat**.

**Alur pengerjaan** — garis waktu langkah: langkah praorder, **Pembayaran diterima**, langkah pengerjaan, tagihan termin, dan **Pesanan selesai**. Setiap langkah diberi tanda **Oleh kamu**, **Oleh pembeli**, atau **Otomatis**, dan chip pencairan "Cair X% · Rp…" bila langkah itu mencairkan dana. Bila pesanan berisi beberapa produk dengan alur yang sama, ada pilihan tampilan **Grup** atau **Per produk**.

**Item (n)** — daftar produk, jumlah, harga; untuk pesanan termin tampil nilai proyek, DP awal, dan status tiap termin. Bila fitur **Partner** aktif, ada pilihan **Vendor** dan tombol **Tugaskan**.

**Pengiriman** (untuk barang yang dikirim) — **Penerima**, **No. HP**, **Alamat**, **Kurir**, **Area tujuan**, **Ongkir**, nomor resi dan tautan **Lacak paket →**.

**Panel samping**
- **Pembeli** — nama, kontak, dan cara terima.
- **Pembayaran** — subtotal, ongkir, total; atau untuk termin: **Total proyek**, **Rincian pembayaran** ("x/y tagihan lunas"), **DP · Pembayaran awal**, dan tiap termin dengan statusnya.
- **Dana pesanan** / **Dana DP** — **Sudah cair ke Saldo**, **Masih ditahan**, tautan **Lihat di Saldo →**.
- **Aksi lain** — **Selesaikan pesanan** dan **Refund ke pembeli…**.

Status tagihan termin: **Belum diterbitkan**, **Menunggu dibayar**, **Lunas**, **Dibatalkan**.

## Cara menggunakan
### Menandai langkah pengerjaan selesai di Detail Pesanan
1. Buka pesanan dari **Pesanan** (filter **Perlu tindakan**).
2. Pada kartu **Langkah berikutnya · giliranmu**, baca keterangan langkahnya. Bila langkah mencairkan dana, kartu menyebutkan berapa persen dan berapa rupiah yang cair ke Saldo saat pembeli menyetujui (atau setelah masa garansi langkah lewat).
3. Isi formulir langkah bila ada (mis. nomor resi, foto hasil kerja). Klik **Simpan draft** bila belum selesai.
4. Klik **Tandai selesai** (atau **Tandai selesai & ajukan cair X%**). Pembeli menerima notifikasi beserta isian langkah ini.
5. Bila pesanan berisi beberapa produk dengan alur sama, satu klik berlaku untuk semua produk yang tercantum di "Berlaku untuk". Untuk menandai satu per satu, pilih tampilan **Per produk** di **Alur pengerjaan**, lalu klik **Tandai selesai** pada langkah produk tersebut.

### Mengingatkan pembeli dari Detail Pesanan
1. Bila kartu **Menunggu pembeli** muncul, langkah itu tugas pembeli (mengisi langkah atau mengonfirmasi pesanan).
2. Klik **Ingatkan lewat chat** untuk membuka percakapan dengan pembeli di **Inbox Chat**.

### Menerbitkan tagihan termin di Detail Pesanan
1. Bila ada termin berstatus **Belum diterbitkan**, Studio menampilkan "N tagihan menunggu diterbitkan".
2. Di **Alur pengerjaan**, cari baris **Tagihan: <label>** lalu klik **Terbitkan tagihan**.
3. Status berubah menjadi **Menunggu dibayar** dan pembeli menerima tagihan untuk dibayar.
4. Bila tagihan dikaitkan ke sebuah langkah, langkah setelahnya terkunci sampai tagihan itu **Lunas**.

### Menambah tagihan tambahan di Detail Pesanan
1. Di bawah **Alur pengerjaan**, klik **+ Tagihan tambahan**.
2. Pilih produk (**Untuk produk**) bila pesanan berisi lebih dari satu produk.
3. Isi **Label tagihan** (mis. "Biaya bongkar atap") dan **Jumlah**, atau isi **% harga** untuk menghitung dari harga item.
4. Opsional: pilih **Muncul setelah langkah** agar langkah berikutnya menunggu tagihan ini lunas, atau **Tanpa jangkar (informasi saja)**.
5. Klik **Simpan tagihan**. Tagihan dibuat dengan status **Belum diterbitkan**; terbitkan saat siap ditagihkan.

### Mencairkan dana langkah tanpa menunggu pembeli
1. Pada langkah yang sudah selesai dan menunggu persetujuan pembeli, tampil "Menunggu persetujuan pembeli · bisa dicairkan sendiri setelah garansi N hari".
2. Setelah masa garansi itu lewat, klik **Cairkan Rp…** lalu **Ya, cairkan**.
3. Pencairan hanya berhasil bila masa garansi langkah sudah lewat dan langkah tidak sedang dikomplain.

### Menyelesaikan pesanan sendiri di Detail Pesanan
1. Di panel **Aksi lain**, tombol **Selesaikan pesanan** tampil saat dana masih ditahan.
2. Tombol aktif hanya bila semua langkah pengerjaan selesai, semua produk punya **Batas konfirmasi pelanggan**, dan batas waktu itu sudah lewat tanpa konfirmasi pembeli. Bila belum, alasannya tertulis di bawah tombol (mis. "Tersedia jika pembeli tidak mengonfirmasi sampai …").
3. Klik **Selesaikan pesanan** › **Ya, selesaikan**. Sisa dana yang ditahan cair ke Saldo.

### Menugaskan vendor di Detail Pesanan
1. Pastikan fitur **Partner** aktif dan pembeli sudah memilih lokasi layanan.
2. Di kartu **Item**, pilih vendor pada pilihan **Pilih vendor**.
3. Klik **Tugaskan**. Muncul "Vendor ditugaskan".

### Refund ke pembeli dari Detail Pesanan
1. Hanya Admin/Pemilik, dan hanya saat dana masih ditahan atau dalam sengketa.
2. Klik **Refund ke pembeli…** (di **Aksi lain**, menu **⋯**, atau kartu komplain).
3. Konfirmasi **Ya, refund**. Seluruh sisa dana yang masih ditahan dikembalikan ke pembeli. Tindakan ini tidak bisa dibatalkan.

## Tutorial: Bersih Kilat menyelesaikan proyek cuci karpet bertermin
1. Pesanan "Cuci Karpet Kantor" masuk dengan status **Dibayar · dana ditahan**; ringkasan menunjukkan **Total proyek** Rp3.600.000 dan panel **Pembayaran** "1/2 tagihan lunas" (DP sudah lunas).
2. Kartu **Langkah berikutnya · giliranmu** meminta "Pengerjaan". Tim mengunggah foto hasil di formulir lalu pemilik klik **Tandai selesai**.
3. Di **Alur pengerjaan**, baris **Tagihan: Pelunasan** berstatus **Belum diterbitkan**. Pemilik klik **Terbitkan tagihan**; statusnya berubah menjadi **Menunggu dibayar**.
4. Pembeli melunasi; tagihan menjadi **Lunas** dan panel **Pembayaran** menunjukkan "2/2 tagihan lunas".
5. Kartu **Menunggu pembeli** muncul: pembeli perlu mengonfirmasi pesanan. Pemilik klik **Ingatkan lewat chat**.
6. Setelah pembeli mengonfirmasi, status pembayaran menjadi **Selesai · dana cair** dan panel dana menunjukkan seluruh dana sudah cair ke Saldo.

## Pertanyaan umum
**Kenapa tombol Tandai selesai tidak ada?**
Peran Anda Pengamat ("Hanya editor ke atas yang dapat menandai langkah ini"), atau langkah saat ini adalah tugas pembeli, atau pesanan belum dibayar. Langkah pengerjaan dimulai otomatis setelah pembayaran diterima.

**Kenapa Selesaikan pesanan tidak bisa diklik?**
Baca alasan di bawah tombol. Biasanya: masih ada langkah yang belum selesai, ada produk yang belum punya **Batas konfirmasi pelanggan** (atur di **Produk dan Jasa**), atau batas waktunya belum lewat.

**Kenapa langkah berikutnya terkunci?**
Ada tagihan termin yang dikaitkan ke langkah sebelumnya dan belum lunas. Terbitkan tagihannya dan tunggu pembeli membayar.

**Pembeli komplain. Apa yang bisa saya lakukan?**
Dana langkah atau pesanan dibekukan sampai komplain selesai. Tanyakan detail lewat **Chat pembeli**. Jika komplain valid, lakukan refund (Admin ke atas). Untuk menolak komplain, hubungi tim Bagdja.

**Di mana nomor resi diisi?**
Di formulir langkah pengiriman pada alur pengerjaan. Setelah terisi, nomor resi dan tautan **Lacak paket →** tampil di kartu **Pengiriman**.

**Kenapa pilihan vendor tidak muncul?**
Fitur **Partner** belum aktif, pembeli belum memilih lokasi layanan, atau belum ada vendor aktif untuk lokasi tersebut.

**Apakah tandai selesai untuk beberapa produk bisa gagal sebagian?**
Bisa. Studio menampilkan nama produk yang gagal ("Sebagian gagal: …"); ulangi untuk produk tersebut.

## Terkait
- **Pesanan** — daftar dan filter pesanan.
- **Penawaran** — menetapkan harga final dan termin sebelum checkout.
- **Produk dan Jasa** — **Alur pengerjaan** dan **Batas konfirmasi pelanggan** per item.
- **Master Flow** — isi langkah, persentase pencairan, dan formulir langkah.
- **Saldo**, **Tagihan**, **Inbox Chat**, **Partner**.
