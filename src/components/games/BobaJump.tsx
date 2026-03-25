"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { useHighScore, type GameState } from "./useGameCanvas";

const W = 360;
const H = 560;
const PLAYER_R = 14;
const PLAT_W = 70;
const PLAT_H = 12;
const GRAVITY = 0.35;
const JUMP_VEL = -10;
const LEAF_SIZE = 18;

const COLORS = {
  bg: "#f5f0e8",
  player: "#3d2b1f",
  playerShine: "rgba(255,255,255,0.35)",
  platform: "#04a04d",
  platformLight: "#2fc06e",
  platformBreak: "#c0a080",
  leaf: "#04a04d",
  text: "#026b33",
};

type Platform = { x: number; y: number; breakable: boolean; touched: boolean };
type Leaf = { x: number; y: number; collected: boolean };

export default function BobaJump() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<GameState>("idle");
  const [score, setScore] = useState(0);
  const { highScore, saveHighScore } = useHighScore("lotomo-boba");

  const stateRef = useRef({
    playerX: W / 2,
    playerY: H - 100,
    velY: JUMP_VEL,
    platforms: [] as Platform[],
    leaves: [] as Leaf[],
    score: 0,
    cameraY: 0,
    maxHeight: 0,
    tiltX: 0,
    gameState: "idle" as GameState,
  });

  const animRef = useRef(0);

  const generatePlatforms = useCallback((startY: number, endY: number, arr: Platform[]) => {
    for (let y = startY; y > endY; y -= 55 + Math.random() * 35) {
      const breakable = Math.random() < 0.2;
      arr.push({
        x: Math.random() * (W - PLAT_W),
        y,
        breakable,
        touched: false,
      });
    }
  }, []);

  const generateLeaves = useCallback((startY: number, endY: number, arr: Leaf[]) => {
    for (let y = startY; y > endY; y -= 200 + Math.random() * 150) {
      arr.push({
        x: Math.random() * (W - LEAF_SIZE),
        y: y - 30,
        collected: false,
      });
    }
  }, []);

  const gameLoop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const s = stateRef.current;
    if (s.gameState !== "playing") return;

    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = COLORS.bg;
    ctx.fillRect(0, 0, W, H);

    // Move player horizontally
    s.playerX += s.tiltX * 5;
    if (s.playerX < -PLAYER_R) s.playerX = W + PLAYER_R;
    if (s.playerX > W + PLAYER_R) s.playerX = -PLAYER_R;

    // Gravity
    s.velY += GRAVITY;
    s.playerY += s.velY;

    // Camera
    if (s.playerY < H / 2) {
      const diff = H / 2 - s.playerY;
      s.cameraY += diff;
      s.playerY = H / 2;

      for (const p of s.platforms) p.y += diff;
      for (const l of s.leaves) l.y += diff;
    }

    // Score based on height
    const height = Math.floor(s.cameraY / 10);
    if (height > s.score) {
      s.score = height;
      setScore(s.score);
    }

    // Platform collision (only when falling)
    if (s.velY > 0) {
      for (const p of s.platforms) {
        if (
          s.playerY + PLAYER_R >= p.y &&
          s.playerY + PLAYER_R <= p.y + PLAT_H + s.velY &&
          s.playerX + PLAYER_R > p.x &&
          s.playerX - PLAYER_R < p.x + PLAT_W
        ) {
          if (p.breakable && !p.touched) {
            p.touched = true;
          } else if (!p.breakable) {
            s.velY = JUMP_VEL;
            s.playerY = p.y - PLAYER_R;
          }
        }
      }
    }

    // Collect leaves
    for (const l of s.leaves) {
      if (
        !l.collected &&
        Math.abs(s.playerX - l.x - LEAF_SIZE / 2) < PLAYER_R + LEAF_SIZE / 2 &&
        Math.abs(s.playerY - l.y - LEAF_SIZE / 2) < PLAYER_R + LEAF_SIZE / 2
      ) {
        l.collected = true;
        s.score += 10;
        setScore(s.score);
      }
    }

    // Remove off-screen platforms, generate new ones
    s.platforms = s.platforms.filter((p) => p.y < H + 50);
    s.leaves = s.leaves.filter((l) => l.y < H + 50);

    const topPlatY = Math.min(...s.platforms.map((p) => p.y));
    if (topPlatY > -50) {
      generatePlatforms(-50, -400, s.platforms);
      generateLeaves(-50, -400, s.leaves);
    }

    // Draw platforms
    for (const p of s.platforms) {
      if (p.breakable && p.touched) {
        ctx.globalAlpha = 0.4;
        ctx.fillStyle = COLORS.platformBreak;
      } else if (p.breakable) {
        ctx.fillStyle = COLORS.platformBreak;
      } else {
        ctx.fillStyle = COLORS.platform;
      }
      ctx.beginPath();
      ctx.roundRect(p.x, p.y, PLAT_W, PLAT_H, 6);
      ctx.fill();
      ctx.globalAlpha = 1;

      if (!p.breakable) {
        ctx.fillStyle = COLORS.platformLight;
        ctx.beginPath();
        ctx.roundRect(p.x + 4, p.y + 2, PLAT_W - 8, 4, 2);
        ctx.fill();
      }
    }

    // Draw leaves
    for (const l of s.leaves) {
      if (l.collected) continue;
      ctx.fillStyle = COLORS.leaf;
      ctx.globalAlpha = 0.7;
      ctx.beginPath();
      ctx.ellipse(l.x + LEAF_SIZE / 2, l.y + LEAF_SIZE / 2, LEAF_SIZE / 2, LEAF_SIZE / 3, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Draw player (boba ball)
    ctx.fillStyle = COLORS.player;
    ctx.beginPath();
    ctx.arc(s.playerX, s.playerY, PLAYER_R, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = COLORS.playerShine;
    ctx.beginPath();
    ctx.arc(s.playerX - 4, s.playerY - 4, 5, 0, Math.PI * 2);
    ctx.fill();

    // HUD
    ctx.fillStyle = COLORS.text;
    ctx.font = "20px Itim, cursive";
    ctx.fillText(`${s.score} điểm`, 12, 30);

    // Game over
    if (s.playerY > H + 50) {
      s.gameState = "over";
      setGameState("over");
      saveHighScore(s.score);
      return;
    }

    animRef.current = requestAnimationFrame(gameLoop);
  }, [generatePlatforms, generateLeaves, saveHighScore]);

  const startGame = useCallback(() => {
    const s = stateRef.current;
    s.playerX = W / 2;
    s.playerY = H - 100;
    s.velY = JUMP_VEL;
    s.cameraY = 0;
    s.score = 0;
    s.maxHeight = 0;
    s.tiltX = 0;
    s.platforms = [{ x: W / 2 - PLAT_W / 2, y: H - 60, breakable: false, touched: false }];
    s.leaves = [];
    generatePlatforms(H - 120, -200, s.platforms);
    generateLeaves(H - 120, -200, s.leaves);
    s.gameState = "playing";
    setScore(0);
    setGameState("playing");
    animRef.current = requestAnimationFrame(gameLoop);
  }, [gameLoop, generatePlatforms, generateLeaves]);

  // Touch controls - tilt based on touch position
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleMove = (clientX: number) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = W / rect.width;
      const x = (clientX - rect.left) * scaleX;
      const center = W / 2;
      stateRef.current.tiltX = (x - center) / center;
    };

    const stop = () => {
      stateRef.current.tiltX = 0;
    };

    const onTouch = (e: TouchEvent) => {
      e.preventDefault();
      handleMove(e.touches[0].clientX);
    };
    const onMouse = (e: MouseEvent) => handleMove(e.clientX);

    canvas.addEventListener("touchmove", onTouch, { passive: false });
    canvas.addEventListener("touchstart", onTouch, { passive: false });
    canvas.addEventListener("touchend", stop);
    canvas.addEventListener("mousemove", onMouse);
    canvas.addEventListener("mouseleave", stop);

    // Keyboard
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") stateRef.current.tiltX = -1;
      else if (e.key === "ArrowRight") stateRef.current.tiltX = 1;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") stateRef.current.tiltX = 0;
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKeyUp);

    return () => {
      canvas.removeEventListener("touchmove", onTouch);
      canvas.removeEventListener("touchstart", onTouch);
      canvas.removeEventListener("touchend", stop);
      canvas.removeEventListener("mousemove", onMouse);
      canvas.removeEventListener("mouseleave", stop);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  useEffect(() => () => cancelAnimationFrame(animRef.current), []);

  return (
    <div className="flex flex-col items-center">
      <div className="px-5 pt-5 pb-3 w-full">
        <h3 className="text-xl text-green-deeper text-center">Boba Jump</h3>
        <p className="text-sm text-foreground/50 text-center mt-1">
          Chạm vào trái/phải để điều khiển!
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
              <p className="text-3xl mb-2">🧋</p>
              <p className="text-green-deeper text-lg mb-1">Boba Jump</p>
              <p className="text-foreground/50 text-sm mb-4">
                Nhảy lên các tầng, thu lá matcha!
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
              <p className="text-3xl mb-2">💥</p>
              <p className="text-green-deeper text-lg mb-1">Rơi Mất!</p>
              <p className="text-green-primary text-2xl mb-1">{score} điểm</p>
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
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-green-primary inline-block" /> Tầng thường
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded inline-block" style={{ background: "#c0a080" }} /> Tầng gãy
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-2 rounded-full bg-green-primary/70 inline-block" /> +10
        </span>
      </div>
    </div>
  );
}
