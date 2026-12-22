"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal } from "./Motion";
import { CornerCropMarks } from "./PrintMarks";
import { menuCategories, type MenuItem } from "@/data/menu";

function ItemCard({ item }: { item: MenuItem }) {
  return (
    <li>
      <div className="sticker-shadow relative aspect-square overflow-hidden border-2 border-ink bg-white">
        <Image
          src={item.image}
          alt=""
          fill
          sizes="(max-width: 767px) 50vw, 320px"
          className="object-contain"
        />
      </div>
      <h3 className="mt-3.5 font-baloo text-[17px] font-bold leading-tight text-ink md:text-xl">
        {item.name}
      </h3>
      <p className="mt-1 flex flex-wrap gap-x-3 font-mono text-[13px] tabular-nums text-ink md:text-sm">
        {item.prices.map((p) => (
          <span key={p.size ?? "one"} className="whitespace-nowrap">
            {p.size && <span className="mr-1 text-ink/55">{p.size}</span>}
            {p.price / 1000}k
          </span>
        ))}
      </p>
    </li>
  );
}

export default function Menu() {
  const [activeId, setActiveId] = useState(menuCategories[0].id);
  const active =
    menuCategories.find((c) => c.id === activeId) ?? menuCategories[0];

  return (
    <section id="menu" className="py-10 md:py-28 bg-paper overflow-hidden">
      <div className="max-w-6xl 2xl:max-w-[1400px] mx-auto px-4 md:px-6">
        {/* khung tờ in với dấu cắt ở bốn góc */}
        <div className="relative border border-ink/15 px-4 py-8 md:px-14 md:py-14">
          <CornerCropMarks />

          <Reveal className="text-center">
            <h2 className="font-baloo font-extrabold text-4xl md:text-6xl text-ink">
              Thực đơn
            </h2>
            <div className="w-12 h-1 bg-matcha mx-auto mt-3" />
          </Reveal>

          <div
            role="group"
            aria-label="Nhóm món"
            className="mt-7 flex flex-wrap justify-center gap-2 md:mt-10 md:gap-3"
          >
            {menuCategories.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={c.id === active.id}
                onClick={() => setActiveId(c.id)}
                className={`border-2 border-ink px-3 py-2 font-mono text-xs uppercase tracking-wide transition-colors duration-200 md:px-4 md:text-sm ${
                  c.id === active.id
                    ? "bg-ink text-paper"
                    : "text-ink hover:bg-orange-accent"
                }`}
              >
                {c.title}
              </button>
            ))}
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 md:mt-12 md:grid-cols-3 md:gap-x-9 md:gap-y-12 2xl:grid-cols-4">
            {active.items.map((item) => (
              <ItemCard key={item.name} item={item} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
