# Customer Portal (Self-Service)

Kembali ke indeks dokumentasi: `docs/README.md`

## Tujuan

Pelanggan bisa melihat invoice, status pembayaran, dan membayar piutang secara online tanpa perlu login â€” cukup melalui link yang dibagikan.

## Fitur Saat Ini

- **Invoice detail** â€” lihat item, harga, diskon, PPN, total
- **Status pembayaran** â€” Lunas, Menunggu, Belum Lunas
- **Riwayat transaksi** â€” untuk customer yang sama (via token akses)
- **Bayar piutang online** â€” jika status `pay_later` dan belum Lunas, ada tombol "Bayar Sekarang" yang mengarah ke payment gateway
- **Token-based access** â€” URL unik per transaksi, tidak bisa ditebak (UUID v4)
- **Guest layout** â€” halaman publik, tidak perlu login
- **Share button** â€” di halaman print transaksi, copy link portal ke clipboard

## Keamanan

- Token akses: UUID v4 â€” tidak bisa ditebak
- Token hanya untuk 1 invoice (tidak bisa akses invoice lain)
- Tidak ada data sensitif yang ditampilkan
- Rate limit per IP

## Database

- `transactions.access_token` â€” UUID, unique
- `receivables.access_token` â€” UUID, unique
- Token auto-generated saat transaksi dibuat

## Halaman dan Route

| Route | Fungsi | Auth |
|-------|--------|------|
| `portal.transaction` | Lihat detail transaksi | Token-based |
| `portal.receivable.pay` | Bayar piutang via payment gateway | Token-based |

## Sharing Flow

1. Kasir selesai checkout
2. Di halaman print, klik tombol "Share"
3. Link portal otomatis tercopy ke clipboard
4. Kasir kirim link ke customer via WhatsApp
5. Customer buka link â†’ lihat invoice â†’ bayar jika perlu
