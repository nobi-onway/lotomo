"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { useHighScore } from "./useGameCanvas";

const GRID = 8;
const CELL = 38;
const GAP = 2;
const BOARD_PX = GRID * (CELL + GAP) + GAP;
const DRAG_OFFSET_Y = -90;

const COLORS = [
  { fill: "#04a04d", stroke: "#026b33", glow: "rgba(4,160,77,0.4)" },
  { fill: "#3d2b1f", stroke: "#2a1d15", glow: "rgba(61,43,31,0.4)" },
  { fill: "#7eddaa", stroke: "#5bc48e", glow: "rgba(126,221,170,0.4)" },
  { fill: "#c0a080", stroke: "#a08860", glow: "rgba(192,160,128,0.4)" },
];

const SHAPES = [
  [[0,0],[0,1]],
  [[0,0],[0,1],[0,2]],
  [[0,0],[0,1],[0,2],[0,3]],
  [[0,0],[1,0]],
  [[0,0],[1,0],[2,0]],
  [[0,0],[1,0],[2,0],[3,0]],
  [[0,0],[0,1],[1,0],[1,1]],
  [[0,0],[1,0],[1,1]],
  [[0,0],[0,1],[1,0]],
  [[0,0],[0,1],[1,1]],
  [[0,0],[1,0],[1,-1]],
  [[0,0],[0,1],[0,2],[1,1]],
  [[0,0],[0,1],[0,2],[1,0],[1,1],[1,2],[2,0],[2,1],[2,2]],
  [[0,0]],
  [[0,0],[0,1],[0,2],[1,0],[1,1],[1,2]],
];

type Piece = { shape: number[][]; colorIdx: number };
type DragState = { pieceIdx: number; cursorX: number; cursorY: number };

function randomPiece(): Piece {
  return {
    shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
    colorIdx: Math.floor(Math.random() * COLORS.length),
  };
}

function bounds(shape: number[][]) {
  let minR = Infinity, maxR = -Infinity, minC = Infinity, maxC = -Infinity;
  for (const [r, c] of shape) {
    if (r < minR) minR = r; if (r > maxR) maxR = r;
    if (c < minC) minC = c; if (c > maxC) maxC = c;
  }
  return { minR, maxR, minC, maxC, rows: maxR - minR + 1, cols: maxC - minC + 1 };
}

function canPlace(board: number[][], piece: Piece, row: number, col: number) {
  for (const [dr, dc] of piece.shape) {
    const r = row + dr, c = col + dc;
    if (r < 0 || r >= GRID || c < 0 || c >= GRID || board[r][c] !== -1) return false;
  }
  return true;
}

function canPlaceAnywhere(board: number[][], piece: Piece) {
  for (let r = 0; r < GRID; r++)
    for (let c = 0; c < GRID; c++)
      if (canPlace(board, piece, r, c)) return true;
  return false;
}

function findClears(board: number[][]): Set<string> {
  const cells = new Set<string>();
  for (let r = 0; r < GRID; r++) {
    if (board[r].every((v) => v !== -1))
      for (let c = 0; c < GRID; c++) cells.add(`${r},${c}`);
  }
  for (let c = 0; c < GRID; c++) {
    let full = true;
    for (let r = 0; r < GRID; r++) if (board[r][c] === -1) { full = false; break; }
    if (full) for (let r = 0; r < GRID; r++) cells.add(`${r},${c}`);
  }
  return cells;
}

function emptyBoard(): number[][] {
  return Array.from({ length: GRID }, () => Array(GRID).fill(-1));
}

type ScoreFloat = { id: number; x: number; y: number; text: string; big: boolean };

