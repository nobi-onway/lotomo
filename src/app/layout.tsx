import type { Metadata } from "next";
import { Itim, Baloo_2, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const itim = Itim({
  weight: "400",
  variable: "--font-itim",
  subsets: ["latin", "vietnamese"],
});

const baloo2 = Baloo_2({
  weight: ["600", "700", "800"],
  variable: "--font-baloo",
  subsets: ["latin", "vietnamese"],
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  subsets: ["latin", "vietnamese"],
});

export const metadata: Metadata = {
  title: "Lơ Tơ Mơ | Trà Matcha Thủ Công",
  description:
    "Lơ Tơ Mơ - Thưởng thức matcha thủ công Nhật Bản chính hãng. Không gian yên bình, hương vị tinh tế.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${itim.variable} ${baloo2.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-itim">
        <div className="grain-overlay" />
        {children}
      </body>
    </html>
  );
}
