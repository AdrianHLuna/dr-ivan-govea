"use client";

import { useState } from "react";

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
 * sede (pestañas) en vez de una sola dirección fija; proporción 50vh/60vh,
 * distinta de los demás sitios.
 */
export default function MapFacade({ locations }: MapFacadeProps) {
  const [active, setActive] = useState(0);
  const loc = locations[active];
  const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(loc.address)}&output=embed`;

  return (
    <div>
      {locations.length > 1 && (
        <div className="mx-auto flex max-w-5xl justify-center gap-2 px-4 pb-4">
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
      <div className="h-[50vh] w-full bg-muted md:h-[60vh]">
        <iframe
          key={loc.name}
          src={mapsEmbedUrl}
          className="h-full w-full border-0"
          referrerPolicy="no-referrer-when-downgrade"
          title={`Ubicación: ${loc.name}`}
        />
      </div>
    </div>
  );
}
