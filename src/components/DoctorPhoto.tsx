"use client";

import Image from "next/image";
import { useState } from "react";
import { UserRound } from "lucide-react";

interface DoctorPhotoProps {
  src?: string;
  alt: string;
  className?: string;
}

/**
 * Espacio para la foto grande del doctor — SIEMPRE reservado en el Hero y
 * en "Sobre mí", exista o no una foto real todavía. Marco "línea continua"
 * (radio grande uniforme + borde de tinta, sin sombra), consistente con el
 * lenguaje de este sitio — nunca el marco de esquinas técnicas ni el blob
 * asimétrico de otros sitios del registro.
 */
export default function DoctorPhoto({ src, alt, className = "" }: DoctorPhotoProps) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div
        className={`card-flow flex h-full w-full items-center justify-center overflow-hidden bg-muted ${className}`}
        role="img"
        aria-label={alt}
      >
        <UserRound className="h-16 w-16 text-ink/25" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div className={`card-flow relative h-full w-full overflow-hidden bg-surface ${className}`}>
      <Image src={src as string} alt={alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 40vw" onError={() => setFailed(true)} />
    </div>
  );
}
