"use client";

import { Reveal, StaggerParent, StaggerItem } from "./Motion";
import { motion } from "framer-motion";

const socials = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61573677203315&ref=PROFILE_EDIT_xav_ig_profile_page_web",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/lotomo.saigon/",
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
  {
    name: "GrabFood",
    href: "https://applink.grab.com/open?screenType=GRABFOOD&merchantIDs=5-C74ZCVDGJ6D2GJ&sourceID=SMART_LINK&smartLinkID=c76ad273-487e-4482-88b2-11f00e7c9359",
    icon: (
      <span className="font-itim text-[13px] font-bold leading-none -rotate-3">
        grab
      </span>
    ),
  },
];

const contents = [
  { n: "01", label: "Trang chủ", href: "#home", page: "Tr.01" },
  /* Thực đơn in rời, không đánh số trang trong ấn phẩm */
  { n: "02", label: "Thực đơn", href: "#menu", page: "Tờ rời" },
  { n: "03", label: "Không gian", href: "#gallery", page: "Tr.03" },
  { n: "04", label: "Liên hệ", href: "#contact", page: "Tr.04" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-paper overflow-hidden">
      <div className="max-w-6xl 2xl:max-w-[1400px] mx-auto px-6 py-14">
        {/* colophon marginalia */}
        <div className="flex items-center justify-between border-b border-paper/20 pb-2 font-mono text-[10px] uppercase tracking-widest text-paper/40">
          <span>Colophon</span>
          <span className="hidden sm:inline">Ấn phẩm số 00</span>
          <span>Thủ Đức · 2026</span>
        </div>

        <StaggerParent className="grid md:grid-cols-3 gap-12 mt-10">
          {/* masthead */}
          <StaggerItem>
            <h3 className="font-baloo font-extrabold text-3xl tracking-wide -rotate-2 inline-block">
              Lơ Tơ Mơ
            </h3>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-orange-accent mt-2">
              Tạp chí Matcha đường phố
            </p>
            <p className="text-paper/55 text-sm leading-relaxed max-w-xs mt-4">
              Matcha Uji nguyên chất, pha kiểu đường phố. Đậm vị, mát lạnh, mang
              đi khắp mọi nẻo.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-9 h-9 border-2 border-paper/30 flex items-center justify-center text-paper/60 hover:bg-orange-accent hover:text-ink hover:border-orange-accent transition-colors duration-200"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </StaggerItem>

          {/* contents / mục lục */}
          <StaggerItem>
            <h4 className="font-mono uppercase text-[11px] tracking-widest text-paper/40 mb-4">
              Mục lục
            </h4>
            <ul className="space-y-2.5">
              {contents.map((c) => (
                <li key={c.href}>
                  <a
                    href={c.href}
                    className="group flex items-baseline gap-2 text-[15px] text-paper/70 hover:text-paper transition-colors"
                  >
                    <span className="font-mono text-orange-accent">{c.n}</span>
                    <span>{c.label}</span>
                    <span className="flex-1 border-b border-dotted border-paper/25 group-hover:border-paper/50 mb-1" />
                    <span className="font-mono text-[11px] text-paper/35">
                      {c.page}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* subscribe */}
          <StaggerItem>
            <h4 className="font-mono uppercase text-[11px] tracking-widest text-paper/40 mb-4">
              Đặt số mới
            </h4>
            <p className="text-paper/55 text-sm mb-4">
              Để lại email để nhận số mới, ưu đãi và sự kiện của Lơ Tơ Mơ.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email của bạn"
                className="flex-1 min-w-0 px-4 py-2.5 bg-transparent text-sm text-paper placeholder:text-paper/35 border-2 border-paper/30 focus:outline-none focus:border-orange-accent transition-colors"
              />
              <motion.button className="px-5 py-2.5 bg-orange-accent text-ink font-mono uppercase text-sm border-2 border-ink hover:opacity-90 transition-opacity">
                Gửi
              </motion.button>
            </div>
          </StaggerItem>
        </StaggerParent>

        {/* bottom bar */}
        <Reveal>
          <div className="border-t-2 border-paper/20 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-widest text-paper/40">
            <p>&copy; 2026 Lơ Tơ Mơ · Tất cả quyền được bảo lưu</p>
            <p className="text-paper/30">In thủ công tại Thủ Đức · Số 00</p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
