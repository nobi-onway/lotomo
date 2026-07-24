"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Reveal, fadeLeft, fadeRight } from "./Motion";
import { contactInfo } from "@/data/contact";
import { isOpen } from "@/data/hero";

const socials = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61573677203315&ref=PROFILE_EDIT_xav_ig_profile_page_web",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/lotomo.saigon/",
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
  {
    name: "GrabFood",
    href: "https://applink.grab.com/open?screenType=GRABFOOD&merchantIDs=5-C74ZCVDGJ6D2GJ&sourceID=SMART_LINK&smartLinkID=c76ad273-487e-4482-88b2-11f00e7c9359",
    icon: (
      <span className="font-itim text-[15px] font-bold leading-none -rotate-3">
        grab
      </span>
    ),
  },
];

export default function Contact() {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const open = isOpen(now);

  return (
    <section id="contact" className="py-20 md:py-28 bg-paper overflow-hidden">
      <div className="max-w-6xl 2xl:max-w-[1400px] mx-auto px-6">
        {/* ── FOLIO HEADER ─────────────────────────────────── */}
        <Reveal>
          <div className="flex items-center justify-between border-b-2 border-ink pb-2 font-mono text-[10px] md:text-[11px] uppercase tracking-widest text-ink/50">
            <span>Trang 16 · Liên hệ</span>
            <span className="hidden sm:inline">Lơ Tơ Mơ · Số 00</span>
            <span>Ghé thăm</span>
          </div>
          <div className="h-[3px] bg-ink mt-[3px]" />
        </Reveal>

        {/* ── HEAD ─────────────────────────────────────────── */}
        <Reveal className="mt-8 text-center">
          <p className="font-mono uppercase tracking-[0.25em] text-orange-accent text-xs mb-3">
            Liên hệ
          </p>
          <h2 className="font-baloo font-extrabold text-4xl md:text-6xl text-ink leading-[0.98]">
            Ghé thăm Lơ Tơ Mơ
          </h2>
          <p className="font-itim italic text-lg text-ink/60 mt-3">
            Một góc phố ở Thủ Đức, mở cửa mỗi chiều tối.
          </p>
        </Reveal>

        {/* ── BODY ─────────────────────────────────────────── */}
        <div className="mt-10 grid md:grid-cols-2 gap-10 md:gap-0">
          {/* left — directory */}
          <Reveal variants={fadeLeft} className="md:pr-10">
            <dl className="border-t-2 border-ink">
              {contactInfo.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-4 py-3 border-b border-ink/10"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-widest text-ink/45 shrink-0">
                    {item.label}
                  </dt>
                  <dd className="text-[15px] text-ink/80 text-right flex items-center gap-2 flex-wrap justify-end">
                    <span>{item.value}</span>
                    {item.live && (
                      <span
                        suppressHydrationWarning
                        className={`inline-block px-2 py-0.5 leading-none font-mono text-[9px] uppercase tracking-wide ${
                          open ? "bg-matcha text-paper" : "bg-orange-accent text-ink"
                        }`}
                      >
                        {open ? "Đang mở" : "Đã đóng"}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            {/* socials */}
            <div className="mt-8">
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink/45 mb-3">
                Theo dõi
              </p>
              <div className="flex gap-3">
                {socials.map((social, i) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="w-11 h-11 border-2 border-ink flex items-center justify-center text-ink sticker-shadow-sm hover:bg-orange-accent hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-150"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* right — map */}
          <Reveal
            variants={fadeRight}
            className="md:pl-10 md:border-l md:border-ink/15"
          >
            <figure>
              <div className="relative aspect-[4/3] border-2 border-ink overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.3837976125797!2d106.76104400000001!3d10.858385499999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317527004fba8787%3A0x8230d23dcc9b2a2c!2zTMahIFTGoSBNxqE!5e0!3m2!1svi!2s!4v1784909376305!5m2!1svi!2s"
                  title="Bản đồ Lơ Tơ Mơ"
                  className="absolute inset-0 h-full w-full"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />

                {/* location stamp */}
                <div className="absolute -top-3 -right-3 z-10 bg-paper text-ink border-2 border-ink sticker-shadow-sm px-2.5 py-1 rotate-6">
                  <span className="font-mono text-sm">Thủ Đức</span>
                </div>
              </div>
              <figcaption className="font-mono text-[10px] leading-snug text-ink/50 mt-2 border-t border-ink/10 pt-1.5">
                Bản đồ: Google Maps · vị trí quán tại Thủ Đức.
              </figcaption>
            </figure>

            <a
              href="https://www.google.com/maps/dir/?api=1&destination=10.8583855,106.761044"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 bg-ink text-paper px-6 py-2.5 font-mono uppercase text-xs tracking-widest hover:bg-matcha transition-colors duration-200"
            >
              Chỉ đường <span aria-hidden>→</span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
