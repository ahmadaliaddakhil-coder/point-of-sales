# Laporan Praktikum Framework — Point of Sales

| Identitas dan tautan tugas | Keterangan                                                                                                                     |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Nama                       | Ahmad Ali Addakhil                                                                                                             |
| NRP                        | 3125600081                                                                                                                     |
| Video demo                 | [Buka folder video demo di Google Drive](https://drive.google.com/drive/folders/1ejsHn7mRqZeya6aIerNkZzuOkgx3PdqS?usp=sharing) |
| Repo GitHub                | [ahmadaliaddakhil-coder/point-of-sales](https://github.com/ahmadaliaddakhil-coder/point-of-sales)                              |

## Tujuan praktikum

Praktikum ini menggunakan **Point of Sales v1.0.0** untuk mempelajari bagaimana aplikasi kasir mengubah keranjang belanja menjadi transaksi penjualan. Alur yang didemonstrasikan mencakup login, pemilihan outlet, pembayaran tunai, perubahan stok, dan pemeriksaan nota melalui riwayat transaksi. Aplikasi ini diadaptasi dari [Dikasir](https://github.com/aryadwiputra/point-of-sales).

## Sistem dan lingkungan lokal

Antarmuka kasir dibuat dengan React 19. Saat kasir menambah barang atau menyelesaikan pembayaran, permintaan diteruskan ke Laravel 13 yang berjalan pada PHP 8.3. Inertia.js menghubungkan data dari Laravel dengan halaman React. Data penjualan disimpan di MySQL 8.4 dalam database `point_of_sales`.

Pada instalasi lokal, migration Laravel membentuk struktur tabel dan seeder menyiapkan data dasar, termasuk peran pengguna dan gudang pusat. Akun admin dan outlet penjualan dibuat melalui halaman setup. Sebelum melayani pembelian, kasir memilih outlet dan membuka shift. Shift menentukan gudang yang stoknya digunakan untuk penjualan tersebut.

## Alur transaksi di dalam kode

| Tahap | Proses dan lokasi kode |
|---|---|
| 1. Permintaan dari kasir | Saat kasir menambahkan produk, route `transactions.addToCart` menerima permintaan. Saat kasir menekan bayar, permintaan masuk ke `transactions.store`. Kedua route memerlukan shift aktif. [Definisi route](routes/web.php) |
| 2. Keranjang sementara | Method `addToCart()` memeriksa produk, jumlah, dan ketersediaan stok di gudang shift. Model `Cart` menyimpan pilihan kasir sehingga isi keranjang masih bisa diubah sebelum dibayar. [TransactionController](app/Http/Controllers/Apps/TransactionController.php) · [Model Cart](app/Models/Cart.php) |
| 3. Checkout | Method `store()` menyiapkan data pembayaran dan memanggil `CheckoutService::execute()`. Service menghitung nilai penjualan, menyimpan transaksi beserta rincian barang, lalu memperbarui stok. Langkah ini dibungkus dalam `DB::transaction()` agar kegagalan seperti stok tidak mencukupi membatalkan perubahan dalam checkout tersebut. [CheckoutService](app/Services/CheckoutService.php) |
| 4. Riwayat dan nota | Setelah pembayaran berhasil, kasir bisa mencari penjualan di riwayat dan membuka nota berdasarkan nomor invoice. Halaman nota menampilkan barang, kuantitas, harga, total, dan kembalian. Method `receipt()` menghasilkan PDF untuk ukuran struk yang dipilih. [Halaman nota](resources/js/Pages/Dashboard/Transactions/Print.jsx) · [DocumentController](app/Http/Controllers/Apps/Documents/DocumentController.php) |

## Bagaimana data penjualan disimpan

- **Produk dan stok.** Tabel `products` menyimpan data produk, harga, dan stok total. Tabel `product_warehouse` mencatat stok produk di masing-masing gudang.
- **Keranjang dan shift.** Tabel `carts` menyimpan pilihan barang sementara milik kasir. Tabel `cashier_shifts` menghubungkan pekerjaan kasir dengan gudang yang digunakan selama shift.
- **Transaksi dan rincian.** Satu baris pada `transactions` mewakili satu penjualan, termasuk nomor invoice, total, uang tunai, dan kembalian. Baris-baris pada `transaction_details` menyimpan barang dan jumlah yang dibeli. Hubungan ini memungkinkan beberapa jenis barang tercantum dalam satu nota.

## Hasil pengujian lokal

Pada outlet **Toko Utama**, kasir menjual **2 unit Kasa Steril Uji** dengan harga **Rp5.000 per unit**. Total belanja adalah **Rp10.000**. Ketika kasir memasukkan pembayaran tunai Rp20.000, aplikasi menampilkan kembalian Rp10.000. Stok produk turun dari 10 menjadi 8 unit, dan invoice `TRX-SG1TPKVR87` muncul di riwayat dengan status **lunas**.

Pengujian juga menemukan kendala pada struk 80 mm. Template PDF memerlukan variabel `$locale`, sehingga controller diperbaiki untuk meneruskan bahasa aktif aplikasi. Setelah perbaikan, PDF struk 58 mm dan 80 mm untuk invoice yang sama berhasil dibuka. Pengujian cetak dilakukan sampai tahap PDF.
