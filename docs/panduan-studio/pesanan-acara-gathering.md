# Detail Acara Gathering dan Check-in (Pesanan)

> Menu: Jualan › Pesanan › jenis **Gathering** › klik acara (juga dari **Kalender** › **Buka detail** / **Check-in**) · Peran minimal: Pengamat (melihat), Editor (check-in peserta), Admin (kirim tiket, mulai acara, tandai selesai, cairkan dana) · Perlu fitur: Pesanan dan Gathering

## Ringkasan
Halaman detail acara gathering dipakai untuk mengelola satu acara yang direncanakan seorang penyelenggara di website Anda, dari pengumpulan peserta sampai acara selesai. Di sini Anda memantau peserta yang sudah membayar, mengirim tiket, memulai acara, melakukan check-in peserta di hari-H dengan memindai QR tiket, menandai acara selesai, dan memantau dana peserta. Acara gathering dibuat dari item bertipe **Acara** di **Produk dan Jasa**.

## Isi halaman
- **Kepala**: judul acara, label **Gathering**, status acara, nama **Penyelenggara**, **Jadwal**, dan **Lokasi**. Tombol **Chat penyelenggara** (di HP ada di bar bawah).
- **Progres acara**: tahapan **Rencana** › **Pembayaran peserta** › **Terkonfirmasi** › **Berlangsung** › **Selesai**, jumlah "x/y peserta sudah lunas", status minimal peserta (**terpenuhi** / **belum terpenuhi**), dan jumlah terdaftar.
- **Langkah berikutnya**: penjelasan apa yang perlu dilakukan sekarang beserta tombol aksinya.
- **Check-in peserta** (hanya saat acara **Berlangsung**): tab **Scan QR** dan **Cari nama**, serta jumlah "x/y peserta lunas sudah check-in".
- **Dana peserta**: **Terkumpul**, **Target DP**, **Sudah dicairkan**, **Masih ditahan**, dan tautan **Lihat di Saldo**. Catatan di halaman: "DP dicairkan saat acara terkonfirmasi. Sisa dana dicairkan setelah acara selesai."
- **Peserta**: daftar pendaftaran berisi nama peserta, status (**Terdaftar**, **Ditolak**, **Dibatalkan**), pilihan acara yang dipilih, status bayar (**Lunas**, **Belum bayar**, **Refund**), dan status hadir (**Sudah check-in** / **Belum check-in**). Klik untuk membuka transaksi peserta.

Status acara: **Rencana**, **Menunggu pembayaran peserta**, **Terkonfirmasi**, **Berlangsung**, **Selesai**, **Dibatalkan**.

## Cara menggunakan
### Memantau pengumpulan peserta Gathering
1. Buka **Pesanan**, pilih jenis **Gathering**, lalu klik acaranya.
2. Selama status **Rencana** atau **Menunggu pembayaran peserta**, penyelenggara sedang mengumpulkan peserta. Pantau angka peserta lunas dan minimal peserta di **Progres acara**.
3. Klik **Chat penyelenggara** bila perlu berkoordinasi.

### Mengirim tiket peserta Gathering
1. Saat status **Terkonfirmasi**, bagian **Langkah berikutnya** menampilkan tombol **Kirim N tiket** (Admin ke atas).
2. Klik tombol tersebut lalu **Kirim tiket**. Tiket untuk peserta yang sudah lunas masuk antrean pengiriman.
3. Bila semua tiket sudah terkirim, tombol berubah menjadi **Semua tiket terkirim** dan tidak bisa diklik.

### Memulai acara Gathering
1. Saat status **Terkonfirmasi**, klik **Mulai acara** (Admin ke atas) lalu konfirmasi **Mulai acara**.
2. Tombol baru aktif sejak 24 jam sebelum jadwal acara.
3. Status berubah menjadi **Berlangsung** dan check-in peserta dibuka.

### Check-in peserta Gathering dengan QR
1. Saat acara **Berlangsung**, buka bagian **Check-in peserta** (di HP: tombol **Check-in** di bar bawah). Dari **Kalender**, tombol **Check-in** langsung membawa Anda ke sini.
2. Pilih tab **Scan QR**, klik **Mulai scan**, dan izinkan akses kamera di browser.
3. Arahkan kamera ke QR tiket peserta. Hasilnya tampil: "Check-in berhasil" atau "Peserta sudah check-in". Pemindaian berlanjut otomatis setelah beberapa detik.
4. Bila kamera tidak bisa dipakai, ketik kode tiket di kolom **Atau masukkan kode tiket** lalu klik **Kirim**.
5. Klik **Hentikan kamera** setelah selesai.

### Check-in peserta Gathering secara manual
1. Di **Check-in peserta**, pilih tab **Cari nama**.
2. Ketik nama di **Cari nama peserta…**. Hanya peserta yang terdaftar dan sudah lunas yang muncul.
3. Klik **Check-in** di samping nama peserta. Peserta yang sudah hadir ditandai **Hadir** beserta jamnya.

