"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { useHighScore, type GameState } from "./useGameCanvas";

const W = 360;
const H = 560;
const CUP_W = 56;
const CUP_H = 44;
const ITEM_SIZE = 28;
const COLORS = {
  bg: "#f5f0e8",
  cup: "#04a04d",
  cupInner: "#2fc06e",
  matcha: "#04a04d",
  milk: "#faf9f6",
  boba: "#3d2b1f",
  ice: "#b0d4f1",
  trash: "#d44",
  text: "#026b33",
  textLight: "#04a04d",
};

type ItemType = "matcha" | "milk" | "boba" | "ice";
type FallingItem = {
  x: number;
  y: number;
  type: ItemType;
  speed: number;
};

const ITEM_CONFIG: Record<ItemType, { color: string; points: number; label: string }> = {
  matcha: { color: COLORS.matcha, points: 10, label: "Matcha" },
  milk: { color: COLORS.milk, points: 5, label: "Sua" },
  boba: { color: COLORS.boba, points: 15, label: "Tran chau" },
  ice: { color: COLORS.ice, points: -10, label: "Da" },
};

export default function MatchaCatcher() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<GameState>("idle");
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const { highScore, saveHighScore } = useHighScore("lotomo-catcher");

  const stateRef = useRef({
    cupX: W / 2 - CUP_W / 2,
    items: [] as FallingItem[],
    score: 0,
    lives: 3,
    spawnTimer: 0,
    speed: 2,
    touchX: -1,
    gameState: "idle" as GameState,
  });

  const animRef = useRef(0);

  const spawnItem = useCallback(() => {
    const s = stateRef.current;
    const types: ItemType[] = ["matcha", "matcha", "milk", "boba", "ice"];
    const type = types[Math.floor(Math.random() * types.length)];
    s.items.push({
      x: Math.random() * (W - ITEM_SIZE),
      y: -ITEM_SIZE,
      type,
      speed: s.speed + Math.random() * 1.5,
    });
  }, []);

  const drawCup = useCallback((ctx: CanvasRenderingContext2D, x: number) => {
    // Cup body
    ctx.fillStyle = COLORS.cup;
    ctx.beginPath();
    ctx.moveTo(x, H - 10);
    ctx.lineTo(x + 6, H - 10 - CUP_H);
    ctx.lineTo(x + CUP_W - 6, H - 10 - CUP_H);
    ctx.lineTo(x + CUP_W, H - 10);
    ctx.closePath();
    ctx.fill();

    // Cup rim
    ctx.fillStyle = COLORS.cupInner;
    ctx.fillRect(x + 2, H - 10 - CUP_H, CUP_W - 4, 6);

    // Liquid
    ctx.fillStyle = COLORS.cupInner;
    ctx.globalAlpha = 0.5;
    ctx.beginPath();
    ctx.moveTo(x + 4, H - 15);
    ctx.lineTo(x + 8, H - 10 - CUP_H + 10);
    ctx.lineTo(x + CUP_W - 8, H - 10 - CUP_H + 10);
    ctx.lineTo(x + CUP_W - 4, H - 15);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;
  }, []);

  const drawItem = useCallback((ctx: CanvasRenderingContext2D, item: FallingItem) => {
    const cfg = ITEM_CONFIG[item.type];
    ctx.fillStyle = cfg.color;

    if (item.type === "boba") {
      ctx.beginPath();
      ctx.arc(item.x + ITEM_SIZE / 2, item.y + ITEM_SIZE / 2, ITEM_SIZE / 2, 0, Math.PI * 2);
      ctx.fill();
      // Shine
      ctx.fillStyle = "rgba(255,255,255,0.3)";
      ctx.beginPath();
      ctx.arc(item.x + ITEM_SIZE / 2 - 4, item.y + ITEM_SIZE / 2 - 4, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (item.type === "matcha") {
      // Leaf shape
      ctx.beginPath();
      ctx.ellipse(item.x + ITEM_SIZE / 2, item.y + ITEM_SIZE / 2, ITEM_SIZE / 2, ITEM_SIZE / 3, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#026b33";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(item.x + 4, item.y + ITEM_SIZE / 2 + 2);
      ctx.lineTo(item.x + ITEM_SIZE - 4, item.y + ITEM_SIZE / 2 - 2);
      ctx.stroke();
    } else if (item.type === "milk") {
      // Droplet
      ctx.beginPath();
      ctx.moveTo(item.x + ITEM_SIZE / 2, item.y);
      ctx.quadraticCurveTo(item.x + ITEM_SIZE, item.y + ITEM_SIZE * 0.6, item.x + ITEM_SIZE / 2, item.y + ITEM_SIZE);
      ctx.quadraticCurveTo(item.x, item.y + ITEM_SIZE * 0.6, item.x + ITEM_SIZE / 2, item.y);
      ctx.fill();
      ctx.strokeStyle = "#e8dfd3";
      ctx.lineWidth = 1;
      ctx.stroke();
    } else {
      // Ice cube
      ctx.fillStyle = COLORS.ice;
      ctx.globalAlpha = 0.7;
      ctx.fillRect(item.x + 2, item.y + 2, ITEM_SIZE - 4, ITEM_SIZE - 4);
      ctx.globalAlpha = 1;
      ctx.strokeStyle = "#89c4e8";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(item.x + 2, item.y + 2, ITEM_SIZE - 4, ITEM_SIZE - 4);
      // X mark
      ctx.strokeStyle = "#d44";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(item.x + 8, item.y + 8);
      ctx.lineTo(item.x + ITEM_SIZE - 8, item.y + ITEM_SIZE - 8);
      ctx.moveTo(item.x + ITEM_SIZE - 8, item.y + 8);
      ctx.lineTo(item.x + 8, item.y + ITEM_SIZE - 8);
      ctx.stroke();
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

    // Background
    ctx.fillStyle = COLORS.bg;
    ctx.fillRect(0, 0, W, H);

    // Spawn
    s.spawnTimer++;
    const spawnRate = Math.max(20, 50 - s.score / 5);
    if (s.spawnTimer >= spawnRate) {
      spawnItem();
      s.spawnTimer = 0;
    }

    // Update speed
    s.speed = 2 + s.score / 50;

    // Update & draw items
    for (let i = s.items.length - 1; i >= 0; i--) {
      const item = s.items[i];
      item.y += item.speed;

      // Check catch
      if (
        item.y + ITEM_SIZE > H - 10 - CUP_H &&
        item.y < H - 10 &&
        item.x + ITEM_SIZE > s.cupX &&
        item.x < s.cupX + CUP_W
      ) {
        const pts = ITEM_CONFIG[item.type].points;
        s.score = Math.max(0, s.score + pts);
        setScore(s.score);

        if (pts < 0) {
          s.lives--;
          setLives(s.lives);
          if (s.lives <= 0) {
            s.gameState = "over";
            setGameState("over");
            saveHighScore(s.score);
            return;
          }
        }
        s.items.splice(i, 1);
        continue;
      }

      // Miss good items
      if (item.y > H) {
        if (item.type !== "ice") {
          s.lives--;
          setLives(s.lives);
          if (s.lives <= 0) {
            s.gameState = "over";
            setGameState("over");
            saveHighScore(s.score);
            return;
          }
        }
        s.items.splice(i, 1);
        continue;
      }

      drawItem(ctx, item);
    }

    // Draw cup
    drawCup(ctx, s.cupX);

    // HUD
    ctx.fillStyle = COLORS.text;
    ctx.font = "20px Itim, cursive";
    ctx.fillText(`${s.score} điểm`, 12, 30);

    // Lives
    for (let i = 0; i < s.lives; i++) {
      ctx.fillStyle = COLORS.matcha;
      ctx.beginPath();
      ctx.arc(W - 20 - i * 24, 22, 8, 0, Math.PI * 2);
      ctx.fill();
    }

    animRef.current = requestAnimationFrame(gameLoop);
  }, [spawnItem, drawCup, drawItem, saveHighScore]);

  const startGame = useCallback(() => {
    const s = stateRef.current;
    s.cupX = W / 2 - CUP_W / 2;
    s.items = [];
    s.score = 0;
    s.lives = 3;
    s.spawnTimer = 0;
    s.speed = 2;
    s.gameState = "playing";
    setScore(0);
    setLives(3);
    setGameState("playing");
    animRef.current = requestAnimationFrame(gameLoop);
  }, [gameLoop]);

  // Touch / mouse controls
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleMove = (clientX: number) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = W / rect.width;
      const x = (clientX - rect.left) * scaleX;
      stateRef.current.cupX = Math.max(0, Math.min(W - CUP_W, x - CUP_W / 2));
    };

    const onTouch = (e: TouchEvent) => {
      e.preventDefault();
      handleMove(e.touches[0].clientX);
    };
    const onMouse = (e: MouseEvent) => handleMove(e.clientX);

    canvas.addEventListener("touchmove", onTouch, { passive: false });
    canvas.addEventListener("touchstart", onTouch, { passive: false });
    canvas.addEventListener("mousemove", onMouse);

    return () => {
      canvas.removeEventListener("touchmove", onTouch);
      canvas.removeEventListener("touchstart", onTouch);
      canvas.removeEventListener("mousemove", onMouse);
    };
  }, []);

  useEffect(() => {
    return () => cancelAnimationFrame(animRef.current);
  }, []);

  return (
    <div className="flex flex-col items-center">
      <div className="px-5 pt-5 pb-3 w-full">
        <h3 className="text-xl text-green-deeper text-center">Matcha Catcher</h3>
        <p className="text-sm text-foreground/50 text-center mt-1">
          Hướng tách trà để hứng nguyên liệu!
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

        {/* Idle overlay */}
        {gameState === "idle" && (
          <div className="absolute inset-0 flex items-center justify-center mx-4">
            <div className="text-center bg-white/90 backdrop-blur rounded-2xl p-8 mx-4">
              <p className="text-3xl mb-2">🍵</p>
              <p className="text-green-deeper text-lg mb-1">Matcha Catcher</p>
              <p className="text-foreground/50 text-sm mb-4">
                Hứng matcha, sữa, trân châu. Tránh đá lạnh!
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

        {/* Game over overlay */}
        {gameState === "over" && (
          <div className="absolute inset-0 flex items-center justify-center mx-4">
            <div className="text-center bg-white/90 backdrop-blur rounded-2xl p-8 mx-4">
              <p className="text-3xl mb-2">😵</p>
              <p className="text-green-deeper text-lg mb-1">Hết Lượt!</p>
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

      {/* Legend */}
      <div className="flex gap-4 justify-center py-3 text-xs text-foreground/50">
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-full bg-green-primary inline-block" /> Matcha
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-full bg-warm-white border border-cream-dark inline-block" /> Sữa
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-full inline-block" style={{ background: "#3d2b1f" }} /> Trân châu
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-blue-200 inline-block" /> Tránh!
        </span>
      </div>
    </div>
  );
}
