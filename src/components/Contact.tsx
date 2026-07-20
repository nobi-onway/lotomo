"use client";

import { Reveal, fadeLeft, fadeRight } from "./Motion";
import { motion } from "framer-motion";
import { DoodlePin, ZigzagLine } from "./icons/Doodle";

const socials = [
  {
    name: "Facebook",
    href: "#",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "#",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "#",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.46v-7.15a8.16 8.16 0 005.58 2.17v-3.44a4.85 4.85 0 01-1.99-4.55h1.99z" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-paper overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <Reveal className="text-center mb-16">
          <p className="font-mono uppercase tracking-widest text-orange-accent text-sm mb-3">
            Liên Hệ
          </p>
          <h2 className="font-baloo font-extrabold text-4xl md:text-5xl text-ink">
            Ghé Thăm Lơ Tơ Mơ
          </h2>
          <div className="w-12 h-1 bg-matcha mx-auto mt-6" />
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Info */}
          <Reveal variants={fadeLeft}>
            <div className="space-y-8">
              <div>
                <h3 className="font-baloo font-bold text-xl text-ink mb-3">
                  Địa Chỉ
                </h3>
                <ZigzagLine className="text-matcha w-16 mb-3" />
                <p className="text-ink/60 text-lg leading-relaxed">
                  123 Đường ABC, Quận 1
                  <br />
                  TP. Hồ Chí Minh, Việt Nam
                </p>
              </div>

              <div>
                <h3 className="font-baloo font-bold text-xl text-ink mb-3">
                  Giờ Mở Cửa
                </h3>
                <ZigzagLine className="text-matcha w-16 mb-3" />
                <div className="space-y-2 font-mono text-ink/60 text-base">
                  <div className="flex justify-between max-w-xs">
                    <span>Thứ 2 - Thứ 6</span>
                    <span className="text-orange-accent">7:30 - 22:00</span>
                  </div>
                  <div className="flex justify-between max-w-xs">
                    <span>Thứ 7 - Chủ Nhật</span>
                    <span className="text-orange-accent">8:00 - 23:00</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-baloo font-bold text-xl text-ink mb-3">
                  Liên Hệ
                </h3>
                <ZigzagLine className="text-matcha w-16 mb-3" />
                <div className="space-y-2 font-mono text-ink/60 text-base">
                  <p>Điện thoại: 0123 456 789</p>
                  <p>Email: hello@lotomo.vn</p>
                </div>
              </div>

              {/* Social links with real icons */}
              <div className="flex gap-4 pt-4">
                {socials.map((social, i) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="w-11 h-11 rounded-full border-2 border-ink flex items-center justify-center text-ink hover:bg-orange-accent transition-colors duration-300"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Map */}
          <Reveal variants={fadeRight}>
            <div className="bg-matcha border-2 border-ink sticker-shadow relative overflow-hidden">
              <div className="absolute inset-3 border border-dashed border-paper/40" />
              <div className="w-full h-full min-h-[400px] flex items-center justify-center">
                <div className="text-center">
                  <DoodlePin className="mx-auto text-paper/70 mb-3" size={40} />
                  <p className="font-mono text-paper/60 text-sm uppercase tracking-wide">
                    Bản đồ sẽ hiển thị tại đây
                  </p>
                  <p className="font-mono text-paper/40 text-xs mt-1">
                    Google Maps Embed
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
