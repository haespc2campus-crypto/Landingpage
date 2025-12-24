# LAPORAN CUSTOMISASI UI - HS COPY CENTER ANTIGRAVITY

**Nama Proyek:** Landing Page HS Copy Center  
**Platform:** Antigravity (Static Export)  
**Target User:** Mahasiswa UMP Purwokerto  
**Tujuan Customisasi:** Visual profesional, trust building, konversi WhatsApp maksimal  
**Tanggal:** 24 Desember 2025  
**Status:** Production Ready

---

## 1. HEADER PROYEK

**Identitas:**
- Proyek: Landing Page HS Copy Center
- Platform: Antigravity (Next.js Static Export)
- Framework: Next.js 16 + React 19 + TypeScript
- Styling: Tailwind CSS v4
- Output: Folder `./out/` (100 KB, pure static)

**Target User:**
- Mahasiswa UMP (Universitas Muhammadiyah Purwokerto)
- Usia 18-25 tahun
- Kebutuhan: fotocopy skripsi, print tugas, jilid laporan
- Behavior: Mobile-first, cari via Google Maps, order via WhatsApp

**Tujuan Customisasi:**
- Visual profesional namun affordable (tidak terkesan mahal)
- Trust signal kuat (mesin terawat, hasil rapi)
- Konversi WhatsApp prominent di semua section
- Load cepat di mobile (target <2 detik)

---

## 2. STRUKTUR HALAMAN (FINAL)

**Urutan Section (FIXED - Tidak Boleh Diubah):**

1. **Hero Section**
   - Badge "Fotocopy & Print Berkualitas"
   - Heading utama
   - Subjudul
   - Body text
   - 2 CTA button (WhatsApp primary, Google Maps secondary)

2. **Services Section**
   - 6 service cards (grid 3 kolom di desktop, 2 kolom di tablet, 1 kolom di mobile)
   - Icon + judul + deskripsi per service

3. **Why Choose Us Section**
   - 6 benefit items
   - Icon + judul + deskripsi detail

4. **How to Order Section**
   - 4 langkah (numbered steps)
   - CTA box di akhir section

5. **Location Section**
   - Alamat lengkap
   - WhatsApp number
   - 2 CTA button (Google Maps + WhatsApp)

6. **Footer**
   - Brand statement
   - Copyright
   - Quick links

**Catatan Penting:**
- Tidak boleh menambah section baru
- Tidak boleh mengurangi section
- Tidak boleh mengubah urutan section
- Total section: 6 (fixed)

---

## 3. HERO SECTION (DETAIL)

**Elemen Utama:**

**Badge:**
- Teks: "Fotocopy & Print Berkualitas"
- Warna: Green-50 background, Green-600 text
- Posisi: Di atas heading utama
- Tujuan: Instant credibility

**Heading Utama (H1):**
- Teks: "Cetak Dokumen Anda dengan Cepat"
- Font size: text-6xl (desktop), text-4xl (mobile)
- Font weight: bold
- Warna: Gray-900
- Tujuan: Benefit-driven, bukan feature-driven

**Subjudul:**
- Teks: "Tanpa Repot, Tinggal Order via WhatsApp"
- Font size: text-2xl (desktop), text-xl (mobile)
- Warna: Green-600
- Tujuan: Highlight kemudahan (convenience)

**Body Text:**
- 3 kalimat
- Mention: skripsi, proposal, dokumen bisnis, mesin terjaga, hasil rapi, harga terjangkau
- Warna: Gray-600
- Tujuan: Spesifik use case + trust signal

**Meta Text:**
- Teks: "⚡ Respon cepat • Hasil memuaskan • Harga kompetitif"
- Warna: Gray-500
- Tujuan: Quick trust signals

**CTA Primary:**
- Teks: "Pesan via WhatsApp"
- Warna: Green-600 background, white text
- Size: px-8 py-4 (lebih besar dari CTA lain)
- Icon: WhatsApp icon
- Tujuan: Konversi langsung

**CTA Secondary:**
- Teks: "Lihat Lokasi"
- Warna: White background, Green-600 text, Green-600 border
- Size: px-7 py-3
- Icon: Map Pin icon
- Tujuan: Discovery via Google Maps

