"use client";

import { Reveal } from "./Motion";
import { motion, useReducedMotion } from "framer-motion";
import { DoodleCup } from "./icons/Doodle";

const leftCallouts = [
  { label: "Matcha Uji", detail: "Nguyên chất, Kyoto" },
  { label: "Trân châu", detail: "Đường đen nấu mới" },
];
const rightCallouts = [
  { label: "Sữa tươi", detail: "Nguyên kem, không bột kem" },
  { label: "Phục vụ", detail: "Nóng · đá · mang đi" },
];

const marquee = [
  "Trân châu đường đen",
  "Matcha Uji nguyên chất",
  "Nấu mới mỗi ngày",
  "Chỉ 59k",
];

/* hanging price tag */
function PriceTag() {
  return (
    <div className="absolute -top-7 -right-4 z-20 flex flex-col items-center -rotate-6">
      <div className="w-px h-5 bg-ink/60" />
      <div className="relative bg-orange-accent border-2 border-ink rounded-[3px] px-4 pt-3 pb-2">
        <span className="absolute top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-paper border-[1.5px] border-ink" />
        <span className="font-baloo font-extrabold text-lg text-ink leading-none">
          59k
        </span>
      </div>
    </div>
  );
}

function Connector({ side }: { side: "left" | "right" }) {
  const dot = <span className="w-1.5 h-1.5 rounded-full bg-matcha" />;
  const line = <span className="w-8 h-px bg-ink/25" />;
  return (
    <span className="hidden md:flex items-center gap-1.5">
      {side === "left" ? (
        <>
          {line}
          {dot}
        </>
      ) : (
        <>
          {dot}
          {line}
        </>
      )}
    </span>
  );
}

export default function FeaturedDrink() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="featured-drink"
      className="pt-20 md:pt-28 bg-paper overflow-hidden relative"
    >
      {/* Halftone dot texture */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `radial-gradient(var(--ink) 1px, transparent 1px)`,
          backgroundSize: "16px 16px",
        }}
      />

      <div className="max-w-6xl 2xl:max-w-[1400px] mx-auto px-6 relative z-10">
        {/* folio header */}
        <Reveal>
          <div className="flex items-center justify-between border-b-2 border-ink pb-2 font-mono text-[10px] md:text-[11px] uppercase tracking-widest text-ink/50">
            <span>Trang 08 · Sản phẩm</span>
            <span className="hidden sm:inline">Lơ Tơ Mơ · Số 00</span>
            <span>Quảng cáo</span>
          </div>
          <div className="h-[3px] bg-ink mt-[3px]" />
        </Reveal>

        {/* centered head */}
        <Reveal className="mt-10 md:mt-12 text-center">
          <div className="inline-block bg-orange-accent text-ink font-mono uppercase text-[10px] tracking-widest px-3 py-1 mb-4 -rotate-2 sticker-shadow-sm">
            Đồ uống signature
          </div>
          <h2 className="font-baloo font-extrabold text-5xl md:text-7xl text-ink leading-[0.9]">
            Trà sữa Matcha
          </h2>
          <p className="font-itim italic text-3xl md:text-4xl text-matcha mt-1">
            trân châu đường đen
          </p>
        </Reveal>

        {/* labelled product diagram — the drink at the center */}
        <div className="mt-10 md:mt-12 grid md:grid-cols-[1fr_auto_1fr] gap-8 md:gap-6 items-center">
          {/* left callouts */}
          <div className="flex flex-col gap-8 order-2 md:order-1">
            {leftCallouts.map((c) => (
              <div
                key={c.label}
                className="flex items-center gap-3 justify-center md:justify-end text-center md:text-right"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wide text-orange-accent">
                    {c.label}
                  </p>
                  <p className="text-[13px] text-ink/65 mt-0.5">{c.detail}</p>
                </div>
                <Connector side="left" />
              </div>
            ))}
          </div>

          {/* center — the drink */}
          <div className="order-1 md:order-2 flex justify-center">
            <motion.div
              className="relative bg-white p-3 shadow-[8px_8px_0_var(--matcha)] w-64 md:w-72"
              initial={{ rotate: 3, opacity: 0 }}
              whileInView={{ rotate: -2, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <div className="relative aspect-[4/5] bg-matcha overflow-hidden flex items-center justify-center">
                <div
                  className="absolute inset-0 opacity-20 mix-blend-multiply"
                  style={{
                    backgroundImage:
                      "radial-gradient(var(--ink) 1px, transparent 1px)",
                    backgroundSize: "5px 5px",
                  }}
                />
                <DoodleCup className="relative text-paper/80" size={96} />
              </div>
              <p className="font-itim italic text-center text-ink/55 text-sm mt-4 mb-2">
                Trà sữa matcha · signature
              </p>

              <PriceTag />
            </motion.div>
          </div>

          {/* right callouts */}
          <div className="flex flex-col gap-8 order-3">
            {rightCallouts.map((c) => (
              <div
                key={c.label}
                className="flex items-center gap-3 justify-center md:justify-start text-center md:text-left"
              >
                <Connector side="right" />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wide text-orange-accent">
                    {c.label}
                  </p>
                  <p className="text-[13px] text-ink/65 mt-0.5">{c.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <Reveal className="mt-12 text-center">
          <a
            href="#menu"
            className="inline-flex items-center gap-2 px-8 py-3 bg-ink text-paper font-mono uppercase text-sm tracking-widest hover:bg-matcha transition-colors duration-200"
          >
            Đặt ngay <span aria-hidden>→</span>
          </a>
        </Reveal>
      </div>

      {/* marquee band — full-bleed street ticker */}
      <div className="relative z-10 mt-16 md:mt-20 bg-orange-accent border-y-2 border-ink overflow-hidden">
        <motion.div
          className="flex w-max"
          animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
          transition={
            reduceMotion
              ? undefined
              : { duration: 22, repeat: Infinity, ease: "linear" }
          }
        >
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 py-2.5">
              {marquee.map((phrase, i) => (
                <span key={i} className="flex items-center">
                  <span className="px-6 font-mono text-sm uppercase tracking-widest text-ink whitespace-nowrap">
                    {phrase}
                  </span>
                  <span className="text-ink/70" aria-hidden>
                    ★
                  </span>
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
