# PANDUAN ANTIGRAVITY - HS Copy Center Landing Page

**Status:** Static Export Ready  
**Terakhir Update:** 24 Desember 2025  
**Versi:** 1.0 (Production)

---

## DESKRIPSI SINGKAT

Landing page untuk HS Copy Center yang dikhususkan untuk ditampilkan di Antigravity.

- **Type:** Static HTML/React (tidak ada backend)
- **Framework:** Next.js 15.0.3 (App Router)
- **Styling:** Tailwind CSS v4
- **Hosting:** Bisa di-host di static server (Vercel, Netlify, etc)

---

## STRUKTUR PROJECT

```
Landing/
├── app/
│   ├── page.tsx          ← HALAMAN UTAMA (main landing page)
│   ├── layout.tsx        ← Metadata & global wrapper
│   └── globals.css       ← Styling global + Tailwind
├── public/               ← Static assets (images, icons)
├── next.config.js        ← Build config (export mode enabled)
├── package.json          ← Dependencies
├── tsconfig.json         ← TypeScript config
├── tailwind.config.ts    ← Tailwind config
├── postcss.config.mjs    ← PostCSS config
└── .github/
    └── copilot-instructions.md
```

---

## CARA MEMBUKA DI ANTIGRAVITY

### Opsi 1: Direct Upload (Recommended)

1. Buka Antigravity
2. Create New → Static Site
3. Upload folder project **atau** pilih folder `/out` (hasil build statis)
4. Done ✅

### Opsi 2: Via Git Integration

1. Push project ke GitHub
2. Di Antigravity: Connect GitHub repo
3. Set build command: `npm run build`
4. Set output folder: `out` atau `./out`
5. Done ✅

### Opsi 3: Manual Build

```bash
# Build statis
npm run build

# Folder hasil: ./out
# Upload folder ./out ke Antigravity
```

---

## FILE YANG PERLU DIEDIT

### 1. **app/page.tsx** (Konten Halaman)

Lokasi: `app/page.tsx`

**Edit bagian ini jika ingin:**

- Ubah heading/title
- Ubah deskripsi layanan
- Tambah/kurang section
- Ubah warna button

**Contoh:**

```typescript
const WHATSAPP_NUMBER = "628565905374"; // ← Ubah nomor WA di sini
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;
const MAPS_LINK = "..."; // ← Link Google Maps
const LOCATION_ADDRESS = "..."; // ← Alamat toko
```

**Jangan ubah:**

- Import lucide-react icons
- React component structure
- CSS class names (Tailwind classes)

---

### 2. **app/layout.tsx** (Metadata & Title)

Lokasi: `app/layout.tsx`

**Edit di sini untuk:**

- Ubah title di browser tab
- Ubah meta description (untuk SEO)
- Ubah Open Graph (untuk social sharing)

**Contoh:**

```typescript
export const metadata: Metadata = {
    title: "HS Copy Center | Fotocopy & Print Cepat, Rapi, Berkualitas",
    description: "Layanan fotocopy dan print berkualitas tinggi...",
    keywords: "fotocopy, print, jilid, laminating, banyumas",
};
```

**Jangan ubah:**

- HTML structure (`<html>`, `<body>`)
- CSS import
- `{children}` placeholder

---

### 3. **app/globals.css** (Styling Global)

Lokasi: `app/globals.css`

**Edit di sini untuk:**

- Ubah warna global (primary color)
- Ubah font
- Tambah/ubah custom CSS classes

**Jangan ubah:**

- `@tailwindcss/postcss` import (required untuk Tailwind v4)
- Component utility patterns

---

### 4. **tailwind.config.ts** (Tema)

Lokasi: `tailwind.config.ts`

**Edit di sini untuk:**

- Ubah primary color (#25D366 green)
- Ubah font family
- Ubah breakpoints

---

## CATATAN PENTING

### ✅ Yang TIDAK ADA di Project Ini

- ❌ Tidak ada `.env` file (tidak perlu konfigurasi)
- ❌ Tidak ada API route (`app/api/*`)
- ❌ Tidak ada database
- ❌ Tidak ada server action
- ❌ Tidak ada authentication
- ❌ Tidak ada external API calls

**Artinya:** Project ini **100% static** dan aman dibuka di Antigravity tanpa setup environment.

---

### ⚠️ Dependency yang Digunakan

Project ini hanya menggunakan 4 dependency ringan:

```json
{
  "next": "15.0.3",
  "react": "^19.2.3",
  "react-dom": "^19.2.3",
  "lucide-react": "^0.562.0" // Icon library
}
```

Semua bersifat lightweight dan tidak ada yang perlu konfigurasi external.

---

## WORKFLOW EDITING

### Jika ingin edit di local (before upload to Antigravity)

```bash
# 1. Clone/buka project
cd Landing

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open browser
# http://localhost:3000

# 5. Edit app/page.tsx atau file lainnya
# Browser auto-refresh

# 6. Ketika selesai, test build statis
npm run build

# 7. Output di folder ./out
# Ini yang di-upload ke Antigravity
```

---

## TROUBLESHOOTING

### Issue: "Cannot find module"

**Solusi:**

```bash
npm install
npm run build
```

---

### Issue: "Tailwind classes not working"

**Solusi:**
Pastikan `app/globals.css` sudah diimport di `app/layout.tsx`:

```typescript
import "./globals.css";
```

---

### Issue: "WhatsApp link tidak berfungsi"

**Solusi:**
Pastikan nomor WhatsApp di `app/page.tsx` benar:

```typescript
const WHATSAPP_NUMBER = "628565905374"; // Format: 62 + nomor (tanpa +)
```

---

## TIPS UNTUK ANTIGRAVITY

1. **Gunakan output mode `export`**
   - Sudah di-set di `next.config.js`
   - Folder output: `./out`

2. **Jangan perlu install dependencies di Antigravity**
   - Build sudah dilakukan locally
   - Hanya upload folder `/out`

3. **Mobile responsive**
   - Sudah tested di mobile
   - Tailwind classes sudah optimal

4. **Performance**
   - Static site = load sangat cepat
   - Semua aset lokal (tidak ada external CDN)

---

## DEPLOYMENT KE ANTIGRAVITY

### Quick Deploy

1. **Build Statis:**

   ```bash
   npm run build
   ```

2. **Upload Folder `./out`:**
   - Buka Antigravity
   - Create Static Site
   - Pilih folder `./out`
   - Deploy ✅

3. **Verify:**
   - Check: Semua section visible
   - Check: Button WhatsApp clickable
   - Check: Responsive di mobile

---

## SUPPORT & QUESTIONS

**Jika ada error atau pertanyaan:**

1. Cek `next.config.js` - pastikan `output: "export"` ada
2. Cek `app/globals.css` - pastikan Tailwind directive ada
3. Cek `app/page.tsx` - pastikan tidak ada dynamic routes
4. Run `npm run build` locally untuk test

---

## VERSI CHANGELOG

| Versi | Tanggal | Catatan |
| --- | --- | --- |
| 1.0 | 24 Des 2025 | Initial release untuk Antigravity |

---

**Project ini siap untuk ditampilkan di Antigravity tanpa modifikasi tambahan.**

Jika ada pertanyaan atau butuh custom, edit sesuai kebutuhan di file-file yang sudah disebutkan di atas.

**Happy deploying! 🚀**
