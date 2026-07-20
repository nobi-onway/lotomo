"use client";

import { Reveal, fadeLeft, fadeRight } from "./Motion";
import { motion } from "framer-motion";
import { DoodleCup } from "./icons/Doodle";

export default function FeaturedDrink() {
  return (
    <section
      id="featured-drink"
      className="py-24 md:py-32 bg-green-deeper overflow-hidden relative"
    >
      {/* Halftone dot texture */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(var(--paper) 1px, transparent 1px)`,
          backgroundSize: "16px 16px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Product image placeholder */}
          <Reveal variants={fadeLeft}>
            <div className="relative flex items-center justify-center">
              <motion.div
                className="w-72 h-80 md:w-80 md:h-96 bg-matcha border-2 border-paper sticker-shadow flex items-center justify-center relative"
                initial={{ rotate: 3 }}
                whileInView={{ rotate: -2 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <div className="absolute inset-3 border border-dashed border-paper/40" />
                <div className="text-center px-6">
                  <DoodleCup className="text-paper/80 mx-auto mb-3" size={72} />
                  <p className="font-mono text-paper/50 text-xs uppercase tracking-wide">
                    Ảnh sản phẩm thật
                    <br />
                    sẽ đặt ở đây
                  </p>
                </div>
              </motion.div>

              {/* Floating price badge */}
              <motion.div
                className="absolute -top-4 -right-4 md:top-2 md:right-2 bg-paper text-ink border-2 border-ink sticker-shadow-sm px-4 py-3 rotate-6"
                initial={{ scale: 0, rotate: 20 }}
                whileInView={{ scale: 1, rotate: 6 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.5,
                  type: "spring",
                  stiffness: 200,
                }}
              >
                <span className="font-mono text-xl">59k</span>
              </motion.div>
            </div>
          </Reveal>

          {/* Content */}
          <Reveal variants={fadeRight}>
            <div className="space-y-6">
              <div className="inline-block bg-orange-accent text-ink font-mono uppercase text-xs tracking-wide px-4 py-1.5 border-2 border-ink sticker-shadow-sm">
                Sản phẩm nổi bật
              </div>

              <h2 className="font-baloo font-extrabold text-4xl md:text-5xl text-paper leading-tight">
                Trà Sữa Matcha
                <br />
                <span className="text-green-accent">Trân Châu Đường Đen</span>
              </h2>

              <p className="text-paper/70 text-lg leading-relaxed max-w-lg">
                Sự kết hợp hoàn hảo giữa matcha Uji nguyên chất và trân châu
                đường đen tự làm mỗi ngày. Vị matcha đậm đà hoà quyện cùng sữa
                tươi béo ngậy, điểm xuyết bởi những viên trân châu dẻo thơm —
                tạo nên một tác phẩm khiến bạn nhớ mãi.
              </p>

              <ul className="space-y-3 text-paper/60 text-base font-mono text-sm">
                <li className="flex items-center gap-3">
                  <span className="text-orange-accent">—</span>
                  Matcha nguyên chất nhập từ Uji, Kyoto
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-orange-accent">—</span>
                  Trân châu đường đen tự nấu mỗi ngày
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-orange-accent">—</span>
                  Sữa tươi nguyên kem, không dùng bột kem
                </li>
              </ul>

              <motion.a
                href="#menu"
                className="inline-block mt-4 px-8 py-3.5 bg-orange-accent text-ink font-mono uppercase text-sm tracking-wide border-2 border-ink sticker-shadow hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-all duration-150"
              >
                Xem Thực Đơn
              </motion.a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
