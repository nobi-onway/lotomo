"use client";

import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const floatAnimation = {
  y: [0, -12, 0],
  transition: {
    duration: 4,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-green-deeper" />
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%237eddaa' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      {/* Animated decorative circles */}
      <motion.div
        className="absolute top-20 left-10 w-72 h-72 bg-green-light/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-green-accent/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Floating leaf icon */}
        <motion.div className="mb-8 flex justify-center" variants={itemVariants}>
          <motion.svg
            width="48"
            height="48"
            viewBox="0 0 48 48"
            fill="none"
            className="text-green-accent"
            animate={floatAnimation}
          >
            <path
              d="M24 4C24 4 8 16 8 28C8 36.837 15.163 44 24 44C32.837 44 40 36.837 40 28C40 16 24 4 24 4Z"
              fill="currentColor"
              fillOpacity="0.3"
            />
            <path
              d="M24 44V12"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M24 20C28 16 32 18 34 22"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M24 28C20 24 16 26 14 30"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </motion.svg>
        </motion.div>

        <motion.p
          className="text-green-accent text-lg tracking-wide mb-4"
          variants={itemVariants}
        >
          Nghệ thuật Matcha Thủ Công
        </motion.p>

        <motion.h1
          className="text-6xl md:text-8xl text-white tracking-wide mb-6"
          variants={itemVariants}
        >
          Lơ Tơ Mơ
        </motion.h1>

        <motion.div
          className="w-16 h-px bg-green-accent mx-auto mb-6"
          variants={{
            hidden: { opacity: 0, scaleX: 0 },
            visible: {
              opacity: 1,
              scaleX: 1,
              transition: { duration: 0.8, ease: "easeOut" },
            },
          }}
        />

        <motion.p
          className="text-xl md:text-2xl text-green-accent/80 max-w-2xl mx-auto leading-relaxed mb-10"
          variants={itemVariants}
        >
          Nơi hương vị truyền thống Nhật Bản hoà quyện cùng phong cách hiện
          đại. Mỗi tách trà là một tác phẩm nghệ thuật.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          variants={itemVariants}
        >
          <motion.a
            href="#menu"
            className="inline-block px-8 py-3.5 bg-green-primary text-white text-lg rounded-full hover:bg-green-light transition-colors duration-300 hover:shadow-lg hover:shadow-green-primary/25"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Khám Phá Thực Đơn
          </motion.a>
          <motion.a
            href="#about"
            className="inline-block px-8 py-3.5 border border-green-accent/40 text-green-accent text-lg rounded-full hover:bg-green-accent/10 transition-colors duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Câu Chuyện Của Chúng Tôi
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
      >
        <span className="text-green-accent/60 text-sm">Cuộn xuống</span>
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-green-accent/60 to-transparent"
          animate={{ scaleY: [1, 0.5, 1], opacity: [0.6, 0.3, 0.6] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
