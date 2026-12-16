"use client";

import { useEffect, useState } from "react";

interface Location {
  name: string;
  address: string;
}

interface MapFacadeProps {
  locations: Location[];
}

/**
 * Mapa de Google real e interactivo desde la primera carga (AGENTS.md §7)
 * — sin `loading="lazy"`, sin tarjeta superpuesta. Caso nuevo del registro:
 * el doctor atiende en 2 sedes reales, así que el mapa lleva un selector de
 * sede (pestañas) en vez de una sola dirección fija.
 */
export default function MapFacade({ locations }: MapFacadeProps) {
  const [active, setActive] = useState(0);
  const [frameKey, setFrameKey] = useState(0);
  const loc = locations[active];
  const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(loc.address)}&output=embed`;

  // Si cambia el devicePixelRatio (p. ej. al activar emulación móvil en
  // DevTools o cambiar de monitor), remonta el iframe cross-origin para
  // evitar que Chromium lo escale a 1/DPR en la esquina superior izquierda.
  useEffect(() => {
    let removeListener: (() => void) | undefined;
    const watchDpr = () => {
      const media = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
      const onChange = () => {
        removeListener?.();
        setFrameKey((k) => k + 1);
        watchDpr();
      };
      media.addEventListener("change", onChange);
      removeListener = () => media.removeEventListener("change", onChange);
    };
    watchDpr();
    return () => removeListener?.();
  }, []);

  return (
    <div>
      {locations.length > 1 && (
        <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-2 px-4 pb-4">
          {locations.map((l, i) => (
            <button
              key={l.name}
              type="button"
              onClick={() => setActive(i)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                i === active ? "bg-ink text-ink-foreground" : "border border-border text-ink hover:bg-muted"
              }`}
            >
              {l.name}
            </button>
          ))}
        </div>
      )}
      <div className="relative h-[360px] w-full overflow-hidden bg-muted sm:h-[420px] md:h-[60vh]">
        <iframe
          key={`${loc.name}-${frameKey}`}
          src={mapsEmbedUrl}
          width="100%"
          height="100%"
          allowFullScreen
          className="absolute inset-0 block h-full w-full border-0"
          referrerPolicy="no-referrer-when-downgrade"
          title={`Ubicación: ${loc.name}`}
        />
      </div>
    </div>
  );
}
