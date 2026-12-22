"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "./Motion";
import Image from "next/image";
import type { ShopPhoto } from "@/data/photos";

type Dir = "left" | "right";

/* 35mm sprocket perforations — evenly spaced rounded holes, gently rolling */
function Sprockets({ dir, animate }: { dir: Dir; animate: boolean }) {
  return (
    <motion.div
      aria-hidden
      className="h-[9px]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 5px 3.5px at center, rgba(22,21,15,0.8) 55%, transparent 58%)",
        backgroundSize: "17px 100%",
        backgroundPosition: "center",
      }}
      animate={
        animate
          ? { backgroundPositionX: dir === "left" ? ["0px", "-170px"] : ["0px", "170px"] }
          : undefined
      }
      transition={
        animate
          ? { duration: 9, repeat: Infinity, ease: "linear" }
          : undefined
      }
    />
  );
}

function Frame({
  item,
  code,
}: {
  item: ShopPhoto;
  code: string;
}) {
  return (
    <div className="w-44 sm:w-52 shrink-0">
      <div className="relative aspect-[3/4] bg-ink overflow-hidden">
        <Image
          src={item.src}
          alt="Ảnh chụp tại quán Lơ Tơ Mơ"
          fill
          sizes="208px"
          className={`object-cover ${item.zoom ? "scale-[2.05]" : ""}`}
        />
      </div>

      {/* film-edge caption */}
      <div className="mt-1.5 flex items-baseline gap-1.5 leading-none">
        <span className="font-mono text-[9px] text-orange-accent shrink-0">
          {code}
        </span>
        <span className="font-mono text-[9px] uppercase tracking-wide text-ink/50 truncate">
          Lơ Tơ Mơ
        </span>
      </div>
    </div>
  );
}

function FilmStrip({
  items,
  dir,
  rotate,
  animate,
}: {
  items: ShopPhoto[];
  dir: Dir;
  rotate: string;
  animate: boolean;
}) {
  const track = [...items, ...items];
  return (
    <div
      className={`bg-white border border-ink/10 rounded-sm px-4 pt-2.5 pb-3 shadow-[0_12px_28px_-12px_rgba(22,21,15,0.3)] ${rotate}`}
    >
      {/* film-edge print */}
      <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.22em] text-orange-accent/80 px-0.5 pb-1.5">
        <span>Lơ Tơ Mơ 400</span>
        <span>@lotomo.saigon</span>
      </div>

      <Sprockets dir={dir} animate={animate} />

      {/* scrolling frames */}
      <div className="overflow-hidden my-2.5">
        <motion.div
          className="flex gap-[3px] w-max"
          animate={
            animate
              ? { x: dir === "left" ? ["0%", "-50%"] : ["-50%", "0%"] }
              : undefined
          }
          transition={
            animate
              ? { duration: 45, repeat: Infinity, ease: "linear" }
              : undefined
          }
        >
          {track.map((item, i) => (
            <Frame
              key={i}
              item={item}
              code={`${12 + (i % items.length)}A`}
            />
          ))}
        </motion.div>
      </div>

      <Sprockets dir={dir} animate={animate} />
    </div>
  );
}

export default function Gallery({ photos }: { photos: ShopPhoto[] }) {
  const reduceMotion = useReducedMotion();
  const animate = !reduceMotion;

  return (
    <section id="gallery" className="py-10 md:py-28 bg-paper overflow-hidden">
      <div className="max-w-6xl 2xl:max-w-[1400px] mx-auto px-6">
        {/* ── HEAD ─────────────────────────────────────────── */}
        <Reveal className="text-center">
          <h2 className="font-baloo font-extrabold text-4xl md:text-6xl text-ink leading-[0.98]">
            Khoảnh khắc ở <span className="whitespace-nowrap">Lơ Tơ Mơ</span>
          </h2>
        </Reveal>

        {/* ── CONTACT SHEET ────────────────────────────────── */}
        <div className="mt-12 max-w-4xl mx-auto space-y-8">
          <Reveal>
            <FilmStrip
              items={photos}
              dir="left"
              rotate="-rotate-[0.5deg]"
              animate={animate}
            />
          </Reveal>
          <Reveal>
            <FilmStrip
              items={[...photos].reverse()}
              dir="right"
              rotate="rotate-[0.5deg]"
              animate={animate}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
