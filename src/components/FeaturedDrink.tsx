"use client";

import { Reveal } from "./Motion";
import { motion } from "framer-motion";
import { DoodleStar, DoodleCamera } from "./icons/Doodle";
import { orderLink } from "@/data/order";

/* Chú thích quanh ly. Mobile: bảng thông số 2 cột.
   Desktop: đặt vào lưới 3 cột hai bên tấm ảnh (`pos`), lệch nhẹ cho có nhịp (`shift`). */
const callouts = [
  {
    label: "Matcha Uji",
    detail: "Nguyên chất, Kyoto",
    side: "left",
    reach: "w-6",
    pos: "md:col-start-1 md:row-start-1",
    shift: "",
  },
  {
    label: "Trân châu",
    detail: "Đường đen nấu mới",
    side: "left",
    reach: "w-16",
    pos: "md:col-start-1 md:row-start-2",
    shift: "md:mt-4",
  },
  {
    label: "Độ ngọt",
    detail: "Tuỳ chỉnh 30–100%",
    side: "left",
    reach: "w-9",
    pos: "md:col-start-1 md:row-start-3",
    shift: "md:mt-6",
  },
  {
    label: "Sữa tươi",
    detail: "Nguyên kem, không bột kem",
    side: "right",
    reach: "w-12",
    pos: "md:col-start-3 md:row-start-1",
    shift: "",
  },
  {
    label: "Phục vụ",
    detail: "Nóng · đá · mang đi",
    side: "right",
    reach: "w-5",
    pos: "md:col-start-3 md:row-start-2",
    shift: "md:mt-8",
  },
  {
    label: "Topping",
    detail: "Kem cheese · pudding",
    side: "right",
    reach: "w-16",
    pos: "md:col-start-3 md:row-start-3",
    shift: "md:mt-3",
  },
] as const;

