# HS Copy Center - Landing Page

Landing page statis untuk UMKM fotocopy HS Copy Center dengan fokus order via WhatsApp.

## 📋 Fitur

- ✅ Single Page Application (SPA) statis
- ✅ Mobile-first responsive design
- ✅ CTA WhatsApp di multiple section
- ✅ Informasi layanan lengkap
- ✅ Lokasi toko dengan Google Maps
- ✅ Dioptimalkan untuk Vercel deployment

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Hosting:** Optimized untuk Vercel

## 📁 Struktur Project

```
Landing/
├── app/
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Landing page utama
│   └── globals.css       # Global styles & Tailwind
├── public/               # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
├── next.config.ts
└── .github/
    └── copilot-instructions.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- npm atau yarn

### Installation

```bash
cd Landing
npm install
```

### Development

```bash
npm run dev
```

Akses [http://localhost:3000](http://localhost:3000)

### Build

```bash
npm run build
npm run start
```

## 📱 Sections

1. **Hero Section** - Judul utama dengan CTA WhatsApp
2. **Services Section** - 6 layanan fotocopy/print
3. **Why Choose Us** - 6 alasan memilih HS Copy Center
4. **How to Order** - 4 langkah proses order
5. **Location Section** - Alamat & link Google Maps
6. **Footer** - Copyright info

## 🔧 Konfigurasi

### WhatsApp Number

Ubah nomor WhatsApp di [app/page.tsx](app/page.tsx):

```typescript
const WHATSAPP_NUMBER = "628XXXXXXXXX"; // Ganti dengan nomor sebenarnya
```

Format: `62` + nomor (tanpa +)
Contoh: `628123456789`

### Google Maps Link

Link sudah dikonfigurasi dengan alamat toko:

```
Gg. 2 No.7, Tegalmulya, Ledug, Kec. Kembaran, Kab. Banyumas, Jawa Tengah 53182
```

## 🎨 Warna & Design

- **Primary Color:** Green (#25D366 - WhatsApp style)
- **Background:** White & Gray
- **Typography:** System fonts untuk performa optimal

## 📦 Dependencies

```json
{
  "next": "^16.1.1",
  "react": "^19.2.3",
  "react-dom": "^19.2.3",
  "tailwindcss": "^4.1.18",
  "lucide-react": "latest"
}
```

## ✅ Production Checklist

- [x] TypeScript setup
- [x] Tailwind CSS configured
- [x] Responsive design
- [x] Performance optimized
- [x] Build tested
- [x] Ready untuk deploy

## 🚀 Deployment

### Vercel

1. Push code ke GitHub/GitLab
2. Connect project di [vercel.com](https://vercel.com)
3. Deploy otomatis

Atau manual:

```bash
npm install -g vercel
vercel
```

### Self-hosted

```bash
npm run build
npm run start
```

Server berjalan di port 3000 (default)

## 📝 Notes

- Tidak ada database atau backend
- Konten statis hardcoded di page.tsx
- Icons dari lucide-react
- CSS dengan Tailwind v4

## 📄 License

© 2025 HS Copy Center
