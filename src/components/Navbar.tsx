"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { sections } from "@/data/nav";
import Logo from "./Logo";

/* Chỉ dùng từ md trở lên — mobile điều hướng bằng thanh tab dưới (BottomTabs) */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let raf = 0;
    const handleScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setScrolled(window.scrollY > 50);
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <motion.nav
      aria-label="Mục lục"
      className={`fixed top-0 left-0 right-0 z-50 hidden transition-all duration-300 md:block ${
        scrolled ? "bg-paper border-b-2 border-ink py-3" : "bg-transparent py-6"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* đầu trang đã có logo lớn nên logo nhỏ chỉ hiện khi cuộn xuống */}
        <motion.a
          href="#home"
          tabIndex={scrolled ? undefined : -1}
          aria-hidden={!scrolled}
          className={`-rotate-2 text-logo transition-opacity duration-300 ${
            scrolled ? "" : "pointer-events-none opacity-0"
          }`}
          whileHover={{ scale: 1.05, rotate: 0 }}
        >
          <Logo className="w-28" />
        </motion.a>

        <ul className="flex items-center gap-8">
          {sections.map((s, i) => (
            <motion.li
              key={s.id}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
            >
              <a
                href={s.href}
                className="font-mono uppercase text-sm tracking-wider text-ink transition-colors duration-300 hover:text-orange-accent"
              >
                {s.label}
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.nav>
  );
}
