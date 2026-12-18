import type { Metadata, Route } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { diseases, services } from "@/data";
import { generateServiceSchemas } from "@/lib/schemas";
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
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/servicios/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: service.seo.title,
    description: service.seo.description,
    keywords: service.seo.keywords,
    alternates: { canonical: `/servicios/${service.slug}` },
    openGraph: {
      title: service.seo.title,
      description: service.seo.description,
      url: `/servicios/${service.slug}`,
      type: "article",
      locale: "es_MX",
    },
  };
}

export default async function ServicePage(props: PageProps<"/servicios/[slug]">) {
  const { slug } = await props.params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const relatedConditions = diseases.filter((d) => service.relatedConditions?.includes(d.id));

  const specs = [
    { label: "Tipo", value: service.type },
    { label: "Duración", value: service.duration },
    { label: "Anestesia", value: service.anesthesiaType },
    { label: "Recuperación", value: service.recoveryTime },
  ].filter((s) => s.value);

  return (
    <>
      <StructuredData data={generateServiceSchemas(service)} />
      <Breadcrumbs
        items={[
          { label: "Inicio", href: "/" },
          { label: "Servicios", href: "/servicios" },
          { label: service.name },
        ]}
      />

      <div className="mx-auto max-w-3xl px-4 pb-20">
        <div className="mb-6 overflow-hidden rounded-[28px]">
          <CardImageHeader src={service.image} alt={service.name} aspect="16/10" />
        </div>

        <div className="mb-8">
          <DetailActionBar entityContext={service.name.toLowerCase()} />
        </div>

        <article className="relative overflow-hidden">
          <FlowMotifField
            fragments={[
              { top: "-30px", right: "-30px", width: 130, height: 250, segment: "full", opacity: 0.16, variant: "arco" },
              { top: "8px", left: "-25px", width: 105, height: 200, segment: "lower", flip: true, rotate: 14, opacity: 0.14, tone: "primary", variant: "cable" },
              { top: "35px", left: "38%", width: 95, height: 95, opacity: 0.12, type: "ring" },
              { top: "150px", right: "16%", width: 150, height: 52, opacity: 0.1, type: "wave", tone: "primary" },
              { top: "190px", left: "3%", width: 90, height: 90, opacity: 0.1, type: "dots" },
            ]}
          />
          {service.category === "endoscopia-bariatrica" && (
            <p className="relative font-heading text-base italic text-primary">Endoscopia bariátrica</p>
          )}
          <h1 className="relative font-heading text-3xl font-semibold text-ink sm:text-4xl">{service.name}</h1>

          <section className="mt-6">
            <h2 className="font-heading text-xl font-semibold text-ink">¿En qué consiste {service.name.toLowerCase()}?</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{service.longDescription}</p>
          </section>

          {specs.length > 0 && (
            <section className="card-flow mt-8 p-5">
              <h2 className="font-heading text-xl font-semibold text-ink">Ficha técnica</h2>
              <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3">
                {specs.map((spec) => (
                  <div key={spec.label}>
                    <dt className="text-sm text-muted-foreground">{spec.label}</dt>
                    <dd className="font-medium text-ink">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold text-ink">Beneficios</h2>
            <div className="mt-3">
              <IconCardList items={service.benefits} icon={CheckCircle2} />
            </div>
          </section>

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold text-ink">Recomendaciones postoperatorias</h2>
            <div className="mt-3">
              <IconCardList items={service.postOpRecommendations} icon={CheckCircle2} />
            </div>
          </section>

          {service.faqs && service.faqs.length > 0 && (
            <section className="mt-10">
              <h2 className="font-heading text-xl font-semibold text-ink">Preguntas frecuentes</h2>
              <div className="mt-3">
                <FaqAccordion faqs={service.faqs} />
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

      <FloatingButtons context={service.name.toLowerCase()} />
    </>
  );
}
