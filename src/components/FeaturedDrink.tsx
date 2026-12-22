"use client";

import Image from "next/image";
import { Reveal } from "./Motion";
import { DoodleStar } from "./icons/Doodle";
import { orderLink } from "@/data/order";

const options = [
  { label: "Size", value: "M 27k · L 32k" },
  { label: "Đường", value: "0 · 30 · 50 · 70 · 100%" },
  { label: "Đá", value: "Bình thường · ít · không · để riêng" },
  { label: "Bột", value: "Saro · MK4 +8k" },
];

export default function FeaturedDrink() {
  return (
    <section
      id="featured-drink"
      className="overflow-hidden bg-paper py-10 md:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-9 px-6 md:grid-cols-2 md:gap-20">
        <Reveal>
          <div className="relative mx-auto w-full max-w-[17rem] md:max-w-md">
            {/* nhãn giá size M */}
            <div className="sticker-shadow-sm absolute -right-3 -top-4 z-10 rotate-6 border-2 border-ink bg-paper px-2.5 py-1 font-mono text-sm text-ink md:text-lg">
              27k
            </div>
            <div className="border-[3px] border-ink bg-white shadow-[6px_6px_0_var(--ink)]">
              <Image
                src="/menu/matcha-latte.webp"
                alt="Matcha Latte"
                width={900}
                height={900}
                sizes="(max-width: 767px) 272px, 448px"
                className="h-auto w-full"
              />
            </div>
          </div>
        </Reveal>

        <Reveal>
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
                    Món matcha cơ bản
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
          <h2 className="mt-5 font-baloo text-5xl font-extrabold leading-none text-ink md:text-7xl">
            Matcha Latte
          </h2>
          <p className="mt-2 font-itim text-xl italic text-matcha md:text-2xl">
            béo bùi, ít đắng, dễ uống
          </p>
          <dl className="mt-6 border-t-2 border-ink">
            {options.map((o) => (
              <div
                key={o.label}
                className="flex items-baseline justify-between gap-4 border-b border-ink/15 py-3"
              >
                <dt className="font-baloo font-bold text-ink">{o.label}</dt>
                <dd className="text-right text-ink/80">{o.value}</dd>
              </div>
            ))}
          </dl>
          <a
            href={orderLink.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-block bg-ink px-8 py-3 font-mono text-sm uppercase tracking-widest text-paper transition-colors duration-200 hover:bg-matcha"
          >
            {orderLink.label}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
