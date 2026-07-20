type WaveProps = {
  from: string;
  to: string;
  flip?: boolean;
};

export default function WaveDivider({ from, to, flip = false }: WaveProps) {
  return (
    <div
      className={`relative w-full overflow-hidden leading-[0] ${
        flip ? "rotate-180" : ""
      }`}
      style={{ backgroundColor: from }}
    >
      <svg
        viewBox="0 0 240 16"
        preserveAspectRatio="none"
        className="relative block w-full h-[16px] md:h-[20px]"
        fill={to}
      >
        <path d="M0,16 L12,0 L24,16 L36,0 L48,16 L60,0 L72,16 L84,0 L96,16 L108,0 L120,16 L132,0 L144,16 L156,0 L168,16 L180,0 L192,16 L204,0 L216,16 L228,0 L240,16 L240,16 L0,16 Z" />
      </svg>
    </div>
  );
}
