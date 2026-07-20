"use client";

import { Reveal, StaggerParent, StaggerItem, fadeUp } from "./Motion";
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

/* editorial split — Best Seller top-left, Must Try top-right, balanced item counts */
const leftIds = ["best-seller", "tra-sua-nguyen-la", "tra-nguyen-ban"];
const rightIds = ["must-try", "matcha-fusion", "cacao", "tra-trai-cay"];
const byId = Object.fromEntries(menuCategories.map((c) => [c.id, c]));
const numberOf = Object.fromEntries(
  menuCategories.map((c, i) => [c.id, String(i + 1).padStart(2, "0")])
);

function ItemRow({ item }: { item: MenuItem }) {
  return (
    <li className="group">
      <div className="flex items-baseline">
        <span className="text-[17px] text-ink group-hover:text-matcha transition-colors">
          {item.name}
        </span>
        {item.tag && (
          <span className="ml-2 font-mono text-[10px] uppercase tracking-wider text-orange-accent border border-orange-accent/50 px-1.5 py-px whitespace-nowrap">
            {item.tag}
          </span>
        )}
        <span className="flex-1 mx-2 mb-1 border-b border-dotted border-ink/25 group-hover:border-matcha/50 transition-colors" />
        <span className="font-mono text-[15px] text-ink group-hover:text-matcha tabular-nums whitespace-nowrap transition-colors">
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
    <div>
      <span className="font-mono text-xs tracking-widest text-orange-accent">
        {numberOf[category.id]}
      </span>
      <div className="flex items-baseline justify-between gap-3 mt-1">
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
      {/* hairline rule with a short matcha accent */}
      <div className="relative h-[3px] w-full bg-ink/10 mt-3 mb-5">
        <span className="absolute left-0 top-0 h-full w-12 bg-matcha" />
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
  const left = leftIds.map((id) => byId[id]);
  const right = rightIds.map((id) => byId[id]);

  return (
    <section id="menu" className="py-24 md:py-32 bg-paper overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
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

        {/* Two-column editorial */}
        <div className="grid md:grid-cols-2 md:divide-x-2 divide-ink/10 mt-14">
          <StaggerParent className="space-y-12 md:pr-14">
            {left.map((category) => (
              <StaggerItem key={category.id} variants={fadeUp}>
                <CategoryBlock category={category} />
              </StaggerItem>
            ))}
          </StaggerParent>
          <StaggerParent className="space-y-12 md:pl-14 mt-12 md:mt-0">
            {right.map((category) => (
              <StaggerItem key={category.id} variants={fadeUp}>
                <CategoryBlock category={category} />
              </StaggerItem>
            ))}
          </StaggerParent>
        </div>

        {/* Extras: topping + options */}
        <Reveal className="mt-16 pt-12 border-t-2 border-ink/10">
          <div className="grid md:grid-cols-3 gap-10 md:gap-14">
            {/* Topping */}
            <div>
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-baloo font-bold text-xl text-ink">Topping</h3>
                <span className="font-mono text-[11px] uppercase tracking-wide text-orange-accent whitespace-nowrap">
                  Đồng giá +5
                </span>
              </div>
              <div className="relative h-[3px] w-full bg-ink/10 mt-3 mb-5">
                <span className="absolute left-0 top-0 h-full w-12 bg-matcha" />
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
                  <span className="absolute left-0 top-0 h-full w-12 bg-matcha" />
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
        </Reveal>
      </div>
    </section>
  );
}
