import Image from "next/image";
import { MapPin, MessageCircle, Clock, CheckCircle, FileText, Printer, Copy, RotateCcw, Zap, ShieldCheck } from "lucide-react";

const WHATSAPP_NUMBER = "628565905374";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;
const MAPS_LINK = "https://www.google.com/maps/dir//Gg.+2+No.7,+Tegalmulya,+Ledug,+Kec.+Kembaran,+Kabupaten+Banyumas,+Jawa+Tengah+53182";
const LOCATION_ADDRESS = "Gg. 2 No.7, Tegalmulya, Ledug, Kec. Kembaran, Kab. Banyumas, Jawa Tengah 53182";

export default function Home() {
    return (
        <main className="w-full overflow-hidden">
            {/* Brand Header - White bg for logo blend */}
            <header className="bg-white/90 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 py-3 px-4">
                <div className="max-w-4xl mx-auto flex justify-center items-center gap-2">
                    <div className="relative w-8 h-8">
                        <Image
                            src="/logo/logo-icon.png"
                            alt="Logo HS"
                            fill
                            className="object-contain"
                        />
                    </div>
                    <p className="text-lg font-bold text-gray-900 tracking-tight">HS Copy Center</p>
                </div>
            </header>

            {/* Hero Section - Premium Glassmorphism Card Style */}
            <section className="relative min-h-[600px] flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gray-50">

                {/* 1. Full Background Image with Blur & Dark Overlay */}
                <div className="absolute inset-0 z-0 select-none pointer-events-none">
                    <Image
                        src="/hs-copy-center-hero.webp"
                        alt="Background Ambience"
                        fill
                        className="object-cover blur-[3px] scale-105 opacity-60"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-gray-50/50 to-transparent" />
                </div>

                {/* 2. Floating Content Card - More Transparent / Glassy */}
                <div className="relative z-10 bg-white/60 backdrop-blur-md rounded-3xl shadow-2xl ring-1 ring-white/50 p-8 sm:p-12 max-w-4xl w-full text-center transform hover:scale-[1.01] transition-transform duration-500">
                    <div className="mb-8">
                        {/* H1: Brand Name (Dominant) */}
                        <h1 className="text-5xl sm:text-7xl font-black text-gray-900 mb-2 tracking-tighter drop-shadow-sm">
                            HS COPY CENTER
                        </h1>

                        {/* Subtitle: Service Role */}
                        <p className="text-2xl sm:text-3xl text-green-600 font-bold mb-4">
                            Fotocopy & Print Mahasiswa UMP
                        </p>

                        {/* Description */}
                        <p className="text-lg text-gray-700 font-medium max-w-xl mx-auto">
                            Cepat, Rapi, Berkualitas. Kirim file via WhatsApp, tinggal ambil.
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <a
                            href={WHATSAPP_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary w-full sm:w-auto px-8 py-4 text-lg font-bold shadow-green-200/50 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
                        >
                            <MessageCircle size={22} />
                            <span>Pesan via WhatsApp</span>
                        </a>
                        <a
                            href={MAPS_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary w-full sm:w-auto px-8 py-4 text-lg font-bold bg-white border-2 border-gray-100 hover:border-gray-300 hover:bg-gray-50 text-gray-700 shadow-sm flex items-center justify-center gap-2"
                        >
                            <MapPin size={22} />
                            <span>Lihat Lokasi</span>
                        </a>
                    </div>
                </div>
            </section>

            {/* Services Section - ITERASI 2,3: Spacing & copy lebih kuat */}
            <section id="services" className="py-12 sm:py-16 bg-white px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                            Layanan Kami
                        </h2>
                        <p className="text-gray-600">
                            Solusi lengkap untuk kebutuhan cetak Anda
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        <ServiceCard
                            icon={<Copy size={32} />}
                            title="Fotocopy Hitam Putih"
                            description="Cepat & rapi, hasil jernih, pas untuk tugas dan dokumen penting"
                        />
                        <ServiceCard
                            icon={<Printer size={32} />}
                            title="Print Hitam Putih & Warna"
                            description="Print dari laptop Anda dengan kualitas terbaik dan harga bersaing"
                        />
                        <ServiceCard
                            icon={<MessageCircle size={32} />}
                            title="Print via WhatsApp"
                            description="Kirim file via WA, kami print. Praktis tanpa repot datang ke toko"
                        />
                        <ServiceCard
                            icon={<RotateCcw size={32} />}
                            title="Jilid Laporan & Skripsi"
                            description="Penjilidan profesional dengan pilihan sampul dan gaya sesuai kebutuhan"
                        />
                        <ServiceCard
                            icon={<FileText size={32} />}
                            title="Scan & Laminating"
                            description="Digitalisasi dokumen & lindungi kertas penting dengan laminating berkualitas"
                        />
                        <ServiceCard
                            icon={<Zap size={32} />}
                            title="Proses Super Cepat"
                            description="Ambil dalam hitungan menit, tanpa menunggu lama atau antri berbelit"
                        />
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section - No Images, Text Only */}
            <section id="why-us" className="py-12 sm:py-16 bg-gray-50 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                            Hasil Nyata, Kualitas Terjaga
                        </h2>
                        <p className="text-gray-600">
                            Kami memprioritaskan kepuasan Anda di setiap lembar cetakan
                        </p>
                    </div>

                    <div className="space-y-4">
                        <BenefitItem
                            icon={<Zap size={20} />}
                            title="Cepat & Tidak Ribet"
                            description="Order via WA, konfirmasi instan, ambil dalam hitungan menit. Tanpa perlu datang dulu"
                        />
                        <BenefitItem
                            icon={<CheckCircle size={20} />}
                            title="Hasil Jelas & Profesional"
                            description="Mesin terjaga dengan baik, hasil cetak jernih, lurus, dan merata di semua halaman"
                        />
                        <BenefitItem
                            icon={<ShieldCheck size={20} />}
                            title="Perawatan Rutin, Kualitas Terjamin"
                            description="Kami maintenance mesin secara berkala agar hasil cetak selalu optimal untuk setiap pesanan"
                        />
                        <BenefitItem
                            icon={<MessageCircle size={20} />}
                            title="Komunikasi Mudah via WhatsApp"
                            description="Chat langsung, tanya-tanya bebas, tidak perlu datang duluan. Semua bisa lewat WA"
                        />
                        <BenefitItem
                            icon={<MapPin size={20} />}
                            title="Lokasi Strategis & Mudah Dijangkau"
                            description="Terletak di pusat Kembaran, mudah dari berbagai arah, parkir aman"
                        />
                        <BenefitItem
                            icon={<Clock size={20} />}
                            title="Harga Jelas & Bersaing"
                            description="Tanpa biaya tersembunyi, harga kompetitif, banyak diskon untuk pesanan rutin"
                        />
                    </div>
                </div>
            </section>

            {/* How to Order Section */}
            <section id="how-to-order" className="py-12 sm:py-16 bg-white px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                            Cara Pesan (Tanpa Antri)
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
                        {/* Connecting Line (Desktop) - Adjusted top */}
                        <div className="hidden md:block absolute top-10 left-1/6 right-1/6 h-0.5 bg-green-100 -z-10" />

                        <StepItem
                            number={1}
                            title="Chat WhatsApp"
                            description="Kirim file & detail cetak ke nomor WA kami."
                        />
                        <StepItem
                            number={2}
                            title="Tunggu Konfirmasi"
                            description="Kami hitung biaya & estimasi waktu selesai."
                        />
                        <StepItem
                            number={3}
                            title="Ambil Pesanan"
                            description="Datang saat sudah jadi, bayar, dan bawa pulang."
                        />
                    </div>

                    <div className="mt-10 text-center">
                        <a
                            href={WHATSAPP_LINK}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary w-full sm:w-auto px-8 py-3 text-lg font-semibold"
                        >
                            <MessageCircle size={22} />
                            <span>Mulai Chat Sekarang</span>
                        </a>
                    </div>
                </div>
            </section>

            {/* Location Section - Redesigned */}
            <section id="location" className="py-12 sm:py-16 bg-gradient-to-br from-green-50 to-white px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                            Kunjungi Toko Kami
                        </h2>
                        <p className="text-gray-600">
                            Kami siap melayani Anda setiap hari
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Alamat Card */}
                        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
                            <div className="flex items-start gap-4 mb-6">
                                <div className="bg-green-100 p-3 rounded-xl">
                                    <MapPin size={28} className="text-green-600" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900 mb-2">Alamat Toko</h3>
                                    <p className="text-gray-600 leading-relaxed text-sm">
                                        {LOCATION_ADDRESS}
                                    </p>
                                </div>
                            </div>
                            <a
                                href={MAPS_LINK}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary w-full py-3.5 flex items-center justify-center gap-2"
                            >
                                <MapPin size={20} />
                                <span>Buka di Google Maps</span>
                            </a>
                        </div>

                        {/* Jam Operasional Card */}
                        <div className="bg-gradient-to-br from-green-500 to-green-600 p-8 rounded-2xl shadow-lg text-white">
                            <div className="flex items-start gap-4 mb-6">
                                <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                                    <Clock size={28} className="text-white" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold mb-2">Jam Operasional</h3>
                                    <p className="text-green-50 text-sm">Buka Setiap Hari</p>
                                </div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                                <p className="text-white/90 text-sm mb-3">
                                    Untuk informasi jam buka terkini dan layanan khusus:
                                </p>
                                <a
                                    href={WHATSAPP_LINK}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-white text-green-600 hover:bg-green-50 px-6 py-3 rounded-lg font-bold text-sm inline-flex items-center gap-2 transition-colors w-full justify-center"
                                >
                                    <MessageCircle size={18} />
                                    <span>Hubungi via WhatsApp</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-10 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="flex justify-center mb-6">
                        <div className="relative w-40 h-20">
                            <Image
                                src="/logo/logo-primary.png"
                                alt="Logo HS Copy Center"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>
                    <p className="text-gray-400 text-sm mb-6 font-medium">
                        Cepat, Rapi, Berkualitas.
                    </p>
                    <div className="border-t border-gray-700 pt-6">
                        <p className="text-gray-400 text-sm mb-2">
                            Hubungi: <a href={WHATSAPP_LINK} className="text-green-400 hover:underline">WhatsApp</a> |
                            <a href={MAPS_LINK} className="text-green-400 hover:underline ml-1">Google Maps</a>
                        </p>
                        <p className="text-gray-500 text-xs">
                            © 2025 HS Copy Center. Melayani dengan sepenuh hati.
                        </p>
                    </div>
                </div>
            </footer>
        </main>
    );
}

