"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { useHighScore, type GameState } from "./useGameCanvas";

const W = 360;
const H = 560;
const LANE_COUNT = 3;
const LANE_W = W / LANE_COUNT;
const ITEM_SIZE = 36;
const PLAYER_Y = H - 90;
const BASE_SPEED = 3;

const COLORS = {
  bg: "#f5f0e8",
  lane0: "rgba(4,160,77,0.06)",
  lane1: "rgba(4,160,77,0.03)",
  laneDiv: "rgba(4,160,77,0.15)",
  player: "#04a04d",
  playerInner: "#2fc06e",
  matcha: "#04a04d",
  milk: "#faf9f6",
  milkBorder: "#e8dfd3",
  boba: "#3d2b1f",
  wrong: "#d44",
  combo: "#f59e0b",
  text: "#026b33",
};

type Ingredient = "matcha" | "milk" | "boba";
type FallingIngredient = {
  x: number;
  y: number;
  lane: number;
  type: Ingredient;
  speed: number;
};

const RECIPE: Ingredient[] = ["matcha", "milk", "boba"];
const RECIPE_LABELS: Record<Ingredient, string> = {
  matcha: "Matcha",
  milk: "Sữa",
  boba: "Trân châu",
};
const RECIPE_COLORS: Record<Ingredient, string> = {
  matcha: COLORS.matcha,
  milk: "#ddd",
  boba: COLORS.boba,
};

