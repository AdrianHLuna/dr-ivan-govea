import type { DoctorProfile } from "@/types/schema";

// Dr. Iván Govea Hernández — Cirugía General, alta especialidad en Endoscopia
// Gastrointestinal (UNAM, folio EGI260013). Dos sedes reales (Celaya,
// Guanajuato y Ciudad de México), cada una con su propio precio real — ver
// `locations`. address/city/state/googleMapsUrl/schedule/consultationPrice
// singulares reflejan locations[0] (Celaya) para componentes que asumen una
// sola sede; Contacto/Footer/JSON-LD recorren `locations` directamente.
export const doctor: DoctorProfile = {
  name: "Iván Govea Hernández",
  title: "Dr.",
  specialty: "Cirugía General",
  specialistTitle: "Especialista en Cirugía General",
  subspecialty: "Endoscopia Gastrointestinal",
  cedula: "11403703",
  cedulaInstitucion: "IPN",
  cedulaEspecialidad: "13426889",
  cedulaEspecialidadInstitucion: "UAEM",
  cedulaSubespecialidad: "EGI260013",
  cedulaSubespecialidadInstitucion: "UNAM",
  // cofepris: no confirmado en el intake — formatCredentials() ya muestra
  // "cofepris:En trámite" en vez de omitir el segmento (AGENTS.md §3).
  phone: "+524611501009",
  whatsapp: "+524611501009",
  // Misma línea que citas/WhatsApp en el intake — se respeta tal cual, sin inventar una distinta.
  emergencyPhone: "+524611501009",
  locations: [
    {
      name: "Hospital Mac Celaya",
      address: "Av. Ferrocarril Central No. 709, Col. Los Laureles 1a Sección, C.P. 38020 — Torre 1, Piso 4, Consultorio 402",
      city: "Celaya",
      state: "Guanajuato",
      googleMapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Hospital+Mac+Celaya+Av.+Ferrocarril+Central+709+Los+Laureles+Celaya+Guanajuato",
      schedule: "Lunes a sábado, atención las 24 horas",
      consultationPrice: 900,
    },
    {
      name: "Consultorio Roma Sur",
      address: "Av. Monterrey 243, Piso 5, Roma Sur, Cuauhtémoc, C.P. 06760",
      city: "Ciudad de México",
      state: "Ciudad de México",
      googleMapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Av.+Monterrey+243+Piso+5+Roma+Sur+Cuauhtemoc+Ciudad+de+Mexico",
      schedule: "Lunes a sábado, atención las 24 horas",
      consultationPrice: 1100,
    },
  ],
  address: "Av. Ferrocarril Central No. 709, Col. Los Laureles 1a Sección, C.P. 38020 — Torre 1, Piso 4, Consultorio 402",
  city: "Celaya",
  state: "Guanajuato",
  country: "México",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Hospital+Mac+Celaya+Av.+Ferrocarril+Central+709+Los+Laureles+Celaya+Guanajuato",
  consultationPrice: 900,
  paymentMethods: ["Efectivo", "Transferencia", "Tarjeta de débito", "Tarjeta de crédito"],
  insurances: ["Acepta todos los seguros médicos"],
  financing: {
    excludedCards: ["American Express"],
    maxMonths: 12,
    note: "Meses sin intereses disponibles con la mayoría de tarjetas bancarias",
  },
  schedule: "Lunes a sábado, atención las 24 horas",
  acceptingNewPatients: true,
  doctoraliaUrl: "https://www.doctoralia.com.mx/perfil/ivan-govea-hernandez-2",
  // photo: sin foto real todavía — el Hero/About reservan igual el espacio
  // grande (lección de Blanca/Emmanuel/Pedro Pablo), nunca se fabrica una ruta.
  bio: "El Dr. Iván Govea Hernández es especialista en Cirugía General con alta especialidad en Endoscopia Gastrointestinal por la Universidad Nacional Autónoma de México. Ha atendido a más de 1,000 pacientes y realizado más de 3,300 procedimientos y cirugías, con más de 5 años de experiencia en cirugía intestinal y más de 2 años en endoscopia gastrointestinal. Es miembro certificado del Consejo Mexicano de Cirugía General, del Consejo Mexicano de Endoscopia Gastrointestinal, de la Asociación Mexicana de Cirugía General y de la Asociación Mexicana de Endoscopia Gastrointestinal. Atiende en Celaya, Guanajuato y en Ciudad de México.",
  philosophy:
    "Cada síntoma digestivo tiene una causa real y tratable: mi labor es llegar a ella con precisión endoscópica y explicarla con claridad, antes de recomendar cualquier procedimiento.",
  experience: [],
  stats: [
    { label: "Pacientes atendidos", value: "+1,000" },
    { label: "Procedimientos y cirugías", value: "+3,300" },
    { label: "Años en cirugía intestinal", value: "+5" },
    { label: "Años en endoscopia GI", value: "+2" },
  ],
  certifications: [
    {
      name: "Miembro del Consejo Mexicano de Cirugía General",
      institution: "Consejo Mexicano de Cirugía General",
    },
    {
      name: "Miembro del Consejo Mexicano de Endoscopia Gastrointestinal",
      institution: "Consejo Mexicano de Endoscopia Gastrointestinal",
    },
    {
      name: "Miembro de la Asociación Mexicana de Cirugía General",
      institution: "Asociación Mexicana de Cirugía General",
    },
    {
      name: "Miembro de la Asociación Mexicana de Endoscopia Gastrointestinal",
      institution: "Asociación Mexicana de Endoscopia Gastrointestinal",
    },
  ],
  education: [
    {
      degree: "Médico Cirujano",
      institution: "Instituto Politécnico Nacional",
    },
    {
      degree: "Especialidad en Cirugía General",
      institution: "Universidad Autónoma del Estado de México",
    },
    {
      degree: "Alta Especialidad en Endoscopia Gastrointestinal",
      institution: "Universidad Nacional Autónoma de México",
    },
    {
      degree: "Cirugía Laparoscópica XXXVIII",
      institution: "Hospital Ángeles Clínica Londres (Universidad Anáhuac)",
    },
    {
      degree: "Laparoscopía Avanzada, Nuevas Tecnologías y Cirugía Robótica",
      institution: "Sanatorio Durango (UNAM)",
    },
  ],
  sameAs: ["https://www.facebook.com/share/1FMnQCiV4L/", "https://www.instagram.com/dr_ivangovea"],
};
