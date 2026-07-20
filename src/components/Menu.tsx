"use client";

import { Reveal, StaggerParent, StaggerItem, fadeUp, motion } from "./Motion";
import { DoodleLeaf } from "./icons/Doodle";
import {
  menuCategories,
  toppings,
  menuOptionGroups,
  type MenuItem,
  type MenuCategory,
} from "@/data/menu";

/* strip the ".000" so prices read as compact "25 / 30" */
const k = (s: string) => s.split(".")[0];

function priceOf(item: MenuItem): string {
  if (item.priceM && item.priceL) return `${k(item.priceM)} / ${k(item.priceL)}`;
  if (item.price) return k(item.price);
  return "";
}

const numberOf = Object.fromEntries(
  menuCategories.map((c, i) => [c.id, String(i + 1).padStart(2, "0")])
);
const hasSignature = menuCategories.some((c) =>
  c.items.some((it) => it.signature)
);

/* print-style crosshair registration mark */
function CropMark({ className }: { className: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute w-3 h-3 ${className}`}
    >
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-ink/40" />
      <span className="absolute top-1/2 left-0 w-full h-px -translate-y-1/2 bg-ink/40" />
    </span>
  );
}

function ItemRow({ item }: { item: MenuItem }) {
  return (
    <li className="group">
      <div className="flex items-baseline">
        <span className="text-[17px] text-ink group-hover:text-matcha transition-colors">
          {item.name}
        </span>
        {item.signature && (
          <span className="ml-1 text-orange-accent text-xs align-super">✳</span>
        )}
        {item.tag && (
          <span className="ml-2 font-mono text-[10px] uppercase tracking-wider text-orange-accent border border-orange-accent/50 px-1.5 py-px whitespace-nowrap">
            {item.tag}
          </span>
        )}
        <span className="flex-1 mx-2 mb-1 border-b border-dotted border-ink/25 group-hover:border-matcha/50 transition-colors" />
        <span className="font-mono text-[15px] text-ink group-hover:text-matcha tabular-nums text-right min-w-[3.5rem] whitespace-nowrap transition-colors">
          {priceOf(item)}
        </span>
      </div>
      {item.description && (
        <p className="text-sm text-ink/45 mt-0.5">{item.description}</p>
      )}
    </li>
  );
}

function CategoryBlock({ category }: { category: MenuCategory }) {
  return (
    <div className="relative">
      {/* masthead — clips the oversized watermark so it never bleeds into the list */}
      <div className="relative min-h-[2.75rem] pb-1">
        <span
          aria-hidden
          className="pointer-events-none select-none absolute -top-5 right-0 z-0 font-baloo font-extrabold text-[88px] leading-none text-ink/[0.06]"
        >
          {numberOf[category.id]}
        </span>
        <div className="relative z-10">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-baloo font-bold text-2xl md:text-[26px] text-ink">
              {category.title}
            </h3>
            {category.note && (
              <span className="font-mono text-[11px] uppercase tracking-wide text-ink/40 whitespace-nowrap">
                {category.note}
              </span>
            )}
          </div>
          {category.subtitle && (
            <p className="text-sm text-ink/50 mt-1">{category.subtitle}</p>
          )}
        </div>
      </div>

      {/* hairline rule with a short matcha accent */}
      <div className="relative h-[3px] w-full bg-ink/10 mt-3 mb-5">
        <motion.span
          className="absolute left-0 top-0 h-full w-12 bg-matcha origin-left"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 1 }}
          transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
        />
      </div>

      <ul className="space-y-4">
        {category.items.map((item) => (
          <ItemRow key={item.name} item={item} />
        ))}
      </ul>
    </div>
  );
}

export default function Menu() {
  return (
    <section id="menu" className="py-24 md:py-32 bg-paper overflow-hidden">
      <div className="max-w-6xl 2xl:max-w-[1400px] mx-auto px-6">
        {/* framed "printed piece" with corner crop marks */}
        <div className="relative border border-ink/15 px-6 py-12 md:px-14 md:py-16">
          <CropMark className="top-0 left-0 -translate-x-1/2 -translate-y-1/2" />
          <CropMark className="top-0 right-0 translate-x-1/2 -translate-y-1/2" />
          <CropMark className="bottom-0 left-0 -translate-x-1/2 translate-y-1/2" />
          <CropMark className="bottom-0 right-0 translate-x-1/2 translate-y-1/2" />

          {/* printer's marginalia */}
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-ink/35 mb-8">
            <span>Lơ Tơ Mơ</span>
            <span>Uji · Kyoto</span>
          </div>

          {/* Section header */}
          <Reveal className="text-center mb-4">
            <p className="font-mono uppercase tracking-widest text-orange-accent text-sm mb-3">
              Thực Đơn
            </p>
            <h2 className="font-baloo font-extrabold text-4xl md:text-5xl text-ink">
              Tinh Hoa Matcha
            </h2>
            <div className="w-12 h-1 bg-matcha mx-auto mt-6" />
            <p className="text-ink/60 text-lg mt-6 max-w-lg mx-auto">
              Mỗi món nước được pha chế thủ công từ nguyên liệu tươi, mang đến
              hương vị chân thực nhất
            </p>
            <p className="font-mono text-xs text-ink/45 mt-4">
              Giá tính theo nghìn đồng · dạng M / L cho món hai size
            </p>
          </Reveal>

          {/* Editorial columns — natural 01→07 order, balances into 2 columns on desktop */}
          <StaggerParent className="mt-14 columns-1 md:columns-2 2xl:columns-3 [column-gap:3.5rem] md:[column-rule:2px_solid_rgba(22,21,15,0.10)]">
            {menuCategories.map((category) => (
              <StaggerItem
                key={category.id}
                variants={fadeUp}
                className="break-inside-avoid mb-12"
              >
                <CategoryBlock category={category} />
              </StaggerItem>
            ))}
          </StaggerParent>

          {/* hand-drawn leaf ornament divider */}
          <div className="flex items-center gap-4 mt-16 mb-12">
            <span className="flex-1 h-px bg-ink/15" />
            <DoodleLeaf className="text-matcha" size={26} />
            <span className="flex-1 h-px bg-ink/15" />
          </div>

          {/* Extras: topping + options */}
          <Reveal>
            <div className="grid md:grid-cols-3 gap-10 md:gap-14">
              {/* Topping */}
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-baloo font-bold text-xl text-ink">
                    Topping
                  </h3>
                  <span className="font-mono text-[11px] uppercase tracking-wide text-orange-accent whitespace-nowrap">
                    Đồng giá +5
                  </span>
                </div>
                <div className="relative h-[3px] w-full bg-ink/10 mt-3 mb-5">
                  <motion.span
                    className="absolute left-0 top-0 h-full w-12 bg-matcha origin-left"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 1 }}
                    transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
                  />
                </div>
                <ul className="space-y-2.5">
                  {toppings.map((topping) => (
                    <li
                      key={topping.name}
                      className="text-[15px] text-ink/80 leading-snug"
                    >
                      {topping.name}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Option groups */}
              {menuOptionGroups.map((group) => (
                <div key={group.id}>
                  <h3 className="font-baloo font-bold text-xl text-ink">
                    {group.title}
                  </h3>
                  <div className="relative h-[3px] w-full bg-ink/10 mt-3 mb-5">
                    <motion.span
                      className="absolute left-0 top-0 h-full w-12 bg-matcha origin-left"
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: 1 }}
                      transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
                    />
                  </div>
                  <ul className="space-y-3">
                    {group.options.map((option) => (
                      <li key={option.name}>
                        <div className="flex items-baseline">
                          <span className="text-[15px] text-ink">
                            {option.name}
                          </span>
                          {option.extra ? (
                            <>
                              <span className="flex-1 mx-2 mb-1 border-b border-dotted border-ink/20" />
                              <span className="font-mono text-[13px] text-orange-accent whitespace-nowrap tabular-nums">
                                +{k(option.extra.replace("+", ""))}
                              </span>
                            </>
                          ) : (
                            <span className="ml-2 font-mono text-[11px] uppercase tracking-wide text-ink/35">
                              Mặc định
                            </span>
                          )}
                        </div>
                        {option.description && option.extra && (
                          <p className="text-xs text-ink/45 mt-0.5">
                            {option.description}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* signature footnote */}
            {hasSignature && (
              <p className="font-mono text-xs text-ink/50 mt-12 pt-6 border-t border-ink/10">
                <span className="text-orange-accent">✳</span> Món đặc trưng của
                Lơ Tơ Mơ · pha thủ công theo công thức riêng
              </p>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
