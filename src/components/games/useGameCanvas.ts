"use client";

import { useRef, useEffect, useCallback, useState } from "react";

export type GameState = "idle" | "playing" | "over";

export function useHighScore(key: string) {
  const [highScore, setHighScore] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem(key);
    if (saved) setHighScore(parseInt(saved, 10));
  }, [key]);

  const saveHighScore = useCallback(
    (score: number) => {
      if (score > highScore) {
        setHighScore(score);
        localStorage.setItem(key, score.toString());
        return true;
      }
      return false;
    },
    [key, highScore]
  );

  return { highScore, saveHighScore };
}

export function useGameCanvas(width: number, height: number) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  const getCtx = useCallback(() => {
    return canvasRef.current?.getContext("2d") ?? null;
  }, []);

  const stopLoop = useCallback(() => {
    if (animRef.current) cancelAnimationFrame(animRef.current);
  }, []);

  const startLoop = useCallback(
    (fn: (ctx: CanvasRenderingContext2D) => void) => {
      stopLoop();
      const loop = () => {
        const ctx = getCtx();
        if (ctx) {
          ctx.clearRect(0, 0, width, height);
          fn(ctx);
        }
        animRef.current = requestAnimationFrame(loop);
      };
      animRef.current = requestAnimationFrame(loop);
    },
    [getCtx, stopLoop, width, height]
  );

  useEffect(() => {
    return () => stopLoop();
  }, [stopLoop]);

  return { canvasRef, startLoop, stopLoop, getCtx };
}
