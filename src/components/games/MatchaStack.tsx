"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { useHighScore, type GameState } from "./useGameCanvas";

const W = 360;
const H = 560;
const BASE_W = 280;
const BLOCK_H = 32;
const START_SPEED = 2.2;
const PERFECT_THRESHOLD = 4;
const GROUND_H = 50;

const LAYERS = [
  { fill: "#04a04d", top: "#3cc070", shape: "mochi" },
  { fill: "#faf5eb", top: "#ffffff", shape: "cream" },
  { fill: "#3d2b1f", top: "#5a4030", shape: "boba" },
  { fill: "#ffb07a", top: "#ffc9a0", shape: "fruit" },
  { fill: "#fff8e7", top: "#ffffff", shape: "cream" },
  { fill: "#7eddaa", top: "#a5ecc5", shape: "mochi" },
  { fill: "#a07050", top: "#c09070", shape: "boba" },
  { fill: "#c0404a", top: "#e06068", shape: "fruit" },
];

type Block = { x: number; w: number; layerIdx: number; wobble: number; wobbleV: number };
type FallingBlock = { x: number; w: number; y: number; vy: number; rot: number; rotV: number; layerIdx: number; alpha: number };
type Particle = { x: number; y: number; vx: number; vy: number; r: number; color: string; life: number };

