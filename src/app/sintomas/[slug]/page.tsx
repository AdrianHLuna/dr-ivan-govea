import type { Metadata, Route } from "next";
import { notFound } from "next/navigation";
import { AlertCircle } from "lucide-react";
import { diseases, symptoms } from "@/data";
import { generateSymptomSchemas } from "@/lib/schemas";
import StructuredData from "@/components/StructuredData";
import Breadcrumbs from "@/components/Breadcrumbs";
import AlarmSignsSection from "@/components/AlarmSignsSection";
import FloatingButtons from "@/components/FloatingButtons";
import CardImageHeader from "@/components/CardImageHeader";
import DetailActionBar from "@/components/DetailActionBar";
import IconCardList from "@/components/IconCardList";
import FaqAccordion from "@/components/FaqAccordion";
import EntityThumb from "@/components/EntityThumb";
import FlowMotifField from "@/components/FlowMotifField";

export const dynamicParams = false;

export function generateStaticParams() {
  return symptoms.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/sintomas/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const symptom = symptoms.find((s) => s.slug === slug);
  if (!symptom) return {};

  return {
    title: symptom.seo.title,
    description: symptom.seo.description,
    keywords: symptom.seo.keywords,
    alternates: { canonical: `/sintomas/${symptom.slug}` },
    openGraph: {
      title: symptom.seo.title,
      description: symptom.seo.description,
      url: `/sintomas/${symptom.slug}`,
      type: "article",
      locale: "es_MX",
    },
  };
}

export default async function SymptomPage(props: PageProps<"/sintomas/[slug]">) {
  const { slug } = await props.params;
  const symptom = symptoms.find((s) => s.slug === slug);
  if (!symptom) notFound();

  const relatedConditions = diseases.filter((d) => symptom.relatedConditions.includes(d.id));

  return (
    <>
      <StructuredData data={generateSymptomSchemas(symptom)} />
      <Breadcrumbs
        items={[
          { label: "Inicio", href: "/" },
          { label: "Síntomas", href: "/sintomas" },
          { label: symptom.name },
        ]}
      />

      <div className="mx-auto max-w-3xl px-4 pb-20">
        <div className="mb-6 overflow-hidden rounded-[28px]">
          <CardImageHeader src={symptom.image} alt={symptom.name} aspect="16/10" />
        </div>

        <div className="mb-8">
          <DetailActionBar entityContext={symptom.name.toLowerCase()} showEmergency />
        </div>

        <article className="relative overflow-hidden">
          <FlowMotifField
            fragments={[
              { top: "-22px", right: "-30px", width: 120, height: 230, segment: "lower", tone: "primary", opacity: 0.16, variant: "cable" },
              { top: "0px", left: "-25px", width: 100, height: 190, segment: "upper", flip: true, rotate: -16, opacity: 0.14, variant: "espiral" },
              { top: "35px", left: "36%", width: 95, height: 95, opacity: 0.12, type: "ring", tone: "primary" },
              { top: "140px", right: "20%", width: 150, height: 52, opacity: 0.1, type: "wave" },
              { top: "180px", left: "4%", width: 90, height: 90, opacity: 0.1, type: "dots" },
            ]}
          />
          <h1 className="relative font-heading text-3xl font-semibold text-ink sm:text-4xl">{symptom.name}</h1>
          {symptom.colloquialNames && symptom.colloquialNames.length > 0 && (
            <p className="mt-2 text-sm text-muted-foreground">También se describe como: {symptom.colloquialNames.join(", ")}</p>
          )}

          <section className="mt-6">
            <h2 className="font-heading text-xl font-semibold text-ink">¿Qué es {symptom.name.toLowerCase()}?</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{symptom.description}</p>
          </section>

          <AlarmSignsSection signs={symptom.alarmSigns} />

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold text-ink">Causas posibles</h2>
            <div className="mt-3">
              <IconCardList items={symptom.causes} icon={AlertCircle} />
            </div>
          </section>

          <section className="card-flow mt-8 p-5">
            <h2 className="font-heading text-xl font-semibold text-ink">¿Por qué consultar?</h2>
            <p className="mt-2 text-muted-foreground">{symptom.whyConsult}</p>
          </section>

          {symptom.faqs && symptom.faqs.length > 0 && (
            <section className="mt-10">
              <h2 className="font-heading text-xl font-semibold text-ink">Preguntas frecuentes</h2>
              <div className="mt-3">
                <FaqAccordion faqs={symptom.faqs} />
              </div>
            </section>
          )}

          {relatedConditions.length > 0 && (
            <section className="mt-10">
              <h2 className="font-heading text-xl font-semibold text-ink">Relacionados</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {relatedConditions.map((d) => (
                  <EntityThumb key={d.id} href={`/enfermedades/${d.slug}` as Route} name={d.name} image={d.image} />
                ))}
              </div>
            </section>
          )}
        </article>
      </div>

      <FloatingButtons context={symptom.name.toLowerCase()} />
    </>
  );
}
