import Image from "next/image";
import { doctor } from "@/data";

interface LogoProps {
  iconSize?: number;
  variant?: "default" | "inverted";
}

/**
 * Logo real: isotipo recortado (endoscopio + silueta del tubo digestivo,
 * sin el wordmark incrustado en la imagen) + nombre como texto HTML real
 * en la tipografía serif de marca — nunca agrandar la imagen completa del
 * logo para que el texto se lea (AGENTS.md §6). `variant="inverted"` para
 * el footer oscuro: el isotipo ya es legible sobre fondo oscuro por sí
 * mismo (líneas finas, sin relleno sólido grande), así que solo se ajusta
 * el color del texto.
 */
export default function Logo({ iconSize = 48, variant = "default" }: LogoProps) {
  const iconHeight = Math.round(iconSize * 0.76);
  return (
    <span className="flex min-w-0 items-center gap-3">
      <span className="flex shrink-0 items-center" style={{ width: iconSize, height: iconHeight }}>
        <Image
          src="/brand/logo-icon.png"
          alt=""
          width={iconSize}
          height={iconHeight}
          className={`h-full w-full object-contain ${variant === "inverted" ? "brightness-0 invert" : ""}`}
          priority
        />
      </span>
      <span className="flex min-w-0 flex-col leading-tight">
        <span className={`font-heading truncate text-base font-semibold italic sm:text-lg ${variant === "inverted" ? "text-ink-foreground" : "text-ink"}`}>
          {doctor.title} {doctor.name}
        </span>
        <span className="truncate text-xs font-medium text-primary">{doctor.specialistTitle}</span>
      </span>
    </span>
  );
}
