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
  title: "Lơ Tơ Mơ | Matcha, houjicha, trà sữa ở Thủ Đức",
  description:
    "Menu và giá của quán Lơ Tơ Mơ: matcha, houjicha, trà sữa, trà trái cây, cà phê. 30 đường số 16, Thủ Đức, mở cửa 10:00 – 21:00.",
  icons: {
    icon: "/favicon.png",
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