function Connector({
  side,
  len = "w-8",
}: {
  side: "left" | "right";
  len?: string;
}) {
  const dot = <span className="w-1.5 h-1.5 rounded-full bg-matcha" />;
  const line = <span className={`${len} h-px bg-ink/25`} />;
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
  return (
    <section
      id="featured-drink"
      className="pt-10 md:pt-28 pb-10 md:pb-28 bg-paper overflow-hidden relative"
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
            <span>Trang 02 · Sản phẩm</span>
            <span className="hidden sm:inline">Lơ Tơ Mơ · Số 00</span>
            <span>Quảng cáo</span>
          </div>
          <div className="h-[3px] bg-ink mt-[3px]" />
        </Reveal>

        {/* centered head */}
        <Reveal className="mt-7 md:mt-12 text-center">
          <div className="flex justify-center mb-4">
            <div className="relative inline-block">
              {/* the coupon */}
              <span
                className="relative inline-block -rotate-2"
                style={{ filter: "drop-shadow(3px 3px 0 var(--ink))" }}
              >
                <span
                  className="block bg-orange-accent px-6 py-2"
                  style={{
                    WebkitMaskImage:
                      "radial-gradient(circle 7px at 0 50%, transparent 7px, #000 7.5px), radial-gradient(circle 7px at 100% 50%, transparent 7px, #000 7.5px)",
                    WebkitMaskComposite: "source-in",
                    maskImage:
                      "radial-gradient(circle 7px at 0 50%, transparent 7px, #000 7.5px), radial-gradient(circle 7px at 100% 50%, transparent 7px, #000 7.5px)",
                    maskComposite: "intersect",
                  }}
                >
                  <span className="flex items-center gap-2 font-mono uppercase text-[10px] tracking-widest text-ink">
                    <span aria-hidden className="text-ink/60">
                      ★
                    </span>
                    Đồ uống signature
                    <span aria-hidden className="text-ink/60">
                      ★
                    </span>
                  </span>
                </span>
              </span>

              {/* A — sparkles scattered around */}
              <DoodleStar className="pointer-events-none absolute -left-5 -top-4 text-matcha -rotate-12" size={18} />
              <span className="pointer-events-none absolute -right-3 -top-3 font-mono text-sm text-orange-accent">
                ✦
              </span>
              <DoodleStar className="pointer-events-none absolute -right-5 -bottom-4 text-ink/70 rotate-12" size={13} />
              <span className="pointer-events-none absolute left-2 -bottom-4 font-mono text-[11px] text-matcha">
                ✦
              </span>
            </div>
          </div>
          <h2 className="font-baloo font-extrabold text-[2.6rem] sm:text-5xl md:text-7xl text-ink leading-[0.9]">
            Trà sữa Matcha
          </h2>
          <p className="font-itim italic text-2xl sm:text-3xl md:text-4xl text-matcha mt-1">
            trân châu đường đen
          </p>
        </Reveal>

        {/* labelled product diagram — the drink at the center */}
        <div className="mt-6 md:mt-12 grid grid-cols-2 gap-2.5 items-stretch md:grid-cols-[1fr_auto_1fr] md:grid-rows-3 md:gap-x-6 md:gap-y-8 md:items-center">
          {/* center — the product photo placeholder */}
          <div className="col-span-2 mb-3 flex justify-center md:col-span-1 md:col-start-2 md:row-start-1 md:row-span-3 md:mb-0">
            <motion.div
              className="relative w-48 sm:w-56 md:w-64"
              initial={{ opacity: 0, scale: 0.92, y: 14 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            >
              {/* washi tape pinning the photo to the page */}
              <span className="absolute -top-3 left-1/2 z-20 h-6 w-24 -translate-x-1/2 -rotate-3 border-x border-ink/10 bg-paper/70" />

              {/* price sticker — cùng mức giá với ly signature ở trang nhất */}
              <div className="sticker-shadow-sm absolute -right-3 -top-4 z-30 rotate-6 border-2 border-ink bg-paper px-2.5 py-1">
                <span className="font-mono text-sm text-ink">59k</span>
              </div>

              {/* decorated photo placeholder — drop a real photo in here later */}
              <div className="relative aspect-[4/5] overflow-hidden border-[3px] border-ink bg-matcha shadow-[6px_6px_0_var(--ink)]">
                {/* halftone texture */}
                <div
                  className="absolute inset-0 opacity-[0.13]"
                  style={{
                    backgroundImage:
                      "radial-gradient(var(--ink) 1.2px, transparent 1.2px)",
                    backgroundSize: "8px 8px",
                  }}
                />
                {/* corner crop marks */}
                <span className="absolute left-2.5 top-2.5 h-4 w-4 border-l-2 border-t-2 border-paper/80" />
                <span className="absolute right-2.5 top-2.5 h-4 w-4 border-r-2 border-t-2 border-paper/80" />
                <span className="absolute bottom-2.5 left-2.5 h-4 w-4 border-b-2 border-l-2 border-paper/80" />
                <span className="absolute bottom-2.5 right-2.5 h-4 w-4 border-b-2 border-r-2 border-paper/80" />
                {/* center marker */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <DoodleCamera size={44} className="text-paper/85" />
                  <div className="text-center">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/80">
                      Ảnh sản phẩm
                    </p>
                    <p className="mt-1 font-mono text-[9px] tracking-[0.25em] text-paper/45">
                      4 : 5
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-center font-itim italic text-sm text-ink/55">
                Trà sữa matcha · signature
              </p>
            </motion.div>
          </div>

          {callouts.map((c) => {
            const text = (
              <div>
                <p className="font-mono text-[10px] md:text-[11px] uppercase tracking-wide text-orange-accent">
                  {c.label}
                </p>
                <p className="text-[12px] md:text-[13px] leading-snug text-ink/65 mt-0.5">
                  {c.detail}
                </p>
              </div>
            );
            return (
              <div
                key={c.label}
                className={`border border-ink/15 px-3 py-2.5 text-center md:border-0 md:p-0 md:flex md:items-center md:gap-3 ${
                  c.side === "left"
                    ? "md:justify-end md:text-right"
                    : "md:justify-start md:text-left"
                } ${c.pos} ${c.shift}`}
              >
                {c.side === "left" ? (
                  <>
                    {text}
                    <Connector side="left" len={c.reach} />
                  </>
                ) : (
                  <>
                    <Connector side="right" len={c.reach} />
                    {text}
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA — animates on mount (not scroll-gated) so it never gets stuck hidden */}
        <motion.div
          className="mt-8 md:mt-12 text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <a
            href={orderLink.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full justify-center sm:w-auto items-center gap-2 px-8 py-3 bg-ink text-paper font-mono uppercase text-sm tracking-widest hover:bg-matcha transition-colors duration-200"
          >
            {orderLink.label} <span aria-hidden>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
