import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "HS Copy Center | Fotocopy & Print Cepat, Rapi, Berkualitas",
    description: "Layanan fotocopy dan print berkualitas tinggi. Order via WhatsApp untuk kemudahan Anda.",
    keywords: "fotocopy, print, jilid, laminating, banyumas",
    openGraph: {
        title: "HS Copy Center | Fotocopy & Print Cepat",
        description: "Layanan fotocopy dan print berkualitas tinggi. Cepat, rapi, berkualitas.",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="id">
            <body className="bg-white text-gray-900 antialiased">
                {children}
            </body>
        </html>
    );
}
