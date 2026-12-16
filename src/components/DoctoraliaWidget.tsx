"use client";

import { useEffect, useRef, useState } from "react";
import { doctor } from "@/data";

type Status = "loading" | "ok" | "fallback";

/**
 * Widget real de reserva/reseñas de Doctoralia — excepción puntual a la
 * regla general de "nunca formularios" de AGENTS.md §7, aprobada
 * explícitamente por el usuario para este sitio (tercer caso del registro,
 * junto a dra-martha-llamas y dr-erwin-rodriguez-komukai). Carga el script
 * oficial de DocPlanner y deja que reemplace el <a id="zl-url"> por su
 * calendario embebido. El contenedor permanece oculto hasta confirmar que
 * el iframe cargó con una altura razonable; si no, muestra un botón de
 * respaldo hacia el perfil real en Doctoralia.com.mx — nunca un ícono de
 * "no se pudo cargar" visible al usuario.
 */
export default function DoctoraliaWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("loading");
  const doctoraliaSlug = doctor.doctoraliaUrl?.split("/perfil/")[1];

  useEffect(() => {
    if (!doctoraliaSlug) return;

    if (!document.getElementById("zl-widget-s")) {
      const js = document.createElement("script");
      js.id = "zl-widget-s";
      js.src = "https://platform.docplanner.com/js/widget.js";
      js.async = true;
      document.body.appendChild(js);
    }

    const timer = setTimeout(() => {
      const iframe = containerRef.current?.querySelector("iframe");
      setStatus(iframe && iframe.offsetHeight > 250 ? "ok" : "fallback");
    }, 3500);

    return () => clearTimeout(timer);
  }, [doctoraliaSlug]);

  if (!doctoraliaSlug || !doctor.doctoraliaUrl) return null;

  return (
    <div className="w-full">
      <div ref={containerRef} className={status === "ok" ? "" : "hidden"}>
        <a
          id="zl-url"
          className="zl-url"
          href={doctor.doctoraliaUrl}
          rel="nofollow"
          data-zlw-doctor={doctoraliaSlug}
          data-zlw-type="big_with_calendar"
          data-zlw-opinion="true"
          data-zlw-hide-branding="true"
          data-zlw-saas-only="true"
          data-zlw-a11y-title="Widget de reserva de citas médicas"
        >
          Reserve una cita
        </a>
      </div>

      {status === "loading" && <div className="h-[72px] w-full animate-pulse rounded-[28px] bg-muted" aria-hidden="true" />}

      {status === "fallback" && (
        <a
          href={doctor.doctoraliaUrl}
          target="_blank"
          rel="noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-center text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Reservar en Doctoralia.com.mx
        </a>
      )}
    </div>
  );
}
