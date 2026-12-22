"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GameModal from "./GameModal";
import MatchaPuzzle from "./MatchaPuzzle";
import BobaJump from "./BobaJump";
import MatchaFlow from "./MatchaFlow";
import MatchaStack from "./MatchaStack";

const games = [
  {
    id: "puzzle",
    name: "Matcha Puzzle",
    emoji: "🧩",
    desc: "Xếp khối vào lưới 8x8",
    component: MatchaPuzzle,
  },
  {
    id: "stack",
    name: "Matcha Stack",
    emoji: "🏯",
    desc: "Xếp chồng thật cao",
    component: MatchaStack,
  },
  {
    id: "boba",
    name: "Boba Jump",
    emoji: "🧋",
    desc: "Nhảy lên vô tận",
    component: BobaJump,
  },
  {
    id: "flow",
    name: "Matcha Flow",
    emoji: "🍃",
    desc: "Bay qua chướng ngại",
    component: MatchaFlow,
  },
];

// Dark sections: only the footer (ink) now — the rest are paper
const DARK_SELECTORS = ["footer"];

function useOnDarkBackground() {
  const [onDark, setOnDark] = useState(true);

  useEffect(() => {
    const check = () => {
      // The button sits at bottom-right, so check what section overlaps
      // with the vertical position near the bottom of the viewport
      const checkY = window.scrollY + window.innerHeight - 48;

      let isDark = false;
      for (const selector of DARK_SELECTORS) {
        const el = document.querySelector(selector);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        /* mobile: footer ở trang trượt ngang khác thì bỏ qua */
        if (rect.left >= window.innerWidth || rect.right <= 0) continue;
        const top = rect.top + window.scrollY;
        const bottom = top + rect.height;
        if (checkY >= top && checkY <= bottom) {
          isDark = true;
          break;
        }
      }
      setOnDark(isDark);
    };

    check();

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          check();
          ticking = false;
        });
        ticking = true;
      }
    };

    /* capture: trên mobile nội dung cuộn trong Panel chứ không phải window */
    document.addEventListener("scroll", onScroll, {
      passive: true,
      capture: true,
    });
    window.addEventListener("resize", check);
    return () => {
      document.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", check);
    };
  }, []);

  return onDark;
}

export default function GameSelector() {
  const [open, setOpen] = useState(false);
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const [hovered, setHovered] = useState(false);
  const onDark = useOnDarkBackground();

  const ActiveComponent = games.find((g) => g.id === activeGame)?.component;

  return (
    <>
      {/* Floating game button */}
      {/* mobile: nâng lên khỏi thanh tab dưới */}
      <div className="fixed bottom-[calc(5.5rem+env(safe-area-inset-bottom))] right-5 md:bottom-6 md:right-6 z-50 flex items-center">
        {/* Expanding label */}
        <AnimatePresence>
          {hovered && (
            <motion.span
              className={`absolute right-full mr-3 text-sm px-4 py-2 rounded-full whitespace-nowrap shadow-lg transition-colors duration-300 ${
                onDark
                  ? "bg-white text-green-deeper"
                  : "bg-green-deeper text-white"
              }`}
              initial={{ opacity: 0, x: 10, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 10, scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              Chơi game nè!
            </motion.span>
          )}
        </AnimatePresence>

        {/* Glow ring - green */}
        <motion.div
          className="absolute inset-0 rounded-full bg-green-primary/30"
          animate={{
            scale: [1, 1.6, 1],
            opacity: onDark ? [0, 0, 0] : [0.4, 0, 0.4],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
        {/* Glow ring - white */}
        <motion.div
          className="absolute inset-0 rounded-full bg-white/30"
          animate={{
            scale: [1, 1.6, 1],
            opacity: onDark ? [0.4, 0, 0.4] : [0, 0, 0],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />

        {/* Main button */}
        <motion.button
          onClick={() => setOpen(true)}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="relative w-16 h-16 rounded-full flex items-center justify-center overflow-hidden"
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.92 }}
          animate={{ y: [0, -5, 0] }}
          transition={{
            y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
          }}
          aria-label="Mở mini game"
        >
          {/* Green layer (default) */}
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-br from-green-primary to-green-deeper shadow-xl shadow-green-primary/40"
            animate={{ opacity: onDark ? 0 : 1 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          />

          {/* White layer (on dark bg) */}
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-br from-white to-cream shadow-xl shadow-white/20"
            animate={{ opacity: onDark ? 1 : 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          />

          {/* Inner shine */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-t from-transparent via-white/10 to-white/20" />

          {/* Icon */}
          <motion.svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            className="relative z-10"
            animate={{ color: onDark ? "#026b33" : "#ffffff" }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            <path
              d="M6 11H8M7 10V12"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="16" cy="10" r="1" fill="currentColor" />
            <circle cx="18" cy="12" r="1" fill="currentColor" />
            <path
              d="M4 8C4 6.895 4.895 6 6 6H18C19.105 6 20 6.895 20 8V14C20 15.657 18.657 17 17 17H14L12 19L10 17H7C5.343 17 4 15.657 4 14V8Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </motion.svg>

          {/* Dot notification */}
          <motion.span
            className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full border-2 border-white flex items-center justify-center"
            animate={{
              backgroundColor: onDark ? "#04a04d" : "#facc15",
            }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            <motion.span
              className="text-[8px] font-bold"
              animate={{ color: onDark ? "#ffffff" : "#713f12" }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            >
              4
            </motion.span>
          </motion.span>
        </motion.button>
      </div>

      {/* Game selector modal */}
      <GameModal open={open && !activeGame} onClose={() => setOpen(false)}>
        <div className="p-6">
          <div className="text-center mb-6">
            <div className="w-12 h-12 bg-green-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                className="text-green-primary"
              >
                <path
                  d="M6 11H8M7 10V12"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <circle cx="16" cy="10" r="1" fill="currentColor" />
                <circle cx="18" cy="12" r="1" fill="currentColor" />
                <path
                  d="M4 8C4 6.895 4.895 6 6 6H18C19.105 6 20 6.895 20 8V14C20 15.657 18.657 17 17 17H14L12 19L10 17H7C5.343 17 4 15.657 4 14V8Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h2 className="text-2xl text-green-deeper">Góc Giải Trí</h2>
            <p className="text-foreground/50 text-sm mt-1">
              Chọn trò chơi bạn thích!
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {games.map((game, i) => (
              <motion.button
                key={game.id}
                onClick={() => setActiveGame(game.id)}
                className="group bg-white rounded-2xl p-5 text-center border border-cream-dark/60 hover:border-green-primary/30 transition-colors relative overflow-hidden"
                whileHover={{
                  y: -6,
                  boxShadow: "0 12px 28px rgba(4,160,77,0.12)",
                }}
                whileTap={{ scale: 0.96 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-green-primary/0 to-green-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10">
                  <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform duration-300 inline-block">
                    {game.emoji}
                  </span>
                  <span className="text-green-deeper text-base block">
                    {game.name}
                  </span>
                  <span className="text-foreground/40 text-xs block mt-1.5">
                    {game.desc}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </GameModal>

      {/* Active game modal */}
      <GameModal open={!!activeGame} onClose={() => setActiveGame(null)}>
        {ActiveComponent && <ActiveComponent />}
      </GameModal>
    </>
  );
}
