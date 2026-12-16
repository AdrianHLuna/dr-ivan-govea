import Link from "next/link";
import { Phone, AlertTriangle } from "lucide-react";
import { doctor } from "@/data";

interface DetailActionBarProps {
  entityContext: string;
  showEmergency?: boolean;
}

/**
 * Franja de acción horizontal bajo la imagen del Hero de cada vista
 * dedicada — reemplaza el sidebar lateral de 2 columnas que usan otros
 * sitios del registro (ninguna columna persistente: el contenido principal
 * queda en una sola columna ancha debajo). Agrupa WhatsApp/Llamar/sede/
 * urgencias en una sola fila que se envuelve en móvil.
 */
export default function DetailActionBar({ entityContext, showEmergency }: DetailActionBarProps) {
  const primary = doctor.locations[0];
  const whatsappLink = `https://wa.me/${doctor.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hola, ${doctor.title} ${doctor.name}. Vi su página sobre ${entityContext} y me gustaría agendar una valoración.`
  )}`;

  return (
    <div className="card-flow flex flex-wrap items-center justify-between gap-4 p-5">
      <div className="min-w-0">
        <p className="text-sm font-semibold text-ink">
          {doctor.title} {doctor.name}
        </p>
        <p className="text-xs text-muted-foreground">
          {primary.name} · {primary.city}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {showEmergency && doctor.emergencyPhone && (
          <a
            href={`tel:${doctor.emergencyPhone}`}
            className="flex items-center gap-2 rounded-full border-2 border-accent px-4 py-2.5 text-sm font-semibold text-accent"
          >
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            Urgencias
          </a>
        )}
        <a href={`tel:${doctor.phone}`} className="flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-semibold text-ink">
          <Phone className="h-4 w-4" aria-hidden="true" />
          Llamar
        </a>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Agendar por WhatsApp
        </a>
      </div>
      <Link href="/contacto" className="w-full text-xs font-medium text-primary hover:underline">
        También atiende en Ciudad de México
      </Link>
    </div>
  );
}
