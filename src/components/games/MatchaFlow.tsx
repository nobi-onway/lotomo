"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { useHighScore, type GameState } from "./useGameCanvas";

const W = 360;
const H = 560;
const CUP_SIZE = 28;
const PIPE_W = 52;
const GAP = 150;
const GRAVITY = 0.45;
const FLAP = -7.5;
const PIPE_SPEED = 2.5;

const COLORS = {
  bg1: "#e8f5e9",
  bg2: "#f5f0e8",
  cup: "#04a04d",
  cupRim: "#2fc06e",
  cupLiquid: "#7eddaa",
  pipe: "#026b33",
  pipeLight: "#04a04d",
  pipeStraw: "#c0a080",
  text: "#026b33",
  ground: "#d4c5a9",
  groundLine: "#c0a080",
};

type Pipe = { x: number; gapY: number; scored: boolean };

export default function MatchaFlow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<GameState>("idle");
  const [score, setScore] = useState(0);
  const { highScore, saveHighScore } = useHighScore("lotomo-flow");

  const stateRef = useRef({
    cupY: H / 2,
    velY: 0,
    pipes: [] as Pipe[],
    score: 0,
    frame: 0,
    gameState: "idle" as GameState,
  });

  const animRef = useRef(0);

  const drawCup = useCallback((ctx: CanvasRenderingContext2D, y: number, vel: number) => {
    const x = 80;
    const angle = Math.min(0.4, Math.max(-0.5, vel * 0.05));

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    // Cup body
    ctx.fillStyle = COLORS.cup;
    ctx.beginPath();
    ctx.roundRect(-CUP_SIZE / 2, -CUP_SIZE / 2, CUP_SIZE, CUP_SIZE, 6);
    ctx.fill();

    // Rim
    ctx.fillStyle = COLORS.cupRim;
    ctx.fillRect(-CUP_SIZE / 2 + 2, -CUP_SIZE / 2, CUP_SIZE - 4, 5);

    // Liquid
    ctx.fillStyle = COLORS.cupLiquid;
    ctx.globalAlpha = 0.6;
    ctx.fillRect(-CUP_SIZE / 2 + 4, -CUP_SIZE / 2 + 6, CUP_SIZE - 8, CUP_SIZE - 10);
    ctx.globalAlpha = 1;

    ctx.restore();
  }, []);

  const drawPipe = useCallback((ctx: CanvasRenderingContext2D, pipe: Pipe) => {
    const topH = pipe.gapY - GAP / 2;
    const bottomY = pipe.gapY + GAP / 2;

    // Top pipe (straw going down)
    ctx.fillStyle = COLORS.pipe;
    ctx.fillRect(pipe.x, 0, PIPE_W, topH);
    ctx.fillStyle = COLORS.pipeLight;
    ctx.fillRect(pipe.x + 4, 0, 6, topH);

    // Top pipe cap
    ctx.fillStyle = COLORS.pipe;
    ctx.beginPath();
    ctx.roundRect(pipe.x - 4, topH - 12, PIPE_W + 8, 12, 4);
    ctx.fill();

    // Bottom pipe
    ctx.fillStyle = COLORS.pipe;
    ctx.fillRect(pipe.x, bottomY, PIPE_W, H - bottomY - 40);
    ctx.fillStyle = COLORS.pipeLight;
    ctx.fillRect(pipe.x + 4, bottomY, 6, H - bottomY - 40);

    // Bottom pipe cap
    ctx.fillStyle = COLORS.pipe;
    ctx.beginPath();
    ctx.roundRect(pipe.x - 4, bottomY, PIPE_W + 8, 12, 4);
    ctx.fill();
  }, []);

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
    grad.addColorStop(0, COLORS.bg1);
    grad.addColorStop(1, COLORS.bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    s.frame++;

    // Physics
    s.velY += GRAVITY;
    s.cupY += s.velY;

    // Spawn pipes
    if (s.frame % 100 === 0) {
      const gapY = 120 + Math.random() * (H - 240 - 40);
      s.pipes.push({ x: W + 20, gapY, scored: false });
    }

    // Update & draw pipes
    for (let i = s.pipes.length - 1; i >= 0; i--) {
      const p = s.pipes[i];
      p.x -= PIPE_SPEED;

      drawPipe(ctx, p);

      // Score
      if (!p.scored && p.x + PIPE_W < 80) {
        p.scored = true;
        s.score++;
        setScore(s.score);
      }

      // Collision
      const cupLeft = 80 - CUP_SIZE / 2;
      const cupRight = 80 + CUP_SIZE / 2;
      const cupTop = s.cupY - CUP_SIZE / 2;
      const cupBottom = s.cupY + CUP_SIZE / 2;

      const topH = p.gapY - GAP / 2;
      const bottomY = p.gapY + GAP / 2;

      if (cupRight > p.x && cupLeft < p.x + PIPE_W) {
        if (cupTop < topH || cupBottom > bottomY) {
          s.gameState = "over";
          setGameState("over");
          saveHighScore(s.score);
          return;
        }
      }

      if (p.x + PIPE_W < -10) s.pipes.splice(i, 1);
    }

    // Ground
    ctx.fillStyle = COLORS.ground;
    ctx.fillRect(0, H - 40, W, 40);
    ctx.fillStyle = COLORS.groundLine;
    ctx.fillRect(0, H - 40, W, 3);

    // Ground collision / ceiling
    if (s.cupY + CUP_SIZE / 2 > H - 40 || s.cupY - CUP_SIZE / 2 < 0) {
      s.gameState = "over";
      setGameState("over");
      saveHighScore(s.score);
      return;
    }

    // Draw cup
    drawCup(ctx, s.cupY, s.velY);

    // HUD
    ctx.fillStyle = COLORS.text;
    ctx.font = "28px Itim, cursive";
    ctx.textAlign = "center";
    ctx.fillText(`${s.score}`, W / 2, 45);
    ctx.textAlign = "start";

    animRef.current = requestAnimationFrame(gameLoop);
  }, [drawCup, drawPipe, saveHighScore]);

  const flap = useCallback(() => {
    if (stateRef.current.gameState === "playing") {
      stateRef.current.velY = FLAP;
    }
  }, []);

  const startGame = useCallback(() => {
    const s = stateRef.current;
    s.cupY = H / 2;
    s.velY = 0;
    s.pipes = [];
    s.score = 0;
    s.frame = 0;
    s.gameState = "playing";
    setScore(0);
    setGameState("playing");
    animRef.current = requestAnimationFrame(gameLoop);
  }, [gameLoop]);

  // Touch/click = flap
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const onTap = (e: Event) => {
      e.preventDefault();
      flap();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        flap();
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
  }, [flap]);

  useEffect(() => () => cancelAnimationFrame(animRef.current), []);

  return (
    <div className="flex flex-col items-center">
      <div className="px-5 pt-5 pb-3 w-full">
        <h3 className="text-xl text-green-deeper text-center">Matcha Flow</h3>
        <p className="text-sm text-foreground/50 text-center mt-1">
          Chạm để bay lên, tránh chướng ngại vật!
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
              <p className="text-3xl mb-2">🍃</p>
              <p className="text-green-deeper text-lg mb-1">Matcha Flow</p>
              <p className="text-foreground/50 text-sm mb-4">
                Chạm để tách matcha bay qua chướng ngại!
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
              <p className="text-3xl mb-2">💔</p>
              <p className="text-green-deeper text-lg mb-1">Đổ Vỡ!</p>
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
        <span>Tap / Space = Bay lên</span>
      </div>
    </div>
  );
}
