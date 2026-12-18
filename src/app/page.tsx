import Link from "next/link";
import { doctor, diseases, services, symptoms } from "@/data";
import { generateHomeSchemas } from "@/lib/schemas";
import { formatCredentials } from "@/lib/credentials";
import StructuredData from "@/components/StructuredData";
import CardImageHeader from "@/components/CardImageHeader";
import ServicesAccordion from "@/components/ServicesAccordion";
import FlowMotifField from "@/components/FlowMotifField";
import AnimatedStat from "@/components/AnimatedStat";
import DoctorPhoto from "@/components/DoctorPhoto";
import { Banknote, CreditCard, ShieldCheck, Phone, MessageCircle, Quote } from "lucide-react";

const diseaseById = new Map(diseases.map((d) => [d.id, d]));
const homeDiseaseIds = ["d-coledocolitiasis", "d-litiasis-vesicular", "d-apendicitis-aguda", "d-hernias-pared-abdominal", "d-enfermedad-hemorroidal", "d-hernia-hiatal"];
const homeDiseases = homeDiseaseIds.map((id) => diseaseById.get(id)!).filter(Boolean);

const serviceById = new Map(services.map((s) => [s.id, s]));
const homeServiceIds = ["sv-endoscopia-digestiva-alta", "sv-colonoscopia", "sv-cpre", "sv-colecistectomia-laparoscopica", "sv-hernioplastia", "sv-apendicectomia-laparoscopica"];
const homeServices = homeServiceIds.map((id) => serviceById.get(id)!).filter(Boolean);
const bariatricServices = services.filter((s) => s.category === "endoscopia-bariatrica");

const symptomById = new Map(symptoms.map((s) => [s.id, s]));
const homeSymptomIds = ["sy-dolor-abdominal", "sy-reflujo-gastroesofagico", "sy-distension-abdominal", "sy-melena", "sy-ictericia"];
const homeSymptoms = homeSymptomIds.map((id) => symptomById.get(id)!).filter(Boolean);

