# Dokumentasi Ahmad Ali (81)

Dokumentasi ini ditujukan untuk developer yang ingin setup, memahami alur modul, dan melakukan maintenance aplikasi.

## Daftar Isi

### Onboarding
- `docs/getting-started.md` â€” setup dari awal
- `docs/demo-data.md` â€” seeder demo lengkap + akun demo
- `docs/configuration.md` â€” environment, payment, tax, printer

### Arsitektur
- `docs/architecture-overview.md` â€” stack, middleware, service layer
- `docs/feature-index.md` â€” indeks semua modul

### POS & Transaksi
- `docs/features/pos-transactions.md` â€” cart, hold/resume, checkout multi-payment
- `docs/features/sales-returns.md` â€” retur penjualan, refund, store credit
- `docs/features/cashier-shifts.md` â€” buka/tutup shift kasir
- `docs/features/customer-portal.md` â€” invoice publik, bayar piutang online ðŸ†•
- `docs/features/dine-in.md` â€” QR menu, self-order, floor plan ðŸ†•

### Inventory & Warehouse
- `docs/features/inventory-stock.md` â€” produk, stock opname, mutation
- `docs/features/multi-warehouse.md` â€” multi-gudang, stock transfer ðŸ†•
- `docs/features/unit-conversion.md` â€” multi-satuan (pcs, box, kg) ðŸ†•

### Purchasing & Finance
- `docs/features/purchasing-chain.md` â€” PO, goods receiving, supplier return ðŸ†•
- `docs/features/payables-suppliers.md` â€” hutang supplier
- `docs/features/receivables.md` â€” piutang pelanggan
- `docs/features/tax-management.md` â€” PPN, NPWP, NIB ðŸ†•

### Pricing & Loyalty
- `docs/features/promotions-loyalty.md` â€” pricing rules, vouchers, loyalty, price list ðŸ†•

### CRM
- `docs/features/member-management.md` â€” member CRUD
- `docs/features/crm-segments.md` â€” segments, campaigns, reminders ðŸ†•

### Settings & Admin
- `docs/features/settings-payments.md` â€” payment gateways, bank accounts, store profile, target
- `docs/features/rbac-users-roles.md` â€” users, roles, permissions
- `docs/features/audit-logs.md` â€” audit trail

### Reports & Documents
- `docs/features/reports-documents.md` â€” sales, profit, insights, PDF

### Tools & Integrations
- `docs/features/import-export.md` â€” CSV/Excel import & export ðŸ†•
- `docs/features/mobile-pos.md` â€” PWA, barcode scanner kamera ðŸ†•
- `docs/features/thermal-printer.md` â€” ESC/POS, WebUSB ðŸ†•

### Release & Roadmap
- `CHANGELOG.md` â€” riwayat rilis aplikasi
- halaman publik `/roadmap` â€” rilis selesai dan arah pengembangan berikutnya

## Cara Membaca Dokumentasi

1. Jika baru pertama kali: mulai dari `docs/getting-started.md`
2. Jika ingin paham struktur: baca `docs/architecture-overview.md`
3. Jika ingin kerja di modul tertentu: buka `docs/feature-index.md` â†’ masuk ke dokumen fitur terkait
4. Jika ada masalah akses: cek `docs/features/rbac-users-roles.md`

## Catatan

- Dokumentasi mencakup fitur yang sudah ada di repo dan menyebutkan batasan operasionalnya
- Release identity mengikuti Git tag dan ``
- Setiap dokumen fitur mencakup tujuan, route, permission, alur user
