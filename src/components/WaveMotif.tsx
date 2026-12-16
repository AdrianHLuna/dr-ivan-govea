interface WaveMotifProps {
  className?: string;
  tone?: "ink" | "primary";
}

/**
 * Tercer tipo de figura: una onda horizontal (ritmo peristáltico del
 * tubo digestivo) — orientación y silueta distintas tanto de la línea
 * vertical de `FlowMotif` como de los aros de `RingMotif`. Se dibuja con
 * el mismo mecanismo de `stroke-dashoffset` al entrar en viewport.
 */
export default function WaveMotif({ className = "", tone = "ink" }: WaveMotifProps) {
  const stroke = tone === "primary" ? "var(--primary)" : "var(--ink)";

  return (
    <svg viewBox="0 0 320 90" fill="none" className={className} style={{ ["--flow-length" as string]: 560 }} aria-hidden="true">
      <path
        d="M0 45 Q40 12 80 45 T160 45 T240 45 T320 45"
        stroke={stroke}
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="560"
        style={{ animation: "flow-draw 2s ease-out forwards" }}
      />
      {[40, 120, 200, 280].map((cx, i) => (
        <circle
          key={cx}
          cx={cx}
          cy={i % 2 === 0 ? 12 : 78}
          r="4.5"
          fill={stroke}
          style={{ animation: `flow-glow ${2.4 + i * 0.3}s ease-in-out ${i * 0.4}s infinite` }}
        />
      ))}
    </svg>
  );
}
