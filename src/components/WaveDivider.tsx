type Props = {
  top: string;
  bottom: string;
  flip?: boolean;
  animated?: boolean;
};

const WAVE =
  "M0 40 C 150 80 350 0 600 40 C 850 80 1050 0 1200 40 L 1200 100 L 0 100 Z";
const WAVE_BACK =
  "M0 55 C 200 15 400 85 600 55 C 800 25 1000 85 1200 55 L 1200 100 L 0 100 Z";

function Layer({ d, fill, opacity, duration, animated }: { d: string; fill: string; opacity: number; duration: number; animated: boolean }) {
  return (
    <div
      className={`absolute inset-y-0 left-0 flex w-[200%] ${animated ? "wave-drift" : ""}`}
      style={{ animationDuration: `${duration}s` }}
    >
      {[0, 1].map((i) => (
        <svg key={i} viewBox="0 0 1200 100" preserveAspectRatio="none" className="h-full w-1/2" aria-hidden>
          <path d={d} fill={fill} fillOpacity={opacity} />
        </svg>
      ))}
    </div>
  );
}

export default function WaveDivider({ top, bottom, flip = false, animated = true }: Props) {
  return (
    <div
      className="relative h-16 w-full overflow-hidden md:h-24"
      style={{ background: top, transform: flip ? "scaleY(-1)" : undefined }}
      aria-hidden
    >
      <Layer d={WAVE_BACK} fill={bottom} opacity={0.45} duration={28} animated={animated} />
      <Layer d={WAVE} fill={bottom} opacity={1} duration={18} animated={animated} />
    </div>
  );
}
