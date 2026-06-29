import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Andes BI | Ingeniería de Datos y Business Intelligence",
  description: "Transformamos los datos crudos de tu empresa en decisiones estratégicas. Tableros automáticos, analítica predictiva e infraestructura cloud escalable.",
  
  // Esto configura la vista previa para redes sociales y WhatsApp
  openGraph: {
    title: "Andes BI | Ingeniería de Datos y Business Intelligence",
    description: "Transformamos los datos crudos de tu empresa en decisiones estratégicas.",
    url: "https://andes-bi.vercel.app/", // <-- Acá vas a poner el link que te dé Vercel
    siteName: "Andes BI",
    images: [
      {
        url: "/icon.png", // Usa tu mismo logo para la miniatura
        width: 800,
        height: 600,
        alt: "Andes BI Logo",
      },
    ],
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
