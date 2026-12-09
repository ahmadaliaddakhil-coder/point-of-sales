# Ahmad Ali (81) â€” Logo Guidelines (ringkas)

> Satu halaman untuk tim & kontributor. Versi final: **Struk d**.

## 1. Logo

- **Idea**: huruf **d** dari nama Ahmad Ali (81), dibentuk dari **struk kasir** â€” mangkuk bulat + batang dengan sobekan bergerigi.
- **Versi**: horizontal (utama) Â· stacked Â· symbol-only Â· wordmark-only Â· two-tone (indigo + cyan)
- **File**: `src/` (master SVG) Â· `variants/` (hitam, putih, mono indigo, square, favicon, app icon) Â· `variants/` juga berisi PNG & set ikon web/PWA

## 2. Clear space

Ruang kosong minimal **1 Ã— ketebalan mangkuk huruf d** (â‰ˆ 12% tinggi simbol) di semua sisi. Zona ikut skala logo â€” jangan pakai jarak tetap.

## 3. Ukuran minimum

| Versi | Layar | Cetak |
|---|---|---|
| Horizontal | 96 px lebar | 25 mm lebar |
| Symbol | 16 px â€” **pakai `ahmad-ali-81-symbol-favicon.svg` / potongan small-size** | 6 mm |

Di bawah 24 px selalu pakai potongan small-size (batang rata, mangkuk lebih tebal) â€” gerigi sobekan dihilangkan karena menjadi tekstur kabur.

## 4. Warna

| Nama | HEX | RGB | CMYK | Pantone (Â±) |
|---|---|---|---|---|
| Indigo (utama) | `#4F46E5` | 79 70 229 | 65 69 0 10 | 2726 C |
| Cyan (aksen) | `#06B6D4` | 6 182 212 | 72 0 14 0 | 3125 C |
| Ink (netral) | `#111827` | 17 24 39 | 75 66 55 68 | Black 6 C |

**Pasangan resmi**: indigo penuh di atas putih Â· putih di atas indigo Â· hitam di atas putih Â· two-tone (indigo + cyan) hanya di latar terang.
Di atas foto: pakai versi putih/hitam di area tenang, atau taruh logo dalam kontainer (tile rounded).

## 5. Tipografi

- Wordmark: **Inter Bold**, sudah di-outline jadi path (`src/ahmad-ali-81-wordmark.svg`, lisensi SIL OFL 1.1 â€” aman untuk logo).
- UI/aplikasi: Inter (sudah dibundel di `public/inter/`), fallback `system-ui, -apple-system, Segoe UI, sans-serif`.
- Wordmark kustom (opsional) bisa dibuat nanti; untuk sekarang Inter Bold dengan tracking âˆ’1,9% adalah master yang dipakai.

## 6. Jangan

Jangan regangkan/memipihkan Â· jangan ganti warna di luar palet Â· jangan rotasi Â· jangan tambah shadow, outline, gradient, atau efek Â· jangan ubah susunan/ukuran bagian lockup Â· jangan taruh di latar ramai tanpa kontainer Â· jangan mengetik ulang wordmark dengan font lain.

## 7. Kontak

Pertanyaan pemakaian & master file: folder `design/logo/` di repo. Ikuti aturan kontribusi repo untuk perubahan aset brand.