import Link from "next/link";
import type { Metadata } from "next";
import { symptoms } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import CardImageHeader from "@/components/CardImageHeader";
import FlowMotifField from "@/components/FlowMotifField";

export const metadata: Metadata = {
  title: "Síntomas",
  description: "Guía de síntomas digestivos frecuentes y cuándo acudir a consulta médica.",
  alternates: { canonical: "/sintomas" },
};

/**
 * Índice en una sola columna, orden alfabético, con miniatura pequeña y
 * espaciado generoso tipo "lista de lectura" — distinto del grid de
 * tarjetas y de la lista densa de 2 columnas sin imagen de otros sitios.
 */
export default function SintomasPage() {
  const sorted = [...symptoms].sort((a, b) => a.name.localeCompare(b.name, "es"));

  return (
    <main className="relative mx-auto max-w-3xl px-4 pb-20">
      <div className="relative overflow-hidden md:min-h-[220px]">
        <FlowMotifField
          fragments={[
            { top: "-6%", right: "-6%", width: 140, height: 270, segment: "full", tone: "primary", rotate: 10, opacity: 0.16, variant: "arco" },
            { top: "-8%", left: "-4%", width: 110, height: 210, segment: "upper", flip: true, rotate: -14, opacity: 0.14, variant: "espiral" },
            { top: "4%", left: "40%", width: 100, height: 100, opacity: 0.12, type: "ring" },
            { bottom: "2%", right: "20%", width: 160, height: 55, opacity: 0.1, type: "wave" },
            { bottom: "-2%", left: "6%", width: 95, height: 95, opacity: 0.1, type: "dots", tone: "primary" },
          ]}
        />
        <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Síntomas" }]} />
        <header className="relative mb-10">
          <h1 className="font-heading text-3xl font-semibold text-ink">Síntomas</h1>
        </header>
      </div>

      <div className="space-y-6">
        {sorted.map((symptom) => (
          <Link key={symptom.id} href={`/sintomas/${symptom.slug}`} className="card-flow flex items-center gap-5 overflow-hidden p-4 transition-colors hover:border-primary">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full">
              <CardImageHeader src={symptom.image} alt={symptom.name} aspect="4/3" />
            </div>
            <div className="min-w-0">
              <h2 className="font-heading text-lg font-medium text-ink">{symptom.name}</h2>
              <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">{symptom.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
