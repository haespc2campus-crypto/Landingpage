# LAPORAN PANDUAN AI IMAGE GENERATION - ANTIGRAVITY HS COPY CENTER

**Nama Proyek:** Landing Page HS Copy Center  
**Platform:** Antigravity (AI Image Generation)  
**Tujuan:** Generate aset visual REALISTIS untuk landing page  
**Tanggal:** 24 Desember 2025  
**Status:** Pre-Generation

---

## 1. HEADER

**Identitas:**
- Proyek: Landing Page HS Copy Center
- Platform: Antigravity (Next.js Static Export)
- Metode: AI Image Generation

**Alasan Penggunaan AI Image:**
- Kebutuhan visual cepat dan berkualitas
- Toko fisik belum memiliki foto profesional
- Perlu aset visual yang bersih, rapi, dan konsisten
- Menegaskan identitas tanpa biaya fotografi

**Prinsip Utama:**
- **Realistis:** Wajib photo-realistic 8k, bukan ilustrasi/kartun
- **Minimalis:** Fokus pada subjek, background clean
- **Non-Dekoratif:** Setiap gambar fungsi jelas (trust & quality proof)
- **Lokal:** Nuansa Indonesia/tropis, bukan western style

---

## 2. KEPUTUSAN VISUAL (FINAL)

**Jumlah Gambar AI yang Diizinkan:**
- **MAKSIMAL: 2 GAMBAR** (1 Hero + 1 Supporting)

**Alasan Bisnis & Performa:**
- Mencegah landing page terlihat "fake" karena terlalu banyak AI image
- Menjaga light-weight performance (<400 KB total page size)
- Mengarahkan fokus user ke CTA (Call-to-Action) WhatsApp
- Efisiensi loading time di mobile

**Dampak ke Trust & Konversi:**
- **Positif:** Jika gambar terlihat nyata & profesional -> Trust naik
- **Negatif:** Jika gambar terlihat kartun/glitchy -> Trust hancur
- **Target:** "Ini terlihat seperti toko profesional yang rapi"

---

## 3. GAMBAR AI #1 — HERO IMAGE

**Fungsi Psikologis:**
- Visual Anchor: "Ini tempat cetak dokumen profesional"
- Trust Signal: "Mesin modern, tempat bersih"
- Relevance: Langsung connect dengan kebutuhan (fotocopy/print)

**Gaya Visual:**
- Photo-realistic, bright lighting, clean composition
- Depth of field (background sedikit blur)
- Professional workspace vibe

**Wajib Muncul:**
- Mesin fotocopy besar (modern commercial copier)
- Tumpukan kertas rapi
- Suasana dalam ruangan toko yang terang

**Dilarang Muncul:**
- Wajah manusia (menghindari uncanny valley/wajah aneh AI)
- Teks/Tulisan apapun (AI sering gagal generate teks)
- Orang terlalu banyak
- Kabel berantakan
- Efek neon/cyberpunk

**FINAL PROMPT (Copy-Paste ke Antigravity):**
```text
Professional photo of a modern copy center interior, close up shot of a large commercial photocopy machine, clean white paper stacks neatly organized, bright daylight indoor lighting, blurred office background, high quality dslr photography, 8k resolution, sharp focus, realistic texture, minimalist and tidy workspace
```

**NEGATIVE PROMPT (Apa yang dihindari):**
```text
text, watermark, writing, alphabet, letters, blurry, dark, dirty, messy cables, people, faces, human, illustration, painting, cartoon, 3d render, cgi, anime, sketch, drawing, low quality, distortion, artifacts
```

---

## 4. GAMBAR AI #2 — SUPPORTING IMAGE

**Fungsi:**
- Quality Proof: "Hasil cetak rapi & detail"
- Service Highlight: Menunjukkan hasil akhir (skripsi/buku)
- Context: Meja kerja mahasiswa/akademis

**Gaya Visual:**
- Close-up macro shot
- Focus pada tekstur kertas & jilid
- Warna cerah & tajam

**Wajib Muncul:**
- Tumpukan dokumen/buku yang sudah dijilid rapi (hardcover/softcover)
- Meja kayu atau permukaan bersih
- Alat tulis (pena/pensil) sebagai pembanding skala
- Pencahayaan natural

**Dilarang Muncul:**
- Wajah manusia / tangan dengan jari aneh
- Tulisan terbaca pada cover buku (gibberish text)
- Makanan/minuman
- Laptop/gadget (fokus harus ke hasil cetak)

