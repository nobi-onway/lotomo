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
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className="relative block w-full h-[60px] md:h-[80px]"
        fill={to}
      >
        <path d="M0,40 C360,100 720,0 1080,60 C1260,80 1380,40 1440,50 L1440,100 L0,100 Z" />
      </svg>
    </div>
  );
}
