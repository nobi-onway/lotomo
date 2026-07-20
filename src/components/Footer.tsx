"use client";

import { Reveal, StaggerParent, StaggerItem } from "./Motion";
import { motion } from "framer-motion";

const socials = [
  {
    name: "Facebook",
    href: "#",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "#",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "#",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.46v-7.15a8.16 8.16 0 005.58 2.17v-3.44a4.85 4.85 0 01-1.99-4.55h1.99z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-green-deeper text-paper py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <StaggerParent className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <StaggerItem>
            <h3 className="font-baloo font-extrabold text-3xl tracking-wide mb-4 -rotate-2 inline-block">
              Lơ Tơ Mơ
            </h3>
            <p className="text-paper/60 text-base leading-relaxed max-w-xs mb-6">
              Nghệ thuật matcha thủ công Nhật Bản. Mỗi tách trà là một hành
              trình cảm xúc.
            </p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="w-9 h-9 rounded-full border-2 border-paper/30 flex items-center justify-center text-paper/60 hover:bg-orange-accent hover:text-ink hover:border-orange-accent transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </StaggerItem>

          {/* Quick links */}
          <StaggerItem>
            <h4 className="font-mono uppercase text-sm tracking-wide mb-4 text-orange-accent">
              Liên Kết
            </h4>
            <ul className="space-y-2">
              {[
                { href: "#home", label: "Trang Chủ" },
                { href: "#about", label: "Câu Chuyện" },
                { href: "#menu", label: "Thực Đơn" },
                { href: "#gallery", label: "Không Gian" },
                { href: "#contact", label: "Liên Hệ" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-paper/60 hover:text-orange-accent transition-colors text-base"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Newsletter */}
          <StaggerItem>
            <h4 className="font-mono uppercase text-sm tracking-wide mb-4 text-orange-accent">
              Nhận Ưu Đãi
            </h4>
            <p className="text-paper/60 text-base mb-4">
              Đăng ký để nhận thông tin ưu đãi và sự kiện mới nhất
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email của bạn"
                className="flex-1 px-4 py-2.5 bg-transparent text-base text-paper placeholder:text-paper/40 border-2 border-paper/30 focus:outline-none focus:border-orange-accent transition-colors"
              />
              <motion.button
                className="px-5 py-2.5 bg-orange-accent text-ink font-mono uppercase text-sm border-2 border-ink sticker-shadow-sm hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-150"
              >
                Gửi
              </motion.button>
            </div>
          </StaggerItem>
        </StaggerParent>

        {/* Bottom bar */}
        <Reveal>
          <div className="border-t-2 border-paper/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-mono text-paper/40 text-xs">
              &copy; 2026 Lơ Tơ Mơ. Tất cả quyền được bảo lưu.
            </p>
            <p className="font-mono text-paper/30 text-xs">
              Thiết kế với tình yêu và matcha
            </p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