**FINAL PROMPT (Copy-Paste ke Antigravity):**
```text
Close up photography of neatly bound thesis books and printed documents on a clean wooden desk, colorful document covers, sharp paper texture details, natural window lighting from side, shallow depth of field, high resolution product photography, professional binding quality, academic setting, realistic 8k photo
```

**NEGATIVE PROMPT (Apa yang dihindari):**
```text
text, title, words, alphabet, messy, dirty, food, drink, laptop, computer, human, hands, fingers, face, illustration, painting, cartoon, low resolution, blurry, dark shadows, noise, grain
```

---

## 5. ATURAN TEKNIS OUTPUT GAMBAR

**Spesifikasi:**
- **Aspect Ratio:** 16:9 (Landscape) untuk Hero, 1:1 atau 4:3 untuk Supporting
- **Resolusi:** Minimal 1920x1080px (akan di-resize/compress nanti)
- **Format:** WebP (setelah download & convert)

**Visual Guidelines:**
- **Warna:** Natural, white balance neutral (tidak kuning/biru)
- **Pencahayaan:** Soft diffuse light (tidak ada harsh shadow)
- **Realisme:** Wajib Photo-realistic (tidak boleh style art)
- **Kebersihan:** Objek harus terlihat bersih & baru

**Larangan Keras:**
- ❌ Style: Anime, Digital Art, Oil Painting, Sketch
- ❌ Filter: Vintage, Sepia, Black & White
- ❌ Efek: Glitch, Neon, Fantasy

---

## 6. ATURAN PENEMPATAN DI ANTIGRAVITY

**1. Hero Image:**
- **Section:** Hero Section
- **Mode:** Background cover (opacity 20-30%) ATAU Side Image (Desktop)
- **Mobile:** Stacked di atas tekstur (height 200-250px)
- **Effect:** Subtle fade-in saat load

**2. Supporting Image:**
- **Section:** Services Section / Why Us Section
- **Mode:** Container fit / rounded corners
- **Mobile:** Full width dengan padding
- **Effect:** Static (no hover animation berlebihan)

---

## 7. RULES (NON-NEGOTIABLE)

1. **JANGAN Generate Teks:** AI buruk dalam membuat tulisan. Pastikan prompt tidak meminta teks, dan negative prompt block teks.
2. **JANGAN Generate Wajah:** Menghindari risiko wajah aneh yang merusak trust. Fokus pada objek/mesin/kertas.
3. **Maksimal 3x Regenerate:** Jika 3x generate hasil tidak bagus, ganti prompt atau terima hasil terbaik. Jangan buang waktu berlebihan.
4. **Konsistensi Style:** Kedua gambar harus punya lighting & mood yang sama (bright, clean, professional).
5. **No Editing:** Gambar AI harus siap pakai. Jika butuh heavy editing di Photoshop, berarti generate gagal.

---

## 8. CHECKLIST SEBELUM PUBLISH

**Checklist Visual:**
- [ ] Gambar terlihat seperti foto asli (bukan render 3D)
- [ ] Tidak ada artifacts/glitch aneh (kaki meja bengkok, objek melayang, dll)
- [ ] Lighting konsisten antar gambar
- [ ] Tidak ada tulisan "gibberish" yang mencolok

**Checklist Trust:**
- [ ] Gambar merepresentasikan layanan fotocopy
- [ ] Terlihat bersih dan profesional
- [ ] Tidak terlihat "terlalu sempurna" (fake)

**Checklist Performa:**
- [ ] File sudah di-convert ke WebP
- [ ] Ukuran file <150 KB (Hero), <80 KB (Supporting)
- [ ] Total page size aman

---

## 9. STATUS AKHIR

**Kriteria Siap Publish:**
- Landing page memiliki 2 gambar AI High-Quality
- Struktur halaman tetap utuh
- Visual mendukung copywriting (trust & professionalism)
- Tidak ada elemen yang terlihat fake/aneh

**Kesimpulan:**
Penggunaan AI Image Generation di Antigravity untuk HS Copy Center diizinkan dengan **BATASAN KETAT**: Hanya 2 gambar, wajib photo-realistic, tanpa manusia/teks, dan fokus pada mesin/hasil cetak untuk membangun trust profesional tanpa biaya fotografi.

---

**Tanggal Laporan:** 24 Desember 2025  
**Version:** 1.0 (AI Generation Guide)  
**Status:** Ready to Generate
