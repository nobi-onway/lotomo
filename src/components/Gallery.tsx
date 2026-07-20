"use client";

import { Reveal } from "./Motion";
import { motion } from "framer-motion";
import { DoodleCamera, ZigzagLine } from "./icons/Doodle";

const panelStyles = [
  { bg: "bg-matcha", text: "text-paper" },
  { bg: "bg-paper", text: "text-ink" },
  { bg: "bg-green-deeper", text: "text-paper" },
];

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
    <section id="gallery" className="py-24 md:py-32 bg-paper overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <Reveal className="text-center mb-16">
          <p className="font-mono uppercase tracking-widest text-orange-accent text-sm mb-3">
            Không Gian
          </p>
          <h2 className="font-baloo font-extrabold text-4xl md:text-5xl text-ink">
            Khoảnh Khắc Tại Lơ Tơ Mơ
          </h2>
          <ZigzagLine className="text-matcha w-28 mx-auto mt-6" />
        </Reveal>

        {/* Masonry grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {galleryItems.map((item, i) => {
            const style = panelStyles[i % panelStyles.length];
            return (
              <Reveal
                key={i}
                variants={{
                  hidden: { opacity: 0, scale: 0.9, rotate: i % 2 === 0 ? -2 : 2 },
                  visible: { opacity: 1, scale: 1, rotate: i % 2 === 0 ? -1 : 1 },
                }}
                delay={i * 0.08}
                className="break-inside-avoid"
              >
                <motion.div
                  className={`group relative ${item.aspect} ${style.bg} border-2 border-ink sticker-shadow overflow-hidden cursor-pointer`}
                  whileHover={{ rotate: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/70 transition-all duration-300 flex items-end p-6">
                    <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <h3 className="font-baloo font-bold text-paper text-xl">
                        {item.title}
                      </h3>
                      <p className="font-mono text-orange-accent text-sm mt-1">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <DoodleCamera
                        className={`mx-auto ${style.text} opacity-40`}
                        size={36}
                      />
                      <p
                        className={`font-mono text-xs mt-2 uppercase tracking-wide ${style.text} opacity-40`}
                      >
                        {item.title}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
