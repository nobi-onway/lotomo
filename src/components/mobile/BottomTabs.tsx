"use client";

import { motion } from "framer-motion";
import { sections } from "@/data/nav";

/* Thanh tab dưới — thay cho nút hamburger trên mobile.
   Mỗi tab là một trang của ấn phẩm; tab đang đọc được "in" nền mực. */
export default function BottomTabs({
  active,
  onSelect,
}: {
  active: number;
  onSelect: (index: number) => void;
}) {
  return (
    <nav
      aria-label="Mục lục"
      className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-ink bg-paper pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {/* rule kép cho khớp folio của các trang */}
      <div className="absolute inset-x-0 top-[3px] h-px bg-ink/25" />

      <ul className="grid grid-cols-5">
        {sections.map((s, i) => {
          const isActive = i === active;
          return (
            <li
              key={s.id}
              className={`relative ${i > 0 ? "border-l border-ink/15" : ""}`}
            >
              {isActive && (
                <motion.span
                  layoutId="tab-ink"
                  aria-hidden
                  className="absolute inset-0 bg-ink"
                  transition={{ type: "spring", stiffness: 420, damping: 38 }}
                />
              )}
              <button
                type="button"
                onClick={() => onSelect(i)}
                aria-current={isActive ? "page" : undefined}
                className={`relative z-10 flex w-full flex-col items-center gap-1 px-1 py-2.5 font-mono uppercase transition-colors duration-200 ${
                  isActive ? "text-paper" : "text-ink/55"
                }`}
              >
                <span
                  className={`whitespace-nowrap text-[9px] leading-none tracking-wide ${
                    isActive ? "text-orange-accent" : "text-ink/35"
                  }`}
                >
                  {s.rubric}
                </span>
                <span className="whitespace-nowrap text-[10px] leading-none tracking-wide">
                  {s.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
