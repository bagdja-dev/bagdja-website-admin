# Pesanan

> Menu: Jualan › Pesanan · Peran minimal: Pengamat (melihat daftar) · Perlu fitur: Pesanan

## Ringkasan
Menu **Pesanan** menampilkan semua pesanan yang sudah dibuat pembeli dari website Anda, beserta status pembayaran dan progres pengerjaannya. Halaman ini juga menampilkan acara gathering bila fitur **Gathering** aktif. Gunakan menu ini setiap hari untuk melihat pesanan yang menunggu tindakan Anda, memantau dana yang masih ditahan, dan membuka detail pesanan untuk memproses langkah pengerjaan. Angka di samping menu **Pesanan** pada sidebar menunjukkan jumlah pesanan yang menunggu bayar, sedang ditahan, atau dalam sengketa.

## Isi halaman
**Kartu ringkasan** (bisa diklik sebagai filter cepat)
- **Perlu tindakan** — pesanan yang menunggu giliran Anda.
- **Menunggu bayar** — belum dibayar pembeli.
- **Dana ditahan** — total dana dari pesanan yang sedang diproses.
- **Cair bulan ini** — dana yang sudah dicairkan bulan ini (sekaligus memasang filter periode **Bulan ini**).

**Filter**
- Jenis: **Semua**, **Pesanan**, **Gathering** (pilihan Gathering muncul bila fitur Gathering aktif).
- Status: **Perlu tindakan** (bawaan saat halaman dibuka), **Semua**, **Menunggu bayar**, **Diproses**, **Selesai**, **Batal & refund** — masing-masing dengan jumlahnya.
- Pencarian **Cari pembeli, nomor pesanan, produk, atau acara**.
- **Periode**: **7 hari terakhir**, **30 hari terakhir**, **Bulan ini**.
- **Vendor** (muncul bila fitur **Partner** aktif).

**Kolom tabel pesanan biasa**
- **Pesanan** — nomor pesanan dan waktu dibuat.
- **Pembeli** — nama/kontak dan cara terima (mis. kurir dan kota tujuan, atau "Datang ke <lokasi>").
- **Item** — produk pertama, "+N lainnya", dan Qty.
- **Total** — total pesanan; di bawahnya info ongkir, info DP dan jumlah tagihan lunas (bila memakai termin), atau jenis pembayaran.
- **Pembayaran** — status: **Menunggu bayar**, **Dibayar · dana ditahan**, **Sengketa**, **Selesai · dana cair**, **Sisa N tagihan**, **Refund**, **Ditutup**, **Dibatalkan**.
- **Pengerjaan** — langkah yang sedang berjalan, bilah progres, dan "x/y langkah" (atau "Belum ada alur").

**Baris acara gathering**
- Judul acara, jadwal, penyelenggara dan lokasi, jumlah peserta lunas dibanding kapasitas dan minimal peserta, total dana **Terkumpul**, serta status acara: **Rencana**, **Menunggu pembayaran peserta**, **Terkonfirmasi**, **Berlangsung**, **Selesai**, **Dibatalkan**.

Di HP, tabel diganti kartu pesanan yang menampilkan informasi yang sama.

## Cara menggunakan
### Melihat pesanan yang perlu ditindaklanjuti di Pesanan
1. Buka **Jualan › Pesanan**. Filter **Perlu tindakan** sudah aktif.
2. Klik baris pesanan untuk membuka detailnya.
3. Di detail, kerjakan kartu **Langkah berikutnya · giliranmu** (lihat panduan Detail Pesanan).
4. Bila daftar kosong, muncul "Tidak ada pesanan yang perlu ditindaklanjuti".

### Mencari pesanan tertentu di Pesanan
1. Klik status **Semua** agar pencarian mencakup semua pesanan.
2. Ketik nama pembeli, nomor pesanan, nama produk, atau nama acara di kolom pencarian.
3. Persempit dengan **Periode** atau **Vendor** bila perlu.
4. Bila tidak ada hasil, klik **Reset filter**.

### Memantau dana di Pesanan
1. Lihat kartu **Dana ditahan** untuk total dana yang masih menunggu pesanan selesai. Klik kartu ini untuk menampilkan pesanan berstatus **Diproses**.
2. Lihat kartu **Cair bulan ini** untuk dana yang sudah masuk Saldo bulan ini. Klik untuk menampilkan pesanan yang dicairkan bulan ini.
3. Untuk penarikan dana, buka menu **Saldo** (khusus Pemilik).

### Membuka acara gathering dari Pesanan
1. Pilih jenis **Gathering**.
2. Klik baris acara. Studio membuka halaman detail acara (lihat panduan Detail Acara Gathering).
3. Pembayaran peserta gathering yang dibuka dari tempat lain juga diarahkan otomatis ke halaman detail acaranya.

## Tutorial: Kopi Senja memproses pesanan pagi hari
1. Pemilik Kopi Senja membuka **Pesanan** dan melihat kartu **Perlu tindakan** berisi 3.
2. Daftar menampilkan tiga pesanan biji kopi berstatus **Dibayar · dana ditahan**, kolom **Pengerjaan** "Dikemas · 0/2 langkah".
3. Klik pesanan pertama, menandai langkah "Dikemas" di halaman detail, lalu kembali ke daftar (tombol kembali **Pesanan** mengingat filter terakhir).
4. Setelah ketiganya diproses, kartu **Perlu tindakan** turun menjadi 0 dan muncul "Tidak ada pesanan yang perlu ditindaklanjuti".
5. Untuk mengecek pendapatan, ia mengklik kartu **Cair bulan ini** dan melihat daftar pesanan yang dananya sudah masuk Saldo bulan ini.

## Pertanyaan umum
**Kenapa daftar Pesanan saya kosong padahal ada pembeli?**
Secara bawaan hanya tampil filter **Perlu tindakan**. Klik **Semua** untuk melihat seluruh pesanan. Pastikan juga website aktif yang dipilih di Studio sudah benar.

**Apa arti "Dibayar · dana ditahan"?**
Pembeli sudah membayar, tetapi dana ditahan aman sampai pengerjaan selesai atau pembeli mengonfirmasi. Dana lalu cair ke **Saldo** sesuai alur pengerjaan.

**Apa arti "Sisa N tagihan"?**
Pesanan memakai termin pembayaran dan masih ada N tagihan yang belum lunas, walau pesanannya sudah selesai.

**Kenapa pilihan Gathering atau filter Vendor tidak muncul?**
Pilihan **Gathering** butuh fitur **Gathering** aktif, dan filter **Vendor** butuh fitur **Partner** aktif. Aktifkan di menu **Fitur**.

**Apakah penawaran yang belum dibayar muncul di Pesanan?**
Tidak. Permintaan yang belum checkout ada di menu **Penawaran**. Setelah pembeli checkout, barulah muncul di **Pesanan**.

**Bisakah saya membuat pesanan manual dari halaman ini?**
Tidak ada tombol membuat pesanan di halaman **Pesanan**; pesanan dibuat oleh pembeli dari website.

## Terkait
- Panduan Detail Pesanan dan Proses Pengerjaan.
- Panduan Detail Acara Gathering dan Check-in.
- **Penawaran** — permintaan sebelum checkout.
- **Saldo** — dana yang sudah cair.
- **Tagihan** — termin yang terjadwal.
- **Inbox Chat**, **Master Flow**, **Partner**.
