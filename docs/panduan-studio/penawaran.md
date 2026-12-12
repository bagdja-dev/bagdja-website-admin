# Penawaran

> Menu: Jualan › Penawaran · Peran minimal: Pengamat (melihat), Editor (menetapkan harga, mengisi langkah, membatalkan) · Perlu fitur: Penawaran

## Ringkasan
Menu **Penawaran** menampung permintaan harga dari pembeli sebelum mereka checkout. Permintaan ini muncul untuk item yang memakai **Harga lewat penawaran**, misalnya jasa renovasi atau katering yang harganya baru pasti setelah survei. Di sini Anda meninjau permintaan, melengkapi langkah praorder (mis. survei), menetapkan **Harga final**, dan bila perlu membaginya menjadi beberapa termin pembayaran. Setelah harga final ditetapkan, pembeli bisa checkout dan permintaan berpindah menjadi pesanan di menu **Pesanan**. Angka di samping menu **Penawaran** pada sidebar menunjukkan jumlah permintaan aktif.

## Isi halaman
**Daftar Penawaran**
- Tab **Aktif** dan **Dibatalkan**, masing-masing dengan jumlahnya.
- Tab **Aktif** (judul "Permintaan aktif"): pencarian **Cari pembeli, produk, lokasi…** dan tabel dengan kolom **Waktu**, **Pembeli**, **Produk** (beserta Qty), **Lokasi**, **Vendor**, **Harga**, **Status**.
- Status permintaan: **Menunggu quotation** (harga final belum ditetapkan) atau **Siap checkout** (pembeli sudah bisa membayar).
- Tab **Dibatalkan**: kolom **Waktu**, **Pembeli**, **Produk**, **Harga quotation**, **Alasan**, dan tombol **Detail**.
- Di HP, daftar tampil sebagai kartu.

**Detail penawaran**
- Tombol **Chat pembeli** dan **Batalkan penawaran** (Editor ke atas).
- Kartu produk: foto, deskripsi, **Pembeli**, **Jumlah**, **Lokasi**, dan total (**Total awal**, **Sekali bayar**, atau **Termin 1 · …**).
- **Proses praorder** (bila item memakai alur dengan langkah sebelum pemesanan): daftar langkah dengan status **Selesai**, **Menunggu langkah sebelumnya**, **Menunggu pembeli**, atau **Giliran Anda**.
- Panel **Harga penawaran**: **Harga final**, kotak **Atur termin pembayaran**, dan tombol **Simpan quotation**.

## Cara menggunakan
### Meninjau permintaan di Penawaran
1. Buka **Jualan › Penawaran**, tab **Aktif**.
2. Cari pembeli, produk, atau lokasi bila daftarnya panjang.
3. Klik baris permintaan untuk membuka **Detail penawaran**.
4. Klik **Chat pembeli** bila perlu menanyakan detail kebutuhan. Studio membuka percakapan di **Inbox Chat**.

### Melengkapi langkah praorder di Penawaran
1. Di **Proses praorder**, cari langkah berstatus **Giliran Anda**.
2. Klik **Lengkapi <nama langkah>** (mis. "Lengkapi Survei Lokasi").
3. Isi formulir langkah. Isian bertanda wajib harus diisi sebelum dikirim.
4. Klik **Simpan draft** untuk menyimpan sementara, atau **Kirim langkah** untuk menyelesaikannya.
5. Langkah yang diisi pembeli berstatus **Menunggu pembeli** — Anda cukup menunggu.

### Menetapkan harga final di Penawaran
1. Di panel **Harga penawaran**, isi **Harga final** (harus lebih dari nol).
2. Untuk sekali bayar, langsung klik **Simpan quotation**.
3. Muncul pesan "Quotation berhasil disimpan" dan status berubah menjadi **Siap checkout**. Pembeli menyelesaikan checkout setelah harga final ditetapkan.

### Membagi pembayaran menjadi termin (DP dan pelunasan) di Penawaran
1. Isi **Harga final**, lalu centang **Atur termin pembayaran**.
2. Secara bawaan muncul dua baris: **DP** dan **Pelunasan**. Isi **Jumlah** (Rp) atau **Persentase** untuk tiap termin.
3. **Termin 1** adalah jumlah yang dibayar pembeli saat checkout.
4. Untuk termin berikutnya, Anda bisa mengisi **Muncul setelah langkah (opsional)** dengan nama langkah alur pengerjaan.
5. Tambah termin dengan **+ Tambah termin**; hapus termin ketiga dan seterusnya dengan **Hapus**. Tombol **Isi sisa** mengisi termin terakhir dengan sisa yang belum teralokasi.
6. Perhatikan indikator **Alokasi pembayaran**: harus menunjukkan **Total termin sesuai** (bukan "Sisa …" atau "Kelebihan …").
7. Klik **Simpan quotation**. Termin lanjutan nantinya diterbitkan sebagai tagihan dari halaman detail pesanan.

