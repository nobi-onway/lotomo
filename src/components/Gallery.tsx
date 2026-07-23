"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "./Motion";
import { DoodleCamera } from "./icons/Doodle";

const galleryItems = [
  { title: "Pha chế", subtitle: "Thủ công tỉ mỉ" },
  { title: "Không gian", subtitle: "Yên bình" },
  { title: "Nguyên liệu", subtitle: "Nhập từ Uji" },
  { title: "Latte art", subtitle: "Từng chi tiết" },
  { title: "Workshop", subtitle: "Trải nghiệm trà" },
  { title: "Góc nhỏ", subtitle: "Phố chậm lại" },
];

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
  item: { title: string; subtitle: string };
  code: string;
}) {
  return (
    <div className="w-44 sm:w-52 shrink-0">
      <div className="relative aspect-[3/2] bg-matcha overflow-hidden">
        {/* printed halftone */}
        <div
          className="absolute inset-0 opacity-25 mix-blend-multiply"
          style={{
            backgroundImage: "radial-gradient(var(--ink) 1px, transparent 1px)",
            backgroundSize: "5px 5px",
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <DoodleCamera className="text-paper/50" size={26} />
        </div>
      </div>

      {/* film-edge caption */}
      <div className="mt-1.5 flex items-baseline gap-1.5 leading-none">
        <span className="font-mono text-[9px] text-orange-accent shrink-0">
          {code}
        </span>
        <span className="font-mono text-[9px] uppercase tracking-wide text-ink/50 truncate">
          {item.title}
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
  items: typeof galleryItems;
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
        <span>Cuộn 01 ▸ Không gian</span>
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

export default function Gallery() {
  const reduceMotion = useReducedMotion();
  const animate = !reduceMotion;

  return (
    <section id="gallery" className="py-20 md:py-28 bg-paper overflow-hidden">
      <div className="max-w-6xl 2xl:max-w-[1400px] mx-auto px-6">
        {/* ── FOLIO HEADER ─────────────────────────────────── */}
        <Reveal>
          <div className="flex items-center justify-between border-b-2 border-ink pb-2 font-mono text-[10px] md:text-[11px] uppercase tracking-widest text-ink/50">
            <span>Trang 12 · Không gian</span>
            <span className="hidden sm:inline">Lơ Tơ Mơ · Số 00</span>
            <span>Chuyên mục · Ảnh</span>
          </div>
          <div className="h-[3px] bg-ink mt-[3px]" />
        </Reveal>

        {/* ── HEAD ─────────────────────────────────────────── */}
        <Reveal className="mt-8 text-center">
          <p className="font-mono uppercase tracking-[0.25em] text-orange-accent text-xs mb-3">
            Không gian
          </p>
          <h2 className="font-baloo font-extrabold text-4xl md:text-6xl text-ink leading-[0.98]">
            Khoảnh khắc tại Lơ Tơ Mơ
          </h2>
          <p className="font-itim italic text-lg text-ink/60 mt-3">
            Một cuộn phim ghi lại những góc nhỏ của quán.
          </p>
        </Reveal>

        {/* ── CONTACT SHEET ────────────────────────────────── */}
        <div className="mt-12 max-w-4xl mx-auto space-y-8">
          <Reveal>
            <FilmStrip
              items={galleryItems}
              dir="left"
              rotate="-rotate-[0.5deg]"
              animate={animate}
            />
          </Reveal>
          <Reveal>
            <FilmStrip
              items={[...galleryItems].reverse()}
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