**Posisi:**
- Desktop: Centered, max-width 4xl
- Mobile: Full width dengan padding
- Background: White bersih (tidak ada gradient kompleks)

**Tujuan Psikologis Hero Section:**
- Immediate clarity (dalam 3 detik user tahu ini apa)
- Convenience emphasized (WhatsApp = mudah)
- Trust signal present (respon cepat, hasil memuaskan)
- Low barrier to action (2 CTA jelas)

---

## 4. VISUAL & GAMBAR

**Status Gambar Saat Ini:**
- Tidak ada gambar hero (pure text-based hero)
- Tidak ada foto produk di service cards
- Tidak ada testimonial photos
- Icons: Lucide React (inline SVG, bukan external images)

**Jenis Gambar yang Bisa Ditambahkan (Future):**
1. **Hero background (optional):**
   - Foto subtle mesin fotocopy atau hasil kerja
   - Opacity rendah (10-20%) sebagai background
   - Format: WebP optimized
   - Size: max 100 KB

2. **Service section (optional):**
   - Foto hasil fotocopy jernih
   - Foto print warna
   - Foto jilid skripsi
   - Format: WebP, max 50 KB per foto

3. **Location section (optional):**
   - Foto depan toko
   - Format: WebP, max 80 KB

**Aturan Gambar:**
- Maksimal total gambar: 5-7 foto
- Total size semua gambar: max 300 KB
- Format wajib: WebP (untuk performa)
- Loading: lazy load untuk foto di bawah fold
- Alt text: wajib descriptive

**Status Saat Ini:**
- Hero: Text-only (optimal untuk load speed)
- Services: Icon-only (Lucide React SVG)
- Why Us: Icon-only
- How to Order: Icon-only
- Location: Text-only
- Footer: Text-only

**Rekomendasi:**
- Phase 1 (sekarang): Tetap text + icon only (load cepat, trust dari copy)
- Phase 2 (future): Tambah 3-5 foto hasil kerja di Services section

---

## 5. WARNA & TIPOGRAFI

**Warna Utama:**

**Primary Color:**
- Green-600: `#25D366` (WhatsApp green)
- Digunakan untuk: CTA button, subjudul, link, icon accent

**Background:**
- White: `#FFFFFF` (section utama)
- Gray-50: `#F9FAFB` (section alternating)
- Green-50: `#F0FDF4` (badge background)

**Text Color:**
- Gray-900: `#111827` (heading utama)
- Gray-700: `#374151` (body text)
- Gray-600: `#4B5563` (secondary text)
- Gray-500: `#6B7280` (meta text, caption)
- White: `#FFFFFF` (text on green button)

**Border:**
- Gray-200: `#E5E7EB` (card border)
- Green-600: `#25D366` (secondary button border)

**Tipografi:**

