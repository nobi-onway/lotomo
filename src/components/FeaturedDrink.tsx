"use client";

import { Reveal, fadeLeft, fadeRight } from "./Motion";
import { motion } from "framer-motion";

export default function FeaturedDrink() {
  return (
    <section id="featured-drink" className="py-24 md:py-32 bg-green-deeper overflow-hidden relative">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, rgba(126,221,170,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(47,192,110,0.2) 0%, transparent 50%)`,
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Product image placeholder */}
          <Reveal variants={fadeLeft}>
            <div className="relative flex items-center justify-center">
              {/* Glow behind cup */}
              <div className="absolute w-64 h-64 bg-green-primary/20 rounded-full blur-3xl" />

              {/* Cup illustration */}
              <div className="relative w-72 h-80 md:w-80 md:h-96">
                <div className="absolute inset-0 bg-gradient-to-b from-green-accent/20 via-green-light/10 to-transparent rounded-3xl flex items-center justify-center">
                  <div className="text-center">
                    <svg
                      width="120"
                      height="120"
                      viewBox="0 0 120 120"
                      fill="none"
                      className="mx-auto text-green-accent/40"
                    >
                      {/* Steam */}
                      <motion.path
                        d="M45 35C45 35 48 25 45 15"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        animate={{ opacity: [0.2, 0.6, 0.2], y: [0, -5, 0] }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                      <motion.path
                        d="M60 30C60 30 63 18 60 8"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        animate={{ opacity: [0.3, 0.7, 0.3], y: [0, -6, 0] }}
                        transition={{
                          duration: 3.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 0.5,
                        }}
                      />
                      <motion.path
                        d="M75 35C75 35 78 25 75 15"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        animate={{ opacity: [0.2, 0.5, 0.2], y: [0, -4, 0] }}
                        transition={{
                          duration: 2.8,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: 1,
                        }}
                      />
                      {/* Cup body */}
                      <path
                        d="M25 45H95V48C95 48 93 90 60 90C27 90 25 48 25 48V45Z"
                        fill="currentColor"
                        fillOpacity="0.15"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      {/* Liquid surface */}
                      <ellipse
                        cx="60"
                        cy="55"
                        rx="30"
                        ry="6"
                        fill="currentColor"
                        fillOpacity="0.25"
                      />
                      {/* Cup handle */}
                      <path
                        d="M95 55C105 55 110 65 105 75C100 82 95 78 95 78"
                        stroke="currentColor"
                        strokeWidth="2"
                        fill="none"
                      />
                      {/* Saucer */}
                      <ellipse
                        cx="60"
                        cy="92"
                        rx="40"
                        ry="8"
                        fill="currentColor"
                        fillOpacity="0.1"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>
                    <p className="text-green-accent/30 text-sm mt-4 italic">
                      Hình ảnh sản phẩm
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating price badge */}
              <motion.div
                className="absolute -top-2 -right-2 md:top-4 md:right-4 bg-white text-green-deeper rounded-2xl px-4 py-3 shadow-xl"
                initial={{ scale: 0, rotate: 12 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: 0.6,
                  type: "spring",
                  stiffness: 200,
                }}
              >
                <span className="text-2xl">59.000</span>
                <span className="text-sm text-foreground/50 ml-1">VNĐ</span>
              </motion.div>
            </div>
          </Reveal>

          {/* Content */}
          <Reveal variants={fadeRight}>
            <div className="space-y-6">
              <div className="inline-block bg-green-primary/30 text-green-accent px-4 py-1.5 rounded-full text-sm">
                Sản phẩm nổi bật
              </div>

              <h2 className="text-4xl md:text-5xl text-white leading-tight">
                Trà Sữa Matcha
                <br />
                <span className="text-green-accent">Trân Châu Đường Đen</span>
              </h2>

              <p className="text-white/70 text-lg leading-relaxed max-w-lg">
                Sự kết hợp hoàn hảo giữa matcha Uji nguyên chất và trân châu
                đường đen tự làm mỗi ngày. Vị matcha đậm đà hoà quyện cùng sữa
                tươi béo ngậy, điểm xuyết bởi những viên trân châu dẻo thơm —
                tạo nên một tác phẩm khiến bạn nhớ mãi.
              </p>

              <ul className="space-y-3 text-white/60 text-base">
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-accent" />
                  Matcha nguyên chất nhập từ Uji, Kyoto
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-accent" />
                  Trân châu đường đen tự nấu mỗi ngày
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-accent" />
                  Sữa tươi nguyên kem, không dùng bột kem
                </li>
              </ul>

              <motion.a
                href="#menu"
                className="inline-block mt-4 px-8 py-3.5 bg-green-primary text-white text-lg rounded-full hover:bg-green-light transition-colors duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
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
