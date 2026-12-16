import Link from "next/link";
import type { Route } from "next";
import { doctor, diseases, services, symptoms } from "@/data";
import Logo from "./Logo";

const MAX_LINKS = 6;

/**
 * Footer con "sitemap" de navegación y AMBAS sedes reales (Celaya y Ciudad
 * de México) — nunca solo la primaria, ya que el doctor atiende en las dos.
 * Encabezados de columna en case normal con viñeta circular de tinta
 * (nunca mayúsculas-tracking-wide, tell genérico de `frontend-design`).
 */
export default function Footer() {
  const columns = [
    { title: "Enfermedades", href: "/enfermedades", items: diseases.map((d) => ({ label: d.name, href: `/enfermedades/${d.slug}` })) },
    { title: "Servicios", href: "/servicios", items: services.map((s) => ({ label: s.name, href: `/servicios/${s.slug}` })) },
    { title: "Síntomas", href: "/sintomas", items: symptoms.map((s) => ({ label: s.name, href: `/sintomas/${s.slug}` })) },
  ];

  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <Logo variant="inverted" iconSize={56} />
        <p className="mt-6 text-sm opacity-80">{doctor.specialty} — {doctor.subspecialty}</p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {doctor.locations.map((loc) => (
            <address key={loc.name} className="not-italic text-sm opacity-80">
              <p className="font-medium opacity-100">{loc.name}</p>
              <p className="mt-1">
                {loc.address}, {loc.city}, {loc.state}
              </p>
              <p className="mt-1">{loc.schedule}</p>
            </address>
          ))}
        </div>
        <p className="mt-4 text-sm opacity-80">Tel: {doctor.phone}</p>

        <nav aria-label="Mapa del sitio" className="mt-12 grid gap-8 border-t border-ink-foreground/20 pt-8 sm:grid-cols-3">
          {columns.map((col) => (
            <div key={col.title}>
              <Link href={col.href as Route} className="flex items-center gap-2 text-sm font-semibold opacity-90 hover:opacity-100">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                {col.title}
              </Link>
              <ul className="mt-3 space-y-2 text-sm opacity-70">
                {col.items.slice(0, MAX_LINKS).map((item) => (
                  <li key={item.href}>
                    <Link href={item.href as Route} className="hover:opacity-100 hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
                {col.items.length > MAX_LINKS && (
                  <li>
                    <Link href={col.href as Route} className="underline hover:opacity-100">
                      Ver todos
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </nav>

        <p className="mt-8 max-w-2xl text-xs opacity-60">
          El contenido de este sitio es informativo y educativo; no sustituye una consulta médica
          profesional.
        </p>
      </div>
    </footer>
  );
}
