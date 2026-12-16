import type { Metadata } from "next";
import { MapPin, Clock, Phone, AlertTriangle } from "lucide-react";
import { doctor } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import MapFacade from "@/components/MapFacade";
import DoctoraliaWidget from "@/components/DoctoraliaWidget";
import FlowMotifField from "@/components/FlowMotifField";

/** Glifos reales de marca — lucide-react no incluye íconos de redes sociales. */
function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.89h2.78l-.44 2.91h-2.34V22c4.78-.76 8.44-4.92 8.44-9.94z" />
    </svg>
  );
}
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export const metadata: Metadata = {
  title: "Contacto",
  description: `Agenda tu cita con ${doctor.title} ${doctor.name} en Celaya, Guanajuato o Ciudad de México. Dirección, horario y mapa de ambas sedes.`,
  alternates: { canonical: "/contacto" },
};

export default function ContactoPage() {
  const whatsappLink = `https://wa.me/${doctor.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hola, ${doctor.title} ${doctor.name}. Me gustaría agendar una cita.`
  )}`;

  return (
    <main className="relative overflow-hidden pb-20">
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Contacto" }]} isDark={false} />

      <header className="relative mx-auto max-w-5xl px-4 pb-8 md:min-h-[200px]">
        <FlowMotifField
          fragments={[
            { top: "-38px", right: "-20px", width: 135, height: 260, segment: "lower", flip: true, tone: "primary", rotate: -10, opacity: 0.16, variant: "cable" },
            { top: "-10px", left: "-28px", width: 110, height: 210, segment: "upper", rotate: 16, opacity: 0.14, variant: "arco" },
            { top: "10px", left: "40%", width: 95, height: 95, opacity: 0.12, type: "ring", tone: "primary" },
            { bottom: "0px", right: "12%", width: 150, height: 52, opacity: 0.1, type: "wave" },
            { bottom: "-10px", left: "2%", width: 90, height: 90, opacity: 0.1, type: "dots", tone: "primary" },
          ]}
        />
        <h1 className="font-heading text-3xl font-semibold text-ink">Contacto</h1>
        <p className="mt-2 text-muted-foreground">Dos sedes reales: elige la más cercana para ver su ubicación.</p>
      </header>

      <MapFacade locations={doctor.locations} />

      <div className="mx-auto mt-10 grid max-w-5xl gap-5 px-4 sm:grid-cols-2">
        {doctor.locations.map((loc) => (
          <div key={loc.name} className="card-flow p-5">
            <h2 className="font-heading text-lg font-semibold text-ink">{loc.name}</h2>
            <p className="mt-3 flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              {loc.address}, {loc.city}, {loc.state}
            </p>
            <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              {loc.schedule}
            </p>
            <p className="mt-2 text-sm font-medium text-ink">Consulta: ${loc.consultationPrice.toLocaleString("es-MX")} MXN</p>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-5 grid max-w-5xl gap-5 px-4 sm:grid-cols-2">
        <div className="card-flow p-5">
          <h2 className="flex items-center gap-2 font-semibold text-ink">
            <Phone className="h-4 w-4 text-primary" aria-hidden="true" />
            Agendar cita
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">Tel: {doctor.phone}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
              WhatsApp
            </a>
            <a href={`tel:${doctor.phone}`} className="rounded-full border border-border px-4 py-2 text-sm font-semibold text-ink">
              Llamar
            </a>
          </div>
          {doctor.sameAs && doctor.sameAs.length > 0 && (
            <div className="mt-4 flex gap-3 border-t border-border pt-4">
              {doctor.sameAs.map((url) => (
                <a key={url} href={url} target="_blank" rel="noreferrer" className="text-ink/60 transition-colors hover:text-primary" aria-label="Red social">
                  {url.includes("facebook") ? <FacebookIcon className="h-5 w-5" /> : <InstagramIcon className="h-5 w-5" />}
                </a>
              ))}
            </div>
          )}
        </div>
        {doctor.emergencyPhone && (
          <div className="card-flow border-2 border-accent bg-accent/5 p-5">
            <h2 className="flex items-center gap-2 font-semibold text-accent">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              Urgencias
            </h2>
            <p className="mt-2 text-sm text-ink/80">Línea directa para urgencias, nunca por WhatsApp.</p>
            <a href={`tel:${doctor.emergencyPhone}`} className="mt-3 inline-block rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground">
              Llamar a urgencias
            </a>
          </div>
        )}
      </div>

      {doctor.doctoraliaUrl && (
        <div className="mx-auto mt-10 max-w-5xl px-4">
          <h2 className="font-heading mb-4 text-lg font-semibold text-ink">Agenda en línea con Doctoralia</h2>
          <DoctoraliaWidget />
        </div>
      )}
    </main>
  );
}
