import type { Metadata, Route } from "next";
import { notFound } from "next/navigation";
import { AlertCircle, Activity, ShieldAlert, Stethoscope } from "lucide-react";
import { diseases, services, symptoms } from "@/data";
import { generateDiseaseSchemas } from "@/lib/schemas";
import StructuredData from "@/components/StructuredData";
import Breadcrumbs from "@/components/Breadcrumbs";
import FloatingButtons from "@/components/FloatingButtons";
import CardImageHeader from "@/components/CardImageHeader";
import DetailActionBar from "@/components/DetailActionBar";
import IconCardList from "@/components/IconCardList";
import FaqAccordion from "@/components/FaqAccordion";
import EntityThumb from "@/components/EntityThumb";
import FlowMotifField from "@/components/FlowMotifField";

export const dynamicParams = false;

export function generateStaticParams() {
  return diseases.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata(props: PageProps<"/enfermedades/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const disease = diseases.find((d) => d.slug === slug);
  if (!disease) return {};

  return {
    title: disease.seo.title,
    description: disease.seo.description,
    keywords: disease.seo.keywords,
    alternates: { canonical: `/enfermedades/${disease.slug}` },
    openGraph: {
      title: disease.seo.title,
      description: disease.seo.description,
      url: `/enfermedades/${disease.slug}`,
      type: "article",
      locale: "es_MX",
    },
  };
}

export default async function DiseasePage(props: PageProps<"/enfermedades/[slug]">) {
  const { slug } = await props.params;
  const disease = diseases.find((d) => d.slug === slug);
  if (!disease) notFound();

  const relatedServices = services.filter((s) => disease.relatedServices?.includes(s.id));
  const relatedSymptoms = symptoms.filter((s) => disease.relatedSymptoms?.includes(s.id));

  return (
    <>
      <StructuredData data={generateDiseaseSchemas(disease)} />
      <Breadcrumbs
        items={[
          { label: "Inicio", href: "/" },
          { label: "Enfermedades", href: "/enfermedades" },
          { label: disease.name },
        ]}
      />

      <div className="mx-auto max-w-3xl px-4 pb-20">
        <div className="mb-6 overflow-hidden rounded-[28px]">
          <CardImageHeader src={disease.image} alt={disease.name} aspect="16/10" />
        </div>

        <div className="mb-8">
          <DetailActionBar entityContext={disease.name.toLowerCase()} />
        </div>

        <article className="relative overflow-hidden">
          <FlowMotifField
            fragments={[
              { top: "-25px", left: "-30px", width: 125, height: 240, segment: "upper", flip: true, rotate: 8, opacity: 0.16, variant: "espiral" },
              { top: "0px", right: "-22px", width: 100, height: 190, segment: "lower", rotate: -12, opacity: 0.14, tone: "primary", variant: "arco" },
              { top: "30px", right: "34%", width: 95, height: 95, opacity: 0.12, type: "ring" },
              { top: "150px", left: "18%", width: 150, height: 52, opacity: 0.1, type: "wave", tone: "primary" },
              { top: "190px", right: "2%", width: 90, height: 90, opacity: 0.1, type: "dots" },
            ]}
          />
          <h1 className="relative font-heading text-3xl font-semibold text-ink sm:text-4xl">{disease.name}</h1>
          {disease.colloquialNames && disease.colloquialNames.length > 0 && (
            <p className="mt-2 text-sm text-muted-foreground">También conocida como: {disease.colloquialNames.join(", ")}</p>
          )}

          <section className="mt-6">
            <h2 className="font-heading text-xl font-semibold text-ink">¿Qué es {disease.name.toLowerCase()}?</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{disease.description}</p>
          </section>

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold text-ink">Síntomas</h2>
            <div className="mt-3">
              <IconCardList items={disease.symptoms} icon={Activity} />
            </div>
          </section>

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold text-ink">Causas</h2>
            <div className="mt-3">
              <IconCardList items={disease.causes} icon={AlertCircle} />
            </div>
          </section>

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold text-ink">Factores de riesgo</h2>
            <div className="mt-3">
              <IconCardList items={disease.riskFactors} icon={ShieldAlert} />
            </div>
          </section>

          {disease.mexicoStats && (
            <section className="card-flow mt-8 p-5">
              <h2 className="font-heading text-xl font-semibold text-ink">Datos en México</h2>
              <p className="mt-2 text-muted-foreground">{disease.mexicoStats}</p>
            </section>
          )}

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold text-ink">Complicaciones</h2>
            <div className="mt-3">
              <IconCardList items={disease.complications} icon={AlertCircle} />
            </div>
          </section>

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold text-ink">Tratamientos</h2>
            <div className="mt-3">
              <IconCardList items={disease.treatments} icon={Stethoscope} />
            </div>
          </section>

          <section className="mt-10">
            <h2 className="font-heading text-xl font-semibold text-ink">Preguntas frecuentes</h2>
            <div className="mt-3">
              <FaqAccordion faqs={disease.faqs} />
            </div>
          </section>

          {(relatedServices.length > 0 || relatedSymptoms.length > 0) && (
            <section className="mt-10">
              <h2 className="font-heading text-xl font-semibold text-ink">Relacionados</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {relatedServices.map((s) => (
                  <EntityThumb key={s.id} href={`/servicios/${s.slug}` as Route} name={s.name} image={s.image} />
                ))}
                {relatedSymptoms.map((s) => (
                  <EntityThumb key={s.id} href={`/sintomas/${s.slug}` as Route} name={s.name} image={s.image} />
                ))}
              </div>
            </section>
          )}
        </article>
      </div>

      <FloatingButtons context={disease.name.toLowerCase()} />
    </>
  );
}
