# Laporan Praktikum Framework â€” Transaksi Penjualan pada Ahmad Ali (81)

| Identitas | Keterangan |
|---|---|
| Nama / NIM | [Isi nama] / [Isi NIM] |
| Kelas / Mata kuliah | [Isi kelas] / [Isi mata kuliah] |
| Tanggal demo | [Isi tanggal] |

## Tautan pengumpulan

- **Video demo (maksimal 5 menit)** â€” [Tempel URL video yang dapat dibuka dosen]
- **Repository GitHub tugas** â€” [ahmadaliaddakhil-coder/point-of-sales](https://github.com/ahmadaliaddakhil-coder/point-of-sales)
- **Repository sumber** â€” [Ahmad Ali (81) oleh Ahmad Ali (81)](#)

## Tujuan dan ruang lingkup

Praktikum ini menggunakan aplikasi kasir Ahmad Ali (81) untuk mempelajari satu penjualan tunai, mulai dari memasukkan barang ke keranjang sampai melihat detail transaksi dan mencetak nota. Aplikasi sumber dijalankan secara lokal dengan Laravel 13, PHP 8.3, React, dan MySQL 8.4. Database yang digunakan bernama `point_of_sales`.

## Demo aplikasi

Kasir login, memilih outlet **Toko Utama**, lalu menggunakan shift yang aktif. Kasir memasukkan dua unit **Kasa Steril Uji** ke keranjang dengan harga Rp5.000 per unit. Total belanja Rp10.000 dibayar dengan uang tunai Rp20.000. Setelah pembayaran, kasir membuka riwayat penjualan untuk melihat detail barang, kembalian, dan struk.

## Alur kode transaksi

| Langkah | Lokasi kode | Fungsi |
|---|---|---|
| Permintaan dari halaman kasir | [routes/web.php](routes/web.php) | Route `transactions.addToCart` menerima permintaan tambah barang. Route `transactions.store` menerima checkout. Keduanya mensyaratkan shift aktif. |
| Barang masuk ke keranjang | [TransactionController.php](app/Http/Controllers/Apps/TransactionController.php), method `addToCart()` | Membaca produk dan jumlah yang diminta serta menggunakan gudang dari shift kasir saat memeriksa stok. Data keranjang tersimpan di tabel `carts`. |
| Pembayaran diproses | [TransactionController.php](app/Http/Controllers/Apps/TransactionController.php), method `store()` | Mengambil nominal tunai dari permintaan, menyiapkan konteks checkout, lalu memanggil `CheckoutService::execute()`. Hasil penjualan dicatat pada `transactions` dan baris barangnya pada `transaction_details`. |
| Nota ditampilkan | [Print.jsx](resources/js/Pages/Dashboard/Transactions/Print.jsx) dan [DocumentController.php](app/Http/Controllers/Apps/Documents/DocumentController.php) | Halaman nota menampilkan invoice, barang, total, dan kembalian. Method `receipt()` menghasilkan PDF sesuai lebar struk yang dipilih. |

## Hasil pengujian lokal

| Pemeriksaan | Hasil yang diamati |
|---|---|
| Login | Admin berhasil masuk ke dashboard melalui Microsoft Edge. |
| Checkout | Invoice `TRX-SG1TPKVR87` tercatat lunas dengan total Rp10.000 dan kembalian Rp10.000. |
| Stok | Setelah dua unit terjual, stok turun dari 10 menjadi 8. |
| Riwayat dan nota | Invoice ditemukan di riwayat. Detail menampilkan nama barang, kuantitas, harga, dan pembayaran. PDF struk 58 mm dan 80 mm berhasil dibuka. |

Pada pengujian awal, PDF struk 80 mm menghasilkan kesalahan `Undefined variable $locale`. Perbaikan lokal pada `DocumentController::receipt()` meneruskan bahasa aktif aplikasi ke template PDF. Setelah perbaikan, kedua ukuran struk menghasilkan respons HTTP 200. Pengujian cetak dilakukan sampai pembuatan PDF.

## Kesimpulan

Alur yang diuji menghubungkan tindakan kasir di halaman POS dengan proses checkout di Laravel. Satu penjualan dapat ditelusuri melalui nomor invoice, rincian barang, nominal pembayaran, dan perubahan stok.