export default function MatchaStack() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<GameState>("idle");
  const [score, setScore] = useState(0);
  const { highScore, saveHighScore } = useHighScore("lotomo-stack");

  const s = useRef({
    stack: [] as Block[],
    cur: { x: 0, w: BASE_W, dir: 1 },
    speed: START_SPEED,
    score: 0,
    combo: 0,
    camY: 0,
    falling: [] as FallingBlock[],
    particles: [] as Particle[],
    perfectText: null as { y: number; alpha: number; text: string; scale: number } | null,
    gameState: "idle" as GameState,
    time: 0,
  });
  const anim = useRef(0);

  const blockY = (i: number) => H - GROUND_H - (i + 1) * BLOCK_H;

  const emit = (x: number, y: number, w: number, color: string, n: number) => {
    for (let i = 0; i < n; i++) {
      s.current.particles.push({
        x: x + Math.random() * w, y: y + Math.random() * BLOCK_H * 0.5,
        vx: (Math.random() - 0.5) * 5, vy: -Math.random() * 4 - 2,
        r: 2 + Math.random() * 5, color, life: 1,
      });
    }
  };

  const drawBlock = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, layer: typeof LAYERS[0], wobble: number) => {
    const r = Math.min(h / 2, 14);
    ctx.save();

    // Wobble squash/stretch only when actually wobbling
    const wobbleAmt = Math.abs(wobble) > 0.01 ? wobble : 0;
    if (wobbleAmt !== 0) {
      const sx = 1 + Math.sin(wobbleAmt) * 0.035;
      const sy = 1 - Math.sin(wobbleAmt) * 0.025;
      ctx.translate(x + w / 2, y + h / 2);
      ctx.scale(sx, sy);
      ctx.translate(-(x + w / 2), -(y + h / 2));
    }

    if (layer.shape === "mochi") {
      ctx.fillStyle = layer.fill;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      ctx.fill();
      ctx.fillStyle = layer.top;
      ctx.globalAlpha = 0.45;
      ctx.beginPath();
      ctx.roundRect(x + 6, y + 3, w - 12, h * 0.3, [r, r, 4, 4]);
      ctx.fill();
      ctx.globalAlpha = 1;
    } else if (layer.shape === "cream") {
      ctx.fillStyle = layer.fill;
      ctx.beginPath();
      ctx.roundRect(x, y + 4, w, h - 4, [0, 0, r, r]);
      ctx.fill();
      // Wavy top
      ctx.beginPath();
      const segs = 6;
      ctx.moveTo(x, y + 8);
      for (let i = 0; i <= segs; i++) {
        const px = x + (w / segs) * i;
        const py = y + 4 + Math.sin((i / segs) * Math.PI * 2 + wobbleAmt * 0.5) * 3;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.lineTo(x + w, y + h);
      ctx.lineTo(x, y + h);
      ctx.closePath();
      ctx.fillStyle = layer.fill;
      ctx.fill();
      ctx.fillStyle = layer.top;
      ctx.globalAlpha = 0.5;
      ctx.beginPath();
      for (let i = 0; i <= segs; i++) {
        const px = x + (w / segs) * i;
        const py = y + 4 + Math.sin((i / segs) * Math.PI * 2 + wobbleAmt * 0.5) * 3;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.lineTo(x + w, y + 10);
      ctx.lineTo(x, y + 10);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
    } else if (layer.shape === "boba") {
      ctx.fillStyle = layer.fill;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      ctx.fill();
      ctx.fillStyle = layer.top;
      ctx.globalAlpha = 0.35;
      const dots = Math.floor(w / 20);
      for (let i = 0; i < dots; i++) {
        const dx = x + 14 + i * (w - 28) / Math.max(1, dots - 1);
        const dy = y + h / 2 + Math.sin(i * 1.8 + wobbleAmt * 0.3) * 3;
        ctx.beginPath();
        ctx.arc(dx, dy, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    } else {
      ctx.fillStyle = layer.fill;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      ctx.fill();
      ctx.fillStyle = layer.top;
      ctx.globalAlpha = 0.4;
      ctx.beginPath();
      ctx.ellipse(x + w * 0.3, y + h * 0.35, w * 0.12, h * 0.18, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    ctx.restore();
  };

  const loop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const st = s.current;
    if (st.gameState !== "playing") return;

    st.time++;
    ctx.clearRect(0, 0, W, H);

    // BG
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#e8f5e9");
    grad.addColorStop(1, "#f5f0e8");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Camera
    const targetCam = Math.max(0, (st.stack.length - 12) * BLOCK_H);
    st.camY += (targetCam - st.camY) * 0.06;
    const cam = st.camY;

    // Ground
    ctx.fillStyle = "#c8b898";
    ctx.fillRect(0, H - GROUND_H, W, GROUND_H);
    // Plate
    ctx.fillStyle = "#e8dfd3";
    ctx.beginPath();
    ctx.roundRect(W / 2 - BASE_W / 2 - 10, H - GROUND_H - 5 + cam, BASE_W + 20, 8, 5);
    ctx.fill();

    // Update wobble
    for (const b of st.stack) {
      b.wobbleV *= 0.90;
      b.wobble += b.wobbleV;
      // Dampen wobble value itself toward 0
      b.wobble *= 0.92;
    }

    // Draw stacked blocks
    for (let i = 0; i < st.stack.length; i++) {
      const block = st.stack[i];
      const y = blockY(i) + cam;
      if (y > H + 40 || y < -40) continue;
      drawBlock(ctx, block.x, y, block.w, BLOCK_H, LAYERS[block.layerIdx % LAYERS.length], block.wobble);
    }

    // Falling cut-offs
    for (let i = st.falling.length - 1; i >= 0; i--) {
      const f = st.falling[i];
      f.vy += 0.3;
      f.y += f.vy;
      f.rot += f.rotV;
      f.alpha -= 0.015;
      if (f.alpha <= 0 || f.y > H + 100) { st.falling.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = Math.max(0, f.alpha);
      ctx.translate(f.x + f.w / 2, f.y + cam + BLOCK_H / 2);
      ctx.rotate(f.rot);
      drawBlock(ctx, -f.w / 2, -BLOCK_H / 2, f.w, BLOCK_H, LAYERS[f.layerIdx % LAYERS.length], 0);
      ctx.restore();
    }

    // Current moving block
    const cy = blockY(st.stack.length) + cam;
    st.cur.x += st.speed * st.cur.dir;
    if (st.cur.x + st.cur.w > W) { st.cur.dir = -1; st.cur.x = W - st.cur.w; }
    if (st.cur.x < 0) { st.cur.dir = 1; st.cur.x = 0; }

    drawBlock(ctx, st.cur.x, cy, st.cur.w, BLOCK_H, LAYERS[st.stack.length % LAYERS.length], 0);

    // Particles
    for (let i = st.particles.length - 1; i >= 0; i--) {
      const p = st.particles[i];
      p.x += p.vx; p.y += p.vy; p.vy += 0.12; p.life -= 0.025;
      if (p.life <= 0) { st.particles.splice(i, 1); continue; }
      ctx.globalAlpha = p.life;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y + cam, p.r * p.life, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Perfect text
    if (st.perfectText) {
      const pt = st.perfectText;
      pt.y -= 0.6;
      pt.alpha -= 0.012;
      pt.scale += (1 - pt.scale) * 0.1;
      if (pt.alpha > 0) {
        ctx.save();
        ctx.globalAlpha = pt.alpha;
        ctx.font = "bold 24px Itim, cursive";
        ctx.textAlign = "center";
        ctx.translate(W / 2, pt.y + cam);
        ctx.scale(pt.scale, pt.scale);
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 4;
        ctx.strokeText(pt.text, 0, 0);
        ctx.fillStyle = st.combo >= 3 ? "#f59e0b" : "#04a04d";
        ctx.fillText(pt.text, 0, 0);
        ctx.restore();
      } else {
        st.perfectText = null;
      }
    }

    // HUD
    ctx.fillStyle = "#026b33";
    ctx.font = "22px Itim, cursive";
    ctx.fillText(`${st.score} điểm`, 14, 32);
    if (st.combo > 1) {
      ctx.fillStyle = "#f59e0b";
      ctx.font = "16px Itim, cursive";
      ctx.fillText(`x${st.combo} Combo!`, 14, 54);
    }
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    ctx.font = "13px Itim, cursive";
    ctx.textAlign = "right";
    ctx.fillText(`${st.stack.length} tầng`, W - 14, 30);
    ctx.textAlign = "start";

    anim.current = requestAnimationFrame(loop);
  }, []);

  const drop = useCallback(() => {
    const st = s.current;
    if (st.gameState !== "playing") return;

    const cur = st.cur;
    const prev = st.stack.length > 0 ? st.stack[st.stack.length - 1] : { x: W / 2 - BASE_W / 2, w: BASE_W };

    const overlapL = Math.max(cur.x, prev.x);
    const overlapR = Math.min(cur.x + cur.w, prev.x + prev.w);
    const overlapW = overlapR - overlapL;

    if (overlapW <= 0) {
      st.falling.push({
        x: cur.x, w: cur.w, y: blockY(st.stack.length),
        vy: 0, rot: 0, rotV: (Math.random() - 0.5) * 0.08,
        layerIdx: st.stack.length % LAYERS.length, alpha: 1,
      });
      st.gameState = "over";
      setGameState("over");
      saveHighScore(st.score);
      return;
    }

    const perfect = Math.abs(cur.x - prev.x) < PERFECT_THRESHOLD && Math.abs(cur.w - prev.w) < PERFECT_THRESHOLD;
    const layerIdx = st.stack.length % LAYERS.length;

    if (perfect) {
      st.combo++;
      st.score += 2 * st.combo;
      st.stack.push({ x: prev.x, w: prev.w, layerIdx, wobble: 0, wobbleV: 0.4 });

      const y = blockY(st.stack.length - 1);
      emit(prev.x, y, prev.w, "#facc15", 18);
      emit(prev.x, y, prev.w, LAYERS[layerIdx].top, 8);

      const text = st.combo >= 7 ? `Siêu phẩm x${st.combo}!`
        : st.combo >= 5 ? `Hoàn hảo x${st.combo}!`
        : st.combo >= 3 ? `Tuyệt vời x${st.combo}!`
        : "Chuẩn!";
      st.perfectText = { y: y - 15, alpha: 1, text, scale: 1.5 };
      st.cur = st.stack.length % 2 === 0
        ? { x: -prev.w, w: prev.w, dir: 1 }
        : { x: W, w: prev.w, dir: -1 };

      // Wobble propagation
      for (let i = st.stack.length - 2; i >= Math.max(0, st.stack.length - 6); i--) {
        st.stack[i].wobbleV += 0.2 * (1 - (st.stack.length - 1 - i) * 0.15);
      }
    } else {
      st.combo = 0;
      st.score++;

      if (cur.x < prev.x) {
        st.falling.push({
          x: cur.x, w: prev.x - cur.x, y: blockY(st.stack.length),
          vy: 0, rot: 0, rotV: -0.04 - Math.random() * 0.04,
          layerIdx, alpha: 1,
        });
      }
      if (cur.x + cur.w > prev.x + prev.w) {
        st.falling.push({
          x: prev.x + prev.w, w: (cur.x + cur.w) - (prev.x + prev.w),
          y: blockY(st.stack.length), vy: 0, rot: 0, rotV: 0.04 + Math.random() * 0.04,
          layerIdx, alpha: 1,
        });
      }

      st.stack.push({ x: overlapL, w: overlapW, layerIdx, wobble: 0, wobbleV: 0.3 });
      st.cur = st.stack.length % 2 === 0
        ? { x: -overlapW, w: overlapW, dir: 1 }
        : { x: W, w: overlapW, dir: -1 };

      for (let i = st.stack.length - 2; i >= Math.max(0, st.stack.length - 4); i--) {
        st.stack[i].wobbleV += 0.12 * (1 - (st.stack.length - 1 - i) * 0.2);
      }

      emit(overlapL, blockY(st.stack.length - 1), overlapW, LAYERS[layerIdx].top, 6);
    }

    setScore(st.score);
    st.speed = START_SPEED + st.stack.length * 0.06;
  }, [saveHighScore]);

  const start = useCallback(() => {
    const st = s.current;
    st.stack = [{ x: W / 2 - BASE_W / 2, w: BASE_W, layerIdx: 0, wobble: 0, wobbleV: 0 }];
    st.cur = { x: -BASE_W, w: BASE_W, dir: 1 };
    st.speed = START_SPEED;
    st.score = 0;
    st.combo = 0;
    st.camY = 0;
    st.falling = [];
    st.particles = [];
    st.perfectText = null;
    st.time = 0;
    st.gameState = "playing";
    setScore(0);
    setGameState("playing");
    anim.current = requestAnimationFrame(loop);
  }, [loop]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const tap = (e: Event) => { e.preventDefault(); drop(); };
    const key = (e: KeyboardEvent) => { if (e.code === "Space") { e.preventDefault(); drop(); } };
    canvas.addEventListener("touchstart", tap, { passive: false });
    canvas.addEventListener("mousedown", tap);
    window.addEventListener("keydown", key);
    return () => {
      canvas.removeEventListener("touchstart", tap);
      canvas.removeEventListener("mousedown", tap);
      window.removeEventListener("keydown", key);
    };
  }, [drop]);

  useEffect(() => () => cancelAnimationFrame(anim.current), []);

  return (
    <div className="flex flex-col items-center">
      <div className="px-5 pt-5 pb-3 w-full">
        <h3 className="text-xl text-green-deeper text-center">Matcha Stack</h3>
        <p className="text-sm text-foreground/50 text-center mt-1">Chạm để đặt, xếp chồng thật cao!</p>
      </div>

      <div className="relative w-full flex justify-center px-4 pb-2">
        <canvas ref={canvasRef} width={W} height={H} className="w-full max-w-[360px] rounded-xl border border-cream-dark" style={{ touchAction: "none" }} />

        {gameState === "idle" && (
          <div className="absolute inset-0 flex items-center justify-center mx-4">
            <div className="text-center bg-white/90 backdrop-blur rounded-2xl p-8 mx-4">
              <p className="text-3xl mb-2">🍡</p>
              <p className="text-green-deeper text-lg mb-1">Matcha Stack</p>
              <p className="text-foreground/50 text-sm mb-4">Xếp chồng nguyên liệu matcha!<br/>Chạm đúng lúc, càng chuẩn càng cao điểm.</p>
              {highScore > 0 && <p className="text-green-primary text-sm mb-3">Kỷ lục: {highScore} điểm</p>}
              <button onClick={start} className="px-6 py-2.5 bg-green-primary text-white rounded-full hover:bg-green-light transition-colors">Bắt Đầu</button>
            </div>
          </div>
        )}

        {gameState === "over" && (
          <div className="absolute inset-0 flex items-center justify-center mx-4">
            <div className="text-center bg-white/90 backdrop-blur rounded-2xl p-8 mx-4">
              <p className="text-3xl mb-2">🍵</p>
              <p className="text-green-deeper text-lg mb-1">{score >= 40 ? "Tuyệt Vời!" : score >= 20 ? "Giỏi Lắm!" : "Hết Lượt!"}</p>
              <p className="text-green-primary text-2xl mb-1">{score} điểm</p>
              <p className="text-foreground/50 text-sm mb-1">{s.current.stack.length} tầng</p>
              {score >= highScore && score > 0 && <p className="text-yellow-600 text-sm mb-2">Kỷ lục mới!</p>}
              <p className="text-foreground/40 text-sm mb-4">Kỷ lục: {highScore} điểm</p>
              <button onClick={start} className="px-6 py-2.5 bg-green-primary text-white rounded-full hover:bg-green-light transition-colors">Chơi Lại</button>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-4 justify-center py-3 text-xs text-foreground/50">
        <span>Tap / Space = Đặt</span>
        <span>|</span>
        <span>Đặt chuẩn = Combo!</span>
      </div>
    </div>
  );
}