### Menandai acara Gathering selesai dan mencairkan dana
1. Saat acara **Berlangsung**, klik **Tandai selesai** (Admin ke atas). Dialog menyebutkan jumlah dana yang masih ditahan.
2. Konfirmasi **Tandai selesai**. Acara selesai dan pencairan sisa dana diproses.
3. Bila ada transaksi yang gagal dicairkan, muncul pesan "Acara selesai, pencairan belum tuntas". Klik **Cairkan dana** di **Langkah berikutnya** untuk mencoba lagi.
4. Bila pencairan DP belum tuntas saat acara **Terkonfirmasi** atau **Berlangsung**, tombol **Proses ulang pencairan DP** muncul untuk mencobanya kembali.

### Menggunakan halaman acara Gathering di HP
1. Bar bawah menampilkan tombol utama sesuai status, mis. **Mulai acara**, **Check-in**, atau **Cairkan dana**.
2. Aksi lain (mis. **Kirim N tiket**, **Proses ulang pencairan DP**, **Tandai selesai**) ada di **Aksi lainnya**.
3. Tombol ikon chat membuka **Chat penyelenggara**.

## Tutorial: Kopi Senja menjalankan acara "Cupping Bersama"
1. Seorang pelanggan merencanakan acara "Cupping Bersama" dari website Kopi Senja. Acara muncul di **Pesanan** dengan jenis **Gathering** dan status **Rencana**.
2. Peserta mendaftar dan membayar. Setelah syarat terpenuhi, status menjadi **Terkonfirmasi**; **Dana peserta** menunjukkan dana yang **Terkumpul** dan **Target DP**.
3. Pemilik (peran Admin) klik **Kirim 18 tiket** › **Kirim tiket**.
4. Di hari-H, sejak 24 jam sebelum jadwal, ia klik **Mulai acara**. Status menjadi **Berlangsung**.
5. Barista (peran Editor) membuka **Kalender** di HP, klik **Check-in** pada acara itu, lalu **Mulai scan** dan memindai QR tiket setiap peserta yang datang. Satu peserta lupa membawa tiket, sehingga barista memakai tab **Cari nama** dan klik **Check-in**.
6. Bagian check-in menunjukkan "18/18 peserta lunas sudah check-in".
7. Setelah acara, pemilik klik **Tandai selesai**. Muncul "Acara selesai"; **Dana peserta** menunjukkan **Masih ditahan** Rp0 dan dana bisa dilihat di **Saldo**.

## Pertanyaan umum
**Kenapa tombol Mulai acara tidak bisa diklik?**
Acara baru bisa dimulai sejak 24 jam sebelum jadwal. Tombol ini juga hanya untuk Admin dan Pemilik.

**Kenapa bagian Check-in peserta tidak muncul?**
Check-in hanya tersedia saat status acara **Berlangsung** dan untuk peran Editor ke atas. Mulai acara terlebih dahulu.

**Kamera tidak bisa dibuka saat scan QR. Apa yang harus dilakukan?**
Izinkan akses kamera di browser, pastikan halaman dibuka lewat HTTPS, dan tutup aplikasi lain yang memakai kamera. Sebagai cadangan, ketik kode tiket atau gunakan tab **Cari nama**.

**Peserta tidak ditemukan di Cari nama. Kenapa?**
Daftar check-in hanya berisi peserta yang terdaftar dan sudah **Lunas**. Periksa status bayar peserta di bagian **Peserta**.

**Kapan dana acara cair ke Saldo?**
Sesuai catatan di halaman: DP dicairkan saat acara terkonfirmasi, dan sisa dana dicairkan setelah acara ditandai selesai. Jumlah **Sudah dicairkan** dan **Masih ditahan** terlihat di **Dana peserta**.

**Apa beda "Proses ulang pencairan DP" dan "Cairkan dana"?**
**Proses ulang pencairan DP** muncul sebelum acara selesai bila pencairan DP belum tuntas. **Cairkan dana** muncul setelah acara **Selesai** bila masih ada dana yang belum dicairkan. Keduanya mencoba ulang pencairan dan menampilkan berapa yang berhasil dan berapa transaksi yang gagal.

**Bisakah Editor mengirim tiket atau menandai acara selesai?**
Tidak. Kirim tiket, mulai acara, tandai selesai, dan pencairan dana khusus Admin dan Pemilik. Editor bisa melakukan check-in.

## Terkait
- **Kalender** — agenda acara dan pintasan **Check-in**; juga panduan membuat item Acara.
- **Pesanan** — daftar acara gathering (jenis **Gathering**).
- **Produk dan Jasa** — item bertipe **Acara**.
- **Saldo** — dana yang sudah cair.
- **Inbox Chat** — percakapan dengan penyelenggara.
