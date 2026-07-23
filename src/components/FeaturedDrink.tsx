"use client";

import { Reveal, fadeLeft, fadeRight } from "./Motion";
import { motion } from "framer-motion";
import { DoodleCup } from "./icons/Doodle";

const highlights = [
  "Matcha nguyên chất nhập từ Uji, Kyoto",
  "Trân châu đường đen tự nấu mỗi ngày",
  "Sữa tươi nguyên kem, không dùng bột kem",
];

export default function FeaturedDrink() {
  return (
    <section
      id="featured-drink"
      className="py-20 md:py-28 bg-matcha overflow-hidden relative"
    >
      {/* Halftone dot texture */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(var(--paper) 1px, transparent 1px)`,
          backgroundSize: "16px 16px",
        }}
      />

      <div className="max-w-6xl 2xl:max-w-[1400px] mx-auto px-6 relative z-10">
        {/* "advertisement" label */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <span className="h-px w-10 bg-paper/30" />
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper/50">
            Quảng cáo
          </span>
          <span className="h-px w-10 bg-paper/30" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* product image */}
          <Reveal variants={fadeLeft}>
            <div className="relative flex items-center justify-center">
              <motion.div
                className="w-72 h-80 md:w-80 md:h-96 bg-paper border-2 border-ink sticker-shadow flex items-center justify-center relative"
                initial={{ rotate: 3 }}
                whileInView={{ rotate: -2 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <div className="absolute inset-3 border border-dashed border-ink/20" />
                <div
                  className="absolute inset-0 opacity-[0.07]"
                  style={{
                    backgroundImage:
                      "radial-gradient(var(--ink) 1px, transparent 1px)",
                    backgroundSize: "6px 6px",
                  }}
                />
                <div className="relative text-center px-6">
                  <DoodleCup className="text-matcha mx-auto mb-3" size={72} />
                  <p className="font-mono text-ink/40 text-xs uppercase tracking-wide">
                    Ảnh sản phẩm thật
                    <br />
                    sẽ đặt ở đây
                  </p>
                </div>
              </motion.div>

              {/* price seal */}
              <motion.div
                className="absolute -top-4 -right-2 md:top-2 md:right-2 w-20 h-20 bg-orange-accent text-ink border-2 border-ink sticker-shadow-sm rounded-full flex items-center justify-center rotate-6"
                initial={{ scale: 0, rotate: 24 }}
                whileInView={{ scale: 1, rotate: 6 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              >
                <span className="font-baloo font-extrabold text-2xl">59k</span>
              </motion.div>
            </div>
          </Reveal>

          {/* ad copy */}
          <Reveal variants={fadeRight}>
            <div className="space-y-6">
              <div className="inline-block bg-orange-accent text-ink font-mono uppercase text-xs tracking-wide px-4 py-1.5 border-2 border-ink sticker-shadow-sm">
                Sản phẩm nổi bật
              </div>

              <h2 className="font-baloo font-extrabold text-4xl md:text-6xl text-paper leading-[0.98]">
                Trà sữa Matcha
                <br />
                <span className="text-orange-accent">Trân châu đường đen</span>
              </h2>

              <p className="text-paper/75 text-lg leading-relaxed max-w-lg">
                Matcha Uji đậm đà hoà cùng sữa tươi béo ngậy, điểm những viên
                trân châu đường đen dẻo thơm nấu mới mỗi ngày — một tác phẩm
                khiến bạn nhớ mãi.
              </p>

              <ul className="space-y-2.5 font-mono text-sm text-paper/70">
                {highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <span className="text-orange-accent">—</span>
                    {h}
                  </li>
                ))}
              </ul>

              <a
                href="#menu"
                className="inline-flex items-center gap-2 mt-2 px-7 py-3 bg-orange-accent text-ink font-mono uppercase text-sm tracking-wide border-2 border-ink sticker-shadow hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-all duration-150"
              >
                Xem thực đơn <span aria-hidden>→</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
