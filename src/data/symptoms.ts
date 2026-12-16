import type { Symptom } from "@/types/schema";

export const symptoms: Symptom[] = [
  {
    id: "sy-dolor-abdominal",
    slug: "dolor-abdominal",
    name: "Dolor Abdominal",
    colloquialNames: ["Dolor de estómago", "Dolor de panza"],
    description:
      "El dolor abdominal es la molestia localizada en cualquier zona entre el pecho y la pelvis, y es uno de los motivos de consulta más frecuentes en cirugía general y gastroenterología. Su localización exacta, intensidad y si se relaciona con la comida o la evacuación ayudan a orientar el diagnóstico hacia decenas de causas posibles.",
    causes: [
      "Litiasis vesicular",
      "Apendicitis aguda",
      "Síndrome de intestino irritable",
      "Úlceras gástricas o duodenales",
      "Pancreatitis",
    ],
    alarmSigns: [
      "Dolor intenso y súbito que no cede",
      "Dolor con fiebre alta",
      "Abdomen rígido al tacto",
      "Vómito persistente que impide tomar líquidos",
      "Sangrado digestivo asociado",
    ],
    whyConsult:
      "Si el dolor abdominal es intenso, persiste más de unas horas, o se acompaña de fiebre, vómito persistente o rigidez del abdomen, requiere valoración quirúrgica pronta para descartar una urgencia real.",
    faqs: [
      {
        question: "¿Cuándo el dolor abdominal es una urgencia?",
        answer:
          "Cuando es intenso y súbito, se acompaña de fiebre, vómito que no cede, o el abdomen se siente rígido al tacto — estas señales requieren valoración de urgencia inmediata.",
      },
      {
        question: "¿El dolor abdominal leve siempre necesita estudios?",
        answer:
          "No siempre; el dolor leve y transitorio relacionado con la comida o el estrés puede observarse, pero el dolor recurrente o que empeora sí amerita una evaluación médica completa.",
      },
    ],
    relatedConditions: [
      "d-sangrado-gastrointestinal",
      "d-coledocolitiasis",
      "d-litiasis-vesicular",
      "d-hernias-pared-abdominal",
      "d-apendicitis-aguda",
      "d-sindrome-intestino-irritable",
      "d-pancreatitis",
      "d-colangitis",
    ],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/dolor-abdominal.jpeg",
    seo: {
      title: "Dolor Abdominal: Causas y Cuándo Consultar",
      description: "Dolor abdominal: causas frecuentes, señales de alarma y cuándo consultar a un cirujano general en Celaya y Ciudad de México.",
      keywords: ["dolor abdominal", "dolor de estómago", "cirujano general Celaya"],
    },
  },
  {
    id: "sy-diarrea-cronica",
    slug: "diarrea-cronica",
    name: "Diarrea Crónica",
    colloquialNames: ["Diarrea persistente"],
    description:
      "La diarrea crónica es el aumento en la frecuencia o fluidez de las evacuaciones que persiste por más de cuatro semanas. A diferencia de la diarrea aguda (generalmente infecciosa y autolimitada), la diarrea crónica requiere estudio dirigido porque puede reflejar enfermedad inflamatoria intestinal, síndrome de intestino irritable u otras causas que necesitan tratamiento específico.",
    causes: [
      "Enfermedad inflamatoria intestinal",
      "Síndrome de intestino irritable",
      "Colitis",
      "Enfermedad diverticular",
    ],
    alarmSigns: [
      "Diarrea con sangre visible",
      "Pérdida de peso significativa asociada",
      "Fiebre persistente",
      "Diarrea que despierta por la noche",
    ],
    whyConsult:
      "Si la diarrea persiste más de dos a cuatro semanas, se acompaña de sangre, pérdida de peso o fiebre, conviene una colonoscopia y valoración especializada para identificar la causa exacta.",
    faqs: [
      {
        question: "¿Qué diferencia hay entre diarrea aguda y crónica?",
        answer:
          "La diarrea aguda dura días y suele ser infecciosa; la crónica persiste más de cuatro semanas y requiere estudio porque puede tener causas estructurales que no se resuelven solas.",
      },
      {
        question: "¿Toda diarrea crónica necesita colonoscopia?",
        answer:
          "Se recomienda especialmente si hay sangre, pérdida de peso, fiebre, o el paciente tiene más de 45-50 años, para descartar causas que requieren tratamiento específico.",
      },
    ],
    relatedConditions: ["d-enfermedad-inflamatoria-intestinal", "d-colitis", "d-enfermedad-diverticular", "d-sindrome-intestino-irritable"],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/diarrea-cronica.jpeg",
    seo: {
      title: "Diarrea Crónica: Causas y Cuándo Consultar",
      description: "Diarrea crónica: causas frecuentes y cuándo consultar a un especialista digestivo en Celaya y Ciudad de México.",
      keywords: ["diarrea crónica", "diarrea persistente", "gastroenterología Celaya"],
    },
  },
  {
    id: "sy-reflujo-gastroesofagico",
    slug: "reflujo-gastroesofagico",
    name: "Reflujo Gastroesofágico",
    colloquialNames: ["Agruras", "Acidez"],
    description:
      "El reflujo gastroesofágico es el regreso del contenido ácido del estómago hacia el esófago, causando ardor característico detrás del esternón. Es frecuente y ocasional en la mayoría de las personas, pero cuando se vuelve persistente puede dañar el revestimiento del esófago y requerir estudio endoscópico.",
    causes: [
      "Hernia hiatal",
      "Debilidad del esfínter esofágico inferior",
      "Esofagitis asociada",
    ],
    alarmSigns: [
      "Dificultad para tragar asociada",
      "Pérdida de peso no intencionada",
      "Vómito con sangre",
      "Reflujo que no mejora con manejo inicial",
    ],
    whyConsult:
      "Si el reflujo es frecuente (más de dos veces por semana), persiste pese a manejo inicial, o se acompaña de dificultad para tragar o pérdida de peso, conviene una endoscopia digestiva alta.",
    faqs: [
      {
        question: "¿El reflujo ocasional es peligroso?",
        answer:
          "El reflujo ocasional, relacionado con comidas copiosas o acostarse después de comer, suele ser benigno; la preocupación aumenta cuando es frecuente, persistente o se acompaña de otros síntomas.",
      },
      {
        question: "¿El reflujo crónico puede dañar el esófago?",
        answer:
          "Sí, el contacto repetido del ácido con el esófago puede causar esofagitis e incluso cambios precancerosos (esófago de Barrett) en casos de larga evolución sin tratamiento.",
      },
    ],
    relatedConditions: ["d-hernia-hiatal", "d-esofagitis-gastritis"],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/reflujo-gastroesofagico.jpeg",
    seo: {
      title: "Reflujo Gastroesofágico: Causas y Cuándo Consultar",
      description: "Reflujo gastroesofágico (agruras): causas y cuándo consultar a un especialista en Celaya y Ciudad de México.",
      keywords: ["reflujo gastroesofágico", "agruras", "acidez estomacal"],
    },
  },
  {
    id: "sy-disfagia",
    slug: "disfagia",
    name: "Disfagia",
    colloquialNames: ["Dificultad para tragar"],
    description:
      "La disfagia es la dificultad para que el alimento o los líquidos pasen normalmente de la boca al estómago. Puede sentirse como que la comida se detiene en algún punto del trayecto, y su causa puede ser mecánica (estenosis, tumores) o funcional (trastornos del movimiento del esófago como la acalasia).",
    causes: [
      "Estenosis esofágica",
      "Acalasia",
      "Hernia hiatal",
    ],
    alarmSigns: [
      "Disfagia progresiva que empeora con el tiempo",
      "Pérdida de peso asociada",
      "Imposibilidad para tragar incluso líquidos",
      "Dolor intenso al tragar",
    ],
    whyConsult:
      "La disfagia nunca debe ignorarse: si es progresiva, afecta tanto sólidos como líquidos, o se acompaña de pérdida de peso, requiere una endoscopia digestiva alta para identificar la causa.",
    faqs: [
      {
        question: "¿La disfagia siempre es por un tumor?",
        answer:
          "No, la mayoría de los casos se debe a causas benignas como estenosis, hernia hiatal o acalasia; sin embargo, toda disfagia nueva debe evaluarse para descartar causas más serias.",
      },
      {
        question: "¿Qué diferencia hay entre disfagia y odinofagia?",
        answer:
          "La disfagia es la dificultad para que el alimento pase; la odinofagia es el dolor al tragar. Pueden presentarse juntas o por separado, y ambas ameritan evaluación si son persistentes.",
      },
    ],
    relatedConditions: ["d-estenosis-esofagica-colonica", "d-hernia-hiatal", "d-acalasia"],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/disfagia.jpeg",
    seo: {
      title: "Disfagia: Causas y Cuándo Consultar",
      description: "Disfagia (dificultad para tragar): causas y cuándo consultar a un especialista en Celaya y Ciudad de México.",
      keywords: ["disfagia", "dificultad para tragar", "endoscopia digestiva"],
    },
  },
  {
    id: "sy-odinofagia",
    slug: "odinofagia",
    name: "Odinofagia",
    colloquialNames: ["Dolor al tragar"],
    description:
      "La odinofagia es el dolor que se presenta específicamente al tragar, distinto de la simple dificultad para que el alimento pase. Suele acompañar a procesos inflamatorios del esófago (esofagitis) o trastornos del movimiento esofágico, y su persistencia amerita evaluación endoscópica.",
    causes: [
      "Esofagitis",
      "Estenosis esofágica",
      "Acalasia",
    ],
    alarmSigns: [
      "Dolor intenso que impide comer o beber",
      "Pérdida de peso asociada",
      "Fiebre asociada",
    ],
    whyConsult:
      "Si el dolor al tragar es persistente, intenso, o impide una alimentación adecuada, conviene una endoscopia digestiva alta para identificar y tratar la causa de fondo.",
    faqs: [
      {
        question: "¿La odinofagia siempre se acompaña de disfagia?",
        answer:
          "No necesariamente; puede presentarse de forma aislada, aunque ambas comparten causas frecuentes como la esofagitis y suelen evaluarse de forma conjunta.",
      },
      {
        question: "¿Qué tan rápido debo buscar atención por dolor al tragar?",
        answer:
          "Si es persistente por más de unos días o impide comer con normalidad, conviene una valoración pronta para identificar la causa antes de que afecte la nutrición.",
      },
    ],
    relatedConditions: ["d-estenosis-esofagica-colonica", "d-acalasia"],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/odinofagia.jpeg",
    seo: {
      title: "Odinofagia: Causas y Cuándo Consultar",
      description: "Odinofagia (dolor al tragar): causas y cuándo consultar a un especialista en Celaya y Ciudad de México.",
      keywords: ["odinofagia", "dolor al tragar", "esofagitis"],
    },
  },
  {
    id: "sy-estrenimiento",
    slug: "estrenimiento",
    name: "Estreñimiento",
    colloquialNames: ["Constipación"],
    description:
      "El estreñimiento es la dificultad para evacuar con la frecuencia o facilidad habitual, generalmente definido como menos de tres evacuaciones por semana o esfuerzo excesivo al hacerlo. Puede ser un síntoma aislado y benigno o reflejar una condición de fondo como el síndrome de intestino irritable o una estenosis colónica.",
    causes: [
      "Síndrome de intestino irritable",
      "Estenosis colónica",
      "Enfermedad diverticular",
      "Dieta baja en fibra e hidratación insuficiente",
    ],
    alarmSigns: [
      "Estreñimiento de inicio reciente en adulto mayor",
      "Sangrado asociado",
      "Pérdida de peso no intencionada",
      "Alternancia con diarrea sin explicación clara",
    ],
    whyConsult:
      "Si el estreñimiento es de aparición reciente (especialmente después de los 50 años), se acompaña de sangrado o pérdida de peso, conviene una colonoscopia para descartar una causa estructural.",
    faqs: [
      {
        question: "¿El estreñimiento ocasional es normal?",
        answer:
          "Sí, variaciones ocasionales relacionadas con viajes, cambios de dieta o estrés son comunes; la preocupación aumenta cuando es persistente o representa un cambio reciente del hábito habitual.",
      },
      {
        question: "¿La fibra siempre ayuda al estreñimiento?",
        answer:
          "En la mayoría de los casos sí, junto con buena hidratación, pero si el estreñimiento no mejora con estas medidas básicas, conviene descartar una causa de fondo que requiera tratamiento específico.",
      },
    ],
    relatedConditions: ["d-estenosis-esofagica-colonica", "d-sindrome-intestino-irritable", "d-enfermedad-diverticular"],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/estrenimiento.jpeg",
    seo: {
      title: "Estreñimiento: Causas y Cuándo Consultar",
      description: "Estreñimiento: causas frecuentes y cuándo consultar a un especialista digestivo en Celaya y Ciudad de México.",
      keywords: ["estreñimiento", "constipación", "colonoscopia"],
    },
  },
  {
    id: "sy-distension-abdominal",
    slug: "distension-abdominal",
    name: "Distensión Abdominal",
    colloquialNames: ["Abdomen inflamado", "Hinchazón abdominal"],
    description:
      "La distensión abdominal es la sensación de hinchazón o aumento de volumen del abdomen, que puede deberse a exceso de gases, retención de líquido, una hernia, o una obstrucción intestinal en casos más serios. Su evaluación considera el tiempo de evolución y los síntomas que la acompañan.",
    causes: [
      "Síndrome de intestino irritable",
      "Hernias de pared abdominal",
      "Pancreatitis",
    ],
    alarmSigns: [
      "Distensión súbita con dolor intenso",
      "Ausencia de evacuaciones o gases",
      "Vómito asociado",
      "Fiebre",
    ],
    whyConsult:
      "Si la distensión abdominal es súbita, dolorosa, o se acompaña de ausencia de evacuaciones o gases, puede tratarse de una obstrucción intestinal y requiere atención de urgencia.",
    faqs: [
      {
        question: "¿La distensión abdominal después de comer es normal?",
        answer:
          "La hinchazón leve y transitoria tras comidas copiosas es común; la distensión persistente, dolorosa o que no mejora amerita evaluación para descartar una causa de fondo.",
      },
      {
        question: "¿Una hernia puede causar distensión abdominal?",
        answer:
          "Sí, especialmente si la hernia compromete el tránsito intestinal normal; en ese caso la distensión suele acompañarse de dolor localizado en la zona de la hernia.",
      },
    ],
    relatedConditions: ["d-hernias-pared-abdominal", "d-sindrome-intestino-irritable", "d-pancreatitis"],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/distension-abdominal.jpeg",
    seo: {
      title: "Distensión Abdominal: Causas y Cuándo Consultar",
      description: "Distensión abdominal: causas frecuentes y cuándo consultar a un cirujano general en Celaya y Ciudad de México.",
      keywords: ["distensión abdominal", "hinchazón abdominal", "obstrucción intestinal"],
    },
  },
  {
    id: "sy-exceso-gases",
    slug: "exceso-gases",
    name: "Exceso de Gases",
    colloquialNames: ["Flatulencia excesiva"],
    description:
      "El exceso de gases es la producción o retención elevada de gas intestinal, que se manifiesta como flatulencia frecuente, eructos o distensión. En la mayoría de los casos se relaciona con la dieta o con trastornos funcionales como el síndrome de intestino irritable, y rara vez indica una enfermedad grave por sí solo.",
    causes: [
      "Síndrome de intestino irritable",
      "Intolerancias alimentarias",
      "Consumo de alimentos productores de gas",
    ],
    alarmSigns: [
      "Exceso de gases con dolor intenso asociado",
      "Pérdida de peso no intencionada",
      "Sangrado digestivo asociado",
    ],
    whyConsult:
      "Si el exceso de gases se acompaña de dolor significativo, cambios en el hábito intestinal o pérdida de peso, conviene una valoración para descartar una causa de fondo.",
    faqs: [
      {
        question: "¿El exceso de gases indica una enfermedad grave?",
        answer:
          "Rara vez por sí solo; generalmente se relaciona con la dieta o con trastornos funcionales benignos, aunque amerita evaluación si se acompaña de otros síntomas de alarma.",
      },
      {
        question: "¿Qué alimentos producen más gases?",
        answer:
          "Leguminosas, bebidas carbonatadas, algunos vegetales crucíferos y edulcorantes artificiales son causas frecuentes; identificar el detonante personal ayuda a reducir el síntoma.",
      },
    ],
    relatedConditions: ["d-sindrome-intestino-irritable"],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/exceso-gases.jpeg",
    seo: {
      title: "Exceso de Gases: Causas y Cuándo Consultar",
      description: "Exceso de gases (flatulencia): causas frecuentes y cuándo consultar a un especialista digestivo en Celaya y CDMX.",
      keywords: ["exceso de gases", "flatulencia", "síndrome de intestino irritable"],
    },
  },
  {
    id: "sy-nausea-vomito-cronico",
    slug: "nausea-vomito-cronico",
    name: "Náusea y Vómito Crónico",
    colloquialNames: ["Ganas de vomitar persistentes"],
    description:
      "La náusea y el vómito crónico son la sensación persistente de malestar estomacal con o sin expulsión del contenido gástrico, que se extiende por semanas. A diferencia de un episodio agudo (infeccioso), su persistencia obliga a buscar causas estructurales como litiasis vesicular, pancreatitis o problemas de vaciamiento gástrico.",
    causes: [
      "Litiasis vesicular",
      "Apendicitis aguda",
      "Pancreatitis",
      "Colangitis",
    ],
    alarmSigns: [
      "Vómito con sangre",
      "Incapacidad para retener líquidos",
      "Dolor abdominal intenso asociado",
      "Signos de deshidratación",
    ],
    whyConsult:
      "Si la náusea o el vómito persisten más de unos días, impiden mantener líquidos, o se acompañan de dolor abdominal intenso, requiere valoración médica pronta.",
    faqs: [
      {
        question: "¿Cuándo el vómito es una urgencia?",
        answer:
          "Cuando contiene sangre, es incontrolable, impide tomar líquidos, o se acompaña de dolor abdominal intenso — estas señales requieren atención médica inmediata.",
      },
      {
        question: "¿El vómito crónico siempre viene de la vesícula?",
        answer:
          "No, tiene muchas causas posibles incluyendo pancreatitis, obstrucción intestinal o infecciones de la vía biliar; la evaluación clínica determina el origen exacto.",
      },
    ],
    relatedConditions: ["d-litiasis-vesicular", "d-apendicitis-aguda", "d-pancreatitis", "d-colangitis"],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/nausea-vomito-cronico.jpeg",
    seo: {
      title: "Náusea y Vómito Crónico: Causas y Cuándo Consultar",
      description: "Náusea y vómito crónico: causas frecuentes y cuándo consultar a un cirujano general en Celaya y Ciudad de México.",
      keywords: ["náusea crónica", "vómito crónico", "litiasis vesicular"],
    },
  },
  {
    id: "sy-dispepsia",
    slug: "dispepsia",
    name: "Dispepsia",
    colloquialNames: ["Indigestión", "Mala digestión"],
    description:
      "La dispepsia es el malestar o dolor persistente en la parte superior del abdomen, con sensación de llenura temprana, distensión o acidez relacionada con la comida. Es uno de los motivos de consulta digestiva más frecuentes y puede deberse a gastritis, infección por H. pylori o úlceras pépticas.",
    causes: [
      "Infección por H. pylori",
      "Esofagitis y gastritis",
      "Úlceras gástricas o duodenales",
    ],
    alarmSigns: [
      "Pérdida de peso no intencionada",
      "Vómito persistente",
      "Sangrado digestivo asociado",
      "Dificultad para tragar asociada",
    ],
    whyConsult:
      "Si la dispepsia persiste más de unas semanas, aparece después de los 45-50 años por primera vez, o se acompaña de pérdida de peso o sangrado, conviene una endoscopia digestiva alta.",
    faqs: [
      {
        question: "¿La dispepsia siempre es por gastritis?",
        answer:
          "Es una causa frecuente, pero no la única; la infección por H. pylori y las úlceras pépticas también la producen, por lo que la endoscopia ayuda a precisar la causa exacta.",
      },
      {
        question: "¿Se necesita endoscopia para toda dispepsia?",
        answer:
          "No siempre en pacientes jóvenes sin señales de alarma, pero sí se recomienda si los síntomas son persistentes, de inicio reciente después de los 45-50 años, o acompañan otros signos de alarma.",
      },
    ],
    relatedConditions: ["d-helicobacter-pylori", "d-esofagitis-gastritis", "d-ulceras-gastricas-duodenales"],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/dispepsia.jpeg",
    seo: {
      title: "Dispepsia: Causas y Cuándo Consultar",
      description: "Dispepsia (mala digestión): causas frecuentes y cuándo consultar a un especialista digestivo en Celaya y Ciudad de México.",
      keywords: ["dispepsia", "indigestión", "mala digestión"],
    },
  },
  {
    id: "sy-melena",
    slug: "melena",
    name: "Melena",
    colloquialNames: ["Heces negras", "Excremento oscuro"],
    description:
      "La melena es la evacuación de heces negras, pegajosas y de olor característico, resultado de sangre digerida proveniente de un sangrado en la parte alta del tubo digestivo. Es un signo de alarma real que indica sangrado activo o reciente y requiere evaluación endoscópica pronta.",
    causes: [
      "Úlceras gástricas o duodenales",
      "Várices esofágicas o gástricas",
      "Pólipos con sangrado",
    ],
    alarmSigns: [
      "Melena con debilidad o mareo intenso",
      "Vómito con sangre asociado",
      "Palidez notoria",
      "Dolor abdominal intenso asociado",
    ],
    whyConsult:
      "La melena siempre debe evaluarse de forma pronta, incluso si el paciente se siente relativamente bien, porque indica sangrado digestivo activo que requiere identificar su origen.",
    faqs: [
      {
        question: "¿Toda heces oscura es melena?",
        answer:
          "No, ciertos alimentos (como betabel) o suplementos de hierro pueden oscurecer las heces sin que haya sangrado real; la melena verdadera tiene un color negro brillante y olor característico.",
      },
      {
        question: "¿Qué tan rápido debo buscar atención por melena?",
        answer:
          "Debe evaluarse pronto, idealmente el mismo día, ya que refleja sangrado digestivo activo que puede requerir una endoscopia urgente para identificar y controlar su origen.",
      },
    ],
    relatedConditions: ["d-sangrado-gastrointestinal", "d-varices-esofagicas-gastricas", "d-polipos-gastricos-colonicos", "d-ulceras-gastricas-duodenales"],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/melena.jpeg",
    seo: {
      title: "Melena (Heces Negras): Causas y Cuándo Consultar",
      description: "Melena (heces negras): señal de sangrado digestivo, causas y cuándo consultar con el Dr. Iván Govea en Celaya y CDMX.",
      keywords: ["melena", "heces negras", "sangrado digestivo"],
    },
  },
  {
    id: "sy-perdida-peso",
    slug: "perdida-peso",
    name: "Pérdida de Peso",
    colloquialNames: ["Pérdida de peso involuntaria"],
    description:
      "La pérdida de peso no intencionada es la disminución de peso corporal sin cambios deliberados en la dieta o actividad física. Cuando es significativa (más del 5% del peso en 6 a 12 meses), es una señal de alarma real que obliga a descartar causas digestivas como enfermedad inflamatoria intestinal, várices o acalasia.",
    causes: [
      "Enfermedad inflamatoria intestinal",
      "Várices esofágicas o gástricas",
      "Acalasia",
    ],
    alarmSigns: [
      "Pérdida de peso mayor al 5% en pocos meses",
      "Asociada a dificultad para tragar",
      "Asociada a diarrea crónica o sangrado",
      "Fatiga marcada",
    ],
    whyConsult:
      "Toda pérdida de peso significativa y no explicada por cambios voluntarios de dieta o ejercicio debe evaluarse, ya que puede ser el primer signo de una condición digestiva que requiere tratamiento.",
    faqs: [
      {
        question: "¿Cuánta pérdida de peso es motivo de preocupación?",
        answer:
          "En general, perder más del 5% del peso corporal en 6 a 12 meses sin intención de hacerlo es una señal de alarma que amerita evaluación médica para identificar la causa.",
      },
      {
        question: "¿La pérdida de peso siempre indica algo grave?",
        answer:
          "No siempre, pero debe evaluarse en todos los casos porque puede ser el primer signo de condiciones tratables como enfermedad inflamatoria intestinal o trastornos de la deglución.",
      },
    ],
    relatedConditions: ["d-varices-esofagicas-gastricas", "d-enfermedad-inflamatoria-intestinal", "d-acalasia"],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/perdida-peso.jpeg",
    seo: {
      title: "Pérdida de Peso Involuntaria: Causas y Cuándo Consultar",
      description: "Pérdida de peso no intencionada: causas digestivas y cuándo consultar en Celaya y Ciudad de México.",
      keywords: ["pérdida de peso", "pérdida de peso involuntaria", "enfermedad inflamatoria intestinal"],
    },
  },
  {
    id: "sy-ictericia",
    slug: "ictericia",
    name: "Ictericia",
    colloquialNames: ["Piel y ojos amarillos"],
    description:
      "La ictericia es la coloración amarilla de la piel y la parte blanca de los ojos, causada por acumulación de bilirrubina en el cuerpo. En cirugía general, su causa más frecuente es una obstrucción del conducto biliar por un cálculo, y su aparición súbita con dolor y fiebre es una combinación de alarma real.",
    causes: [
      "Coledocolitiasis",
      "Colangitis",
      "Obstrucción del conducto biliar por otras causas",
    ],
    alarmSigns: [
      "Ictericia con fiebre y dolor abdominal (posible colangitis)",
      "Ictericia de aparición súbita",
      "Orina muy oscura y heces muy claras",
      "Confusión asociada",
    ],
    whyConsult:
      "La ictericia siempre requiere evaluación médica pronta; si se acompaña de fiebre y dolor abdominal, es una combinación de alarma que sugiere infección de la vía biliar y debe atenderse de inmediato.",
    faqs: [
      {
        question: "¿La ictericia siempre es grave?",
        answer:
          "Requiere evaluación en todos los casos, pero su gravedad depende de la causa; una obstrucción biliar simple se resuelve con un procedimiento endoscópico, mientras que si se acompaña de infección es una urgencia real.",
      },
      {
        question: "¿Cómo se diferencia la ictericia de origen biliar de la hepática?",
        answer:
          "Con estudios de laboratorio e imagen que evalúan el hígado y las vías biliares; el patrón de los resultados orienta si la causa es una obstrucción mecánica o un problema del propio hígado.",
      },
    ],
    relatedConditions: ["d-coledocolitiasis", "d-colangitis"],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/ictericia.jpeg",
    seo: {
      title: "Ictericia: Causas y Cuándo Consultar",
      description: "Ictericia (piel y ojos amarillos): causas biliares y cuándo consultar con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["ictericia", "piel amarilla", "coledocolitiasis"],
    },
  },
  {
    id: "sy-dolor-anal-rectal",
    slug: "dolor-anal-rectal",
    name: "Dolor Anal y Rectal",
    colloquialNames: ["Dolor al evacuar"],
    description:
      "El dolor anal y rectal es la molestia localizada en la zona final del tubo digestivo, frecuentemente asociada a la evacuación. La causa más común es la enfermedad hemorroidal, aunque también puede deberse a fisuras u otras condiciones locales que se diferencian con una exploración dirigida.",
    causes: [
      "Enfermedad hemorroidal",
      "Fisura anal",
      "Trombosis hemorroidal",
    ],
    alarmSigns: [
      "Dolor intenso y súbito con un bulto duro",
      "Sangrado abundante",
      "Fiebre asociada",
      "Dolor persistente que no mejora con medidas locales",
    ],
    whyConsult:
      "Si el dolor anal es intenso, persistente, o se acompaña de sangrado abundante o fiebre, conviene una valoración para descartar complicaciones que requieran tratamiento específico.",
    faqs: [
      {
        question: "¿El dolor anal siempre es por hemorroides?",
        answer:
          "Es la causa más frecuente, pero una fisura anal también es muy común y produce un dolor intenso tipo ardor al evacuar; la exploración clínica distingue entre ambas.",
      },
      {
        question: "¿Qué puedo hacer mientras espero la consulta?",
        answer:
          "Baños de asiento con agua tibia y evitar el esfuerzo excesivo al evacuar pueden aliviar la molestia temporalmente, aunque no sustituyen una valoración si el dolor persiste.",
      },
    ],
    relatedConditions: ["d-enfermedad-hemorroidal"],
    lastReviewed: "2026-12-15",
    image: "/images/symptoms/dolor-anal-rectal.jpeg",
    seo: {
      title: "Dolor Anal y Rectal: Causas y Cuándo Consultar",
      description: "Dolor anal y rectal: causas frecuentes y cuándo consultar a un cirujano general en Celaya y Ciudad de México.",
      keywords: ["dolor anal", "dolor rectal", "hemorroides"],
    },
  },
];
