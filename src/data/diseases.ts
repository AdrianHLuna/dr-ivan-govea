import type { MedicalCondition } from "@/types/schema";

export const diseases: MedicalCondition[] = [
  {
    id: "d-sangrado-gastrointestinal",
    slug: "sangrado-gastrointestinal",
    name: "Sangrado Gastrointestinal Alto y Bajo",
    technicalName: "Hemorragia digestiva",
    colloquialNames: ["Sangrado de estómago", "Sangrado intestinal"],
    description:
      "El sangrado gastrointestinal es la pérdida de sangre en cualquier punto del tubo digestivo, desde el esófago hasta el recto. Se clasifica en alto (esófago, estómago, duodeno) o bajo (intestino delgado, colon, recto) según su origen, y puede ser leve e intermitente o súbito y masivo, lo que define si requiere manejo endoscópico urgente.",
    symptoms: [
      "Vómito con sangre (hematemesis) o con aspecto de café molido",
      "Heces negras y alquitranadas (melena) o con sangre roja brillante",
      "Debilidad o mareo por pérdida de sangre",
      "Dolor abdominal asociado",
    ],
    causes: [
      "Úlceras gástricas o duodenales",
      "Várices esofágicas o gástricas",
      "Enfermedad diverticular",
      "Pólipos o tumores del tubo digestivo",
    ],
    riskFactors: [
      "Uso prolongado de antiinflamatorios",
      "Enfermedad hepática crónica",
      "Antecedente de úlceras pépticas",
      "Edad avanzada",
    ],
    complications: [
      "Anemia por pérdida crónica de sangre",
      "Choque hipovolémico en sangrados masivos",
      "Recurrencia si no se trata la causa de fondo",
    ],
    treatments: [
      "Hemostasia endoscópica (control endoscópico del sangrado)",
      "Endoscopia digestiva alta o colonoscopia diagnóstica",
      "Manejo del origen específico una vez identificado (úlcera, várice, divertículo)",
    ],
    faqs: [
      {
        question: "¿Todo sangrado digestivo es una urgencia?",
        answer:
          "El sangrado súbito, con vómito de sangre o debilidad intensa, es una urgencia real que requiere atención inmediata. El sangrado leve e intermitente también debe evaluarse pronto, aunque no siempre requiere hospitalización.",
      },
      {
        question: "¿Cómo se identifica el origen del sangrado?",
        answer:
          "Mediante endoscopia digestiva alta o colonoscopia, que permiten ver directamente la fuente del sangrado y, en muchos casos, tratarla en el mismo procedimiento.",
      },
      {
        question: "¿El sangrado digestivo siempre se nota a simple vista?",
        answer:
          "No. El sangrado crónico de bajo volumen puede pasar desapercibido y manifestarse solo como anemia o cansancio, por lo que ante estos síntomas también conviene descartarlo.",
      },
    ],
    relatedServices: ["sv-hemostasia-endoscopica", "sv-endoscopia-digestiva-alta", "sv-colonoscopia"],
    relatedSymptoms: ["sy-melena", "sy-dolor-abdominal"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/sangrado-gastrointestinal.jpeg",
    seo: {
      title: "Sangrado Gastrointestinal: Causas y Tratamiento",
      description: "Sangrado gastrointestinal alto y bajo: causas, señales de alarma y tratamiento endoscópico con el Dr. Iván Govea en Celaya y CDMX.",
      keywords: ["sangrado gastrointestinal", "hemorragia digestiva", "endoscopia Celaya"],
    },
  },
  {
    id: "d-varices-esofagicas-gastricas",
    slug: "varices-esofagicas-gastricas",
    name: "Várices Esofágicas y Gástricas",
    technicalName: "Várices gastroesofágicas",
    colloquialNames: ["Várices del esófago"],
    description:
      "Las várices esofágicas y gástricas son venas dilatadas y frágiles que se forman cuando la presión en el sistema venoso que drena hacia el hígado aumenta, generalmente por enfermedad hepática crónica. Su principal riesgo es la ruptura y el sangrado masivo, por lo que su detección y tratamiento endoscópico oportuno son determinantes.",
    symptoms: [
      "Vómito con sangre de aparición súbita",
      "Heces negras y alquitranadas",
      "Pérdida de peso no intencionada",
      "Debilidad generalizada",
    ],
    causes: [
      "Hipertensión portal por enfermedad hepática crónica",
      "Cirrosis hepática",
      "Obstrucción de la vena porta",
    ],
    riskFactors: [
      "Enfermedad hepática crónica conocida",
      "Consumo prolongado de alcohol",
      "Hepatitis viral crónica",
    ],
    complications: [
      "Ruptura con sangrado masivo potencialmente mortal",
      "Choque hipovolémico",
      "Recurrencia del sangrado sin tratamiento endoscópico",
    ],
    treatments: [
      "Tratamiento endoscópico de várices (bandas o escleroterapia)",
      "Endoscopia digestiva alta para vigilancia periódica",
      "Manejo conjunto de la enfermedad hepática de fondo",
    ],
    faqs: [
      {
        question: "¿Las várices esofágicas duelen?",
        answer:
          "No suelen causar dolor ni síntomas hasta que sangran, por eso la vigilancia endoscópica periódica en pacientes con enfermedad hepática crónica es tan importante para detectarlas antes de una complicación.",
      },
      {
        question: "¿Qué es la ligadura con bandas?",
        answer:
          "Es el tratamiento endoscópico más usado: se coloca una pequeña banda elástica en la base de la várice para interrumpir su flujo sanguíneo y reducir el riesgo de ruptura.",
      },
      {
        question: "¿Se pueden prevenir las várices esofágicas?",
        answer:
          "Se previene su aparición controlando la enfermedad hepática de fondo; una vez presentes, la vigilancia endoscópica periódica reduce significativamente el riesgo de un sangrado grave.",
      },
    ],
    relatedServices: ["sv-tratamiento-endoscopico-varices", "sv-endoscopia-digestiva-alta"],
    relatedSymptoms: ["sy-melena", "sy-perdida-peso"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/varices-esofagicas-gastricas.jpeg",
    seo: {
      title: "Várices Esofágicas y Gástricas: Riesgos y Tratamiento",
      description: "Várices esofágicas y gástricas: causas, riesgo de sangrado y tratamiento endoscópico con el Dr. Iván Govea en Celaya y CDMX.",
      keywords: ["várices esofágicas", "várices gástricas", "endoscopia digestiva"],
    },
  },
  {
    id: "d-estenosis-esofagica-colonica",
    slug: "estenosis-esofagica-colonica",
    name: "Estenosis Esofágica y Colónica",
    technicalName: "Estenosis del tubo digestivo",
    colloquialNames: ["Estrechamiento del esófago", "Estrechamiento del colon"],
    description:
      "La estenosis esofágica o colónica es el estrechamiento anormal de la luz del esófago o el colon, que dificulta el paso de alimento o de heces. Puede originarse por inflamación crónica, cicatrización tras una lesión, o compresión externa, y su tratamiento endoscópico mediante dilatación suele resolver el síntoma de forma directa.",
    symptoms: [
      "Dificultad progresiva para tragar alimentos sólidos",
      "Sensación de que el alimento se detiene al tragar",
      "Dolor al tragar",
      "Estreñimiento progresivo si la estenosis es colónica",
    ],
    causes: [
      "Reflujo gastroesofágico crónico no tratado",
      "Cicatrización tras cirugía o radiación",
      "Enfermedad inflamatoria intestinal crónica",
      "Ingesta de cáusticos (menos frecuente)",
    ],
    riskFactors: [
      "Reflujo gastroesofágico de larga evolución",
      "Cirugía previa de esófago o colon",
      "Enfermedad inflamatoria intestinal",
    ],
    complications: [
      "Impactación de alimento en el esófago",
      "Obstrucción intestinal si la estenosis colónica progresa",
      "Pérdida de peso por ingesta reducida",
    ],
    treatments: [
      "Dilatación endoscópica con balón o bujías",
      "Tratamiento de la causa de fondo (reflujo, inflamación)",
      "Seguimiento endoscópico periódico",
    ],
    faqs: [
      {
        question: "¿La dilatación endoscópica es definitiva?",
        answer:
          "En muchos casos mejora el síntoma de forma duradera, aunque algunas estenosis requieren más de una sesión o dilataciones periódicas de mantenimiento, según su causa.",
      },
      {
        question: "¿Qué pasa si no se trata una estenosis esofágica?",
        answer:
          "El estrechamiento tiende a progresar, dificultando cada vez más la alimentación y aumentando el riesgo de que un bolo de comida quede atorado, una urgencia real que requiere endoscopia.",
      },
      {
        question: "¿Toda dificultad para tragar es una estenosis?",
        answer:
          "No siempre; también puede deberse a trastornos del movimiento del esófago como la acalasia. La endoscopia permite diferenciar entre un estrechamiento mecánico y un problema funcional.",
      },
    ],
    relatedServices: ["sv-dilatacion-endoscopica"],
    relatedSymptoms: ["sy-disfagia", "sy-odinofagia", "sy-estrenimiento"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/estenosis-esofagica-colonica.jpeg",
    seo: {
      title: "Estenosis Esofágica y Colónica: Tratamiento",
      description: "Estenosis esofágica y colónica: causas y tratamiento con dilatación endoscópica, con el Dr. Iván Govea en Celaya y CDMX.",
      keywords: ["estenosis esofágica", "estenosis colónica", "dilatación endoscópica"],
    },
  },
  {
    id: "d-helicobacter-pylori",
    slug: "helicobacter-pylori",
    name: "Infección por H. Pylori",
    technicalName: "Infección por Helicobacter pylori",
    colloquialNames: ["H. pylori", "Bacteria del estómago"],
    description:
      "El Helicobacter pylori es una bacteria que coloniza el revestimiento del estómago y es la causa más frecuente de gastritis crónica y úlceras pépticas. Su diagnóstico endoscópico con biopsia o prueba de aliento permite confirmar la infección y definir el tratamiento adecuado para erradicarla.",
    symptoms: [
      "Molestia o ardor en la boca del estómago",
      "Sensación de llenura después de comer poco",
      "Náusea ocasional",
      "Eructos frecuentes",
    ],
    causes: [
      "Transmisión por vía oral-oral o fecal-oral",
      "Consumo de agua o alimentos contaminados",
      "Contacto cercano con una persona infectada",
    ],
    riskFactors: [
      "Condiciones de higiene limitada en la infancia",
      "Hacinamiento",
      "Antecedente familiar de infección",
    ],
    complications: [
      "Úlceras gástricas o duodenales",
      "Gastritis crónica",
      "Mayor riesgo de cáncer gástrico a largo plazo si no se trata",
    ],
    treatments: [
      "Endoscopia digestiva alta con biopsia para confirmar la infección",
      "Esquema de erradicación bacteriana combinado",
      "Control endoscópico posterior en casos seleccionados",
    ],
    faqs: [
      {
        question: "¿Cómo se diagnostica la infección por H. pylori?",
        answer:
          "Con una endoscopia digestiva alta y biopsia del estómago, o con una prueba de aliento no invasiva; ambas confirman la presencia de la bacteria antes de iniciar tratamiento.",
      },
      {
        question: "¿La infección por H. pylori siempre da síntomas?",
        answer:
          "No, muchas personas la tienen sin presentar molestias; se trata igual cuando se detecta, por su relación con úlceras y gastritis crónica a largo plazo.",
      },
      {
        question: "¿Se puede volver a adquirir después de tratarla?",
        answer:
          "La reinfección es poco frecuente una vez erradicada correctamente, aunque puede ocurrir en zonas con condiciones de higiene limitadas o contacto con una persona infectada.",
      },
    ],
    relatedServices: ["sv-endoscopia-digestiva-alta", "sv-valoracion-medica-integral"],
    relatedSymptoms: ["sy-dispepsia"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/helicobacter-pylori.jpeg",
    seo: {
      title: "Infección por H. Pylori: Diagnóstico y Tratamiento",
      description: "Infección por H. pylori: diagnóstico endoscópico y tratamiento de erradicación con el Dr. Iván Govea en Celaya y CDMX.",
      keywords: ["H. pylori", "helicobacter pylori", "gastritis crónica"],
    },
  },
  {
    id: "d-coledocolitiasis",
    slug: "coledocolitiasis",
    name: "Coledocolitiasis (CPRE)",
    technicalName: "Coledocolitiasis",
    colloquialNames: ["Piedras en el conducto biliar"],
    description:
      "La coledocolitiasis es la presencia de cálculos dentro del conducto biliar común (colédoco), generalmente provenientes de la vesícula biliar. Obstruye el flujo normal de la bilis hacia el intestino y puede causar ictericia, dolor e infección, por lo que su resolución mediante CPRE suele ser urgente una vez diagnosticada.",
    symptoms: [
      "Color amarillo en piel y ojos (ictericia)",
      "Dolor abdominal en la parte superior derecha",
      "Orina oscura y heces claras",
      "Fiebre si hay infección asociada",
    ],
    causes: [
      "Migración de cálculos desde la vesícula biliar",
      "Formación primaria de cálculos en el conducto biliar",
    ],
    riskFactors: [
      "Litiasis vesicular conocida",
      "Antecedente de cálculos biliares previos",
      "Obesidad",
    ],
    complications: [
      "Colangitis (infección del conducto biliar)",
      "Pancreatitis biliar",
      "Daño hepático si la obstrucción persiste",
    ],
    treatments: [
      "CPRE (colangiopancreatografía retrógrada endoscópica) para extraer el cálculo",
      "Colecistectomía laparoscópica posterior para prevenir recurrencia",
    ],
    faqs: [
      {
        question: "¿Qué es la CPRE?",
        answer:
          "Es un procedimiento endoscópico que permite acceder al conducto biliar a través del duodeno para extraer cálculos o colocar una prótesis, evitando una cirugía abierta en la mayoría de los casos.",
      },
      {
        question: "¿Es necesario operar la vesícula después de una CPRE?",
        answer:
          "Generalmente sí: si los cálculos vienen de la vesícula, se recomienda la colecistectomía laparoscópica posterior para evitar que el problema se repita.",
      },
      {
        question: "¿La ictericia siempre significa coledocolitiasis?",
        answer:
          "No, la ictericia tiene varias causas posibles (hepáticas, biliares o pancreáticas); la evaluación clínica y por imagen determina si el origen es un cálculo en el conducto biliar.",
      },
    ],
    relatedServices: ["sv-cpre"],
    relatedSymptoms: ["sy-ictericia", "sy-dolor-abdominal"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/coledocolitiasis.jpeg",
    seo: {
      title: "Coledocolitiasis: Tratamiento con CPRE",
      description: "Coledocolitiasis (piedras en el conducto biliar): síntomas y tratamiento con CPRE, con el Dr. Iván Govea en Celaya y CDMX.",
      keywords: ["coledocolitiasis", "CPRE", "piedras en el conducto biliar"],
    },
  },
  {
    id: "d-polipos-gastricos-colonicos",
    slug: "polipos-gastricos-colonicos",
    name: "Pólipos Gástricos y Colónicos",
    technicalName: "Pólipos del tubo digestivo",
    colloquialNames: ["Pólipos del estómago", "Pólipos del colon"],
    description:
      "Los pólipos gástricos y colónicos son crecimientos de tejido que se forman en el revestimiento del estómago o el colon. La mayoría son benignos, pero algunos tipos pueden transformarse en cáncer con el tiempo, por lo que su detección y resección endoscópica oportuna es la base de la prevención del cáncer colorrectal.",
    symptoms: [
      "La mayoría no da síntomas (hallazgo en endoscopia o colonoscopia)",
      "Sangrado digestivo leve ocasional",
      "Anemia en casos de sangrado crónico no detectado",
    ],
    causes: [
      "Factores genéticos y hereditarios",
      "Inflamación crónica del revestimiento digestivo",
      "Edad avanzada",
    ],
    riskFactors: [
      "Antecedente familiar de pólipos o cáncer colorrectal",
      "Edad mayor a 50 años",
      "Dieta baja en fibra y alta en grasas",
    ],
    complications: [
      "Transformación a cáncer en pólipos de ciertos tipos",
      "Sangrado digestivo",
      "Obstrucción si el pólipo es de gran tamaño",
    ],
    treatments: [
      "Polipectomía endoscópica (resección durante la endoscopia/colonoscopia)",
      "Vigilancia endoscópica periódica según el tipo de pólipo",
    ],
    faqs: [
      {
        question: "¿Todos los pólipos son cancerosos?",
        answer:
          "No. La mayoría son benignos, pero algunos tipos tienen potencial de transformarse en cáncer con el tiempo, por lo que se recomienda su resección y análisis en lugar de solo vigilarlos.",
      },
      {
        question: "¿Cada cuánto se debe hacer una colonoscopia de vigilancia?",
        answer:
          "Depende del número, tamaño y tipo de pólipos encontrados; el intervalo se individualiza, pero suele ir de 1 a 10 años tras la primera colonoscopia.",
      },
      {
        question: "¿La resección de un pólipo duele?",
        answer:
          "Se realiza durante la endoscopia o colonoscopia, habitualmente con sedación, por lo que el paciente no siente el procedimiento ni el momento de la resección.",
      },
    ],
    relatedServices: ["sv-polipectomia-endoscopica", "sv-colonoscopia", "sv-endoscopia-digestiva-alta"],
    relatedSymptoms: ["sy-melena"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/polipos-gastricos-colonicos.jpeg",
    seo: {
      title: "Pólipos Gástricos y Colónicos: Detección y Tratamiento",
      description: "Pólipos gástricos y colónicos: detección y resección endoscópica con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["pólipos colónicos", "pólipos gástricos", "colonoscopia"],
    },
  },
  {
    id: "d-hernia-hiatal",
    slug: "hernia-hiatal",
    name: "Hernia Hiatal",
    technicalName: "Hernia hiatal",
    colloquialNames: ["Hernia del hiato"],
    description:
      "La hernia hiatal ocurre cuando una porción del estómago se desplaza hacia el tórax a través del diafragma, debilitando la barrera natural contra el reflujo. Es una de las causas más frecuentes de reflujo gastroesofágico persistente, y en casos sintomáticos puede corregirse quirúrgicamente mediante funduplicatura.",
    symptoms: [
      "Reflujo ácido frecuente",
      "Sensación de ardor detrás del esternón",
      "Dificultad ocasional para tragar",
      "Regurgitación de alimento",
    ],
    causes: [
      "Debilitamiento del diafragma relacionado con la edad",
      "Aumento crónico de la presión abdominal (obesidad, embarazo, tos crónica)",
      "Predisposición anatómica congénita",
    ],
    riskFactors: [
      "Obesidad",
      "Edad avanzada",
      "Tos crónica o esfuerzo físico repetido",
    ],
    complications: [
      "Esofagitis por reflujo crónico",
      "Estenosis esofágica",
      "Esófago de Barrett en casos de reflujo prolongado",
    ],
    treatments: [
      "Manejo médico inicial del reflujo",
      "Funduplicatura (cirugía antirreflujo) en casos persistentes o con hernia grande",
    ],
    faqs: [
      {
        question: "¿Toda hernia hiatal requiere cirugía?",
        answer:
          "No. Muchas se controlan con manejo médico y cambios de hábitos; la cirugía se reserva para reflujo persistente pese a tratamiento, hernias grandes o complicaciones esofágicas.",
      },
      {
        question: "¿Cómo se diagnostica una hernia hiatal?",
        answer:
          "Con una endoscopia digestiva alta, que permite ver directamente el desplazamiento del estómago a través del diafragma, junto con estudios complementarios según el caso.",
      },
      {
        question: "¿Qué es la funduplicatura?",
        answer:
          "Es una cirugía, generalmente laparoscópica, que reconstruye la barrera antirreflujo envolviendo parte del estómago alrededor de la porción baja del esófago para evitar el reflujo.",
      },
    ],
    relatedServices: ["sv-funduplicatura"],
    relatedSymptoms: ["sy-reflujo-gastroesofagico", "sy-disfagia"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/hernia-hiatal.jpeg",
    seo: {
      title: "Hernia Hiatal: Síntomas y Tratamiento Quirúrgico",
      description: "Hernia hiatal: causas, síntomas y tratamiento con funduplicatura, con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["hernia hiatal", "funduplicatura", "reflujo gastroesofágico"],
    },
  },
  {
    id: "d-esofagitis-gastritis",
    slug: "esofagitis-gastritis",
    name: "Esofagitis y Gastritis",
    technicalName: "Esofagitis y gastritis",
    colloquialNames: ["Inflamación del estómago", "Inflamación del esófago"],
    description:
      "La esofagitis y la gastritis son la inflamación del revestimiento del esófago y del estómago respectivamente, generalmente causadas por reflujo ácido, infección por H. pylori o uso prolongado de antiinflamatorios. El diagnóstico endoscópico con biopsia confirma el grado de inflamación y orienta el tratamiento.",
    symptoms: [
      "Ardor o dolor en la boca del estómago",
      "Sensación de acidez que sube por el pecho",
      "Náusea",
      "Sensación de llenura temprana",
    ],
    causes: [
      "Reflujo gastroesofágico crónico",
      "Infección por H. pylori",
      "Uso prolongado de antiinflamatorios",
      "Consumo frecuente de alcohol",
    ],
    riskFactors: [
      "Uso crónico de antiinflamatorios",
      "Infección por H. pylori no tratada",
      "Consumo de alcohol o tabaco",
    ],
    complications: [
      "Úlceras gástricas o esofágicas",
      "Sangrado digestivo",
      "Esófago de Barrett en esofagitis crónica",
    ],
    treatments: [
      "Endoscopia digestiva alta con biopsia diagnóstica",
      "Tratamiento médico dirigido a la causa (ácido, H. pylori, suspensión de antiinflamatorios)",
    ],
    faqs: [
      {
        question: "¿Esofagitis y gastritis son lo mismo?",
        answer:
          "No, son inflamaciones en órganos distintos (esófago y estómago respectivamente), aunque comparten causas frecuentes como el reflujo ácido y pueden presentarse juntas.",
      },
      {
        question: "¿Es necesaria una endoscopia para diagnosticarlas?",
        answer:
          "Sí, la endoscopia con biopsia es la forma más confiable de confirmar el diagnóstico, determinar la causa exacta y descartar otras condiciones con síntomas similares.",
      },
      {
        question: "¿La gastritis se puede curar por completo?",
        answer:
          "Depende de la causa: si se debe a H. pylori, erradicar la bacteria suele resolverla; si es por antiinflamatorios o alcohol, suspender el factor causante es la base del tratamiento.",
      },
    ],
    relatedServices: ["sv-endoscopia-digestiva-alta", "sv-valoracion-medica-integral"],
    relatedSymptoms: ["sy-reflujo-gastroesofagico", "sy-dispepsia"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/esofagitis-gastritis.jpeg",
    seo: {
      title: "Esofagitis y Gastritis: Causas y Tratamiento",
      description: "Esofagitis y gastritis: causas, diagnóstico endoscópico y tratamiento con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["esofagitis", "gastritis", "endoscopia digestiva alta"],
    },
  },
  {
    id: "d-ulceras-gastricas-duodenales",
    slug: "ulceras-gastricas-duodenales",
    name: "Úlceras Gástricas y Duodenales",
    technicalName: "Úlcera péptica",
    colloquialNames: ["Úlceras pépticas", "Llagas en el estómago"],
    description:
      "Las úlceras gástricas y duodenales son lesiones abiertas que se forman en el revestimiento del estómago o la primera porción del intestino delgado, generalmente por infección de H. pylori o uso prolongado de antiinflamatorios. Su principal riesgo es el sangrado, que puede requerir control endoscópico urgente.",
    symptoms: [
      "Dolor ardoroso en la boca del estómago",
      "Dolor que mejora o empeora al comer, según la úlcera",
      "Náusea",
      "Sangrado digestivo en casos complicados",
    ],
    causes: [
      "Infección por H. pylori",
      "Uso prolongado de antiinflamatorios",
      "Exceso de ácido gástrico",
    ],
    riskFactors: [
      "Infección por H. pylori no tratada",
      "Uso crónico de antiinflamatorios",
      "Tabaquismo",
    ],
    complications: [
      "Sangrado digestivo",
      "Perforación de la úlcera (urgencia quirúrgica)",
      "Obstrucción del vaciamiento gástrico por cicatrización",
    ],
    treatments: [
      "Endoscopia digestiva alta diagnóstica y, si sangra, hemostasia endoscópica",
      "Erradicación de H. pylori si está presente",
      "Suspensión del factor causante (antiinflamatorios) cuando sea posible",
    ],
    faqs: [
      {
        question: "¿Una úlcera péptica puede sangrar sin avisar?",
        answer:
          "Sí, algunas úlceras sangran de forma silenciosa y solo se detectan por anemia o heces oscuras (melena), por lo que ante estos signos se recomienda una endoscopia.",
      },
      {
        question: "¿Cuánto tiempo tarda en sanar una úlcera péptica?",
        answer:
          "Con tratamiento adecuado, la mayoría cicatriza en varias semanas; el control endoscópico posterior confirma la curación en los casos de úlceras gástricas, por su asociación ocasional con lesiones malignas.",
      },
      {
        question: "¿Se puede prevenir una úlcera péptica?",
        answer:
          "Sí, evitando el uso prolongado de antiinflamatorios sin protección gástrica y tratando la infección por H. pylori cuando se detecta, antes de que cause daño.",
      },
    ],
    relatedServices: ["sv-endoscopia-digestiva-alta", "sv-hemostasia-endoscopica"],
    relatedSymptoms: ["sy-melena", "sy-dispepsia"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/ulceras-gastricas-duodenales.jpeg",
    seo: {
      title: "Úlceras Gástricas y Duodenales: Síntomas y Tratamiento",
      description: "Úlceras gástricas y duodenales: causas, riesgo de sangrado y tratamiento, con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["úlceras gástricas", "úlceras duodenales", "úlcera péptica"],
    },
  },
  {
    id: "d-litiasis-vesicular",
    slug: "litiasis-vesicular",
    name: "Piedras en la Vesícula (Litiasis Vesicular)",
    technicalName: "Litiasis vesicular",
    colloquialNames: ["Cálculos biliares", "Piedras en la vesícula"],
    description:
      "La litiasis vesicular es la formación de cálculos dentro de la vesícula biliar, el órgano que almacena la bilis producida por el hígado. Muchos cálculos no causan síntomas, pero cuando obstruyen la salida de la vesícula generan dolor típico (cólico biliar) que suele requerir resolución quirúrgica.",
    symptoms: [
      "Dolor intenso en la parte superior derecha del abdomen",
      "Dolor que aparece después de comidas grasosas",
      "Náusea y vómito durante el episodio de dolor",
      "Distensión abdominal",
    ],
    causes: [
      "Desequilibrio en la composición de la bilis (exceso de colesterol)",
      "Vaciamiento lento de la vesícula biliar",
    ],
    riskFactors: [
      "Sexo femenino",
      "Obesidad",
      "Pérdida de peso rápida",
      "Antecedente familiar de cálculos biliares",
    ],
    complications: [
      "Colecistitis aguda (inflamación de la vesícula)",
      "Coledocolitiasis si un cálculo migra al conducto biliar",
      "Pancreatitis biliar",
    ],
    treatments: [
      "Colecistectomía laparoscópica (extracción quirúrgica de la vesícula)",
    ],
    faqs: [
      {
        question: "¿Es necesario operar si los cálculos no dan síntomas?",
        answer:
          "No siempre; los cálculos silenciosos a veces solo se vigilan, pero una vez que aparece el dolor típico, la cirugía es el tratamiento definitivo para evitar complicaciones futuras.",
      },
      {
        question: "¿Se puede vivir sin vesícula biliar?",
        answer:
          "Sí, la vesícula no es un órgano vital; tras su extracción, la bilis fluye directamente del hígado al intestino y la mayoría de los pacientes hace vida normal sin restricciones mayores.",
      },
      {
        question: "¿Cuánto dura la recuperación de una colecistectomía laparoscópica?",
        answer:
          "Al ser mínimamente invasiva, la mayoría de los pacientes regresa a sus actividades cotidianas en 1 a 2 semanas, con una recuperación considerablemente más rápida que la cirugía abierta.",
      },
    ],
    relatedServices: ["sv-colecistectomia-laparoscopica"],
    relatedSymptoms: ["sy-dolor-abdominal", "sy-nausea-vomito-cronico"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/litiasis-vesicular.jpeg",
    seo: {
      title: "Piedras en la Vesícula: Tratamiento Quirúrgico",
      description: "Litiasis vesicular (piedras en la vesícula): síntomas y colecistectomía laparoscópica con el Dr. Iván Govea en Celaya y CDMX.",
      keywords: ["piedras en la vesícula", "litiasis vesicular", "colecistectomía laparoscópica"],
    },
  },
  {
    id: "d-hernias-pared-abdominal",
    slug: "hernias-pared-abdominal",
    name: "Hernias de Pared Abdominal",
    technicalName: "Hernia de pared abdominal",
    colloquialNames: ["Hernia inguinal", "Hernia umbilical"],
    description:
      "Las hernias de pared abdominal son protrusiones de tejido u órganos a través de un punto débil de los músculos del abdomen, comúnmente en la ingle, el ombligo o una cicatriz quirúrgica previa. Se presentan como un abultamiento visible y su resolución es quirúrgica, ya que no desaparecen por sí solas.",
    symptoms: [
      "Abultamiento visible que aumenta al toser o hacer esfuerzo",
      "Dolor o molestia en la zona de la hernia",
      "Sensación de pesadez local",
      "Dolor intenso súbito si la hernia se atasca (urgencia)",
    ],
    causes: [
      "Debilidad congénita de la pared abdominal",
      "Esfuerzo físico repetido o levantamiento de peso",
      "Cirugías abdominales previas",
    ],
    riskFactors: [
      "Obesidad",
      "Tos crónica",
      "Embarazo",
      "Antecedente de cirugía abdominal",
    ],
    complications: [
      "Encarcelamiento (la hernia no se puede reducir)",
      "Estrangulación (pérdida del riego sanguíneo del tejido atrapado, urgencia quirúrgica)",
      "Obstrucción intestinal",
    ],
    treatments: [
      "Hernioplastía (reparación quirúrgica, con o sin malla, abierta o laparoscópica)",
    ],
    faqs: [
      {
        question: "¿Una hernia puede desaparecer sin cirugía?",
        answer:
          "No. Una vez formada, la hernia no se resuelve por sí sola; el tratamiento definitivo siempre es la reparación quirúrgica, aunque el momento de operar puede programarse según los síntomas.",
      },
      {
        question: "¿Cuándo es urgente operar una hernia?",
        answer:
          "Cuando el abultamiento se vuelve duro, muy doloroso y no se puede reducir con la mano, lo que sugiere encarcelamiento o estrangulación — en ese caso se requiere cirugía de urgencia.",
      },
      {
        question: "¿Se usa malla en todas las hernias?",
        answer:
          "En la mayoría de los casos sí, porque reduce significativamente el riesgo de que la hernia reaparezca; la técnica exacta se decide según el tipo y tamaño de la hernia.",
      },
    ],
    relatedServices: ["sv-hernioplastia"],
    relatedSymptoms: ["sy-dolor-abdominal", "sy-distension-abdominal"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/hernias-pared-abdominal.jpeg",
    seo: {
      title: "Hernias de Pared Abdominal: Tratamiento Quirúrgico",
      description: "Hernias de pared abdominal: síntomas y reparación quirúrgica (hernioplastía) con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["hernia abdominal", "hernia inguinal", "hernioplastía"],
    },
  },
  {
    id: "d-apendicitis-aguda",
    slug: "apendicitis-aguda",
    name: "Apendicitis Aguda",
    technicalName: "Apendicitis aguda",
    colloquialNames: ["Apendicitis"],
    description:
      "La apendicitis aguda es la inflamación súbita del apéndice, un pequeño órgano localizado en la primera porción del colon. Es una de las urgencias quirúrgicas abdominales más frecuentes y, sin tratamiento oportuno, puede progresar a perforación y peritonitis en cuestión de horas.",
    symptoms: [
      "Dolor que inicia alrededor del ombligo y se desplaza al lado derecho",
      "Náusea y vómito",
      "Fiebre",
      "Dolor que empeora al caminar o toser",
    ],
    causes: [
      "Obstrucción de la luz del apéndice (por materia fecal endurecida u otra causa)",
      "Inflamación e infección subsecuente",
    ],
    riskFactors: [
      "Edad entre 10 y 30 años (más frecuente, aunque ocurre a cualquier edad)",
      "Antecedente familiar de apendicitis",
    ],
    complications: [
      "Perforación del apéndice",
      "Peritonitis (infección generalizada del abdomen)",
      "Absceso abdominal",
    ],
    treatments: [
      "Apendicectomía laparoscópica (cirugía de urgencia para retirar el apéndice)",
    ],
    faqs: [
      {
        question: "¿Qué tan urgente es operar una apendicitis?",
        answer:
          "Es una urgencia quirúrgica real: entre más tiempo pasa desde el inicio del dolor, mayor es el riesgo de que el apéndice se perfore, por lo que la cirugía se realiza tan pronto se confirma el diagnóstico.",
      },
      {
        question: "¿La apendicectomía siempre es laparoscópica?",
        answer:
          "Es la técnica preferida en la mayoría de los casos por su recuperación más rápida y menor dolor postoperatorio, aunque en apendicitis complicadas puede requerirse un abordaje abierto.",
      },
      {
        question: "¿Se puede vivir sin apéndice?",
        answer:
          "Sí, el apéndice no cumple una función digestiva indispensable en el adulto, por lo que su extracción no genera consecuencias relevantes a largo plazo.",
      },
    ],
    relatedServices: ["sv-apendicectomia-laparoscopica"],
    relatedSymptoms: ["sy-dolor-abdominal", "sy-nausea-vomito-cronico"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/apendicitis-aguda.jpeg",
    seo: {
      title: "Apendicitis Aguda: Síntomas y Cirugía de Urgencia",
      description: "Apendicitis aguda: síntomas y apendicectomía laparoscópica de urgencia con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["apendicitis aguda", "apendicectomía", "cirugía de urgencia"],
    },
  },
  {
    id: "d-enfermedad-inflamatoria-intestinal",
    slug: "enfermedad-inflamatoria-intestinal",
    name: "Enfermedad Inflamatoria Intestinal",
    technicalName: "Enfermedad inflamatoria intestinal (EII)",
    colloquialNames: ["Colitis ulcerosa", "Enfermedad de Crohn"],
    description:
      "La enfermedad inflamatoria intestinal agrupa condiciones crónicas (principalmente colitis ulcerosa y enfermedad de Crohn) en las que el sistema inmune ataca el revestimiento del tubo digestivo de forma persistente. Su diagnóstico y seguimiento se apoyan en la colonoscopia, y su manejo combina tratamiento médico con cirugía en casos seleccionados.",
    symptoms: [
      "Diarrea crónica, a veces con sangre",
      "Dolor abdominal persistente",
      "Pérdida de peso no intencionada",
      "Fatiga asociada a la inflamación crónica",
    ],
    causes: [
      "Respuesta inmune anormal contra el propio tubo digestivo",
      "Predisposición genética",
      "Factores ambientales que disparan la enfermedad en personas susceptibles",
    ],
    riskFactors: [
      "Antecedente familiar de enfermedad inflamatoria intestinal",
      "Tabaquismo (en enfermedad de Crohn)",
      "Edad entre 15 y 35 años (más frecuente de inicio)",
    ],
    complications: [
      "Estenosis o fístulas intestinales",
      "Sangrado digestivo",
      "Mayor riesgo de cáncer colorrectal en enfermedad de larga evolución",
    ],
    treatments: [
      "Colonoscopia diagnóstica y de seguimiento",
      "Tratamiento médico dirigido a controlar la inflamación",
      "Cirugía laparoscópica de colon en casos con complicaciones o falta de respuesta al tratamiento médico",
    ],
    faqs: [
      {
        question: "¿La enfermedad inflamatoria intestinal tiene cura?",
        answer:
          "No tiene cura definitiva, pero sí tratamiento efectivo que controla la inflamación y mantiene al paciente en remisión por periodos prolongados, con seguimiento médico continuo.",
      },
      {
        question: "¿Cuándo se necesita cirugía en estos casos?",
        answer:
          "Cuando aparecen complicaciones como estenosis, fístulas o sangrado que no responde al tratamiento médico; la cirugía laparoscópica de colon resuelve el segmento afectado.",
      },
      {
        question: "¿Es lo mismo que el síndrome de intestino irritable?",
        answer:
          "No. La enfermedad inflamatoria intestinal causa daño estructural real en el tubo digestivo visible en la colonoscopia, mientras que el síndrome de intestino irritable es un trastorno funcional sin esa lesión.",
      },
    ],
    relatedServices: ["sv-colonoscopia", "sv-cirugia-laparoscopica-colon", "sv-valoracion-medica-integral"],
    relatedSymptoms: ["sy-diarrea-cronica", "sy-perdida-peso"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/enfermedad-inflamatoria-intestinal.jpeg",
    seo: {
      title: "Enfermedad Inflamatoria Intestinal (EII)",
      description: "Enfermedad inflamatoria intestinal (colitis ulcerosa y Crohn): diagnóstico y tratamiento con el Dr. Iván Govea en Celaya y CDMX.",
      keywords: ["enfermedad inflamatoria intestinal", "colitis ulcerosa", "enfermedad de Crohn"],
    },
  },
  {
    id: "d-colitis",
    slug: "colitis",
    name: "Colitis",
    technicalName: "Colitis",
    colloquialNames: ["Inflamación del colon"],
    description:
      "La colitis es la inflamación del revestimiento del colon, con causas que van desde infecciones y uso de antibióticos hasta enfermedad inflamatoria intestinal crónica. La colonoscopia permite observar directamente el colon, tomar biopsias y diferenciar entre las distintas causas posibles.",
    symptoms: [
      "Diarrea, a veces con sangre o moco",
      "Dolor abdominal tipo cólico",
      "Urgencia para evacuar",
      "Fiebre en casos de origen infeccioso",
    ],
    causes: [
      "Infecciones bacterianas, virales o parasitarias",
      "Uso prolongado de antibióticos",
      "Enfermedad inflamatoria intestinal",
      "Reducción del riego sanguíneo al colon (colitis isquémica)",
    ],
    riskFactors: [
      "Uso reciente de antibióticos de amplio espectro",
      "Hospitalización prolongada",
      "Enfermedad inflamatoria intestinal de base",
    ],
    complications: [
      "Deshidratación por diarrea persistente",
      "Perforación del colon en casos graves",
      "Megacolon tóxico (complicación grave poco frecuente)",
    ],
    treatments: [
      "Colonoscopia diagnóstica con biopsia",
      "Tratamiento dirigido a la causa específica identificada",
    ],
    faqs: [
      {
        question: "¿Toda diarrea con sangre es colitis?",
        answer:
          "Es uno de los signos más frecuentes de colitis, pero la colonoscopia es necesaria para confirmar el diagnóstico exacto y diferenciarlo de otras causas de sangrado digestivo bajo.",
      },
      {
        question: "¿La colitis por antibióticos es grave?",
        answer:
          "Puede variar de leve a grave según la causa específica; algunos casos requieren tratamiento dirigido específico una vez identificado el microorganismo responsable.",
      },
      {
        question: "¿Cuánto tiempo dura un episodio de colitis?",
        answer:
          "Depende de la causa: la colitis infecciosa suele resolverse en días a una o dos semanas con el tratamiento adecuado, mientras que la de origen inflamatorio crónico requiere manejo y seguimiento a largo plazo.",
      },
    ],
    relatedServices: ["sv-colonoscopia", "sv-valoracion-medica-integral"],
    relatedSymptoms: ["sy-diarrea-cronica"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/colitis.jpeg",
    seo: {
      title: "Colitis: Causas y Diagnóstico",
      description: "Colitis: causas, diagnóstico con colonoscopia y tratamiento con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["colitis", "inflamación del colon", "colonoscopia"],
    },
  },
  {
    id: "d-sindrome-intestino-irritable",
    slug: "sindrome-intestino-irritable",
    name: "Síndrome de Intestino Irritable",
    technicalName: "Síndrome de intestino irritable (SII)",
    colloquialNames: ["Colon irritable"],
    description:
      "El síndrome de intestino irritable es un trastorno funcional crónico del tubo digestivo que causa dolor abdominal asociado a cambios en el hábito intestinal (diarrea, estreñimiento o ambos), sin que exista una lesión estructural visible en los estudios. Su diagnóstico se basa en criterios clínicos, descartando antes otras causas orgánicas.",
    symptoms: [
      "Dolor abdominal relacionado con la evacuación",
      "Distensión abdominal",
      "Exceso de gases",
      "Alternancia entre estreñimiento y diarrea",
    ],
    causes: [
      "Alteración en la sensibilidad y motilidad intestinal",
      "Factores de estrés y ansiedad",
      "Desequilibrio de la microbiota intestinal",
    ],
    riskFactors: [
      "Antecedente de infección gastrointestinal previa",
      "Estrés crónico",
      "Sexo femenino (mayor frecuencia diagnosticada)",
    ],
    complications: [
      "Impacto significativo en la calidad de vida",
      "Ansiedad o depresión asociadas al malestar crónico",
    ],
    treatments: [
      "Valoración médica integral para descartar causas orgánicas",
      "Colonoscopia cuando hay señales de alarma que lo justifiquen",
      "Manejo dirigido a los síntomas predominantes (dolor, estreñimiento o diarrea)",
    ],
    faqs: [
      {
        question: "¿El síndrome de intestino irritable es peligroso?",
        answer:
          "No causa daño estructural ni aumenta el riesgo de cáncer, pero sí puede afectar significativamente la calidad de vida, por lo que merece un diagnóstico y manejo adecuados.",
      },
      {
        question: "¿Necesito una colonoscopia si tengo intestino irritable?",
        answer:
          "No siempre es necesaria para el diagnóstico en pacientes jóvenes sin señales de alarma, pero sí se recomienda si hay sangrado, pérdida de peso, o el paciente tiene más de 45-50 años.",
      },
      {
        question: "¿Tiene cura el síndrome de intestino irritable?",
        answer:
          "No tiene una cura definitiva, pero los síntomas se controlan de forma efectiva ajustando la dieta, el manejo del estrés y, cuando es necesario, tratamiento médico dirigido.",
      },
    ],
    relatedServices: ["sv-valoracion-medica-integral", "sv-colonoscopia"],
    relatedSymptoms: ["sy-dolor-abdominal", "sy-distension-abdominal", "sy-exceso-gases", "sy-estrenimiento", "sy-diarrea-cronica"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/sindrome-intestino-irritable.jpeg",
    seo: {
      title: "Síndrome de Intestino Irritable: Diagnóstico y Manejo",
      description: "Síndrome de intestino irritable (colon irritable): diagnóstico y manejo con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["síndrome de intestino irritable", "colon irritable", "dolor abdominal crónico"],
    },
  },
  {
    id: "d-acalasia",
    slug: "acalasia",
    name: "Acalasia",
    technicalName: "Acalasia esofágica",
    colloquialNames: ["Trastorno motor del esófago"],
    description:
      "La acalasia es un trastorno poco frecuente en el que las células nerviosas del esófago se dañan progresivamente, impidiendo que el esfínter esofágico inferior se relaje con normalidad y que el esófago impulse el alimento hacia el estómago. El resultado es dificultad progresiva para tragar tanto líquidos como sólidos.",
    symptoms: [
      "Dificultad progresiva para tragar líquidos y sólidos",
      "Regurgitación de alimento no digerido",
      "Dolor al tragar",
      "Pérdida de peso progresiva",
    ],
    causes: [
      "Degeneración de las células nerviosas del esófago (causa exacta no siempre identificable)",
      "Posible componente autoinmune en algunos casos",
    ],
    riskFactors: [
      "Edad entre 25 y 60 años (más frecuente de diagnóstico)",
      "Sin un factor de riesgo modificable claramente identificado",
    ],
    complications: [
      "Dilatación progresiva del esófago",
      "Neumonía por aspiración de alimento regurgitado",
      "Desnutrición por ingesta reducida",
    ],
    treatments: [
      "Dilatación endoscópica del esfínter esofágico inferior",
      "Endoscopia digestiva alta para confirmar el diagnóstico y descartar otras causas",
    ],
    faqs: [
      {
        question: "¿La acalasia es lo mismo que una estenosis esofágica?",
        answer:
          "No. La acalasia es un trastorno del movimiento del esófago sin obstrucción física real, mientras que la estenosis es un estrechamiento mecánico; ambas causan dificultad para tragar pero requieren manejo distinto.",
      },
      {
        question: "¿La dilatación endoscópica cura la acalasia por completo?",
        answer:
          "Mejora significativamente el paso del alimento en la mayoría de los pacientes, aunque algunos requieren repetir el procedimiento con el tiempo según la evolución de los síntomas.",
      },
      {
        question: "¿La acalasia se puede confundir con otra enfermedad al inicio?",
        answer:
          "Sí, en etapas tempranas puede confundirse con reflujo gastroesofágico común; la manometría esofágica y la endoscopia ayudan a diferenciarla con precisión.",
      },
    ],
    relatedServices: ["sv-dilatacion-endoscopica"],
    relatedSymptoms: ["sy-disfagia", "sy-odinofagia", "sy-perdida-peso"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/acalasia.jpeg",
    seo: {
      title: "Acalasia: Síntomas y Tratamiento Endoscópico",
      description: "Acalasia esofágica: síntomas y tratamiento con dilatación endoscópica, con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["acalasia", "dificultad para tragar", "dilatación endoscópica"],
    },
  },
  {
    id: "d-enfermedad-diverticular",
    slug: "enfermedad-diverticular",
    name: "Enfermedad Diverticular",
    technicalName: "Enfermedad diverticular (diverticulosis y diverticulitis)",
    colloquialNames: ["Divertículos del colon"],
    description:
      "La enfermedad diverticular es la formación de pequeñas bolsas (divertículos) en la pared del colon, generalmente relacionadas con una dieta baja en fibra. La mayoría permanece silenciosa (diverticulosis), pero cuando un divertículo se inflama o infecta (diverticulitis) puede requerir tratamiento médico o quirúrgico.",
    symptoms: [
      "Dolor abdominal, típicamente en el lado izquierdo",
      "Cambios en el hábito intestinal (estreñimiento o diarrea)",
      "Fiebre si hay inflamación activa (diverticulitis)",
      "Sangrado digestivo bajo ocasional",
    ],
    causes: [
      "Dieta baja en fibra sostenida en el tiempo",
      "Debilitamiento de la pared del colon relacionado con la edad",
    ],
    riskFactors: [
      "Edad mayor a 50 años",
      "Dieta baja en fibra",
      "Sedentarismo",
      "Obesidad",
    ],
    complications: [
      "Diverticulitis aguda",
      "Absceso o perforación del colon",
      "Sangrado digestivo bajo significativo",
    ],
    treatments: [
      "Colonoscopia diagnóstica (fuera de un episodio agudo)",
      "Manejo médico de los episodios de diverticulitis no complicada",
      "Cirugía laparoscópica de colon en casos recurrentes o complicados",
    ],
    faqs: [
      {
        question: "¿Tener divertículos significa que necesito cirugía?",
        answer:
          "No. La mayoría de las personas con divertículos (diverticulosis) nunca presenta síntomas; la cirugía se reserva para diverticulitis recurrente o complicada.",
      },
      {
        question: "¿Se puede hacer colonoscopia durante un episodio de diverticulitis activa?",
        answer:
          "Generalmente se evita durante la fase aguda por el riesgo de complicaciones, y se realiza semanas después, una vez resuelta la inflamación, para confirmar el diagnóstico y descartar otras causas.",
      },
      {
        question: "¿La dieta puede prevenir la enfermedad diverticular?",
        answer:
          "Una dieta rica en fibra reduce el riesgo de formación de nuevos divertículos y de episodios de diverticulitis, aunque no elimina los que ya existen.",
      },
    ],
    relatedServices: ["sv-colonoscopia", "sv-cirugia-laparoscopica-colon"],
    relatedSymptoms: ["sy-estrenimiento", "sy-diarrea-cronica"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/enfermedad-diverticular.jpeg",
    seo: {
      title: "Enfermedad Diverticular: Diverticulosis y Diverticulitis",
      description: "Enfermedad diverticular del colon: diagnóstico y tratamiento con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["enfermedad diverticular", "diverticulitis", "divertículos del colon"],
    },
  },
  {
    id: "d-enfermedad-hemorroidal",
    slug: "enfermedad-hemorroidal",
    name: "Enfermedad Hemorroidal",
    technicalName: "Enfermedad hemorroidal",
    colloquialNames: ["Hemorroides", "Almorranas"],
    description:
      "La enfermedad hemorroidal es la inflamación y dilatación de las venas en la zona anal y rectal, generando dolor, sangrado o prolapso según su grado. Es una de las causas más frecuentes de consulta por molestias anales, y su tratamiento va desde medidas conservadoras hasta la cirugía en casos avanzados.",
    symptoms: [
      "Sangrado rojo brillante al evacuar",
      "Dolor o molestia en la zona anal",
      "Protrusión o bulto en el ano",
      "Comezón anal",
    ],
    causes: [
      "Esfuerzo excesivo al evacuar",
      "Estreñimiento crónico",
      "Embarazo",
      "Permanecer sentado por periodos prolongados",
    ],
    riskFactors: [
      "Estreñimiento crónico",
      "Dieta baja en fibra",
      "Embarazo",
      "Antecedente familiar",
    ],
    complications: [
      "Trombosis hemorroidal (coágulo doloroso)",
      "Anemia por sangrado crónico",
      "Prolapso permanente en grados avanzados",
    ],
    treatments: [
      "Manejo médico y cambios de hábitos en grados iniciales",
      "Hemorroidectomía (cirugía) en grados avanzados o que no responden a tratamiento conservador",
    ],
    faqs: [
      {
        question: "¿Toda hemorroide necesita cirugía?",
        answer:
          "No. Los grados iniciales mejoran con manejo médico, dieta rica en fibra y ajustes de hábitos; la cirugía se reserva para grados avanzados o síntomas persistentes.",
      },
      {
        question: "¿El sangrado anal siempre es por hemorroides?",
        answer:
          "Es la causa más frecuente, pero no la única; cualquier sangrado anal nuevo o persistente debe evaluarse para descartar otras causas, especialmente en personas mayores de 45-50 años.",
      },
      {
        question: "¿Cómo es la recuperación de una hemorroidectomía?",
        answer:
          "El postoperatorio suele incluir molestia local durante la primera semana, controlada con manejo del dolor y baños de asiento; la mayoría de los pacientes retoma sus actividades cotidianas en 1 a 2 semanas.",
      },
    ],
    relatedServices: ["sv-hemorroidectomia"],
    relatedSymptoms: ["sy-dolor-anal-rectal"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/enfermedad-hemorroidal.jpeg",
    seo: {
      title: "Enfermedad Hemorroidal: Síntomas y Tratamiento",
      description: "Enfermedad hemorroidal (hemorroides): síntomas y tratamiento, incluida hemorroidectomía, con el Dr. Iván Govea en Celaya y CDMX.",
      keywords: ["hemorroides", "enfermedad hemorroidal", "hemorroidectomía"],
    },
  },
  {
    id: "d-pancreatitis",
    slug: "pancreatitis",
    name: "Pancreatitis",
    technicalName: "Pancreatitis aguda y crónica",
    colloquialNames: ["Inflamación del páncreas"],
    description:
      "La pancreatitis es la inflamación del páncreas, que puede ser aguda (episodio súbito e intenso) o crónica (daño progresivo con el tiempo). La causa más frecuente es biliar (cálculos que obstruyen el conducto pancreático) o por consumo de alcohol, y su manejo depende de identificar y tratar la causa de fondo.",
    symptoms: [
      "Dolor abdominal intenso en la parte superior, que puede irradiarse a la espalda",
      "Náusea y vómito persistente",
      "Distensión abdominal",
      "Fiebre en casos con complicación",
    ],
    causes: [
      "Cálculos biliares que obstruyen el conducto pancreático",
      "Consumo excesivo de alcohol",
      "Niveles muy elevados de triglicéridos",
    ],
    riskFactors: [
      "Litiasis vesicular conocida",
      "Consumo crónico de alcohol",
      "Triglicéridos muy elevados",
    ],
    complications: [
      "Necrosis pancreática",
      "Infección del tejido pancreático dañado",
      "Diabetes o insuficiencia pancreática en casos crónicos",
    ],
    treatments: [
      "CPRE cuando la causa es un cálculo obstruyendo el conducto biliar o pancreático",
      "Valoración médica integral y manejo hospitalario del episodio agudo",
    ],
    faqs: [
      {
        question: "¿La pancreatitis siempre es por alcohol?",
        answer:
          "No, la causa más frecuente en general es biliar (cálculos), aunque el consumo de alcohol es la segunda causa más común; identificar la causa exacta es clave para prevenir nuevos episodios.",
      },
      {
        question: "¿Un episodio de pancreatitis se puede repetir?",
        answer:
          "Sí, si no se trata la causa de fondo (por ejemplo, retirando la vesícula si el origen es biliar), el riesgo de un nuevo episodio es considerablemente mayor.",
      },
      {
        question: "¿La pancreatitis siempre requiere hospitalización?",
        answer:
          "La mayoría de los episodios agudos sí, para manejo del dolor, hidratación y vigilancia de complicaciones; la gravedad del episodio determina la duración de la estancia hospitalaria.",
      },
    ],
    relatedServices: ["sv-cpre", "sv-valoracion-medica-integral"],
    relatedSymptoms: ["sy-dolor-abdominal", "sy-nausea-vomito-cronico", "sy-distension-abdominal"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/pancreatitis.jpeg",
    seo: {
      title: "Pancreatitis: Causas y Tratamiento",
      description: "Pancreatitis aguda y crónica: causas, síntomas y tratamiento con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["pancreatitis", "inflamación del páncreas", "CPRE"],
    },
  },
  {
    id: "d-colangitis",
    slug: "colangitis",
    name: "Colangitis",
    technicalName: "Colangitis aguda",
    colloquialNames: ["Infección de las vías biliares"],
    description:
      "La colangitis es una infección del conducto biliar, generalmente causada por una obstrucción (como un cálculo) que permite que las bacterias se multipliquen dentro de las vías biliares. Es una urgencia médica real que, sin tratamiento oportuno, puede progresar rápidamente a una infección generalizada.",
    symptoms: [
      "Fiebre, a menudo con escalofríos",
      "Dolor en la parte superior derecha del abdomen",
      "Color amarillo en piel y ojos (ictericia)",
      "Confusión o baja presión arterial en casos graves",
    ],
    causes: [
      "Obstrucción del conducto biliar por un cálculo (coledocolitiasis)",
      "Estenosis o tumores de la vía biliar (menos frecuente)",
    ],
    riskFactors: [
      "Coledocolitiasis conocida",
      "Antecedente de cirugía de vías biliares",
      "Procedimientos previos sobre el conducto biliar",
    ],
    complications: [
      "Sepsis (infección generalizada)",
      "Absceso hepático",
      "Choque séptico en casos graves no tratados a tiempo",
    ],
    treatments: [
      "CPRE urgente para drenar la vía biliar y retirar la obstrucción",
      "Manejo hospitalario de la infección",
    ],
    faqs: [
      {
        question: "¿La colangitis es una urgencia real?",
        answer:
          "Sí, es una infección que puede progresar rápidamente a una infección generalizada grave; la fiebre con ictericia y dolor abdominal es una combinación que requiere atención inmediata.",
      },
      {
        question: "¿Cómo se resuelve la obstrucción que causa la colangitis?",
        answer:
          "Mediante una CPRE urgente, que permite acceder al conducto biliar, drenarlo y retirar el cálculo u otra causa de obstrucción en el mismo procedimiento.",
      },
      {
        question: "¿La colangitis se puede repetir?",
        answer:
          "Sí, si no se resuelve la causa de fondo (por ejemplo, dejando cálculos residuales o sin tratar la vesícula biliar), el riesgo de un nuevo episodio es real.",
      },
    ],
    relatedServices: ["sv-cpre"],
    relatedSymptoms: ["sy-ictericia", "sy-dolor-abdominal", "sy-nausea-vomito-cronico"],
    lastReviewed: "2026-12-15",
    image: "/images/diseases/colangitis.jpeg",
    seo: {
      title: "Colangitis: Urgencia Biliar y Tratamiento con CPRE",
      description: "Colangitis aguda: síntomas, urgencia y tratamiento con CPRE, con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["colangitis", "infección de vías biliares", "CPRE urgente"],
    },
  },
];
