import Link from "next/link";
import type { Metadata } from "next";
import { services } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import CardImageHeader from "@/components/CardImageHeader";
import FlowMotifField from "@/components/FlowMotifField";

export const metadata: Metadata = {
  title: "Cirugías y Procedimientos",
  description: "Catálogo de cirugías, endoscopias y procedimientos digestivos disponibles en consulta.",
  alternates: { canonical: "/servicios" },
};

/**
 * Índice agrupado por `type` real del schema (ambulatorio/hospitalario) —
 * agrupación basada en un dato real, no arbitraria, distinta del grid
 * plano de otros sitios y de las listas de Pedro Pablo.
 */
export default function ServiciosPage() {
  const groups = [
    { title: "Procedimientos ambulatorios", items: services.filter((s) => s.type === "ambulatorio") },
    { title: "Procedimientos hospitalarios", items: services.filter((s) => s.type === "hospitalario") },
    { title: "Consulta", items: services.filter((s) => s.type === "consultorio") },
  ].filter((g) => g.items.length > 0);

  return (
    <main className="relative mx-auto max-w-5xl px-4 pb-20">
      <div className="relative overflow-hidden md:min-h-[220px]">
        <FlowMotifField
          fragments={[
            { top: "-8%", left: "-5%", width: 155, height: 300, segment: "lower", flip: true, rotate: -6, opacity: 0.16, variant: "espiral" },
            { top: "-6%", right: "-3%", width: 120, height: 230, segment: "upper", rotate: 12, opacity: 0.14, tone: "primary", variant: "cable" },
            { top: "4%", right: "38%", width: 100, height: 100, opacity: 0.12, type: "ring" },
            { bottom: "2%", left: "22%", width: 160, height: 55, opacity: 0.1, type: "wave", tone: "primary" },
            { bottom: "-2%", right: "8%", width: 95, height: 95, opacity: 0.1, type: "dots" },
          ]}
        />
        <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Servicios" }]} />
        <header className="relative mb-10">
          <h1 className="font-heading text-3xl font-semibold text-ink">Cirugías y procedimientos</h1>
        </header>
      </div>

      {groups.map((group) => (
        <section key={group.title} className="mb-10">
          <h2 className="font-heading text-lg font-semibold text-ink">{group.title}</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {group.items.map((service) => (
              <article key={service.id} className="card-flow flex gap-4 overflow-hidden p-4">
                <div className="h-20 w-28 shrink-0 overflow-hidden rounded-[18px]">
                  <CardImageHeader src={service.image} alt={service.name} aspect="4/3" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-ink">{service.name}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{service.description}</p>
                  <Link href={`/servicios/${service.slug}`} className="mt-2 inline-block text-sm font-semibold text-primary hover:underline">
                    Ver ficha
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
