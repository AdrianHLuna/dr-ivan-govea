import Link from "next/link";
import type { Metadata } from "next";
import { diseases } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import CardImageHeader from "@/components/CardImageHeader";
import FlowMotifField from "@/components/FlowMotifField";

export const metadata: Metadata = {
  title: "Enfermedades que Atendemos",
  description: "Catálogo de enfermedades digestivas atendidas en consulta, con información clara para el paciente.",
  alternates: { canonical: "/enfermedades" },
};

export default function EnfermedadesPage() {
  return (
    <main className="relative mx-auto max-w-6xl px-4">
      <div className="relative overflow-hidden md:min-h-[220px]">
        <FlowMotifField
          fragments={[
            { top: "-10%", right: "-5%", width: 175, height: 340, segment: "upper", rotate: 6, opacity: 0.16, variant: "cable" },
            { top: "-5%", left: "-4%", width: 130, height: 240, segment: "lower", flip: true, rotate: -10, opacity: 0.14, variant: "arco" },
            { top: "2%", left: "42%", width: 105, height: 105, opacity: 0.12, type: "ring", tone: "primary" },
            { bottom: "4%", right: "18%", width: 165, height: 56, opacity: 0.1, type: "wave" },
            { bottom: "0%", left: "6%", width: 100, height: 100, opacity: 0.1, type: "dots" },
          ]}
        />
        <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Enfermedades" }]} />
        <header className="relative mb-8">
          <h1 className="font-heading text-3xl font-semibold text-ink">Enfermedades que atendemos</h1>
        </header>
      </div>
      <div className="grid gap-6 pb-16 sm:grid-cols-2 lg:grid-cols-3">
        {diseases.map((disease) => (
          <article key={disease.id} className="card-flow overflow-hidden">
            <CardImageHeader src={disease.image} alt={disease.name} />
            <div className="p-5">
              <h2 className="font-semibold text-ink">{disease.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{disease.description.slice(0, 120)}...</p>
              <Link href={`/enfermedades/${disease.slug}`} className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
                Ver guía médica
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