function ServiceCard({
    icon,
    title,
    description,
}: {
    icon: React.ReactNode;
    title: string;
    description: string;
}) {
    return (
        <div className="bg-white border border-gray-200 rounded-lg p-7 hover:border-green-500 transition-colors duration-200">
            <div className="text-green-500 mb-4">
                {icon}
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
                {title}
            </h3>
            <p className="text-gray-600 leading-relaxed">
                {description}
            </p>
        </div>
    );
}

function BenefitItem({
    icon,
    title,
    description,
}: {
    icon: React.ReactNode;
    title: string;
    description: string;
}) {
    return (
        <div className="flex gap-4 items-start bg-white p-6 rounded-lg border border-gray-200 hover:border-green-500 transition-colors duration-200">
            <div className="text-green-500 flex-shrink-0 mt-1">
                {icon}
            </div>
            <div className="flex-1">
                <h3 className="text-base font-bold text-gray-900 mb-1">
                    {title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                    {description}
                </p>
            </div>
        </div>
    );
}

function StepItem({
    number,
    title,
    description,
}: {
    number: number;
    title: string;
    description: string;
}) {
    return (
        <div className="flex gap-6 items-start">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-lg shadow-lg">
                {number}
            </div>
            <div className="flex-1 pt-1">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                    {description}
                </p>
            </div>
        </div>
    );
}
