interface DotsMotifProps {
  className?: string;
  tone?: "ink" | "primary";
}

/**
 * Cuarto tipo de figura: una constelación de puntos sueltos, sin trazo
 * que los conecte — referencia a las luces de la cámara del endoscopio
 * dispersas, no a su cable. Textura granular, deliberadamente distinta
 * de las tres figuras lineales (`FlowMotif`, `RingMotif`, `WaveMotif`).
 */
export default function DotsMotif({ className = "", tone = "ink" }: DotsMotifProps) {
  const fill = tone === "primary" ? "var(--primary)" : "var(--ink)";
  const dots = [
    { cx: 20, cy: 18, r: 6 },
    { cx: 70, cy: 35, r: 4 },
    { cx: 35, cy: 70, r: 5 },
    { cx: 100, cy: 90, r: 7 },
    { cx: 120, cy: 40, r: 4 },
    { cx: 65, cy: 115, r: 5 },
    { cx: 10, cy: 110, r: 3.5 },
  ];

  return (
    <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
      {dots.map((dot, i) => (
        <circle
          key={i}
          cx={dot.cx}
          cy={dot.cy}
          r={dot.r}
          fill={fill}
          style={{ animation: `flow-glow ${2.4 + i * 0.3}s ease-in-out ${i * 0.3}s infinite` }}
        />
      ))}
    </svg>
  );
}
