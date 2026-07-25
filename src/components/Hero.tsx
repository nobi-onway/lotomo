"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { DoodleCup, DoodleLeaf } from "./icons/Doodle";
import { facts, isOpen, quotes, WEEKDAYS } from "@/data/hero";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const pad = (n: number) => String(n).padStart(2, "0");
const fmtDate = (d: Date) =>
  `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
const fmtTime = (d: Date) =>
  `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;

/* Gợi ý vuốt sang trang — chỉ ở mobile, tự tắt sau lần vuốt ngang đầu tiên */
function SwipeHint() {
  const [swiped, setSwiped] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const reader = document.querySelector<HTMLElement>(".reader");
    if (!reader) return;

    const onScroll = () => {
      if (reader.scrollLeft > 8) setSwiped(true);
    };
    reader.addEventListener("scroll", onScroll, { passive: true });
    return () => reader.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <span
      aria-hidden={swiped || undefined}
      className={`flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-ink/40 transition-opacity duration-500 md:hidden ${
        swiped ? "opacity-0" : "opacity-100"
      }`}
    >
      Vuốt sang
      <motion.span
        aria-hidden
        animate={reduceMotion ? undefined : { x: [0, 4, 0] }}
        transition={
          reduceMotion
            ? undefined
            : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }
        }
      >
        →
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-full md:min-h-screen flex items-center overflow-hidden bg-paper pt-8 pb-10 md:pt-28 md:pb-16"
    >
      {/* Halftone dot texture — reads through the page like printed stock */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `radial-gradient(var(--ink) 1px, transparent 1px)`,
          backgroundSize: "16px 16px",
        }}
      />

      <motion.div
        className="relative z-10 w-full px-5 md:px-10 lg:px-16"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* ── NAMEPLATE / MĂNG-SÉT ─────────────────────────── */}
        <motion.div variants={itemVariants}>
          <div className="grid grid-cols-[auto_1fr_auto] sm:grid-cols-[10rem_1fr_10rem] items-center gap-3 md:gap-6">
            {/* left ear — live date */}
            <div className="hidden sm:block border border-ink/40 px-3 py-1.5 text-center font-mono text-[10px] uppercase leading-tight tracking-widest text-ink/55">
              <span suppressHydrationWarning>{WEEKDAYS[now.getDay()]}</span>
              <br />
              <span suppressHydrationWarning>{fmtDate(now)}</span>
            </div>

            <h1 className="relative font-baloo font-extrabold text-center text-[13vw] leading-none text-ink sm:text-6xl md:text-8xl">
              {/* horizontal ink-drag filter */}
              <svg width="0" height="0" aria-hidden className="absolute">
                <defs>
                  <filter
                    id="ink-smear"
                    x="-30%"
                    y="-20%"
                    width="170%"
                    height="140%"
                  >
                    <feGaussianBlur in="SourceGraphic" stdDeviation="9 0.7" />
                  </filter>
                </defs>
              </svg>

              {/* base letters — crisp on the left, thinning to the right */}
              <span
                className="relative"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, var(--ink) 0%, var(--ink) 42%, rgba(22,21,15,0.45) 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                Lơ Tơ Mơ
              </span>

              {/* smeared ink dragged over the right half */}
              <span
                aria-hidden
                className="absolute inset-0 text-center text-ink"
                style={{
                  filter: "url(#ink-smear)",
                  WebkitMaskImage:
                    "linear-gradient(90deg, transparent 30%, #000 78%)",
                  maskImage:
                    "linear-gradient(90deg, transparent 30%, #000 78%)",
                }}
              >
                Lơ Tơ Mơ
              </span>
            </h1>

            {/* right ear */}
            <div className="hidden sm:block border border-ink/40 px-3 py-1.5 text-center font-mono text-[10px] uppercase leading-tight tracking-widest text-ink/55">
              Số 00
              <br />
              Khởi đầu mới
            </div>
          </div>

          <p className="text-center font-mono text-[10px] md:text-xs uppercase tracking-[0.35em] text-orange-accent mt-3">
            Tạp chí Matcha đường phố · Est. 2026
          </p>
        </motion.div>

        {/* ── DATELINE BAR — live clock + open status ─────── */}
        <motion.div
          className="mt-5 border-t-2 border-b border-ink py-2 flex items-center justify-between font-mono text-[9px] md:text-[11px] uppercase tracking-wider text-ink/60"
          variants={itemVariants}
        >
          <span className="hidden sm:inline-block bg-matcha text-paper px-2 py-0.5 leading-none">
            100% Matcha Uji
          </span>

          <span className="inline-flex items-center tabular-nums">
            <motion.span
              className="inline-block w-1.5 h-1.5 rounded-full bg-orange-accent mr-1.5"
              animate={reduceMotion ? undefined : { opacity: [1, 0.2, 1] }}
              transition={
                reduceMotion
                  ? undefined
                  : { duration: 1.4, repeat: Infinity, ease: "easeInOut" }
              }
            />
            <span suppressHydrationWarning>{fmtTime(now)}</span>
          </span>

          <span
            suppressHydrationWarning
            className={`inline-block px-2 py-0.5 leading-none ${
              isOpen(now)
                ? "bg-matcha text-paper"
                : "bg-orange-accent text-ink"
            }`}
          >
            {isOpen(now) ? "Đang mở cửa" : "Đã đóng cửa"}
          </span>
        </motion.div>
        {/* double rule */}
        <div className="h-[3px] bg-ink mt-[3px]" />

        {/* ── CHÂM NGÔN ─────────────────────────────────────
            mobile: dải tin chạy ngang · md+: ba cột cố định */}
        <motion.div
          className="relative overflow-hidden border-b border-ink/20 py-2.5 md:hidden"
          variants={itemVariants}
          style={{
            maskImage:
              "linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent, #000 7%, #000 93%, transparent)",
          }}
        >
          <div
            className="flex w-max items-center"
            style={
              reduceMotion
                ? undefined
                : { animation: "ticker 26s linear infinite" }
            }
          >
            {/* nhân đôi danh sách để vòng lặp không bị hụt */}
            {[0, 1].map((pass) =>
              quotes.map((q, i) => (
                <span
                  key={`${pass}-${i}`}
                  aria-hidden={pass === 1 || undefined}
                  className="flex shrink-0 items-center gap-2 px-4"
                >
                  <DoodleLeaf className="text-matcha shrink-0" size={14} />
                  <span className="font-itim italic text-[15px] leading-none text-ink/70 whitespace-nowrap">
                    “{q}”
                  </span>
                  <span aria-hidden className="ml-2 text-[10px] text-ink/25">
                    ◆
                  </span>
                </span>
              )),
            )}
          </div>
        </motion.div>

        <motion.div
          className="hidden md:grid md:grid-cols-3 border-b border-ink/20"
          variants={itemVariants}
        >
          {quotes.map((q, i) => (
            <div
              key={i}
              className={`py-2.5 px-4 flex items-center justify-center gap-2 text-center ${
                i > 0 ? "border-l border-ink/15" : ""
              }`}
            >
              <span aria-hidden className="shrink-0">
                <DoodleLeaf className="text-matcha" size={16} />
              </span>
              <span className="font-itim italic text-[14px] text-ink/70 leading-snug">
                “{q}”
              </span>
            </div>
          ))}
        </motion.div>

        {/* ── LEAD ─────────────────────────────────────────── */}
        <motion.div className="mt-7 text-center" variants={itemVariants}>
          <h2 className="font-baloo font-extrabold text-4xl md:text-6xl lg:text-7xl text-ink leading-[0.98]">
            Matcha Uji xuống phố
          </h2>
          <p className="font-itim text-lg md:text-xl text-ink/70 italic mt-3 max-w-2xl mx-auto">
            Lơ Tơ Mơ mang trà Uji nguyên chất ra khỏi phòng trà — pha nhanh, vị
            thật, mang đi khắp phố. Không kiểu trà đạo, kiểu phố.
          </p>
        </motion.div>

        <div className="h-px bg-ink/20 mt-6" />

        {/* ── COLUMNS ──────────────────────────────────────── */}
        <motion.div
          className="mt-6 grid gap-6 md:grid-cols-3 md:gap-0"
          variants={itemVariants}
        >
          {/* column 1 — lead paragraph with drop cap + fact box */}
          <div className="md:pr-7">
            <p className="text-[15px] leading-relaxed text-ink/75 text-justify hyphens-auto first-letter:float-left first-letter:font-baloo first-letter:font-extrabold first-letter:text-6xl first-letter:leading-[0.7] first-letter:pr-2 first-letter:pt-1 first-letter:text-matcha">
              Lơ Tơ Mơ mở ra giữa lòng phố với một ý niệm giản dị: đưa matcha Uji
              ra khỏi những nghi thức rườm rà, đặt vào nhịp sống thường ngày.
              Không phòng trà, không nghi lễ — chỉ còn vị trà thật và ly nước mát
              mang theo bên mình, từ sáng sớm tới tối muộn.
            </p>

            {/* fact box / infobox */}
            <div className="mt-5 border-2 border-ink">
              <div className="bg-ink text-paper px-3 py-1 font-mono text-[10px] uppercase tracking-widest">
                Thông tin
              </div>
              <dl className="px-3 py-2.5 space-y-1.5">
                {facts.map((f) => (
                  <div
                    key={f.k}
                    className="flex items-baseline gap-2 text-[13px]"
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-wide text-ink/45 whitespace-nowrap">
                      {f.k}
                    </dt>
                    <dd className="flex-1 text-right text-ink/80">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* column 2 — continuation + pull quote */}
          <div className="md:px-7 md:border-l md:border-ink/15">
            <p className="text-[15px] leading-relaxed text-ink/75 text-justify hyphens-auto">
              Mỗi mẻ được đánh thủ công, matcha nhập trực tiếp từ Uji, Kyoto.
              Trân châu đường đen nấu mới mỗi ngày, sữa tươi nguyên kem, không bột
              kem — đậm vị, cân bằng và luôn tươi.
            </p>
            <blockquote className="mt-5 border-l-2 border-orange-accent pl-4 font-baloo font-bold text-xl md:text-2xl text-ink leading-snug">
              “Vị Uji thật,
              <br />
              nhịp sống phố.”
            </blockquote>
          </div>

          {/* column 3 — lead photo */}
          <div className="md:pl-7 md:border-l md:border-ink/15">
            <figure>
              <div className="relative aspect-[4/3] bg-matcha border-2 border-ink flex items-center justify-center overflow-hidden">
                <div className="absolute inset-2 border border-dashed border-paper/40" />
                {/* printed halftone over the photo */}
                <div
                  className="absolute inset-0 opacity-25 mix-blend-multiply"
                  style={{
                    backgroundImage:
                      "radial-gradient(var(--ink) 1px, transparent 1px)",
                    backgroundSize: "5px 5px",
                  }}
                />
                <div className="relative text-center px-3">
                  <DoodleCup className="text-paper/70 mx-auto mb-1.5" size={44} />
                  <p className="font-mono text-paper/50 text-[10px] uppercase tracking-wide">
                    Ảnh bìa
                  </p>
                </div>
                {/* price sticker */}
                <div className="absolute -top-3 -right-3 bg-paper text-ink border-2 border-ink sticker-shadow-sm px-2.5 py-1 rotate-6 z-10">
                  <span className="font-mono text-sm">59k</span>
                </div>
              </div>
              <figcaption className="font-mono text-[10px] leading-snug text-ink/50 mt-1.5 border-t border-ink/10 pt-1.5">
                Ảnh: Ly signature — matcha trân châu đường đen.
                <span className="block text-ink/35 mt-0.5">
                  Ảnh: L.T.M · minh hoạ
                </span>
              </figcaption>
            </figure>
          </div>
        </motion.div>

        {/* ── FOLIO / FOOTER ───────────────────────────────── */}
        <motion.div
          className="mt-8 pt-4 border-t-2 border-ink flex flex-col md:flex-row items-center justify-between gap-4"
          variants={itemVariants}
        >
          <div className="flex w-full items-center gap-4 md:w-auto md:gap-5">
            <a
              href="#menu"
              className="inline-flex flex-1 items-center justify-center gap-2 bg-ink text-paper px-6 py-2.5 font-mono uppercase text-xs tracking-widest hover:bg-matcha transition-colors duration-200 md:flex-none"
            >
              Xem thực đơn <span aria-hidden>→</span>
            </a>
            <a
              href="#gallery"
              className="hidden shrink-0 items-center gap-1.5 py-2.5 font-mono uppercase text-xs tracking-widest text-ink border-b-2 border-ink hover:text-matcha hover:border-matcha transition-colors duration-200 md:inline-flex"
            >
              Không gian
            </a>
          </div>
          <div className="flex w-full items-center justify-between gap-3 md:w-auto">
            <SwipeHint />
            <p className="font-mono text-[10px] uppercase tracking-widest text-ink/40">
              Trang 01
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator — chỉ dành cho desktop; mobile điều hướng bằng vuốt + thanh tab */}
      <motion.div
        className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <span className="font-mono text-ink/40 text-xs uppercase tracking-widest">
          Cuộn xuống
        </span>
        <motion.div
          className="w-px h-10 bg-gradient-to-b from-orange-accent to-transparent"
          animate={reduceMotion ? undefined : { scaleY: [1, 0.5, 1], opacity: [0.6, 0.3, 0.6] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }
        />
      </motion.div>
    </section>
  );
}