**Font Family:**
- System fonts (tidak ada Google Fonts external)
- Stack: `ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
- Alasan: Performa optimal, load cepat

**Font Size:**
- H1: text-6xl (3.75rem) desktop, text-4xl (2.25rem) mobile
- H2: text-4xl (2.25rem) desktop, text-3xl (1.875rem) mobile
- H3: text-2xl (1.5rem) desktop, text-xl (1.25rem) mobile
- Body: text-lg (1.125rem) desktop, text-base (1rem) mobile
- Small: text-sm (0.875rem)

**Font Weight:**
- Heading: bold (700)
- Subheading: semibold (600)
- Body: normal (400)
- Meta: normal (400)

**Line Height:**
- Heading: leading-tight (1.25)
- Body: leading-relaxed (1.625)

**Prinsip:**
- Consistency: Hanya gunakan warna dari palette di atas
- Contrast: Minimum 4.5:1 untuk aksesibilitas (WCAG AA)
- Hierarchy: Size + weight untuk visual hierarchy
- Readability: Line height cukup untuk kenyamanan baca

---

## 6. CTA & KONVERSI

**Lokasi CTA (Total: 5 CTA):**

1. **Hero Section:**
   - CTA Primary: "Pesan via WhatsApp" (green button)
   - CTA Secondary: "Lihat Lokasi" (outline button)

2. **How to Order Section:**
   - CTA: "Buka WhatsApp Sekarang" (green button)
   - Posisi: Dalam box highlight di akhir 4 steps

3. **Location Section:**
   - CTA Primary: "Chat WhatsApp" (green button)
   - CTA Secondary: "Buka Google Maps" (outline button)

**Prinsip Penempatan CTA:**

**Primary CTA (WhatsApp):**
- Total: 3 kali muncul
- Warna: Green-600 background, white text
- Size: px-8 py-4 (hero), px-7 py-3 (section lain)
- Icon: WhatsApp icon (dari Lucide React)
- Hover: scale-105 + shadow-2xl
- Posisi: Prominent, tidak tertutup elemen lain

**Secondary CTA (Google Maps):**
- Total: 2 kali muncul (hero + location)
- Warna: White background, Green-600 text + border
- Icon: Map Pin icon
- Hover: bg-green-50

**Aturan CTA:**
- Tidak boleh lebih dari 2 CTA per section
- Primary CTA selalu di sebelah kiri (visual hierarchy)
- Gap antar CTA: gap-3 atau gap-4
- Mobile: Stack vertical (full width)
- Desktop: Side by side (auto width)

**Teks CTA:**
- Action-oriented: "Pesan", "Buka", "Chat"
- Jelas outcome: "via WhatsApp", "Google Maps"
- Tidak generic: Hindari "Klik di sini", "Learn more"

**Tujuan:**
- Hero CTA: Immediate conversion (hot traffic)
- How to Order CTA: After education (warm traffic)
- Location CTA: Physical visit atau chat (mixed intent)

---

## 7. MOBILE EXPERIENCE

**Aturan Layout Mobile:**

**Breakpoints:**
- Mobile: < 640px (sm)
- Tablet: 640px - 1024px (sm - lg)
- Desktop: > 1024px (lg)

**Section Adjustments Mobile:**

1. **Hero:**
   - Heading: text-4xl (dari text-6xl)
   - Subjudul: text-xl (dari text-2xl)
   - CTA: Full width stack (dari side-by-side)
   - Padding: px-4 (dari px-8)

2. **Services:**
   - Grid: 1 kolom (dari 3 kolom desktop)
   - Card: Full width
   - Icon size: Tetap 32px (tidak dikecilkan)

3. **Why Us:**
   - Single column
   - Card padding: p-6 (dari p-7)

4. **How to Order:**
   - Steps: Single column stacked
   - Number badge: Tetap prominent

5. **Location:**
   - CTA: Full width stack
   - Alamat: Text wrap normal

6. **Footer:**
   - Center aligned
   - Stack vertical

**Prioritas Tampilan di HP:**
1. CTA WhatsApp (harus visible tanpa scroll)
2. Heading utama (instantly clear)
3. Services preview (3 teratas visible)
4. Location (sticky bottom optional future)

**Hal yang Harus Dihindari di Mobile:**
- Text terlalu kecil (min text-base)
- CTA button terlalu kecil (min height 48px untuk thumb-friendly)
- Horizontal scroll
- Image terlalu besar (max 100 KB per image)
- Terlalu banyak whitespace (efisiensi vertical space)
- Font weight terlalu tipis (min 400)

**Optimisasi Mobile:**
- Touch target: Minimum 48x48px (Apple HIG standard)
- Spacing: gap-4 atau gap-6 (finger-friendly)
- Font size: Minimum text-base (16px) untuk body
- Line length: Max 65 karakter per line
- Loading: Lazy load untuk section di bawah fold

**Testing:**
- iPhone SE (375px): Minimum width test
- iPhone 14 Pro (393px): Standard test
- Android mid-range (360px - 412px): Common range

---

## 8. RULES (NON-NEGOTIABLE)

**Hal yang TIDAK BOLEH DIUBAH:**

**1. Struktur Section:**
- Urutan: Hero → Services → Why Us → How to Order → Location → Footer
- Jumlah: 6 section (fixed)
- Tidak boleh menambah section baru
- Tidak boleh menghapus section

**2. Warna Primary:**
- Green-600 (#25D366) untuk WhatsApp
- Tidak boleh diganti warna lain
- Alasan: Brand consistency dengan WhatsApp

**3. CTA Placement:**
- Minimal 3 WhatsApp CTA (hero, how to order, location)
- Tidak boleh dikurangi atau dihilangkan
- Alasan: Konversi adalah prioritas utama

**4. Mobile-First:**
- Responsive wajib berfungsi di 375px width minimum
- Tidak boleh ada horizontal scroll
- CTA harus thumb-friendly (min 48px height)

**5. Text Content:**
- Heading utama: "Cetak Dokumen Anda dengan Cepat"
- Subjudul: "Tanpa Repot, Tinggal Order via WhatsApp"
- WhatsApp number: +62 856-5905-5374
- Alamat: Gg. 2 No.7, Tegalmulya, Ledug, Kec. Kembaran, Kab. Banyumas, Jawa Tengah 53182

**6. Performance:**
- Total page size: Max 500 KB (including future images)
- Load time target: <2 detik di 3G
- No external fonts (system fonts only)

**Fokus Konsistensi:**
- Visual: Warna, spacing, typography konsisten
- Messaging: Tone lokal profesional (tidak kaku, tidak terlalu casual)
- Conversion: WhatsApp sebagai primary action di semua section

**Periode Lock:**
- Aturan ini berlaku untuk 30 hari pertama (24 Des 2025 - 22 Jan 2026)
- Setelah itu, bisa evaluasi berdasarkan data real user

---

## 9. STATUS AKHIR

**Checklist Kesiapan Publish:**

**Build & Technical:**
- [x] Build success: `npm run build` → SUCCESS
- [x] Output folder: `./out/` generated (100 KB)
- [x] TypeScript: No errors
- [x] Static export: Enabled
- [x] No .env required: Clean
- [x] No API routes: Clean

**Visual & UI:**
- [x] 6 section complete: Hero, Services, Why Us, How to Order, Location, Footer
- [x] Responsive: Desktop, tablet, mobile tested
- [x] CTA prominent: 5 CTA total (3 WhatsApp, 2 Google Maps)
- [x] Color scheme: Green-600 primary, system fonts
- [x] Icons: Lucide React inline SVG

**Content:**
- [x] Heading benefit-driven: "Cetak Dokumen Anda dengan Cepat"
- [x] WhatsApp number: +62 856-5905-5374 (verified)
- [x] Alamat lengkap: Included
- [x] Services: 6 layanan listed
- [x] Benefits: 6 keunggulan listed
- [x] Steps: 4 langkah order listed

**Performance:**
- [x] Page load: <1 detik (static HTML)
- [x] Mobile optimized: Touch-friendly CTA
- [x] No external dependencies: All local
- [x] Image optimization: N/A (no images yet)

**Deployment:**
- [x] Antigravity compatible: Pure static export
- [x] Documentation: ANTIGRAVITY_README.md included
- [x] Folder structure: Clean

**Kesimpulan Singkat:**

Landing page HS Copy Center siap publish di Antigravity dengan status:

✅ **Visual:** Profesional, clean, trust-building  
✅ **Conversion:** 5 CTA strategis (WhatsApp primary)  
✅ **Mobile:** Fully responsive, thumb-friendly  
✅ **Performance:** Static export, load <1 detik  
✅ **Content:** Benefit-driven copy, tone lokal profesional  
✅ **Technical:** No backend, no env, 100% static  

**Siap untuk:**
- Upload ke Antigravity (folder `./out/`)
- Immediate go-live (no additional setup)
- Traffic dari Google Maps + WhatsApp share
- A/B testing future (setelah 30 hari)

**Tidak perlu:**
- Konfigurasi .env
- Database setup
- API integration
- External font loading
- Image CDN

**Next Phase (Setelah 30 Hari):**
- Evaluasi metrics (Google Maps clicks, WhatsApp conversion)
- Tambah 3-5 foto hasil kerja (optional)
- A/B test CTA text (optional)
- Adjust berdasarkan user feedback

---

**Tanggal Laporan:** 24 Desember 2025  
**Status:** Production Ready  
**Platform:** Antigravity Static Export  
**Version:** 1.0

**File ini adalah pegangan resmi customisasi visual landing page HS Copy Center di Antigravity.**