### Membatalkan penawaran
1. Di detail penawaran, klik **Batalkan penawaran**.
2. Isi **Alasan pembatalan** (opsional), mis. "Pembeli tidak merespons quotation".
3. Klik **Batalkan penawaran**. Pembeli tidak dapat melanjutkan penawaran ini, dan penawaran pindah ke tab **Dibatalkan**.

### Menggunakan Penawaran di HP
1. Di detail penawaran, bar bawah berisi **Chat pembeli** dan **Aksi**.
2. **Aksi** membuka pilihan **Lengkapi <langkah>**, **Atur quotation & termin**, dan **Batalkan penawaran**.
3. **Atur quotation & termin** membuka lembar dari bawah berisi panel harga; tarik ke atas untuk memperbesar, lalu klik **Simpan quotation**.

## Tutorial: Bersih Kilat memberi penawaran cuci karpet kantor
1. Seorang pembeli meminta penawaran "Cuci Karpet Kantor" di website. Sidebar Studio menampilkan angka 1 di menu **Penawaran**.
2. Pemilik Bersih Kilat membuka **Penawaran**, tab **Aktif**, dan melihat permintaan berstatus **Menunggu quotation**.
3. Membuka detailnya, lalu klik **Chat pembeli** untuk menanyakan luas karpet.
4. Di **Proses praorder**, langkah "Survei" berstatus **Giliran Anda**. Klik **Lengkapi Survei**, mengisi hasil survei (luas 120 m², foto karpet), lalu **Kirim langkah**.
5. Di panel **Harga penawaran**, mengisi **Harga final** 3.600.000 dan mencentang **Atur termin pembayaran**.
6. Mengisi **DP** 30% (Rp1.080.000) dan menekan **Isi sisa** pada **Pelunasan** sehingga indikator menunjukkan **Total termin sesuai**.
7. Klik **Simpan quotation**. Status berubah menjadi **Siap checkout**.
8. Setelah pembeli membayar DP, permintaan hilang dari daftar Penawaran dan muncul di menu **Pesanan** dengan rincian termin.

## Pertanyaan umum
**Kenapa permintaan dari pembeli tidak muncul di Penawaran?**
Permintaan hanya muncul untuk item dengan **Harga lewat penawaran** (atau item yang alurnya memiliki langkah praorder). Periksa pengaturan item di **Produk dan Jasa**.

**Kenapa muncul "Isi harga final yang valid"?**
**Harga final** kosong atau nol. Isi angka lebih dari nol.

**Kenapa termin tidak bisa disimpan?**
Termin butuh minimal dua baris, setiap baris harus punya label dan jumlah lebih dari nol, dan total semua termin harus sama dengan **Harga final**. Pesan kesalahan menyebutkan total termin dan harga final agar mudah dicocokkan.

**Saya tidak bisa mengubah harga. Kenapa?**
Peran Anda Pengamat. Mengubah harga penawaran butuh peran Editor ke atas.

**Ke mana penawaran setelah pembeli checkout?**
Penawaran menjadi pesanan dan dibuka di menu **Pesanan**. Bila Anda membuka tautan penawaran lama yang sudah checkout, Studio langsung mengarahkan ke detail pesanan.

**Apakah penawaran yang dibatalkan bisa dibuka lagi?**
Tidak bisa dilanjutkan. Anda hanya bisa melihat ringkasannya lewat **Detail** di tab **Dibatalkan** (judul "Penawaran dibatalkan").

**Kenapa langkah "Quotation" tidak bisa saya isi di Proses praorder?**
Langkah Quotation diselesaikan lewat panel **Harga penawaran** dengan **Simpan quotation**, bukan lewat formulir langkah.

## Terkait
- **Produk dan Jasa** — menyalakan **Harga lewat penawaran** pada item.
- **Pesanan** — penawaran yang sudah dibayar dan penerbitan termin lanjutan.
- **Master Flow** — mengatur langkah praorder.
- **Inbox Chat** — percakapan dengan pembeli.
- **Kalender** — jasa terjadwal yang masih berupa penawaran juga tampil di sini.
