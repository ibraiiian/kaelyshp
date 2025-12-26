import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "kaelyshp - Kurator Skincare Viral & Body Care Premium | Original & BPOM",
  description: "Temukan koleksi kurasi terbaik skincare viral (PHERINI, Lavojoy, Grace & Glow) dan body care premium di kaelyshp. Jaminan 100% Original, BPOM, dan aman.",
  keywords: "skincare viral, body care, pemutih ketiak permanen, Lavojoy tone up, PHERINI cream, kaelyshp, toko online original BPOM",
  icons: {
    icon: "/Favicon.png",
    apple: "/Favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        {/* Font Awesome CDN */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
        />
      </head>
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