export default function TeaMaster() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<GameState>("idle");
  const [score, setScore] = useState(0);
  const { highScore, saveHighScore } = useHighScore("lotomo-master");

  const stateRef = useRef({
    playerLane: 1,
    items: [] as FallingIngredient[],
    score: 0,
    lives: 3,
    recipeStep: 0,
    combo: 0,
    spawnTimer: 0,
    speed: BASE_SPEED,
    flash: null as { type: "good" | "bad"; timer: number } | null,
    gameState: "idle" as GameState,
  });

  const animRef = useRef(0);

  const spawnItem = useCallback(() => {
    const s = stateRef.current;
    const types: Ingredient[] = ["matcha", "milk", "boba"];
    const type = types[Math.floor(Math.random() * types.length)];
    const lane = Math.floor(Math.random() * LANE_COUNT);
    s.items.push({
      x: lane * LANE_W + LANE_W / 2 - ITEM_SIZE / 2,
      y: -ITEM_SIZE,
      lane,
      type,
      speed: s.speed + Math.random() * 1,
    });
  }, []);

  const drawIngredient = useCallback((ctx: CanvasRenderingContext2D, item: FallingIngredient) => {
    const cx = item.x + ITEM_SIZE / 2;
    const cy = item.y + ITEM_SIZE / 2;

    if (item.type === "matcha") {
      ctx.fillStyle = COLORS.matcha;
      ctx.beginPath();
      ctx.ellipse(cx, cy, ITEM_SIZE / 2, ITEM_SIZE / 3, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#026b33";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - 10, cy + 2);
      ctx.lineTo(cx + 10, cy - 2);
      ctx.stroke();
    } else if (item.type === "milk") {
      ctx.fillStyle = COLORS.milk;
      ctx.beginPath();
      ctx.moveTo(cx, item.y + 2);
      ctx.quadraticCurveTo(item.x + ITEM_SIZE - 2, cy, cx, item.y + ITEM_SIZE - 2);
      ctx.quadraticCurveTo(item.x + 2, cy, cx, item.y + 2);
      ctx.fill();
      ctx.strokeStyle = COLORS.milkBorder;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    } else {
      ctx.fillStyle = COLORS.boba;
      ctx.beginPath();
      ctx.arc(cx, cy, ITEM_SIZE / 2 - 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.3)";
      ctx.beginPath();
      ctx.arc(cx - 4, cy - 4, 5, 0, Math.PI * 2);
      ctx.fill();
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

    // Lanes
    for (let i = 0; i < LANE_COUNT; i++) {
      ctx.fillStyle = i % 2 === 0 ? COLORS.lane0 : COLORS.lane1;
      ctx.fillRect(i * LANE_W, 0, LANE_W, H);
    }

    // Lane dividers
    ctx.strokeStyle = COLORS.laneDiv;
    ctx.lineWidth = 1;
    for (let i = 1; i < LANE_COUNT; i++) {
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.moveTo(i * LANE_W, 0);
      ctx.lineTo(i * LANE_W, H);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // Flash effect
    if (s.flash) {
      ctx.fillStyle = s.flash.type === "good" ? "rgba(4,160,77,0.1)" : "rgba(220,68,68,0.1)";
      ctx.fillRect(0, 0, W, H);
      s.flash.timer--;
      if (s.flash.timer <= 0) s.flash = null;
    }

    // Spawn
    s.spawnTimer++;
    const spawnRate = Math.max(25, 45 - s.score / 3);
    if (s.spawnTimer >= spawnRate) {
      spawnItem();
      s.spawnTimer = 0;
    }

    s.speed = BASE_SPEED + s.score / 30;

    // Update & draw items
    for (let i = s.items.length - 1; i >= 0; i--) {
      const item = s.items[i];
      item.y += item.speed;

      // Catch
      if (
        item.y + ITEM_SIZE > PLAYER_Y - 20 &&
        item.y < PLAYER_Y + 20 &&
        item.lane === s.playerLane
      ) {
        const expected = RECIPE[s.recipeStep];
        if (item.type === expected) {
          s.recipeStep++;
          s.flash = { type: "good", timer: 8 };

          if (s.recipeStep >= RECIPE.length) {
            s.combo++;
            const points = 30 * s.combo;
            s.score += points;
            s.recipeStep = 0;
            setScore(s.score);
          }
        } else {
          s.combo = 0;
          s.recipeStep = 0;
          s.lives--;
          s.flash = { type: "bad", timer: 8 };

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

      // Off screen
      if (item.y > H) {
        s.items.splice(i, 1);
        continue;
      }

      drawIngredient(ctx, item);
    }

    // Player (bowl)
    const px = s.playerLane * LANE_W + LANE_W / 2;
    ctx.fillStyle = COLORS.player;
    ctx.beginPath();
    ctx.moveTo(px - 24, PLAYER_Y - 8);
    ctx.lineTo(px - 18, PLAYER_Y + 16);
    ctx.lineTo(px + 18, PLAYER_Y + 16);
    ctx.lineTo(px + 24, PLAYER_Y - 8);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = COLORS.playerInner;
    ctx.fillRect(px - 20, PLAYER_Y - 8, 40, 5);

    // Recipe indicator
    const recipeY = H - 35;
    ctx.fillStyle = COLORS.text;
    ctx.font = "14px Itim, cursive";
    ctx.textAlign = "center";
    ctx.fillText("Công thức:", W / 2, recipeY - 2);

    for (let i = 0; i < RECIPE.length; i++) {
      const rx = W / 2 - 50 + i * 50;
      const active = i === s.recipeStep;
      const done = i < s.recipeStep;

      ctx.globalAlpha = done ? 0.3 : active ? 1 : 0.5;
      ctx.fillStyle = RECIPE_COLORS[RECIPE[i]];
      ctx.beginPath();
      ctx.arc(rx, recipeY + 16, 10, 0, Math.PI * 2);
      ctx.fill();

      if (active) {
        ctx.strokeStyle = COLORS.combo;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      if (done) {
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(rx - 4, recipeY + 16);
        ctx.lineTo(rx - 1, recipeY + 19);
        ctx.lineTo(rx + 5, recipeY + 12);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
    }

    // HUD
    ctx.fillStyle = COLORS.text;
    ctx.font = "20px Itim, cursive";
    ctx.textAlign = "left";
    ctx.fillText(`${s.score} điểm`, 12, 30);

    // Combo
    if (s.combo > 1) {
      ctx.fillStyle = COLORS.combo;
      ctx.font = "16px Itim, cursive";
      ctx.fillText(`x${s.combo} Combo!`, 12, 52);
    }

    // Lives
    ctx.textAlign = "right";
    for (let i = 0; i < s.lives; i++) {
      ctx.fillStyle = COLORS.matcha;
      ctx.beginPath();
      ctx.arc(W - 16 - i * 24, 24, 8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.textAlign = "left";

    animRef.current = requestAnimationFrame(gameLoop);
  }, [spawnItem, drawIngredient, saveHighScore]);

  const startGame = useCallback(() => {
    const s = stateRef.current;
    s.playerLane = 1;
    s.items = [];
    s.score = 0;
    s.lives = 3;
    s.recipeStep = 0;
    s.combo = 0;
    s.spawnTimer = 0;
    s.speed = BASE_SPEED;
    s.flash = null;
    s.gameState = "playing";
    setScore(0);
    setGameState("playing");
    animRef.current = requestAnimationFrame(gameLoop);
  }, [gameLoop]);

  // Touch controls - tap left/right half to switch lanes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleTap = (clientX: number) => {
      const rect = canvas.getBoundingClientRect();
      const scaleX = W / rect.width;
      const x = (clientX - rect.left) * scaleX;
      const lane = Math.floor(x / LANE_W);
      stateRef.current.playerLane = Math.max(0, Math.min(LANE_COUNT - 1, lane));
    };

    const onTouch = (e: TouchEvent) => {
      e.preventDefault();
      handleTap(e.touches[0].clientX);
    };
    const onMouse = (e: MouseEvent) => handleTap(e.clientX);

    canvas.addEventListener("touchstart", onTouch, { passive: false });
    canvas.addEventListener("touchmove", onTouch, { passive: false });
    canvas.addEventListener("mousedown", onMouse);

    // Keyboard
    const onKey = (e: KeyboardEvent) => {
      const s = stateRef.current;
      if (e.key === "ArrowLeft") s.playerLane = Math.max(0, s.playerLane - 1);
      else if (e.key === "ArrowRight") s.playerLane = Math.min(LANE_COUNT - 1, s.playerLane + 1);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      canvas.removeEventListener("touchstart", onTouch);
      canvas.removeEventListener("touchmove", onTouch);
      canvas.removeEventListener("mousedown", onMouse);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => () => cancelAnimationFrame(animRef.current), []);

  return (
    <div className="flex flex-col items-center">
      <div className="px-5 pt-5 pb-3 w-full">
        <h3 className="text-xl text-green-deeper text-center">Tea Master</h3>
        <p className="text-sm text-foreground/50 text-center mt-1">
          Hứng đúng thứ tự: Matcha → Sữa → Trân châu!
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
              <p className="text-3xl mb-2">🫖</p>
              <p className="text-green-deeper text-lg mb-1">Tea Master</p>
              <p className="text-foreground/50 text-sm mb-2">
                Hứng nguyên liệu đúng thứ tự công thức!
              </p>
              <div className="flex gap-2 justify-center mb-4">
                {RECIPE.map((r, i) => (
                  <span key={i} className="flex items-center gap-1 text-xs text-foreground/60">
                    <span
                      className="w-4 h-4 rounded-full inline-block border border-cream-dark"
                      style={{ background: RECIPE_COLORS[r] }}
                    />
                    {RECIPE_LABELS[r]}
                    {i < RECIPE.length - 1 && <span className="ml-1">→</span>}
                  </span>
                ))}
              </div>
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

      <div className="flex gap-3 justify-center py-3 text-xs text-foreground/50">
        <span>Chạm lane để di chuyển</span>
        <span>|</span>
        <span>Combo = x2 điểm</span>
      </div>
    </div>
  );
}
