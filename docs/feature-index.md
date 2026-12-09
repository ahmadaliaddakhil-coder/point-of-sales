# Feature Index

## Arsitektur & Kontribusi

| Topik | Dokumen |
|-------|---------|
| Overview arsitektur & lapisan aplikasi | [architecture-overview.md](architecture-overview.md) |
| Service + Action + Query layering | [ADR 0001](adr/0001-service-action-layering.md) |
| API V1 tidak mewarisi controller dashboard | [ADR 0002](adr/0002-api-v1-decoupling.md) |
| Konfigurasi environment | [configuration.md](configuration.md) |
| Manual QA checklist | [testing-manual.md](testing-manual.md) |

## POS & Transaksi

| Modul | File | Status |
|-------|------|--------|
| POS / Checkout | `docs/features/pos-transactions.md` | âœ… |
| Dine-in Sessions & Bills | [dine-in.md](features/dine-in.md) | âœ… |
| Kitchen Operations (KDS) | [kitchen.md](features/kitchen.md) | âœ… |
| Sales Return | `docs/features/sales-returns.md` | âœ… |
| Customer Portal (self-service) | `docs/features/customer-portal.md` | âœ… |
| Offline Mode | `docs/features/offline-mode.md` | âœ… (queue + auto-sync dengan batasan cart) |

## Inventory & Warehouse

| Modul | File | Status |
|-------|------|--------|
| Produk & Kategori | `docs/features/inventory-stock.md` | âœ… |
| Stock Opname | `docs/features/inventory-stock.md` | âœ… |
| Stock Mutation | `docs/features/inventory-stock.md` | âœ… |
| Multi-Warehouse & Stock Transfer | `docs/features/multi-warehouse.md` | âœ… |
| Batch / Expiry Tracking | `docs/features/inventory-stock.md` | âœ… |
| Composite Products (Kits) | `docs/features/inventory-stock.md` | âœ… |
| Menu Modifiers | Attach reusable option groups (size, sugar, topping) to menu items with per-product price overrides and snapshot pricing. | [modifiers.md](features/modifiers.md) |
| Reorder Point | `docs/features/inventory-stock.md` | âœ… |
| Unit Conversion (Multi-Satuan) | `docs/features/unit-conversion.md` | âœ… |

## Purchasing & Finance

| Modul | File | Status |
|-------|------|--------|
| Purchase Orders | `docs/features/purchasing-chain.md` | âœ… |
| Goods Receiving | `docs/features/purchasing-chain.md` | âœ… |
| Supplier Returns | `docs/features/purchasing-chain.md` | âœ… |
| Supplier | `docs/features/payables-suppliers.md` | âœ… |
| Payables (Hutang) | `docs/features/payables-suppliers.md` | âœ… |
| Receivables (Piutang) | `docs/features/receivables.md` | âœ… |

## Pricing & Promo

| Modul | File | Status |
|-------|------|--------|
| Pricing Rules | `docs/features/promotions-loyalty.md` | âœ… |
| Customer Vouchers | `docs/features/promotions-loyalty.md` | âœ… |
| Loyalty (tiers, points) | `docs/features/promotions-loyalty.md` | âœ… |
| Multi-Price List | `docs/features/promotions-loyalty.md` | âœ… |
| Discount Approval | `docs/features/discount-approval.md` | âœ… |

## CRM

| Modul | File | Status |
|-------|------|--------|
| Member Management | `docs/features/member-management.md` | âœ… |
| Customer Segments | `docs/features/crm-segments.md` | âœ… |
| Campaigns & Reminders | `docs/features/crm-segments.md` | âœ… |

## Settings & Admin

| Modul | File | Status |
|-------|------|--------|
| Payment Gateways | `docs/features/settings-payments.md` | âœ… |
| Bank Accounts | `docs/features/settings-payments.md` | âœ… |
| Store Profile | `docs/features/settings-payments.md` | âœ… |
| Sales Target | `docs/features/settings-payments.md` | âœ… |
| Tax Settings (PPN, NPWP, NIB) | `docs/features/tax-management.md` | âœ… |
| Printer Settings | `docs/features/thermal-printer.md` | âœ… |
| Users & Roles | `docs/features/rbac-users-roles.md` | âœ… |
| Permissions | `docs/features/rbac-users-roles.md` | âœ… |
| Audit Logs | `docs/features/audit-logs.md` | âœ… |

## Reports & Documents

| Modul | File | Status |
|-------|------|--------|
| Sales Report | `docs/features/reports-documents.md` | âœ… |
| Profit Report | `docs/features/reports-documents.md` | âœ… |
| Advanced Sales Insights | `docs/features/reports-documents.md` | âœ… |
| PDF Invoice / Receipt / Shipping | `docs/features/reports-documents.md` | âœ… |
| PDF Receivable / Payable | `docs/features/reports-documents.md` | âœ… |

## Tools & Integrations

| Modul | File | Status |
|-------|------|--------|
| Import/Export CSV+Excel | `docs/features/import-export.md` | âœ… |
| Mobile POS / PWA | `docs/features/mobile-pos.md` | âœ… |
| Thermal Printer | `docs/features/thermal-printer.md` | âœ… (ESC/POS WebUSB + auto-print) |
| Offline Mode | `docs/features/offline-mode.md` | âœ… (queue + auto-sync dengan batasan cart) |
| **WhatsApp Gateway** | `docs/features/whatsapp-gateway.md` | âœ… |

## App Versioning

| Modul | File | Status |
|-------|------|--------|
| Versioning () | `docs/features/app-versioning.md` | âœ… |

## Release & Roadmap

- `CHANGELOG.md` â€” riwayat rilis sampai `v3.1.2`
- `/roadmap` â€” timeline rilis dan arah pengembangan publik
