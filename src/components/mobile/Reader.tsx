"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import BottomTabs from "./BottomTabs";
import { sections } from "@/data/nav";

/* Bố cục đọc trên mobile: các Panel xếp ngang, trượt ngang để đổi trang,
   trượt dọc để đọc trong trang. Từ md trở lên `main` trở lại luồng dọc
   bình thường (Panel dùng `md:contents` nên biến mất khỏi layout). */
export default function Reader({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  const goTo = useCallback((index: number) => {
    const el = ref.current;
    if (!el) return;

    const panels = el.querySelectorAll<HTMLElement>("[data-panel]");
    const target = panels[index];
    if (!target) return;

    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;

    /* mở lại một trang thì đọc từ đầu trang */
    target.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
    el.scrollTo({
      left: index * el.clientWidth,
      behavior: smooth ? "smooth" : "auto",
    });
  }, []);

  /* tab đang sáng bám theo vị trí trượt ngang */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const sync = () => {
      raf = 0;
      const width = el.clientWidth;
      if (!width) return;
      const index = Math.round(el.scrollLeft / width);
      setActive(Math.min(sections.length - 1, Math.max(0, index)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sync);
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  /* link #anchor trong nội dung: trượt sang đúng trang thay vì nhảy trong DOM */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onClick = (e: MouseEvent) => {
      if (!window.matchMedia("(max-width: 767px)").matches) return;

      const anchor = (e.target as HTMLElement | null)?.closest?.(
        'a[href^="#"]',
      ) as HTMLAnchorElement | null;
      if (!anchor) return;

      const id = anchor.getAttribute("href")?.slice(1);
      if (!id) return;

      const panels = Array.from(el.querySelectorAll<HTMLElement>("[data-panel]"));
      const index = panels.findIndex(
        (p) => p.dataset.panel === id || p.querySelector(`#${CSS.escape(id)}`),
      );
      if (index < 0) return;

      e.preventDefault();
      goTo(index);
    };

    el.addEventListener("click", onClick);
    return () => el.removeEventListener("click", onClick);
  }, [goTo]);

  return (
    <>
      <main
        ref={ref}
        className="reader flex h-[100dvh] w-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain scroll-smooth motion-reduce:scroll-auto md:block md:h-auto md:overflow-visible"
      >
        {children}
      </main>
      <BottomTabs active={active} onSelect={goTo} />
    </>
  );
}