export default function Home() {
  const whatsappLink = `https://wa.me/${doctor.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hola, ${doctor.title} ${doctor.name}. Me gustaría agendar una consulta.`
  )}`;

  return (
    <>
      <StructuredData data={generateHomeSchemas()} />

      {/* Hero: texto a la izquierda, foto en su propia columna a la
          derecha. El motivo "Línea Continua" queda en una capa absoluta
          independiente que nunca cambia de tamaño/posición por la foto. */}
      <section className="relative flex min-h-[calc(100dvh-var(--header-h,104px))] flex-col overflow-hidden bg-background">
        <FlowMotifField
          fragments={[
            { top: "3%", left: "1%", width: 130, height: 130, opacity: 0.15, type: "ring" },
            { top: "5%", right: "1%", width: 170, height: 300, segment: "upper", rotate: 4, opacity: 0.17, variant: "cable" },
            { top: "42%", left: "0%", width: 120, height: 120, opacity: 0.13, type: "dots" },
            { bottom: "4%", right: "2%", width: 200, height: 70, opacity: 0.14, type: "wave" },
            { bottom: "5%", left: "3%", width: 150, height: 260, segment: "lower", flip: true, rotate: -12, opacity: 0.15, variant: "arco" },
          ]}
        />

        <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-4 py-16 lg:grid-cols-[1.2fr_0.9fr]">
          <div>
            <p className="font-heading text-lg italic text-primary">{doctor.specialistTitle}</p>
            <h1 className="font-heading mt-2 max-w-xl text-4xl font-semibold leading-[1.08] text-ink sm:text-5xl">
              {doctor.title} {doctor.name}
            </h1>
            <p className="mt-3 text-base font-medium text-ink/70">Alta especialidad en {doctor.subspecialty}</p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
              Diagnóstico endoscópico preciso y cirugía general en Celaya, Guanajuato y Ciudad de México.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Agendar por WhatsApp
              </a>
              <a
                href={`tel:${doctor.phone}`}
                className="flex items-center gap-2 rounded-full border border-ink/25 px-6 py-3.5 font-semibold text-ink transition-colors hover:border-ink"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Llamar al consultorio
              </a>
            </div>
          </div>

          <div className="hidden aspect-[4/5] w-full max-w-[340px] justify-self-end lg:block">
            <DoctorPhoto src={doctor.photo} alt={`${doctor.title} ${doctor.name}`} />
          </div>
        </div>
      </section>

      {doctor.stats && doctor.stats.length > 0 && (
        <section className="border-y border-border bg-ink px-4 py-8 text-ink-foreground">
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-6 text-center">
            {doctor.stats.map((stat, i) => (
              <div key={i}>
                <AnimatedStat value={stat.value} label={stat.label} />
                <p className="mt-1 text-sm opacity-80">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Sobre el doctor — foto ancha tipo banner arriba (no columna
          sticky), bio en una sola columna ancha, cita destacada con glifo
          de comillas (no blockquote de borde ni franja centrada), y
          certificaciones como franja horizontal de chips desplazable —
          distinto del expediente de Pedro Pablo y del patrón foto+bio
          sticky de Blanca/Emmanuel/Thamara. */}
      <section aria-labelledby="about-heading" className="relative overflow-hidden px-4 py-20">
        <FlowMotifField
          fragments={[
            { top: "-6%", left: "-6%", width: 150, height: 300, segment: "upper", flip: true, rotate: -8, opacity: 0.17, variant: "espiral" },
            { top: "0%", right: "2%", width: 110, height: 110, opacity: 0.14, type: "ring" },
            { top: "46%", right: "0%", width: 110, height: 110, opacity: 0.11, type: "dots" },
            { bottom: "2%", right: "-4%", width: 130, height: 250, segment: "lower", rotate: 10, opacity: 0.15, variant: "cable" },
            { bottom: "2%", left: "0%", width: 190, height: 65, opacity: 0.13, type: "wave" },
          ]}
        />
        <div className="relative mx-auto max-w-4xl">
          <div className="aspect-[21/9] w-full">
            <DoctorPhoto src={doctor.photo} alt={`${doctor.title} ${doctor.name}`} />
          </div>

          <h2 id="about-heading" className="font-heading mt-8 text-2xl font-semibold text-ink sm:text-3xl">
            Sobre {doctor.title} {doctor.name}
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{doctor.bio}</p>
          <p className="mt-4 text-xs text-muted-foreground">{formatCredentials(doctor)}</p>

          <div className="card-flow mt-8 flex gap-4 p-6">
            <Quote className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
            <p className="font-heading text-lg italic text-ink/90">{doctor.philosophy}</p>
          </div>

          <h3 className="mt-10 font-heading text-lg font-semibold text-ink">Certificaciones y formación</h3>
          <div className="mt-5 flex gap-3 overflow-x-auto pb-2 [scrollbar-width:thin]">
            {[...doctor.certifications.map((c) => c.name), ...doctor.education.map((e) => `${e.degree} — ${e.institution}`)].map((label, i) => (
              <span key={i} className="whitespace-nowrap rounded-full border border-border bg-surface px-4 py-2 text-sm text-ink">
                {label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Enfermedades: franja horizontal con desfase vertical alternado por
          índice (ritmo "ola"), distinto del grid uniforme y de la lista
          agrupada ya usados en otros sitios. */}
      <section aria-labelledby="diseases-heading" className="relative overflow-hidden border-y border-border bg-muted/30 py-16">
        <FlowMotifField
          fragments={[
            { top: "-5%", left: "1%", width: 135, height: 250, segment: "upper", flip: true, rotate: 10, opacity: 0.15, variant: "cable" },
            { top: "2%", right: "1%", width: 115, height: 115, opacity: 0.14, type: "ring", tone: "primary" },
            { top: "40%", left: "0%", width: 180, height: 60, opacity: 0.12, type: "wave" },
            { bottom: "-4%", right: "-3%", width: 160, height: 300, segment: "lower", opacity: 0.16, variant: "arco" },
            { bottom: "2%", left: "2%", width: 115, height: 115, opacity: 0.11, type: "dots" },
          ]}
        />
        <div className="relative mx-auto max-w-6xl px-4">
          <div className="flex items-end justify-between gap-4">
            <h2 id="diseases-heading" className="font-heading text-2xl font-semibold text-ink sm:text-3xl">
              Enfermedades que atendemos
            </h2>
            <Link href="/enfermedades" className="shrink-0 text-sm font-medium text-primary hover:underline">
              Ver todas
            </Link>
          </div>
          <div className="mt-10 flex gap-5 overflow-x-auto pb-4 [scrollbar-width:thin]">
            {homeDiseases.map((disease, i) => (
              <article key={disease.id} className={`card-flow w-[280px] shrink-0 overflow-hidden ${i % 2 === 1 ? "mt-8" : ""}`}>
                <CardImageHeader src={disease.image} alt={disease.name} aspect="4/3" />
                <div className="p-5">
                  <h3 className="font-semibold text-ink">{disease.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{disease.description.slice(0, 95)}…</p>
                  <Link href={`/enfermedades/${disease.slug}`} className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
                    Ver guía médica
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Servicios: acordeón que expande in situ (ficha técnica + CTA),
          nunca el panel dividido imagen+lista ya validado en otros sitios. */}
      <section aria-labelledby="services-heading" className="py-16">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-end justify-between gap-4">
            <h2 id="services-heading" className="font-heading text-2xl font-semibold text-ink sm:text-3xl">
              Cirugías y procedimientos
            </h2>
            <Link href="/servicios" className="shrink-0 text-sm font-medium text-primary hover:underline">
              Ver todos
            </Link>
          </div>
          <div className="mt-8">
            <ServicesAccordion services={homeServices} />
          </div>

          {bariatricServices.length > 0 && (
            <div className="mt-10 rounded-[28px] border border-primary/25 bg-muted/35 p-6 sm:p-8">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-heading text-sm italic text-primary">Apartado especializado</p>
                  <h3 className="font-heading mt-0.5 text-xl font-semibold text-ink sm:text-2xl">
                    Endoscopia bariátrica
                  </h3>
                </div>
                <Link href="/servicios" className="text-sm font-medium text-primary hover:underline">
                  Ver en servicios
                </Link>
              </div>
              <div className="mt-5 space-y-4">
                {bariatricServices.map((service) => {
                  const specs = [
                    { label: "Tipo", value: service.type },
                    { label: "Duración", value: service.duration },
                    { label: "Anestesia", value: service.anesthesiaType },
                  ].filter((s) => s.value);

                  return (
                    <article key={service.id} className="card-flow overflow-hidden p-4 sm:p-5">
                      <div className="grid gap-5 sm:grid-cols-[240px_1fr] sm:items-center">
                        <div className="overflow-hidden rounded-[20px]">
                          <CardImageHeader src={service.image} alt={service.name} aspect="16/10" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="font-heading text-lg font-semibold text-ink">{service.name}</h4>
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                          {specs.length > 0 && (
                            <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
                              {specs.map((spec) => (
                                <div key={spec.label} className="flex gap-1.5">
                                  <dt className="text-muted-foreground">{spec.label}:</dt>
                                  <dd className="font-medium text-ink">{spec.value}</dd>
                                </div>
                              ))}
                            </dl>
                          )}
                          <Link href={`/servicios/${service.slug}`} className="mt-4 inline-block text-sm font-semibold text-primary hover:underline">
                            Ver ficha completa
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Síntomas: tarjetas horizontales compactas con imagen — ritmo visual
          más ligero y distinto del carrusel escalonado de Enfermedades y del
          acordeón de Servicios. */}
      <section aria-labelledby="symptoms-heading" className="relative overflow-hidden border-y border-border bg-muted/30 py-16">
        <FlowMotifField
          fragments={[
            { top: "-3%", left: "-5%", width: 135, height: 250, segment: "lower", flip: true, tone: "primary", opacity: 0.16, variant: "cable" },
            { top: "0%", right: "1%", width: 120, height: 120, opacity: 0.14, type: "ring" },
            { top: "46%", left: "0%", width: 110, height: 110, opacity: 0.11, type: "dots", tone: "primary" },
            { bottom: "-6%", right: "-4%", width: 130, height: 250, segment: "upper", rotate: 12, opacity: 0.15, variant: "arco" },
            { bottom: "3%", left: "3%", width: 170, height: 58, opacity: 0.1, type: "wave" },
          ]}
        />
        <div className="relative mx-auto max-w-6xl px-4">
          <div className="flex items-end justify-between gap-4">
            <h2 id="symptoms-heading" className="font-heading text-2xl font-semibold text-ink sm:text-3xl">
              Síntomas que atendemos
            </h2>
            <Link href="/sintomas" className="shrink-0 text-sm font-medium text-primary hover:underline">
              Ver todos
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {homeSymptoms.map((symptom) => (
              <Link
                key={symptom.id}
                href={`/sintomas/${symptom.slug}`}
                className="card-flow group flex w-full items-center gap-4 p-3 pr-5 transition-colors hover:border-primary sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]"
              >
                <div className="w-28 shrink-0 overflow-hidden rounded-[18px] sm:w-32">
                  <CardImageHeader src={symptom.image} alt={symptom.name} aspect="4/3" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-heading text-base font-semibold text-ink transition-colors group-hover:text-primary">
                    {symptom.name}
                  </h3>
                  {symptom.colloquialNames && symptom.colloquialNames.length > 0 && (
                    <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                      {symptom.colloquialNames.slice(0, 2).join(" · ")}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Precio y forma de pago — 2 sedes con precio real propio cada una
          (nunca promediado), métodos de pago y financiamiento real. */}
      <section aria-labelledby="payment-heading" className="relative overflow-hidden py-16">
        <FlowMotifField
          fragments={[
            { top: "0%", left: "1%", width: 115, height: 115, opacity: 0.14, type: "ring", tone: "primary" },
            { top: "2%", right: "-5%", width: 135, height: 250, segment: "upper", rotate: 14, opacity: 0.16, variant: "espiral" },
            { top: "44%", right: "2%", width: 110, height: 110, opacity: 0.11, type: "dots" },
            { bottom: "0%", left: "-4%", width: 120, height: 230, segment: "lower", flip: true, rotate: -10, opacity: 0.15, tone: "primary", variant: "arco" },
            { bottom: "2%", right: "18%", width: 170, height: 58, opacity: 0.1, type: "wave" },
          ]}
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center">
          <h2 id="payment-heading" className="font-heading text-2xl font-semibold text-ink sm:text-3xl">
            Precio de consulta y forma de pago
          </h2>
          <div className="mt-8 flex flex-wrap justify-center gap-5">
            {doctor.locations.map((loc) => (
              <div key={loc.name} className="card-flow px-8 py-6">
                <p className="text-sm text-muted-foreground">{loc.city}</p>
                <p className="font-heading mt-1 text-3xl font-semibold text-primary">${loc.consultationPrice.toLocaleString("es-MX")} MXN</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {doctor.paymentMethods.map((method) => (
              <span key={method} className="card-flow flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-ink">
                {method.toLowerCase().includes("efectivo") ? <Banknote className="h-4 w-4 text-primary" /> : <CreditCard className="h-4 w-4 text-primary" />}
                {method}
              </span>
            ))}
            {doctor.insurances?.map((insurance) => (
              <span key={insurance} className="card-flow flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-ink">
                <ShieldCheck className="h-4 w-4 text-primary" />
                {insurance}
              </span>
            ))}
          </div>
          {doctor.financing && (
            <p className="mt-5 text-sm text-muted-foreground">
              {doctor.financing.note}
              {doctor.financing.maxMonths ? ` (hasta ${doctor.financing.maxMonths} meses)` : ""}
              {doctor.financing.excludedCards?.length ? ` — excepto ${doctor.financing.excludedCards.join(", ")}` : ""}.
            </p>
          )}
        </div>
      </section>

      {/* CTA final */}
      <section aria-labelledby="cta-heading" className="relative overflow-hidden bg-ink px-4 py-20 text-center text-ink-foreground">
        <FlowMotifField
          fragments={[
            { top: "-6%", left: "2%", width: 120, height: 230, segment: "lower", rotate: 16, tone: "primary", opacity: 0.14, variant: "espiral" },
            { top: "4%", right: "2%", width: 115, height: 115, opacity: 0.13, type: "ring", tone: "primary" },
            { top: "46%", right: "-4%", width: 150, height: 290, segment: "upper", flip: true, tone: "primary", opacity: 0.16, variant: "arco" },
            { bottom: "-6%", left: "20%", width: 170, height: 58, opacity: 0.11, type: "wave", tone: "primary" },
            { bottom: "4%", right: "22%", width: 105, height: 105, opacity: 0.1, type: "dots", tone: "primary" },
          ]}
        />
        <div className="relative z-10 mx-auto max-w-2xl">
          <h2 id="cta-heading" className="font-heading text-2xl font-semibold sm:text-3xl">
            Agenda tu valoración digestiva
          </h2>
          <p className="mt-3 opacity-80">
            {doctor.title} {doctor.name} atiende en Celaya, Guanajuato y Ciudad de México, con diagnóstico endoscópico preciso.
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Agendar por WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
