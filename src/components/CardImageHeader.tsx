"use client";

import Image from "next/image";
import { useState } from "react";
import { Stethoscope } from "lucide-react";

interface CardImageHeaderProps {
  src?: string;
  alt: string;
  /** AISO v3.1 §2 — aspect-video, aspect-[16/10] o aspect-[4/3]. Default: aspect-video. */
  aspect?: "video" | "16/10" | "4/3";
}

const aspectClass: Record<NonNullable<CardImageHeaderProps["aspect"]>, string> = {
  video: "aspect-video",
  "16/10": "aspect-[16/10]",
  "4/3": "aspect-[4/3]",
};

/**
 * Contenedor de imagen obligatorio en tarjetas, con fallback clínico. Sin
 * radio propio (lo da el contenedor `.card-flow` que lo envuelve) ni
 * degradado decorativo — fondo sólido, consistente con el lenguaje de
 * "línea continua" de este sitio.
 */
export default function CardImageHeader({ src, alt, aspect = "video" }: CardImageHeaderProps) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div className={`${aspectClass[aspect]} flex items-center justify-center bg-muted`} role="img" aria-label={alt}>
        <Stethoscope className="h-10 w-10 text-ink/25" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className={`${aspectClass[aspect]} relative overflow-hidden bg-muted`}>
      <Image
        src={src as string}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 33vw"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
