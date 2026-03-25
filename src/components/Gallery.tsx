"use client";

import { Reveal, scaleUp } from "./Motion";
import { motion } from "framer-motion";

const galleryItems = [
  {
    title: "Nghệ thuật pha chế",
    subtitle: "Thủ công tỉ mỉ",
    aspect: "aspect-[3/4]",
  },
  {
    title: "Không gian toà nhà",
    subtitle: "Yên bình và thư giãn",
    aspect: "aspect-square",
  },
  {
    title: "Nguyên liệu tươi",
    subtitle: "Nhập khẩu từ Nhật Bản",
    aspect: "aspect-[4/5]",
  },
  {
    title: "Matcha Latte Art",
    subtitle: "Từng chi tiết đều là nghệ thuật",
    aspect: "aspect-[3/4]",
  },
  {
    title: "Workshop & Sự Kiện",
    subtitle: "Trải nghiệm văn hoá trà đạo",
    aspect: "aspect-square",
  },
  {
    title: "Góc nhỏ bình yên",
    subtitle: "Nơi thời gian chậm lại",
    aspect: "aspect-[4/5]",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-32 bg-warm-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <Reveal className="text-center mb-16">
          <p className="text-green-primary text-lg tracking-wide mb-3">
            Không Gian
          </p>
          <h2 className="text-4xl md:text-5xl text-green-deeper">
            Khoảnh Khắc Tại Lơ Tơ Mơ
          </h2>
          <div className="w-12 h-px bg-green-primary mx-auto mt-6" />
        </Reveal>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {galleryItems.map((item, i) => (
            <Reveal
              key={i}
              variants={scaleUp}
              delay={i * 0.08}
              className="break-inside-avoid"
            >
              <motion.div
                className={`group relative ${item.aspect} bg-gradient-to-br from-green-primary/10 via-green-light/15 to-cream rounded-2xl overflow-hidden cursor-pointer`}
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.35 }}
              >
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-green-deeper/0 group-hover:bg-green-deeper/60 transition-all duration-500 flex items-end p-6">
                  <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <h3 className="text-white text-xl">{item.title}</h3>
                    <p className="text-green-accent text-base mt-1">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                {/* Placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <svg
                      width="40"
                      height="40"
                      viewBox="0 0 40 40"
                      fill="none"
                      className="mx-auto text-green-primary/20"
                    >
                      <rect
                        x="4"
                        y="8"
                        width="32"
                        height="24"
                        rx="4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <circle cx="14" cy="18" r="3" fill="currentColor" />
                      <path
                        d="M4 28L14 20L22 26L28 22L36 28"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <p className="text-green-primary/30 text-sm mt-2">
                      {item.title}
                    </p>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
