"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import type { MedicalService } from "@/types/schema";

interface ServicesAccordionProps {
  services: MedicalService[];
}

/**
 * Vista previa de Servicios en Home: acordeón que expande cada fila IN
 * SITU (descripción + ficha técnica + CTA), sin navegar hasta que el
 * usuario elige "Ver ficha completa" — mecánica distinta del panel
 * dividido imagen+lista ya usado en otros sitios del registro.
 */
export default function ServicesAccordion({ services }: ServicesAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(services[0]?.id ?? null);

  return (
    <div className="card-flow divide-y divide-border overflow-hidden">
      {services.map((service) => {
        const open = openId === service.id;
        const specs = [
          { label: "Tipo", value: service.type },
          { label: "Duración", value: service.duration },
          { label: "Anestesia", value: service.anesthesiaType },
        ].filter((s) => s.value);

        return (
          <div key={service.id} className="px-5 sm:px-6">
            <button
              type="button"
              onClick={() => setOpenId(open ? null : service.id)}
              aria-expanded={open}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span className="font-heading text-lg font-medium text-ink">{service.name}</span>
              <Plus className={`h-5 w-5 shrink-0 text-primary transition-transform ${open ? "rotate-45" : ""}`} aria-hidden="true" />
            </button>
            {open && (
              <div className="animate-panel-in pb-6">
                <p className="text-sm text-muted-foreground">{service.description}</p>
                {specs.length > 0 && (
                  <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    {specs.map((spec) => (
                      <div key={spec.label} className="flex gap-1.5">
                        <dt className="text-muted-foreground">{spec.label}:</dt>
                        <dd className="font-medium text-ink">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <Link href={`/servicios/${service.slug}`} className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
                  Ver ficha completa
                </Link>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
