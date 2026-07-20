"use client";

import { motion } from "framer-motion";
import { DoodleCup } from "./icons/Doodle";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-paper pt-28 pb-16 md:pt-24"
    >
      {/* Halftone dot texture */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `radial-gradient(var(--ink) 1px, transparent 1px)`,
          backgroundSize: "16px 16px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center w-full">
        {/* Text block */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            className="font-mono uppercase tracking-widest text-orange-accent text-sm mb-5"
            variants={itemVariants}
          >
            Nghệ thuật matcha thủ công
          </motion.p>

          <motion.h1
            className="font-itim text-6xl md:text-8xl text-ink leading-[0.95] -rotate-2 origin-left"
            variants={itemVariants}
          >
            Lơ Tơ Mơ
          </motion.h1>

          <motion.svg
            className="mt-4 mb-6 w-40"
            height="14"
            viewBox="0 0 160 14"
            variants={itemVariants}
          >
            <path
              d="M2 8C12 2 22 12 32 6C42 0 52 12 62 6C72 0 82 12 92 6C102 0 112 12 122 6C132 0 142 12 152 6"
              stroke="var(--orange-accent)"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
          </motion.svg>

          <motion.p
            className="text-lg md:text-xl text-ink/70 max-w-md leading-relaxed mb-10"
            variants={itemVariants}
          >
            Nơi hương vị truyền thống Nhật Bản hoà quyện cùng phong cách hiện
            đại. Mỗi tách trà là một tác phẩm nghệ thuật.
          </motion.p>

          <motion.div className="flex flex-wrap gap-4" variants={itemVariants}>
            <motion.a
              href="#menu"
              className="inline-block px-7 py-3 bg-orange-accent text-ink font-mono uppercase text-sm tracking-wide border-2 border-ink sticker-shadow-sm hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-all duration-150"
            >
              Khám Phá Thực Đơn
            </motion.a>
            <motion.a
              href="#about"
              className="inline-block px-7 py-3 border-2 border-ink text-ink font-mono uppercase text-sm tracking-wide hover:bg-ink hover:text-paper transition-colors duration-200"
            >
              Câu Chuyện
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Photo placeholder block */}
        <motion.div
          className="relative mx-auto md:ml-auto md:mr-0"
          initial={{ opacity: 0, scale: 0.92, rotate: 4 }}
          animate={{ opacity: 1, scale: 1, rotate: 2 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <div className="w-64 h-80 md:w-80 md:h-96 bg-matcha border-2 border-ink sticker-shadow flex items-center justify-center relative">
            <div className="absolute inset-3 border border-dashed border-paper/40" />
            <div className="text-center px-6">
              <DoodleCup className="text-paper/70 mx-auto mb-3" size={56} />
              <p className="font-mono text-paper/50 text-xs uppercase tracking-wide">
                Ảnh sản phẩm thật
                <br />
                sẽ đặt ở đây
              </p>
            </div>
          </div>

          {/* Price sticker badge */}
          <motion.div
            className="absolute -bottom-5 -left-6 bg-paper text-ink border-2 border-ink sticker-shadow-sm px-4 py-2 -rotate-6"
            initial={{ scale: 0, rotate: 12 }}
            animate={{ scale: 1, rotate: -6 }}
            transition={{ delay: 0.7, type: "spring", stiffness: 200 }}
          >
            <span className="font-mono text-lg">25k / 30k</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <span className="font-mono text-ink/40 text-xs uppercase tracking-widest">
          Cuộn xuống
        </span>
        <motion.div
          className="w-px h-10 bg-gradient-to-b from-orange-accent to-transparent"
          animate={{ scaleY: [1, 0.5, 1], opacity: [0.6, 0.3, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
