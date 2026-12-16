interface RingMotifProps {
  className?: string;
  tone?: "ink" | "primary";
}

/**
 * Segundo tipo de figura del lenguaje decorativo del sitio: el lente/
 * obturador de la cámara del endoscopio, como aros concéntricos — una
 * silueta circular y compacta, deliberadamente distinta de la línea
 * serpenteante de `FlowMotif` (que es alargada y vertical). Cada aro
 * respira en opacidad a un ritmo propio vía `flow-glow`.
 */
export default function RingMotif({ className = "", tone = "ink" }: RingMotifProps) {
  const stroke = tone === "primary" ? "var(--primary)" : "var(--ink)";
  const rings = [16, 30, 44];

  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
      {rings.map((r, i) => (
        <circle
          key={r}
          cx="50"
          cy="50"
          r={r}
          stroke={stroke}
          strokeWidth="2.5"
          style={{ animation: `flow-glow ${3 + i * 0.5}s ease-in-out ${i * 0.5}s infinite` }}
        />
      ))}
      <circle cx="50" cy="50" r="4" fill={stroke} style={{ animation: "flow-glow 2.4s ease-in-out infinite" }} />
    </svg>
  );
}
