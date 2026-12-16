interface FlowMotifProps {
  className?: string;
  tone?: "ink" | "primary";
  /** Qué tramo del trazo se recorta como viewBox — cada sección del sitio
   * muestra un fragmento distinto de la misma línea, nunca el trazo
   * completo repetido. */
  segment?: "full" | "upper" | "lower";
  /** Espejo horizontal — misma línea, orientación distinta. */
  flip?: boolean;
  /** Rotación en grados — para acentos diagonales en esquinas de tarjetas. */
  rotate?: number;
  /** Variante del trazo: tres dibujos distintos del motivo "Línea
   * Continua" (cable serpenteante, espiral cerrada, arco abierto), para
   * que la forma en sí varíe por el sitio y no solo su recorte/orientación. */
  variant?: "cable" | "espiral" | "arco";
}

const VIEWBOX: Record<NonNullable<FlowMotifProps["segment"]>, string> = {
  full: "0 0 160 420",
  upper: "0 0 160 210",
  lower: "0 210 160 210",
};

const VARIANTS: Record<NonNullable<FlowMotifProps["variant"]>, { d: string; length: number; dots: { cx: number; cy: number }[] }> = {
  cable: {
    d: "M20 14 C70 14 30 55 55 80 C100 115 15 150 45 195 C85 250 10 260 35 310 C60 355 110 345 90 406",
    length: 980,
    dots: [
      { cx: 20, cy: 14 },
      { cx: 55, cy: 80 },
      { cx: 45, cy: 195 },
      { cx: 35, cy: 310 },
      { cx: 90, cy: 406 },
    ],
  },
  espiral: {
    d: "M30 20 C100 20 95 85 35 95 C-25 105 -20 170 45 180 C110 190 115 255 50 265 C-15 275 -10 340 55 350 C95 356 115 380 80 406",
    length: 1120,
    dots: [
      { cx: 30, cy: 20 },
      { cx: 35, cy: 95 },
      { cx: 45, cy: 180 },
      { cx: 50, cy: 265 },
      { cx: 80, cy: 406 },
    ],
  },
  arco: {
    d: "M12 30 Q95 5 140 85 Q185 165 105 210 Q25 255 65 320 Q105 385 150 406",
    length: 840,
    dots: [
      { cx: 12, cy: 30 },
      { cx: 140, cy: 85 },
      { cx: 105, cy: 210 },
      { cx: 65, cy: 320 },
      { cx: 150, cy: 406 },
    ],
  },
};

/**
 * Motivo de marca "Línea Continua": reinterpreta el cable del endoscopio
 * fundiéndose con la silueta del tubo digestivo del logo real como un
 * único trazo orgánico continuo — no un ícono literal ni un blob/sutura/
 * cascada ya usados en otros sitios del proyecto. Tres variantes del
 * dibujo (cable/espiral/arco) evitan que el sitio repita siempre la misma
 * silueta; `segment`/`flip`/`rotate` además varían el recorte y la
 * orientación de cada aparición. El trazo se dibuja con
 * `stroke-dashoffset` al entrar en viewport; los puntos de luz (cámara del
 * endoscopio) laten a ritmos independientes vía `flow-glow`.
 */
export default function FlowMotif({ className = "", tone = "ink", segment = "full", flip = false, rotate = 0, variant = "cable" }: FlowMotifProps) {
  const stroke = tone === "primary" ? "var(--primary)" : "var(--ink)";
  const transforms = [flip ? "scaleX(-1)" : "", rotate ? `rotate(${rotate}deg)` : ""].filter(Boolean).join(" ");
  const { d, length, dots } = VARIANTS[variant];

  return (
    <svg
      viewBox={VIEWBOX[segment]}
      fill="none"
      className={className}
      style={{ ["--flow-length" as string]: length, transform: transforms || undefined }}
      aria-hidden="true"
    >
      <path d={d} stroke={stroke} strokeWidth="3" strokeLinecap="round" strokeDasharray={length} style={{ animation: "flow-draw 2s ease-out forwards" }} />
      {dots.map((dot, i) => (
        <circle
          key={i}
          cx={dot.cx}
          cy={dot.cy}
          r="5"
          fill={stroke}
          style={{ animation: `flow-glow ${2.6 + i * 0.35}s ease-in-out ${i * 0.45}s infinite` }}
        />
      ))}
    </svg>
  );
}
