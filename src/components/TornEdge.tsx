/* Full-bleed torn-paper edge — the top section's sheet is torn to reveal the
   section below. Irregular (hand-torn) profile, unlike an even zigzag.
   `top`/`bottom` take any CSS color (e.g. "var(--paper)", "var(--ink)"). */

const TORN =
  "M1160,36 1120,22 1080,31 1040,20 1000,35 960,26 920,38 880,24 840,30 800,21 760,34 720,27 680,37 640,23 600,31 560,20 520,33 480,28 440,36 400,22 360,30 320,25 280,38 240,24 200,32 160,21 120,35 80,27 40,37 0,24";

type Props = {
  top?: string;
  bottom?: string;
};

export default function TornEdge({
  top = "var(--paper)",
  bottom = "var(--paper)",
}: Props) {
  return (
    <div
      aria-hidden
      className="relative -mt-px w-full leading-[0]"
      style={{ background: bottom }}
    >
      <svg
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        className="block w-full h-8 md:h-12"
        style={{ filter: "drop-shadow(0 5px 4px rgba(22,21,15,0.16))" }}
      >
        {/* the torn sheet (top section) */}
        <path d={`M0,0 L1200,0 L1200,30 L${TORN} Z`} fill={top} />
        {/* faint torn-fibre line along the rip */}
        <path
          d={`M1200,30 L${TORN}`}
          fill="none"
          stroke="rgba(22,21,15,0.18)"
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
