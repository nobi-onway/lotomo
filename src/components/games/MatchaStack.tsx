"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { useHighScore, type GameState } from "./useGameCanvas";

const W = 360;
const H = 560;
const BASE_W = 200;
const BLOCK_H = 22;
const START_SPEED = 2.5;
const PERFECT_THRESHOLD = 3;

const LAYER_COLORS = [
  { fill: "#04a04d", top: "#2fc06e", shadow: "#026b33" },
  { fill: "#3d7a4f", top: "#5aa06e", shadow: "#2a5e3a" },
  { fill: "#2a8a5a", top: "#5cc08a", shadow: "#1e6b44" },
  { fill: "#7eddaa", top: "#a5ecc5", shadow: "#5bc48e" },
  { fill: "#3d6b50", top: "#6a9a78", shadow: "#2d5040" },
  { fill: "#04a04d", top: "#2fc06e", shadow: "#026b33" },
];

type Block = {
  x: number;
  w: number;
  colorIdx: number;
};

type FallingBlock = Block & {
  y: number;
  targetY: number;
  settled: boolean;
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
};

export default function MatchaStack() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<GameState>("idle");
  const [score, setScore] = useState(0);
  const { highScore, saveHighScore } = useHighScore("lotomo-stack");

  const stateRef = useRef({
    stack: [] as Block[],
    currentBlock: { x: 0, w: BASE_W, dir: 1 },
    speed: START_SPEED,
    score: 0,
    combo: 0,
    cameraY: 0,
    falling: [] as FallingBlock[],
    particles: [] as Particle[],
    perfectText: null as { y: number; opacity: number; text: string } | null,
    gameState: "idle" as GameState,
  });

  const animRef = useRef(0);

  const currentY = useCallback(() => {
    const s = stateRef.current;
    return H - 60 - (s.stack.length + 1) * BLOCK_H;
  }, []);

  const spawnParticles = useCallback(
    (x: number, y: number, w: number, color: string, count: number) => {
      const s = stateRef.current;
      for (let i = 0; i < count; i++) {
        s.particles.push({
          x: x + Math.random() * w,
          y: y + Math.random() * BLOCK_H,
          vx: (Math.random() - 0.5) * 4,
          vy: -Math.random() * 3 - 1,
          size: 2 + Math.random() * 4,
          color,
          life: 1,
        });
      }
    },
    []
  );

  const gameLoop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const s = stateRef.current;
    if (s.gameState !== "playing") return;

    ctx.clearRect(0, 0, W, H);

    // Background gradient
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#e8f5e9");
    grad.addColorStop(1, "#f5f0e8");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Camera - smoothly follow stack height
    const targetCam = Math.max(0, (s.stack.length - 15) * BLOCK_H);
    s.cameraY += (targetCam - s.cameraY) * 0.08;
    const cam = s.cameraY;

    // Ground
    const groundY = H - 60 + cam;
    ctx.fillStyle = "#d4c5a9";
    ctx.fillRect(0, H - 60, W, 60);
    ctx.fillStyle = "#c0a080";
    ctx.fillRect(0, H - 60, W, 3);

    // Draw stacked blocks (3D isometric feel)
    for (let i = 0; i < s.stack.length; i++) {
      const block = s.stack[i];
      const y = H - 60 - (i + 1) * BLOCK_H + cam;
      if (y > H + 30 || y < -30) continue;
      const color = LAYER_COLORS[block.colorIdx % LAYER_COLORS.length];

      // Shadow
      ctx.fillStyle = color.shadow;
      ctx.fillRect(block.x, y + BLOCK_H - 3, block.w, 3);

      // Body
      ctx.fillStyle = color.fill;
      ctx.fillRect(block.x, y, block.w, BLOCK_H);

      // Top highlight
      ctx.fillStyle = color.top;
      ctx.fillRect(block.x, y, block.w, 4);

      // Left edge highlight
      ctx.fillStyle = color.top;
      ctx.globalAlpha = 0.3;
      ctx.fillRect(block.x, y, 3, BLOCK_H);
      ctx.globalAlpha = 1;
    }

    // Draw falling cut-off blocks
    for (let i = s.falling.length - 1; i >= 0; i--) {
      const f = s.falling[i];
      if (!f.settled) {
        f.y += 4;
        f.settled = f.y > H + 50;
      }
      if (f.settled) {
        s.falling.splice(i, 1);
        continue;
      }

      const color = LAYER_COLORS[f.colorIdx % LAYER_COLORS.length];
      ctx.globalAlpha = Math.max(0, 1 - (f.y - f.targetY) / 200);
      ctx.fillStyle = color.fill;
      ctx.fillRect(f.x, f.y + cam, f.w, BLOCK_H);
      ctx.globalAlpha = 1;
    }

    // Move current block
    const cy = currentY() + cam;
    s.currentBlock.x += s.speed * s.currentBlock.dir;

    // Bounce off walls
    if (s.currentBlock.x + s.currentBlock.w > W) {
      s.currentBlock.dir = -1;
      s.currentBlock.x = W - s.currentBlock.w;
    }
    if (s.currentBlock.x < 0) {
      s.currentBlock.dir = 1;
      s.currentBlock.x = 0;
    }

    // Draw current block
    const curColor = LAYER_COLORS[(s.stack.length) % LAYER_COLORS.length];
    ctx.fillStyle = curColor.fill;
    ctx.fillRect(s.currentBlock.x, cy, s.currentBlock.w, BLOCK_H);
    ctx.fillStyle = curColor.top;
    ctx.fillRect(s.currentBlock.x, cy, s.currentBlock.w, 4);

    // Particles
    for (let i = s.particles.length - 1; i >= 0; i--) {
      const p = s.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.15;
      p.life -= 0.02;

      if (p.life <= 0) {
        s.particles.splice(i, 1);
        continue;
      }

      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y + cam, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Perfect text
    if (s.perfectText) {
      s.perfectText.y -= 0.8;
      s.perfectText.opacity -= 0.015;

      if (s.perfectText.opacity > 0) {
        ctx.globalAlpha = s.perfectText.opacity;
        ctx.fillStyle = "#04a04d";
        ctx.font = "bold 22px Itim, cursive";
        ctx.textAlign = "center";
        ctx.fillText(s.perfectText.text, W / 2, s.perfectText.y + cam);
        ctx.textAlign = "start";
        ctx.globalAlpha = 1;
      } else {
        s.perfectText = null;
      }
    }

    // HUD
    ctx.fillStyle = "#026b33";
    ctx.font = "22px Itim, cursive";
    ctx.fillText(`${s.score} điểm`, 14, 32);

    if (s.combo > 1) {
      ctx.fillStyle = "#f59e0b";
      ctx.font = "16px Itim, cursive";
      ctx.fillText(`x${s.combo} Combo!`, 14, 54);
    }

    animRef.current = requestAnimationFrame(gameLoop);
  }, [currentY, spawnParticles]);

  const dropBlock = useCallback(() => {
    const s = stateRef.current;
    if (s.gameState !== "playing") return;

    const cur = s.currentBlock;
    const prev = s.stack.length > 0 ? s.stack[s.stack.length - 1] : { x: W / 2 - BASE_W / 2, w: BASE_W };

    // Calculate overlap
    const overlapLeft = Math.max(cur.x, prev.x);
    const overlapRight = Math.min(cur.x + cur.w, prev.x + prev.w);
    const overlapW = overlapRight - overlapLeft;

    if (overlapW <= 0) {
      // Missed completely
      s.gameState = "over";
      setGameState("over");
      saveHighScore(s.score);
      return;
    }

    const isPerfect = Math.abs(cur.x - prev.x) < PERFECT_THRESHOLD && Math.abs(cur.w - prev.w) < PERFECT_THRESHOLD;

    if (isPerfect) {
      // Perfect placement - keep same width
      s.combo++;
      s.score += 2 * s.combo;
      s.stack.push({
        x: prev.x,
        w: prev.w,
        colorIdx: s.stack.length % LAYER_COLORS.length,
      });

      const y = H - 60 - s.stack.length * BLOCK_H;
      spawnParticles(prev.x, y, prev.w, "#facc15", 15);

      const comboText = s.combo >= 5 ? `Hoàn hảo x${s.combo}!` : s.combo >= 3 ? `Tuyệt vời x${s.combo}!` : "Chuẩn!";
      s.perfectText = { y: y - 10, opacity: 1, text: comboText };

      s.currentBlock = {
        x: 0,
        w: prev.w,
        dir: s.stack.length % 2 === 0 ? 1 : -1,
      };
    } else {
      // Normal - cut off excess
      s.combo = 0;
      s.score++;

      // Cut-off piece falls
      if (cur.x < prev.x) {
        // Cut left side
        const cutW = prev.x - cur.x;
        s.falling.push({
          x: cur.x,
          w: cutW,
          y: H - 60 - (s.stack.length + 1) * BLOCK_H,
          targetY: H - 60 - (s.stack.length + 1) * BLOCK_H,
          colorIdx: s.stack.length % LAYER_COLORS.length,
          settled: false,
        });
      }
      if (cur.x + cur.w > prev.x + prev.w) {
        // Cut right side
        const cutX = prev.x + prev.w;
        const cutW = cur.x + cur.w - cutX;
        s.falling.push({
          x: cutX,
          w: cutW,
          y: H - 60 - (s.stack.length + 1) * BLOCK_H,
          targetY: H - 60 - (s.stack.length + 1) * BLOCK_H,
          colorIdx: s.stack.length % LAYER_COLORS.length,
          settled: false,
        });
      }

      s.stack.push({
        x: overlapLeft,
        w: overlapW,
        colorIdx: s.stack.length % LAYER_COLORS.length,
      });

      s.currentBlock = {
        x: 0,
        w: overlapW,
        dir: s.stack.length % 2 === 0 ? 1 : -1,
      };
    }

    setScore(s.score);
    // Speed up gradually
    s.speed = START_SPEED + s.stack.length * 0.08;
  }, [saveHighScore, spawnParticles]);

  const startGame = useCallback(() => {
    const s = stateRef.current;
    s.stack = [];
    s.currentBlock = { x: 0, w: BASE_W, dir: 1 };
    s.speed = START_SPEED;
    s.score = 0;
    s.combo = 0;
    s.cameraY = 0;
    s.falling = [];
    s.particles = [];
    s.perfectText = null;
    s.gameState = "playing";

    // First block placed automatically as base
    s.stack.push({
      x: W / 2 - BASE_W / 2,
      w: BASE_W,
      colorIdx: 0,
    });

    setScore(0);
    setGameState("playing");
    animRef.current = requestAnimationFrame(gameLoop);
  }, [gameLoop]);

  // Tap = drop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const onTap = (e: Event) => {
      e.preventDefault();
      dropBlock();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        dropBlock();
      }
    };

    canvas.addEventListener("touchstart", onTap, { passive: false });
    canvas.addEventListener("mousedown", onTap);
    window.addEventListener("keydown", onKey);

    return () => {
      canvas.removeEventListener("touchstart", onTap);
      canvas.removeEventListener("mousedown", onTap);
      window.removeEventListener("keydown", onKey);
    };
  }, [dropBlock]);

  useEffect(() => () => cancelAnimationFrame(animRef.current), []);

  return (
    <div className="flex flex-col items-center">
      <div className="px-5 pt-5 pb-3 w-full">
        <h3 className="text-xl text-green-deeper text-center">Matcha Stack</h3>
        <p className="text-sm text-foreground/50 text-center mt-1">
          Chạm để đặt, xếp chồng thật cao!
        </p>
      </div>

      <div className="relative w-full flex justify-center px-4 pb-2">
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          className="w-full max-w-[360px] rounded-xl border border-cream-dark"
          style={{ touchAction: "none" }}
        />

        {gameState === "idle" && (
          <div className="absolute inset-0 flex items-center justify-center mx-4">
            <div className="text-center bg-white/90 backdrop-blur rounded-2xl p-8 mx-4">
              <p className="text-3xl mb-2">🏯</p>
              <p className="text-green-deeper text-lg mb-1">Matcha Stack</p>
              <p className="text-foreground/50 text-sm mb-4">
                Chạm đúng lúc để xếp chồng! Càng chuẩn càng cao điểm.
              </p>
              {highScore > 0 && (
                <p className="text-green-primary text-sm mb-3">
                  Kỷ lục: {highScore} điểm
                </p>
              )}
              <button
                onClick={startGame}
                className="px-6 py-2.5 bg-green-primary text-white rounded-full hover:bg-green-light transition-colors"
              >
                Bắt Đầu
              </button>
            </div>
          </div>
        )}

        {gameState === "over" && (
          <div className="absolute inset-0 flex items-center justify-center mx-4">
            <div className="text-center bg-white/90 backdrop-blur rounded-2xl p-8 mx-4">
              <p className="text-3xl mb-2">🍵</p>
              <p className="text-green-deeper text-lg mb-1">
                {score >= 30 ? "Tuyệt Vời!" : score >= 15 ? "Giỏi Lắm!" : "Hết Lượt!"}
              </p>
              <p className="text-green-primary text-2xl mb-1">{score} điểm</p>
              <p className="text-foreground/50 text-sm mb-1">
                {stateRef.current.stack.length} tầng
              </p>
              {score >= highScore && score > 0 && (
                <p className="text-yellow-600 text-sm mb-2">Kỷ lục mới!</p>
              )}
              <p className="text-foreground/40 text-sm mb-4">
                Kỷ lục: {highScore} điểm
              </p>
              <button
                onClick={startGame}
                className="px-6 py-2.5 bg-green-primary text-white rounded-full hover:bg-green-light transition-colors"
              >
                Chơi Lại
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-4 justify-center py-3 text-xs text-foreground/50">
        <span>Tap / Space = Đặt khối</span>
        <span>|</span>
        <span>Đặt chuẩn = Combo!</span>
      </div>
    </div>
  );
}
