"use client";

import { Reveal, StaggerParent, StaggerItem, fadeUp } from "./Motion";
import { ZigzagLine } from "./icons/Doodle";
import {
  menuCategories,
  toppings,
  menuOptionGroups,
  type MenuItem,
} from "@/data/menu";

function ItemPrice({ item }: { item: MenuItem }) {
  if (item.priceM && item.priceL) {
    return (
      <span className="text-right whitespace-nowrap leading-tight font-mono">
        <span className="block text-orange-accent text-sm">
          M {item.priceM}
        </span>
        <span className="block text-orange-accent text-sm">
          L {item.priceL}
        </span>
      </span>
    );
  }

  return (
    <span className="font-mono text-orange-accent text-base whitespace-nowrap">
      {item.price}
    </span>
  );
}

export default function Menu() {
  return (
    <section id="menu" className="py-24 md:py-32 bg-paper overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <Reveal className="text-center mb-16">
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
        </Reveal>

        {/* Menu categories */}
        <div className="space-y-16">
          {menuCategories.map((category) => (
            <div key={category.id}>
              <Reveal className="mb-6">
                <div className="flex items-baseline gap-3">
                  <h3 className="font-baloo font-bold text-2xl md:text-3xl text-ink">
                    {category.title}
                  </h3>
                  {category.note && (
                    <span className="font-mono text-xs uppercase text-ink/40 border border-ink/20 rounded-full px-2 py-0.5">
                      {category.note}
                    </span>
                  )}
                </div>
                <ZigzagLine className="text-matcha w-28 mt-1" />
              </Reveal>

              <StaggerParent className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {category.items.map((item) => (
                  <StaggerItem key={item.name} variants={fadeUp}>
                    <div className="bg-paper p-5 h-full border-2 border-ink sticker-shadow-sm flex items-start justify-between gap-3 hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition-all duration-150">
                      <div>
                        <h4 className="text-lg text-ink leading-snug">
                          {item.name}
                        </h4>
                        {item.description && (
                          <p className="text-sm text-ink/50 leading-relaxed mt-1">
                            {item.description}
                          </p>
                        )}
                      </div>
                      <ItemPrice item={item} />
                    </div>
                  </StaggerItem>
                ))}
              </StaggerParent>
            </div>
          ))}
        </div>

        {/* Topping */}
        <div className="mt-16">
          <Reveal className="mb-6">
            <h3 className="font-baloo font-bold text-2xl md:text-3xl text-ink">
              Topping
            </h3>
            <ZigzagLine className="text-orange-accent w-28 mt-1" />
          </Reveal>
          <StaggerParent className="flex flex-wrap gap-3">
            {toppings.map((topping) => (
              <StaggerItem key={topping.name} variants={fadeUp}>
                <div className="bg-paper px-5 py-2.5 border-2 border-ink sticker-shadow-sm flex items-center gap-2 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all duration-150">
                  <span className="text-ink">{topping.name}</span>
                  <span className="font-mono text-orange-accent text-sm">
                    {topping.price}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </StaggerParent>
        </div>

        {/* Options */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          {menuOptionGroups.map((group) => (
            <div key={group.id}>
              <Reveal className="mb-4">
                <h3 className="font-baloo font-bold text-xl text-ink">
                  {group.title}
                </h3>
                <ZigzagLine className="text-matcha w-20 mt-1" />
              </Reveal>
              <StaggerParent className="space-y-3">
                {group.options.map((option) => (
                  <StaggerItem key={option.name} variants={fadeUp}>
                    <div className="bg-paper p-4 border-2 border-ink sticker-shadow-sm flex items-start justify-between gap-3">
                      <div>
                        <span className="text-ink">{option.name}</span>
                        {option.description && (
                          <p className="text-sm text-ink/50 mt-0.5">
                            {option.description}
                          </p>
                        )}
                      </div>
                      {option.extra && (
                        <span className="font-mono text-orange-accent text-sm whitespace-nowrap">
                          {option.extra}
                        </span>
                      )}
                    </div>
                  </StaggerItem>
                ))}
              </StaggerParent>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
