# Copilot Instructions for HS Copy Center Landing Page

## Project Overview
Modern, mobile-first landing page untuk UMKM fotocopy HS Copy Center. Built dengan Next.js 16, React, TypeScript, dan Tailwind CSS v4. Fokus utama adalah kemudahan order via WhatsApp.

## Project Status ✅ COMPLETE

- [x] Project scaffolded (Next.js App Router)
- [x] All sections implemented (Hero, Services, Why Us, How to Order, Location, Footer)
- [x] Responsive design (mobile-first)
- [x] Styling with Tailwind CSS v4
- [x] Icons with Lucide React
- [x] Build verified & working
- [x] Ready for Vercel deployment

## Tech Stack
- **Framework:** Next.js 16.1.1
- **Language:** TypeScript 5.9.3
- **Styling:** Tailwind CSS 4.1.18
- **Icons:** Lucide React
- **Package Manager:** npm

## File Structure
```
app/
├── page.tsx          # Main landing page (all sections here)
├── layout.tsx        # Root layout with metadata
└── globals.css       # Tailwind & component styles

Configuration files:
├── tsconfig.json     # TypeScript config
├── tailwind.config.ts # Tailwind theme
├── postcss.config.mjs # PostCSS config
├── next.config.ts    # Next.js config
└── .eslintrc.json    # ESLint rules
```

## Key Features

### 1. Hero Section
- Judul utama: "Fotocopy & Print Cepat — Bisa Order via WhatsApp"
- Subjudul dengan tagline "Cepat, Rapi, Berkualitas"
- Primary CTA: Button WhatsApp
- Secondary CTA: Button Google Maps

### 2. Services Section
- Fotocopy Hitam Putih
- Print Hitam Putih & Warna
- Print via WhatsApp
- Jilid Laporan & Skripsi
- Scan & Laminating
- Proses Cepat (grid layout)

### 3. Why Choose Us
- 6 benefit items dengan icons
- Responsive card layout
- Check icons untuk setiap benefit

### 4. How to Order
- 4 numbered steps
- Visual step counter (1-4)
- Clear flow dari file → confirmation → print → pickup

### 5. Location Section
- Alamat lengkap: Gg. 2 No.7, Tegalmulya, Ledug, Kec. Kembaran, Kab. Banyumas, Jawa Tengah 53182
- Button Google Maps (integrated)
- Button WhatsApp Chat

### 6. Footer
- Simple copyright
- Branding

## Design System

### Colors
- Primary: Green #25D366 (WhatsApp style)
- Dark: #1F2937
- Gray: Standard Tailwind grays
- White: #FFFFFF

### Typography
- System fonts for optimal performance
- Responsive heading sizes (4xl-6xl on desktop, 2xl on mobile)
- Clear hierarchy with font weights

### Components
- `.btn-primary`: Green button with WhatsApp style
- `.btn-secondary`: Outlined green button
- `.section-padding`: Consistent padding across sections
- Service cards with icons
- Benefit items with checkmarks
- Step counters with numbers

## Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect at vercel.com
3. Auto-deploy on push

### Manual Build
```bash
npm install
npm run build
npm run start
```

### Environment
- No environment variables needed
- Static site (no backend/database)
- All content hardcoded in page.tsx

## Configuration Notes

### WhatsApp Integration
WhatsApp number: **+62 856-5905-5374**
Already configured in `app/page.tsx` line 3

Generated link: `https://wa.me/628565905374`

### Google Maps Link
Already configured with shop address in `app/page.tsx` line 4

## Content Placement
All content is in `app/page.tsx`:
- WHATSAPP_NUMBER (line 3) - CHANGE THIS
- WHATSAPP_LINK (line 4) - Auto-generated from number
- MAPS_LINK (line 5) - Shop address in Google Maps
- LOCATION_ADDRESS (line 6) - Display address

## Development Guidelines
- Keep all content in page.tsx (single-page app)
- Use existing component functions (ServiceCard, BenefitItem, StepItem)
- Follow Tailwind utility classes convention
- No external dependencies beyond currently installed
- Mobile-first responsive approach
- Lucide React icons for consistency

## Build Status
✅ Last build: SUCCESS
✅ TypeScript: Passing
✅ ESLint: Ready
✅ Production: Ready

## Next Steps / Customization

To customize:
1. Change WhatsApp number in app/page.tsx
2. Update store hours in Location section
3. Modify content/descriptions as needed
4. Change colors in tailwind.config.ts if needed

To add features:
- All components are in page.tsx (easy to find/modify)
- Add new sections following existing pattern
- Use Lucide React icons for additions
- Maintain responsive design with Tailwind

## Deployment Checklist
- [x] Code complete
- [x] Build tested
- [x] No console errors
- [x] Mobile responsive verified
- [x] WhatsApp links working
- [x] Tailwind CSS optimized
- [x] Ready for Vercel

