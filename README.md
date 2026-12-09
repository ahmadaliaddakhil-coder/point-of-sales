# Laporan Praktikum Framework — Point of Sales

| Identitas dan tautan tugas | Keterangan                                                                                                                     |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Nama                       | Ahmad Ali Addakhil                                                                                                             |
| NRP                        | 3125600081                                                                                                                     |
| Video demo                 | [Buka folder video demo di Google Drive](https://drive.google.com/drive/folders/1ejsHn7mRqZeya6aIerNkZzuOkgx3PdqS?usp=sharing) |
| Repo GitHub                | [ahmadaliaddakhil-coder/point-of-sales](https://github.com/ahmadaliaddakhil-coder/point-of-sales)                              |

Tugas ini menjalankan aplikasi kasir **Point of Sales v1.0.0** secara lokal dan menelusuri bagaimana satu penjualan tunai diproses. Pembahasan berfokus pada hubungan antara tindakan kasir di layar, perubahan stok di database, dan nota yang diterima pelanggan.

## Sistem dan database

Kasir login, memilih outlet, lalu menggunakan shift aktif untuk memasukkan barang ke keranjang dan menerima pembayaran. Halaman kasir dibuat dengan React dan terhubung ke Laravel 13 melalui Inertia.js. Laravel memproses penjualan dan menyimpan datanya di database MySQL `point_of_sales`.

| Tabel                              | Peran dalam penjualan                                                                         |
| ---------------------------------- | --------------------------------------------------------------------------------------------- |
| `products` dan `product_warehouse` | Menyimpan data produk, stok total, dan stok per gudang.                                       |
| `carts`                            | Menyimpan barang dan jumlah yang dipilih kasir sebelum pembayaran.                            |
| `transactions`                     | Menyimpan ringkasan satu penjualan, termasuk nomor invoice, total, pembayaran, dan kembalian. |
| `transaction_details`              | Menyimpan rincian barang yang terjual. Satu transaksi bisa memiliki beberapa baris barang.    |

## Alur kode transaksi

1. Saat kasir menambahkan barang, [route transaksi](routes/web.php) meneruskan permintaan ke `addToCart()` di [TransactionController](app/Http/Controllers/Apps/TransactionController.php). Controller memeriksa jumlah yang diminta terhadap stok gudang pada shift aktif.
2. Saat kasir menerima pembayaran, method `store()` memanggil [CheckoutService](app/Services/CheckoutService.php) untuk memproses isi keranjang, mencatat penjualan, dan memperbarui stok.
3. Kasir dapat membuka kembali transaksi melalui riwayat. [Halaman nota](resources/js/Pages/Dashboard/Transactions/Print.jsx) menampilkan rincian pembayaran, sedangkan [DocumentController](app/Http/Controllers/Apps/Documents/DocumentController.php) menghasilkan PDF struk.

## Hasil praktikum

Pada outlet **Toko Utama**, kasir menjual dua unit _Kasa Steril Uji_ seharga Rp5.000 per unit. Dari pembayaran tunai Rp20.000, sistem mencatat total Rp10.000 dan kembalian Rp10.000. Stok turun dari 10 menjadi 8 unit. Invoice `TRX-SG1TPKVR87` tercatat lunas di riwayat, dan struk PDF ukuran 58 mm serta 80 mm berhasil dibuka.