export default function MatchaPuzzle() {
  const [board, setBoard] = useState(emptyBoard);
  const [pieces, setPieces] = useState<(Piece | null)[]>([]);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [started, setStarted] = useState(false);
  const [drag, setDrag] = useState<DragState | null>(null);
  const [snapCell, setSnapCell] = useState<{ row: number; col: number } | null>(null);
  const [clearing, setClearing] = useState<Set<string>>(new Set());
  const [justPlaced, setJustPlaced] = useState<Set<string>>(new Set());
  const [floats, setFloats] = useState<ScoreFloat[]>([]);
  const [combo, setCombo] = useState(0);
  const { highScore, saveHighScore } = useHighScore("lotomo-puzzle");

  const boardRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef(drag);
  dragRef.current = drag;

  const genPieces = useCallback(() => [randomPiece(), randomPiece(), randomPiece()], []);

  const startGame = useCallback(() => {
    setBoard(emptyBoard());
    setPieces(genPieces());
    setScore(0);
    setGameOver(false);
    setStarted(true);
    setDrag(null);
    setSnapCell(null);
    setClearing(new Set());
    setJustPlaced(new Set());
    setFloats([]);
    setCombo(0);
  }, [genPieces]);

  // Game over check
  useEffect(() => {
    if (!started || gameOver) return;
    const remaining = pieces.filter(Boolean) as Piece[];
    if (remaining.length === 0) return;
    if (!remaining.some((p) => canPlaceAnywhere(board, p))) {
      setGameOver(true);
      saveHighScore(score);
    }
  }, [pieces, board, started, gameOver, score, saveHighScore]);

  // Auto-remove floats
  useEffect(() => {
    if (floats.length === 0) return;
    const t = setTimeout(() => setFloats((f) => f.filter((s) => Date.now() - s.id < 1000)), 1100);
    return () => clearTimeout(t);
  }, [floats]);

  // --- Snap logic: map cursor to board cell for piece placement ---
  const cursorToSnap = useCallback(
    (cx: number, cy: number, pieceIdx: number): { row: number; col: number } | null => {
      const el = boardRef.current;
      const piece = pieces[pieceIdx];
      if (!el || !piece) return null;
      const rect = el.getBoundingClientRect();
      const scale = BOARD_PX / rect.width;

      // Cursor position in board-SVG space (with drag offset applied)
      const bx = (cx - rect.left) * scale;
      const by = (cy + DRAG_OFFSET_Y - rect.top) * scale;

      // Map to cell - this is where the cursor points on the board
      // We want the piece centered on the cursor, so offset by half the piece bounds
      const { minR, minC, rows, cols } = bounds(piece.shape);
      const pieceCenterOffsetX = (cols * (CELL + GAP)) / 2;
      const pieceCenterOffsetY = (rows * (CELL + GAP)) / 2;

      const anchorX = bx - pieceCenterOffsetX;
      const anchorY = by - pieceCenterOffsetY;

      const col = Math.round((anchorX - GAP) / (CELL + GAP)) + minC;
      const row = Math.round((anchorY - GAP) / (CELL + GAP)) + minR;

      if (canPlace(board, piece, row, col)) return { row, col };
      return null;
    },
    [pieces, board]
  );

  const handleMove = useCallback(
    (cx: number, cy: number) => {
      const d = dragRef.current;
      if (!d) return;
      setDrag({ ...d, cursorX: cx, cursorY: cy });
      setSnapCell(cursorToSnap(cx, cy, d.pieceIdx));
    },
    [cursorToSnap]
  );

  const placePiece = useCallback(
    (pieceIdx: number, row: number, col: number) => {
      const piece = pieces[pieceIdx];
      if (!piece || !canPlace(board, piece, row, col)) return;

      // Place on board
      const nb = board.map((r) => [...r]);
      const placed = new Set<string>();
      for (const [dr, dc] of piece.shape) {
        nb[row + dr][col + dc] = piece.colorIdx;
        placed.add(`${row + dr},${col + dc}`);
      }
      setBoard(nb);
      setJustPlaced(placed);
      setTimeout(() => setJustPlaced(new Set()), 300);

      // Check clears
      const toClear = findClears(nb);
      const lines = toClear.size > 0 ? 1 : 0;
      const newCombo = lines > 0 ? combo + 1 : 0;
      const pts = piece.shape.length + (toClear.size > 0 ? toClear.size * Math.max(1, newCombo) : 0);
      setCombo(newCombo);
      setScore((s) => s + pts);

      // Score float
      const center = bounds(piece.shape);
      const fx = GAP + (col + (center.minC + center.cols / 2)) * (CELL + GAP);
      const fy = GAP + (row + (center.minR + center.rows / 2)) * (CELL + GAP);
      setFloats((f) => [
        ...f,
        { id: Date.now(), x: fx, y: fy, text: `+${pts}`, big: toClear.size > 0 },
      ]);

      if (toClear.size > 0) {
        // Animate clear: show clearing state, then remove after animation
        setClearing(toClear);
        setTimeout(() => {
          const cb = nb.map((r) => [...r]);
          for (const key of toClear) {
            const [cr, cc] = key.split(",").map(Number);
            cb[cr][cc] = -1;
          }
          setBoard(cb);
          setClearing(new Set());
        }, 350);
      }

      // Remove piece from tray
      const np = [...pieces];
      np[pieceIdx] = null;
      if (np.filter(Boolean).length === 0) {
        setPieces(genPieces());
      } else {
        setPieces(np);
      }
    },
    [board, pieces, genPieces, combo]
  );

  const handleDrop = useCallback(() => {
    const d = dragRef.current;
    if (d && snapCell) placePiece(d.pieceIdx, snapCell.row, snapCell.col);
    setDrag(null);
    setSnapCell(null);
  }, [snapCell, placePiece]);

  // Global move/end listeners
  useEffect(() => {
    if (!drag) return;
    const mm = (e: MouseEvent) => handleMove(e.clientX, e.clientY);
    const tm = (e: TouchEvent) => { e.preventDefault(); handleMove(e.touches[0].clientX, e.touches[0].clientY); };
    const mu = () => handleDrop();
    const te = () => handleDrop();
    window.addEventListener("mousemove", mm);
    window.addEventListener("touchmove", tm, { passive: false });
    window.addEventListener("mouseup", mu);
    window.addEventListener("touchend", te);
    return () => {
      window.removeEventListener("mousemove", mm);
      window.removeEventListener("touchmove", tm);
      window.removeEventListener("mouseup", mu);
      window.removeEventListener("touchend", te);
    };
  }, [drag, handleMove, handleDrop]);

  const startDrag = useCallback(
    (i: number, cx: number, cy: number) => {
      if (!pieces[i]) return;
      setDrag({ pieceIdx: i, cursorX: cx, cursorY: cy });
    },
    [pieces]
  );

  // Preview cells
  const previewSet = new Set<string>();
  if (drag && snapCell) {
    const piece = pieces[drag.pieceIdx];
    if (piece) for (const [dr, dc] of piece.shape) previewSet.add(`${snapCell.row + dr},${snapCell.col + dc}`);
  }
  const previewColor = drag ? pieces[drag.pieceIdx]?.colorIdx ?? 0 : 0;

  // Floating drag piece
  const renderFloat = () => {
    if (!drag) return null;
    const piece = pieces[drag.pieceIdx];
    if (!piece) return null;
    const { minR, minC, rows, cols } = bounds(piece.shape);
    const s = CELL, g = GAP;
    const w = cols * (s + g) + g, h = rows * (s + g) + g;
    const col = COLORS[piece.colorIdx];

    return (
      <div
        className="fixed z-[200] pointer-events-none"
        style={{
          left: drag.cursorX - w / 2,
          top: drag.cursorY + DRAG_OFFSET_Y - h / 2,
          width: w, height: h,
          filter: `drop-shadow(0 6px 16px ${col.glow})`,
        }}
      >
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
          {piece.shape.map(([r, c], j) => (
            <rect
              key={j}
              x={g + (c - minC) * (s + g)} y={g + (r - minR) * (s + g)}
              width={s} height={s} rx={6}
              fill={col.fill} stroke={col.stroke} strokeWidth={1.5}
            />
          ))}
        </svg>
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center select-none">
      <div className="px-5 pt-5 pb-2 w-full">
        <h3 className="text-xl text-green-deeper text-center">Matcha Puzzle</h3>
        <p className="text-sm text-foreground/50 text-center mt-1">Kéo khối vào lưới, xoá hàng & cột!</p>
      </div>

      {!started ? (
        <div className="text-center py-12 px-6">
          <p className="text-4xl mb-3">🧩</p>
          <p className="text-green-deeper text-lg mb-1">Matcha Puzzle</p>
          <p className="text-foreground/50 text-sm mb-4">Kéo khối vào lưới 8x8. Lấp đầy hàng hoặc cột để xoá!</p>
          {highScore > 0 && <p className="text-green-primary text-sm mb-3">Kỷ lục: {highScore} điểm</p>}
          <button onClick={startGame} className="px-6 py-2.5 bg-green-primary text-white rounded-full hover:bg-green-light transition-colors">Bắt Đầu</button>
        </div>
      ) : gameOver ? (
        <div className="text-center py-12 px-6">
          <p className="text-4xl mb-3">✨</p>
          <p className="text-green-deeper text-lg mb-1">Hết Chỗ!</p>
          <p className="text-green-primary text-2xl mb-1">{score} điểm</p>
          {score >= highScore && score > 0 && <p className="text-yellow-600 text-sm mb-2">Kỷ lục mới!</p>}
          <p className="text-foreground/40 text-sm mb-4">Kỷ lục: {highScore} điểm</p>
          <button onClick={startGame} className="px-6 py-2.5 bg-green-primary text-white rounded-full hover:bg-green-light transition-colors">Chơi Lại</button>
        </div>
      ) : (
        <>
          {/* Score */}
          <div className="flex items-center justify-between w-full px-5 pb-2">
            <div className="flex items-center gap-3">
              <span className="text-green-deeper text-lg">{score} điểm</span>
              {combo > 1 && <span key={combo} className="text-yellow-600 text-sm font-bold" style={{ animation: "puzzle-pop 0.4s ease" }}>x{combo} Combo!</span>}
            </div>
            <span className="text-foreground/40 text-sm">Kỷ lục: {highScore}</span>
          </div>

          {/* Board */}
          <div
            ref={boardRef}
            className="mx-auto rounded-xl border border-cream-dark bg-cream relative overflow-hidden"
            style={{ width: BOARD_PX, maxWidth: "100%", aspectRatio: "1" }}
          >
            {/* Grid of cells */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(${GRID}, ${CELL}px)`,
                gridTemplateRows: `repeat(${GRID}, ${CELL}px)`,
                gap: GAP,
                padding: GAP,
                width: BOARD_PX,
                height: BOARD_PX,
              }}
            >
              {Array.from({ length: GRID * GRID }).map((_, idx) => {
                const r = Math.floor(idx / GRID), c = idx % GRID;
                const val = board[r][c];
                const key = `${r},${c}`;
                const isPreview = previewSet.has(key);
                const isClearing = clearing.has(key);
                const isPlaced = justPlaced.has(key);

                let bg = "#f0ebe3";
                let border = "#e8e0d4";
                let shadow = "none";
                if (val !== -1) {
                  bg = COLORS[val].fill;
                  border = COLORS[val].stroke;
                } else if (isPreview) {
                  bg = COLORS[previewColor].fill + "40";
                  border = COLORS[previewColor].stroke + "40";
                }

                let anim = "";
                if (isClearing) anim = "puzzle-clear 0.35s ease forwards";
                else if (isPlaced) anim = "puzzle-pop 0.25s ease";

                if (val !== -1 && !isClearing) shadow = `inset 0 -2px 0 ${COLORS[val].stroke}`;

                return (
                  <div
                    key={key}
                    style={{
                      width: CELL, height: CELL,
                      borderRadius: 6,
                      background: bg,
                      border: `1px solid ${border}`,
                      boxShadow: shadow,
                      transition: "background 0.15s, border-color 0.15s, box-shadow 0.15s",
                      animation: anim,
                    }}
                  />
                );
              })}
            </div>

            {/* Score floats */}
            {floats.map((f) => (
              <div
                key={f.id}
                className="absolute pointer-events-none"
                style={{
                  left: `${(f.x / BOARD_PX) * 100}%`,
                  top: `${(f.y / BOARD_PX) * 100}%`,
                  transform: "translate(-50%, -50%)",
                  animation: "puzzle-float 1s ease forwards",
                }}
              >
                <span
                  className={`font-bold ${f.big ? "text-yellow-500 text-lg" : "text-green-primary text-base"}`}
                  style={{ textShadow: "0 1px 4px rgba(0,0,0,0.15)" }}
                >
                  {f.text}
                </span>
              </div>
            ))}
          </div>

          {/* Pieces tray */}
          <div className="flex gap-3 justify-center py-4 px-4">
            {pieces.map((piece, i) => {
              if (!piece)
                return <div key={i} className="rounded-xl bg-cream-dark/30" style={{ width: 80, height: 80 }} />;

              const { minR, minC, rows, cols } = bounds(piece.shape);
              const cs = 14, gs = 2;
              const w = cols * (cs + gs) + gs, h = rows * (cs + gs) + gs;
              const isDragging = drag?.pieceIdx === i;
              const col = COLORS[piece.colorIdx];

              return (
                <div
                  key={i}
                  className={`rounded-xl p-2 cursor-grab active:cursor-grabbing transition-all duration-200 flex items-center justify-center ${
                    isDragging
                      ? "bg-green-primary/10 ring-2 ring-green-primary/40 scale-90 opacity-30"
                      : "bg-white border border-cream-dark hover:border-green-primary/30 hover:shadow-md"
                  }`}
                  style={{ width: 80, height: 80, touchAction: "none" }}
                  onMouseDown={(e) => { e.preventDefault(); startDrag(i, e.clientX, e.clientY); }}
                  onTouchStart={(e) => startDrag(i, e.touches[0].clientX, e.touches[0].clientY)}
                >
                  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="pointer-events-none">
                    {piece.shape.map(([r, c], j) => (
                      <rect
                        key={j}
                        x={gs + (c - minC) * (cs + gs)} y={gs + (r - minR) * (cs + gs)}
                        width={cs} height={cs} rx={3}
                        fill={col.fill} stroke={col.stroke} strokeWidth={1}
                      />
                    ))}
                  </svg>
                </div>
              );
            })}
          </div>
        </>
      )}

      {renderFloat()}

      {/* CSS animations */}
      <style jsx>{`
        @keyframes puzzle-pop {
          0% { transform: scale(0.5); opacity: 0.5; }
          50% { transform: scale(1.15); }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes puzzle-clear {
          0% { transform: scale(1); opacity: 1; }
          40% { transform: scale(1.1); opacity: 1; background: #fff; }
          100% { transform: scale(0); opacity: 0; }
        }
        @keyframes puzzle-float {
          0% { opacity: 1; transform: translate(-50%, -50%) scale(0.8); }
          20% { opacity: 1; transform: translate(-50%, -70%) scale(1.2); }
          100% { opacity: 0; transform: translate(-50%, -150%) scale(1); }
        }
      `}</style>
    </div>
  );
}
