import type { Metadata } from "next";
import { Itim } from "next/font/google";
import "./globals.css";

const itim = Itim({
  weight: "400",
  variable: "--font-itim",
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
    <html lang="vi" className={`${itim.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-itim">{children}</body>
    </html>
  );
}
