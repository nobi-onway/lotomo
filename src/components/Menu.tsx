"use client";

import { Reveal, StaggerParent, StaggerItem, scaleUp, motion } from "./Motion";

const menuItems = [
  {
    name: "Matcha Latte",
    description: "Matcha Uji nguyên chất kết hợp sữa tươi béo ngậy",
    price: "55.000",
    tag: "Bán chạy",
  },
  {
    name: "Trà Sữa Matcha Trân Châu",
    description: "Matcha latte với trân châu đường đen tự làm",
    price: "59.000",
    tag: "Đặc biệt",
  },
  {
    name: "Hojicha Latte",
    description: "Trà rang Hojicha thơm nồng với sữa tươi",
    price: "55.000",
    tag: null,
  },
  {
    name: "Matcha Đào",
    description: "Matcha đá xay với đào tươi theo mùa",
    price: "65.000",
    tag: "Mới",
  },
  {
    name: "Genmaicha",
    description: "Trà xanh Nhật Bản kết hợp gạo rang truyền thống",
    price: "45.000",
    tag: null,
  },
  {
    name: "Matcha Affogato",
    description: "Matcha shot nóng dội lên kem vanilla tự làm",
    price: "69.000",
    tag: "Đặc biệt",
  },
];

export default function Menu() {
  return (
    <section id="menu" className="py-24 md:py-32 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <Reveal className="text-center mb-16">
          <p className="text-green-primary text-lg tracking-wide mb-3">
            Thực Đơn
          </p>
          <h2 className="text-4xl md:text-5xl text-green-deeper">
            Tinh Hoa Matcha
          </h2>
          <div className="w-12 h-px bg-green-primary mx-auto mt-6" />
          <p className="text-foreground/60 text-lg mt-6 max-w-lg mx-auto">
            Mỗi món nước được pha chế thủ công từ nguyên liệu tươi, mang đến
            hương vị chân thực nhất
          </p>
        </Reveal>

        {/* Menu grid */}
        <StaggerParent className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((item) => (
            <StaggerItem key={item.name} variants={scaleUp}>
              <motion.div
                className="group bg-white rounded-2xl overflow-hidden relative h-full border border-cream-dark/50"
                whileHover={{
                  y: -8,
                  boxShadow: "0 20px 40px rgba(4, 160, 77, 0.1)",
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Image area - compact */}
                <div className="relative w-full aspect-[4/3] bg-gradient-to-br from-green-primary/10 via-green-light/15 to-green-accent/10 flex items-center justify-center group-hover:from-green-primary/15 group-hover:via-green-light/20 group-hover:to-green-accent/15 transition-all duration-500">
                  {item.tag && (
                    <span className="absolute top-3 left-3 bg-green-primary text-white text-sm px-3 py-1 rounded-full z-10">
                      {item.tag}
                    </span>
                  )}
                  <svg
                    width="44"
                    height="44"
                    viewBox="0 0 48 48"
                    fill="none"
                    className="text-green-primary/25 group-hover:text-green-primary/40 transition-colors duration-500"
                  >
                    <circle
                      cx="24"
                      cy="28"
                      r="14"
                      fill="currentColor"
                      fillOpacity="0.3"
                    />
                    <ellipse
                      cx="24"
                      cy="28"
                      rx="14"
                      ry="4"
                      fill="currentColor"
                      fillOpacity="0.5"
                    />
                    <path
                      d="M38 28C40 28 42 26 42 24C42 22 40 20 38 20"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                {/* Content area */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="text-lg text-green-deeper leading-snug">
                      {item.name}
                    </h3>
                    <span className="text-green-primary text-lg whitespace-nowrap">
                      {item.price}
                      <span className="text-xs text-foreground/40 ml-0.5">đ</span>
                    </span>
                  </div>
                  <p className="text-sm text-foreground/50 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerParent>
      </div>
    </section>
  );
}
