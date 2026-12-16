import FlowMotif from "./FlowMotif";
import RingMotif from "./RingMotif";
import WaveMotif from "./WaveMotif";
import DotsMotif from "./DotsMotif";

interface Fragment {
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  width: number;
  height: number;
  segment?: "full" | "upper" | "lower";
  flip?: boolean;
  rotate?: number;
  opacity: number;
  tone?: "ink" | "primary";
  variant?: "cable" | "espiral" | "arco";
  /** Tipo de figura — cuatro familias visualmente distintas, no solo
   * variantes de la misma línea: `line` (trazo serpenteante vertical),
   * `ring` (aros concéntricos de lente), `wave` (onda horizontal) y
   * `dots` (constelación de puntos sueltos). */
  type?: "line" | "ring" | "wave" | "dots";
}

interface FlowMotifFieldProps {
  fragments: Fragment[];
}

/**
 * Varias figuras del lenguaje decorativo del sitio dispersas por una
 * sección, cubriendo todo el ancho y alto de la vista — nunca un solo
 * acento aislado en una esquina. Mezcla deliberadamente los 4 tipos de
 * figura (línea/aro/onda/puntos) para que la variedad sea de forma, no
 * solo de recorte u orientación de una misma silueta.
 */
export default function FlowMotifField({ fragments }: FlowMotifFieldProps) {
  return (
    <>
      {fragments.map((f, i) => {
        const type = f.type ?? "line";
        return (
          <div
            key={i}
            aria-hidden="true"
            className="pointer-events-none absolute hidden md:block"
            style={{ top: f.top, bottom: f.bottom, left: f.left, right: f.right, width: f.width, height: f.height, opacity: f.opacity }}
          >
            {type === "line" && <FlowMotif className="h-full w-full" segment={f.segment} flip={f.flip} rotate={f.rotate} tone={f.tone} variant={f.variant} />}
            {type === "ring" && <RingMotif className="h-full w-full" tone={f.tone} />}
            {type === "wave" && <WaveMotif className="h-full w-full" tone={f.tone} />}
            {type === "dots" && <DotsMotif className="h-full w-full" tone={f.tone} />}
          </div>
        );
      })}
    </>
  );
}
