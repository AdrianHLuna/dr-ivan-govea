import type { MedicalService } from "@/types/schema";

export const services: MedicalService[] = [
  {
    id: "sv-valoracion-medica-integral",
    slug: "valoracion-medica-integral",
    name: "Valoración Médica Integral",
    description:
      "Evaluación clínica completa para identificar el origen de síntomas digestivos, definir qué estudios son necesarios y trazar un plan de tratamiento personalizado.",
    longDescription:
      "La valoración médica integral es el primer paso para cualquier paciente con síntomas digestivos: incluye una historia clínica detallada, exploración física dirigida y análisis de estudios previos, para determinar si el caso requiere manejo médico, un estudio endoscópico o una valoración quirúrgica. Es la base sobre la que se decide el resto del plan de atención.",
    type: "consultorio",
    duration: "30 a 45 minutos",
    isPainful: false,
    benefits: [
      "Diagnóstico orientado desde la primera consulta",
      "Define con precisión qué estudios son realmente necesarios",
      "Evita estudios innecesarios al enfocar la evaluación",
    ],
    postOpRecommendations: [
      "Traer estudios previos relevantes a la consulta",
      "Seguir las indicaciones específicas para la preparación de cualquier estudio solicitado",
    ],
    faqs: [
      {
        question: "¿Qué debo llevar a la primera consulta?",
        answer:
          "Estudios de laboratorio o imagen previos relacionados con el síntoma, lista de medicamentos actuales y cualquier reporte de endoscopias o cirugías digestivas anteriores.",
      },
      {
        question: "¿Esta consulta reemplaza la necesidad de un estudio endoscópico?",
        answer:
          "No, la valoración integral determina si un estudio endoscópico es necesario y cuál es el más adecuado; en muchos casos sí se requiere para completar el diagnóstico.",
      },
    ],
    relatedConditions: ["d-helicobacter-pylori", "d-esofagitis-gastritis", "d-enfermedad-inflamatoria-intestinal", "d-colitis", "d-sindrome-intestino-irritable", "d-pancreatitis"],
    lastReviewed: "2026-12-15",
    image: "/images/services/valoracion-medica-integral.jpeg",
    seo: {
      title: "Valoración Médica Integral",
      description: "Valoración médica integral para síntomas digestivos, con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["valoración médica", "consulta de cirugía general", "gastroenterología Celaya"],
    },
  },
  {
    id: "sv-endoscopia-digestiva-alta",
    slug: "endoscopia-digestiva-alta",
    name: "Endoscopia Digestiva Alta",
    description:
      "Procedimiento que permite ver directamente el esófago, el estómago y el duodeno con una cámara, para diagnosticar y, en muchos casos, tratar la causa de los síntomas en el mismo estudio.",
    longDescription:
      "La endoscopia digestiva alta (panendoscopia) introduce un endoscopio flexible con cámara a través de la boca para examinar el esófago, el estómago y el duodeno. Permite detectar gastritis, úlceras, hernia hiatal, várices o pólipos, tomar biopsias, y en el mismo procedimiento realizar hemostasia o polipectomía cuando es necesario.",
    type: "ambulatorio",
    anesthesiaType: "Sedación",
    duration: "10 a 20 minutos",
    recoveryTime: "El mismo día, con acompañante para el regreso a casa",
    isPainful: false,
    benefits: [
      "Visualización directa del tubo digestivo alto",
      "Permite biopsia y tratamiento en el mismo procedimiento",
      "Procedimiento ambulatorio de corta duración",
    ],
    postOpRecommendations: [
      "Ayuno de al menos 6-8 horas previas al estudio",
      "No conducir el resto del día por la sedación",
      "Reiniciar la dieta de forma gradual según indicación",
    ],
    faqs: [
      {
        question: "¿La endoscopia digestiva alta duele?",
        answer:
          "Se realiza con sedación, por lo que la mayoría de los pacientes no recuerda el procedimiento ni siente molestia durante el mismo.",
      },
      {
        question: "¿Cuánto tiempo tardan los resultados de una biopsia?",
        answer:
          "El resultado del estudio de patología suele estar disponible en 5 a 10 días hábiles, dependiendo del laboratorio.",
      },
    ],
    relatedConditions: ["d-sangrado-gastrointestinal", "d-varices-esofagicas-gastricas", "d-helicobacter-pylori", "d-polipos-gastricos-colonicos", "d-esofagitis-gastritis", "d-ulceras-gastricas-duodenales"],
    lastReviewed: "2026-12-15",
    image: "/images/services/endoscopia-digestiva-alta.jpeg",
    seo: {
      title: "Endoscopia Digestiva Alta (Panendoscopia)",
      description: "Endoscopia digestiva alta para diagnóstico y tratamiento del tubo digestivo alto, con el Dr. Iván Govea en Celaya y CDMX.",
      keywords: ["endoscopia digestiva alta", "panendoscopia", "gastroscopia"],
    },
  },
  {
    id: "sv-colonoscopia",
    slug: "colonoscopia",
    name: "Colonoscopia",
    description:
      "Examen endoscópico que permite observar directamente todo el colon, detectar pólipos, inflamación o sangrado, y tratar hallazgos en el mismo procedimiento.",
    longDescription:
      "La colonoscopia introduce un endoscopio flexible a través del recto para examinar el interior de todo el colon. Es la herramienta principal para la detección y resección de pólipos (prevención del cáncer colorrectal), el diagnóstico de enfermedad inflamatoria intestinal, colitis y enfermedad diverticular, y la identificación de la causa de sangrado digestivo bajo.",
    type: "ambulatorio",
    anesthesiaType: "Sedación",
    duration: "20 a 40 minutos",
    recoveryTime: "El mismo día, con acompañante para el regreso a casa",
    isPainful: false,
    benefits: [
      "Visualización completa del colon",
      "Permite resección de pólipos en el mismo procedimiento",
      "Base de la prevención del cáncer colorrectal",
    ],
    postOpRecommendations: [
      "Preparación intestinal completa el día previo según indicación",
      "Dieta líquida 24 horas antes del estudio",
      "No conducir el resto del día por la sedación",
    ],
    faqs: [
      {
        question: "¿A qué edad debo hacerme mi primera colonoscopia?",
        answer:
          "En personas sin factores de riesgo, se recomienda a partir de los 45-50 años; con antecedentes familiares de cáncer colorrectal o pólipos, puede recomendarse antes.",
      },
      {
        question: "¿La preparación intestinal es obligatoria?",
        answer:
          "Sí, una preparación adecuada es indispensable para que el colon se visualice correctamente y no se pasen por alto hallazgos relevantes durante el estudio.",
      },
    ],
    relatedConditions: ["d-sangrado-gastrointestinal", "d-polipos-gastricos-colonicos", "d-enfermedad-inflamatoria-intestinal", "d-colitis", "d-sindrome-intestino-irritable", "d-enfermedad-diverticular"],
    lastReviewed: "2026-12-15",
    image: "/images/services/colonoscopia.jpeg",
    seo: {
      title: "Colonoscopia",
      description: "Colonoscopia para detección de pólipos y enfermedades del colon, con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["colonoscopia", "detección de pólipos", "prevención de cáncer colorrectal"],
    },
  },
  {
    id: "sv-cpre",
    slug: "cpre",
    name: "CPRE (Colangiopancreatografía Retrógrada Endoscópica)",
    description:
      "Procedimiento endoscópico que accede al conducto biliar y pancreático a través del duodeno, para extraer cálculos, drenar obstrucciones o colocar prótesis, evitando una cirugía abierta en la mayoría de los casos.",
    longDescription:
      "La CPRE combina endoscopia y fluoroscopia para acceder al conducto biliar y pancreático a través de la papila duodenal. Es el tratamiento de elección para extraer cálculos del colédoco (coledocolitiasis), drenar una vía biliar infectada (colangitis) o resolver obstrucciones relacionadas con pancreatitis biliar, en muchos casos como una urgencia que no puede esperar.",
    type: "hospitalario",
    anesthesiaType: "Sedación o anestesia general según el caso",
    duration: "30 a 90 minutos",
    recoveryTime: "Observación hospitalaria breve, alta en 24-48 horas según el caso",
    isPainful: false,
    benefits: [
      "Resuelve la obstrucción biliar sin cirugía abierta",
      "Tratamiento definitivo en la mayoría de los casos de coledocolitiasis",
      "Puede ser urgente y salvar la necesidad de cirugía mayor",
    ],
    postOpRecommendations: [
      "Observación hospitalaria para vigilar complicaciones tempranas",
      "Reinicio gradual de la dieta según indicación",
      "Seguimiento clínico posterior",
    ],
    faqs: [
      {
        question: "¿La CPRE es una cirugía?",
        answer:
          "No, es un procedimiento endoscópico que evita la cirugía abierta en la mayoría de los casos, aunque requiere sedación o anestesia y se realiza en un entorno hospitalario por su complejidad.",
      },
      {
        question: "¿Qué tan urgente es una CPRE en colangitis?",
        answer:
          "Es considerada una urgencia real: entre más pronto se drena la vía biliar infectada, menor es el riesgo de que la infección progrese a una infección generalizada grave.",
      },
    ],
    relatedConditions: ["d-coledocolitiasis", "d-pancreatitis", "d-colangitis"],
    lastReviewed: "2026-12-15",
    image: "/images/services/cpre.jpeg",
    seo: {
      title: "CPRE: Colangiopancreatografía Retrógrada Endoscópica",
      description: "CPRE para coledocolitiasis, pancreatitis y colangitis, con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["CPRE", "colangiopancreatografía", "coledocolitiasis tratamiento"],
    },
  },
  {
    id: "sv-colecistectomia-laparoscopica",
    slug: "colecistectomia-laparoscopica",
    name: "Colecistectomía Laparoscópica",
    description:
      "Extracción quirúrgica de la vesícula biliar a través de pequeñas incisiones, el tratamiento definitivo para los cálculos biliares sintomáticos.",
    longDescription:
      "La colecistectomía laparoscópica retira la vesícula biliar completa a través de 3 a 4 incisiones de menos de un centímetro, guiadas por una cámara. Es el tratamiento definitivo de la litiasis vesicular sintomática y previene complicaciones como la colecistitis, la coledocolitiasis y la pancreatitis biliar.",
    type: "hospitalario",
    anesthesiaType: "General",
    duration: "45 a 90 minutos",
    recoveryTime: "1 a 2 semanas para actividades cotidianas completas",
    isPainful: true,
    benefits: [
      "Incisiones pequeñas con recuperación más rápida que la cirugía abierta",
      "Elimina el riesgo de nuevos episodios de cólico biliar",
      "Previene complicaciones como la coledocolitiasis o la pancreatitis biliar",
    ],
    postOpRecommendations: [
      "Caminar de forma progresiva desde el primer día",
      "Evitar cargar peso durante las primeras semanas",
      "Reincorporación gradual a la dieta habitual",
    ],
    faqs: [
      {
        question: "¿Qué tan rápido es el alta después de esta cirugía?",
        answer:
          "La mayoría de los pacientes es dada de alta el mismo día o al día siguiente de la cirugía, dependiendo de la evolución postoperatoria inmediata.",
      },
      {
        question: "¿Hay restricciones alimentarias después de la cirugía?",
        answer:
          "La mayoría de los pacientes retoma una dieta normal en pocas semanas; algunos notan mejor tolerancia si reducen inicialmente las comidas muy grasosas mientras el cuerpo se adapta.",
      },
    ],
    relatedConditions: ["d-litiasis-vesicular"],
    lastReviewed: "2026-12-15",
    image: "/images/services/colecistectomia-laparoscopica.jpeg",
    seo: {
      title: "Colecistectomía Laparoscópica",
      description: "Cirugía laparoscópica de vesícula biliar para litiasis vesicular, con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["colecistectomía laparoscópica", "cirugía de vesícula", "piedras en la vesícula"],
    },
  },
  {
    id: "sv-apendicectomia-laparoscopica",
    slug: "apendicectomia-laparoscopica",
    name: "Apendicectomía Laparoscópica",
    description:
      "Cirugía de urgencia para extraer el apéndice inflamado a través de pequeñas incisiones, resolviendo la apendicitis aguda antes de que progrese a una complicación mayor.",
    longDescription:
      "La apendicectomía laparoscópica retira el apéndice inflamado mediante pequeñas incisiones guiadas por cámara, en lugar de una incisión abierta tradicional. Es el tratamiento definitivo de la apendicitis aguda, y realizarla de forma oportuna reduce significativamente el riesgo de perforación y las complicaciones asociadas a una apendicitis avanzada.",
    type: "hospitalario",
    anesthesiaType: "General",
    duration: "30 a 60 minutos",
    recoveryTime: "1 a 2 semanas para actividades cotidianas completas",
    isPainful: true,
    benefits: [
      "Resuelve una urgencia quirúrgica real de forma definitiva",
      "Incisiones pequeñas con recuperación más rápida",
      "Previene la perforación y sus complicaciones",
    ],
    postOpRecommendations: [
      "Caminar de forma progresiva desde el primer día",
      "Evitar esfuerzo físico intenso durante las primeras semanas",
      "Vigilar la herida y acudir a la revisión programada",
    ],
    faqs: [
      {
        question: "¿Cuánto tiempo de hospitalización requiere?",
        answer:
          "En apendicitis no complicada, la mayoría de los pacientes es dada de alta en 24 a 48 horas; casos con perforación o infección requieren una estancia más prolongada.",
      },
      {
        question: "¿Puedo esperar unos días antes de operar una apendicitis?",
        answer:
          "No se recomienda: entre más tiempo pasa, mayor es el riesgo de perforación, por lo que la cirugía se realiza tan pronto se confirma el diagnóstico.",
      },
    ],
    relatedConditions: ["d-apendicitis-aguda"],
    lastReviewed: "2026-12-15",
    image: "/images/services/apendicectomia-laparoscopica.jpeg",
    seo: {
      title: "Apendicectomía Laparoscópica",
      description: "Cirugía laparoscópica de urgencia para apendicitis aguda, con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["apendicectomía laparoscópica", "cirugía de apendicitis", "cirugía de urgencia"],
    },
  },
  {
    id: "sv-hernioplastia",
    slug: "hernioplastia",
    name: "Hernioplastía (Reparación de Hernias de Pared Abdominal)",
    description:
      "Reparación quirúrgica de hernias inguinales, umbilicales o incisionales, generalmente con colocación de malla, para cerrar el punto débil de la pared abdominal de forma definitiva.",
    longDescription:
      "La hernioplastía repara el defecto de la pared abdominal que permite la protrusión de tejido, reforzando la zona con una malla quirúrgica en la mayoría de los casos para reducir significativamente el riesgo de que la hernia reaparezca. Puede realizarse por vía abierta o laparoscópica según el tipo, tamaño y localización de la hernia.",
    type: "hospitalario",
    anesthesiaType: "Regional o general según el caso",
    duration: "45 a 90 minutos",
    recoveryTime: "2 a 4 semanas para actividades cotidianas completas",
    isPainful: true,
    benefits: [
      "Resuelve el defecto de forma definitiva",
      "Reduce significativamente el riesgo de recurrencia con el uso de malla",
      "Técnica laparoscópica disponible para una recuperación más rápida en casos seleccionados",
    ],
    postOpRecommendations: [
      "Evitar cargar peso durante las primeras semanas",
      "Caminar de forma progresiva según indicación médica",
      "Uso de faja de soporte si así se indica",
    ],
    faqs: [
      {
        question: "¿La hernia puede reaparecer después de la cirugía?",
        answer:
          "El riesgo de recurrencia es bajo cuando se usa malla y se siguen las indicaciones postoperatorias, aunque nunca es cero; evitar esfuerzos excesivos en la recuperación ayuda a reducirlo.",
      },
      {
        question: "¿Qué diferencia hay entre hernioplastía abierta y laparoscópica?",
        answer:
          "La abierta usa una sola incisión más grande sobre la hernia; la laparoscópica usa varias incisiones pequeñas y una cámara, con recuperación generalmente más rápida en casos seleccionados.",
      },
    ],
    relatedConditions: ["d-hernias-pared-abdominal"],
    lastReviewed: "2026-12-15",
    image: "/images/services/hernioplastia.jpeg",
    seo: {
      title: "Hernioplastía: Reparación de Hernias Abdominales",
      description: "Reparación quirúrgica de hernias de pared abdominal (hernioplastía), con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["hernioplastía", "reparación de hernia", "cirugía de hernia inguinal"],
    },
  },
  {
    id: "sv-funduplicatura",
    slug: "funduplicatura",
    name: "Funduplicatura (Cirugía Antirreflujo)",
    description:
      "Cirugía, generalmente laparoscópica, que reconstruye la barrera antirreflujo natural para tratar el reflujo gastroesofágico persistente y la hernia hiatal sintomática.",
    longDescription:
      "La funduplicatura envuelve la parte superior del estómago (fundus) alrededor de la porción baja del esófago, reforzando el esfínter esofágico inferior y restaurando una barrera eficaz contra el reflujo ácido. Se indica en pacientes con reflujo persistente pese a manejo médico adecuado o con hernia hiatal sintomática de tamaño significativo.",
    type: "hospitalario",
    anesthesiaType: "General",
    duration: "1 a 2 horas",
    recoveryTime: "2 a 4 semanas para actividades cotidianas completas",
    isPainful: true,
    benefits: [
      "Controla el reflujo de forma duradera en la mayoría de los pacientes",
      "Reduce o elimina la necesidad de medicamentos antiácidos a largo plazo",
      "Corrige la hernia hiatal asociada en el mismo procedimiento",
    ],
    postOpRecommendations: [
      "Dieta blanda progresiva durante las primeras semanas",
      "Evitar cargar peso durante el periodo de recuperación inicial",
      "Seguimiento clínico para evaluar el control del reflujo",
    ],
    faqs: [
      {
        question: "¿La funduplicatura elimina por completo la necesidad de medicamentos?",
        answer:
          "En la mayoría de los pacientes reduce significativamente o elimina la necesidad de antiácidos, aunque la respuesta individual varía y el seguimiento confirma el resultado a largo plazo.",
      },
      {
        question: "¿Es normal sentir dificultad para tragar después de la cirugía?",
        answer:
          "Cierta dificultad temporal es común mientras el cuerpo se adapta a la nueva anatomía, y suele mejorar en las primeras semanas con una progresión gradual de la dieta.",
      },
    ],
    relatedConditions: ["d-hernia-hiatal"],
    lastReviewed: "2026-12-15",
    image: "/images/services/funduplicatura.jpeg",
    seo: {
      title: "Funduplicatura: Cirugía Antirreflujo",
      description: "Funduplicatura para reflujo gastroesofágico persistente y hernia hiatal, con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["funduplicatura", "cirugía antirreflujo", "hernia hiatal cirugía"],
    },
  },
  {
    id: "sv-dilatacion-endoscopica",
    slug: "dilatacion-endoscopica",
    name: "Dilatación Endoscópica de Estenosis",
    description:
      "Procedimiento endoscópico que ensancha un segmento estrechado del esófago o el colon mediante balón o bujías, para restaurar el paso normal del alimento o las heces.",
    longDescription:
      "La dilatación endoscópica utiliza un balón inflable o bujías de calibre progresivo, guiados por endoscopia, para ensanchar un segmento estrechado del tubo digestivo. Es el tratamiento de elección para estenosis esofágicas benignas y para el manejo del esfínter esofágico inferior en la acalasia, con resultados que suelen mejorar el síntoma de forma directa.",
    type: "ambulatorio",
    anesthesiaType: "Sedación",
    duration: "15 a 30 minutos",
    recoveryTime: "El mismo día, con acompañante para el regreso a casa",
    isPainful: false,
    benefits: [
      "Mejora directa del paso de alimento o heces",
      "Procedimiento ambulatorio sin incisiones",
      "Puede repetirse de forma segura si es necesario",
    ],
    postOpRecommendations: [
      "Dieta líquida a blanda las primeras 24 horas",
      "Reportar dolor torácico intenso o dificultad para respirar de inmediato",
      "Seguimiento según la respuesta al procedimiento",
    ],
    faqs: [
      {
        question: "¿Cuántas sesiones de dilatación se necesitan?",
        answer:
          "Varía según la causa y la severidad de la estenosis; algunos pacientes mejoran con una sola sesión y otros requieren dilataciones periódicas de mantenimiento.",
      },
      {
        question: "¿La dilatación endoscópica tiene riesgos?",
        answer:
          "Es un procedimiento seguro en general; el riesgo poco frecuente más relevante es la perforación, por lo que se realiza de forma gradual y controlada bajo visión endoscópica directa.",
      },
    ],
    relatedConditions: ["d-estenosis-esofagica-colonica", "d-acalasia"],
    lastReviewed: "2026-12-15",
    image: "/images/services/dilatacion-endoscopica.jpeg",
    seo: {
      title: "Dilatación Endoscópica de Estenosis",
      description: "Dilatación endoscópica para estenosis esofágica, colónica y acalasia, con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["dilatación endoscópica", "estenosis esofágica tratamiento", "acalasia tratamiento"],
    },
  },
  {
    id: "sv-polipectomia-endoscopica",
    slug: "polipectomia-endoscopica",
    name: "Polipectomía Endoscópica",
    description:
      "Resección de pólipos gástricos o colónicos durante la endoscopia o colonoscopia, sin necesidad de cirugía abierta, con envío del tejido a estudio de patología.",
    longDescription:
      "La polipectomía endoscópica utiliza un asa de alambre o pinzas especializadas, introducidas a través del endoscopio, para retirar pólipos del estómago o el colon en el mismo procedimiento diagnóstico. El tejido se envía siempre a estudio de patología para determinar su tipo exacto y definir el intervalo de vigilancia posterior.",
    type: "ambulatorio",
    anesthesiaType: "Sedación",
    duration: "Parte de la endoscopia o colonoscopia (añade 5-15 minutos)",
    recoveryTime: "El mismo día, con acompañante para el regreso a casa",
    isPainful: false,
    benefits: [
      "Elimina el pólipo sin necesidad de cirugía",
      "Se realiza en el mismo procedimiento diagnóstico",
      "Previene la progresión a cáncer en pólipos de riesgo",
    ],
    postOpRecommendations: [
      "Evitar esfuerzo físico intenso el día del procedimiento",
      "Reportar sangrado significativo o dolor abdominal intenso posterior",
      "Acudir a la cita de seguimiento para el resultado de patología",
    ],
    faqs: [
      {
        question: "¿Se retiran todos los pólipos en la misma sesión?",
        answer:
          "Generalmente sí, cuando el número y tamaño lo permiten; pólipos muy grandes o múltiples pueden requerir una segunda sesión o referencia a un procedimiento más especializado.",
      },
      {
        question: "¿Hay riesgo de sangrado después de una polipectomía?",
        answer:
          "Existe un riesgo bajo de sangrado tardío, por lo que se dan indicaciones específicas para reconocerlo y se recomienda evitar esfuerzo físico intenso los días posteriores.",
      },
    ],
    relatedConditions: ["d-polipos-gastricos-colonicos"],
    lastReviewed: "2026-12-15",
    image: "/images/services/polipectomia-endoscopica.jpeg",
    seo: {
      title: "Polipectomía Endoscópica",
      description: "Resección endoscópica de pólipos gástricos y colónicos, con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["polipectomía endoscópica", "resección de pólipos", "prevención de cáncer colorrectal"],
    },
  },
  {
    id: "sv-tratamiento-endoscopico-varices",
    slug: "tratamiento-endoscopico-varices",
    name: "Tratamiento Endoscópico de Várices",
    description:
      "Ligadura con bandas o escleroterapia de várices esofágicas y gástricas, para reducir el riesgo de ruptura y sangrado masivo.",
    longDescription:
      "El tratamiento endoscópico de várices utiliza bandas elásticas (ligadura) o inyección de un agente esclerosante para interrumpir el flujo sanguíneo de las várices esofágicas o gástricas, reduciendo su tamaño y el riesgo de ruptura. Se realiza tanto de forma programada (vigilancia en pacientes con enfermedad hepática crónica) como urgente (en caso de sangrado activo).",
    type: "hospitalario",
    anesthesiaType: "Sedación",
    duration: "20 a 40 minutos",
    recoveryTime: "Observación hospitalaria breve según el contexto clínico",
    isPainful: false,
    benefits: [
      "Reduce significativamente el riesgo de ruptura y sangrado",
      "Puede realizarse de forma urgente en sangrado activo",
      "Procedimiento repetible de forma segura en programa de vigilancia",
    ],
    postOpRecommendations: [
      "Observación clínica según el contexto (programado vs. urgente)",
      "Dieta blanda los primeros días",
      "Seguimiento endoscópico programado",
    ],
    faqs: [
      {
        question: "¿Cuántas sesiones se necesitan para eliminar las várices?",
        answer:
          "Generalmente se requieren varias sesiones espaciadas de ligadura hasta erradicar las várices, seguidas de vigilancia endoscópica periódica para detectar su posible reaparición.",
      },
      {
        question: "¿Este tratamiento resuelve la causa de fondo?",
        answer:
          "No, trata las várices directamente, pero el manejo de la enfermedad hepática que las origina requiere seguimiento médico adicional en paralelo.",
      },
    ],
    relatedConditions: ["d-varices-esofagicas-gastricas"],
    lastReviewed: "2026-12-15",
    image: "/images/services/tratamiento-endoscopico-varices.jpeg",
    seo: {
      title: "Tratamiento Endoscópico de Várices",
      description: "Ligadura y escleroterapia de várices esofágicas y gástricas, con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["tratamiento de várices esofágicas", "ligadura de várices", "escleroterapia"],
    },
  },
  {
    id: "sv-hemostasia-endoscopica",
    slug: "hemostasia-endoscopica",
    name: "Hemostasia Endoscópica (Control de Sangrado Digestivo)",
    description:
      "Procedimiento endoscópico urgente que localiza y controla directamente el origen de un sangrado digestivo activo, evitando en muchos casos una cirugía de urgencia.",
    longDescription:
      "La hemostasia endoscópica utiliza clips, inyección de sustancias o técnicas térmicas aplicadas directamente sobre el punto de sangrado identificado durante una endoscopia o colonoscopia de urgencia. Es el tratamiento de primera línea para el sangrado digestivo activo de úlceras, várices u otras lesiones, y su objetivo es controlar el sangrado sin necesidad de cirugía abierta.",
    type: "hospitalario",
    anesthesiaType: "Sedación",
    duration: "20 a 60 minutos",
    recoveryTime: "Observación hospitalaria según la gravedad del sangrado",
    isPainful: false,
    benefits: [
      "Controla el sangrado activo de forma directa",
      "Evita en muchos casos una cirugía de urgencia",
      "Permite identificar la causa exacta del sangrado en el mismo procedimiento",
    ],
    postOpRecommendations: [
      "Observación hospitalaria estrecha en las horas siguientes",
      "Reinicio gradual de la dieta según indicación",
      "Vigilancia de signos de sangrado recurrente",
    ],
    faqs: [
      {
        question: "¿La hemostasia endoscópica siempre controla el sangrado?",
        answer:
          "Controla la gran mayoría de los sangrados digestivos, aunque en casos de sangrado muy severo o recurrente puede requerirse un segundo procedimiento o, en última instancia, cirugía.",
      },
      {
        question: "¿Qué tan rápido se realiza este procedimiento ante un sangrado activo?",
        answer:
          "Se realiza de forma urgente, idealmente dentro de las primeras 24 horas tras la identificación del sangrado activo, para controlar la pérdida de sangre lo antes posible.",
      },
    ],
    relatedConditions: ["d-sangrado-gastrointestinal", "d-ulceras-gastricas-duodenales"],
    lastReviewed: "2026-12-15",
    image: "/images/services/hemostasia-endoscopica.jpeg",
    seo: {
      title: "Hemostasia Endoscópica: Control de Sangrado Digestivo",
      description: "Hemostasia endoscópica de urgencia para sangrado digestivo activo, con el Dr. Iván Govea en Celaya y Ciudad de México.",
      keywords: ["hemostasia endoscópica", "control de sangrado digestivo", "endoscopia de urgencia"],
    },
  },
  {
    id: "sv-cirugia-laparoscopica-colon",
    slug: "cirugia-laparoscopica-colon",
    name: "Cirugía Laparoscópica Avanzada de Colon",
    description:
      "Resección quirúrgica, por laparoscopia, del segmento de colon afectado por enfermedad diverticular complicada o enfermedad inflamatoria intestinal que no responde a tratamiento médico.",
    longDescription:
      "La cirugía laparoscópica de colon retira el segmento intestinal dañado a través de varias incisiones pequeñas guiadas por cámara, reconectando los extremos sanos del intestino. Se indica en diverticulitis recurrente o complicada y en enfermedad inflamatoria intestinal que no responde al manejo médico, ofreciendo una recuperación considerablemente más rápida que la cirugía abierta tradicional.",
    type: "hospitalario",
    anesthesiaType: "General",
    duration: "2 a 4 horas, según la extensión del segmento afectado",
    recoveryTime: "3 a 6 semanas para actividades cotidianas completas",
    isPainful: true,
    benefits: [
      "Incisiones pequeñas con recuperación más rápida que la cirugía abierta",
      "Resuelve de forma definitiva el segmento intestinal afectado",
      "Menor dolor postoperatorio y menor estancia hospitalaria",
    ],
    postOpRecommendations: [
      "Caminar de forma progresiva desde el primer día según indicación",
      "Dieta progresiva según tolerancia, iniciando con líquidos",
      "Evitar cargar peso durante las primeras semanas",
    ],
    faqs: [
      {
        question: "¿Se necesita una colostomía después de esta cirugía?",
        answer:
          "En la mayoría de los casos programados no es necesaria; se reserva principalmente para cirugías de urgencia por complicaciones graves, y suele ser temporal cuando se requiere.",
      },
      {
        question: "¿Cuándo se indica cirugía en lugar de manejo médico?",
        answer:
          "Cuando hay episodios recurrentes de diverticulitis, complicaciones como perforación o absceso, o enfermedad inflamatoria intestinal que no responde al tratamiento médico disponible.",
      },
    ],
    relatedConditions: ["d-enfermedad-inflamatoria-intestinal", "d-enfermedad-diverticular"],
    lastReviewed: "2026-12-15",
    image: "/images/services/cirugia-laparoscopica-colon.jpeg",
    seo: {
      title: "Cirugía Laparoscópica Avanzada de Colon",
      description: "Cirugía laparoscópica de colon para diverticulitis complicada y enfermedad inflamatoria intestinal, con el Dr. Iván Govea.",
      keywords: ["cirugía laparoscópica de colon", "cirugía de diverticulitis", "resección de colon"],
    },
  },
  {
    id: "sv-hemorroidectomia",
    slug: "hemorroidectomia",
    name: "Hemorroidectomía",
    description:
      "Extracción quirúrgica de hemorroides en grados avanzados, cuando el manejo conservador ya no es suficiente para controlar el dolor, el sangrado o el prolapso.",
    longDescription:
      "La hemorroidectomía retira el tejido hemorroidal afectado cuando la enfermedad hemorroidal está en un grado avanzado, es muy sintomática o ha fallado el tratamiento conservador. Es un procedimiento resolutivo y definitivo para los casos que no responden a medidas médicas, con una recuperación que mejora progresivamente durante las primeras semanas.",
    type: "ambulatorio",
    anesthesiaType: "Regional o general según el caso",
    duration: "30 a 60 minutos",
    recoveryTime: "1 a 2 semanas para actividades cotidianas, con molestia local durante la primera semana",
    isPainful: true,
    benefits: [
      "Resuelve de forma definitiva las hemorroides avanzadas",
      "Elimina el sangrado y el prolapso asociados",
      "Procedimiento ambulatorio en la mayoría de los casos",
    ],
    postOpRecommendations: [
      "Baños de asiento con agua tibia varias veces al día",
      "Dieta rica en fibra e hidratación abundante para evacuaciones blandas",
      "Manejo del dolor según indicación médica",
    ],
    faqs: [
      {
        question: "¿La hemorroidectomía es dolorosa?",
        answer:
          "El postoperatorio incluye molestia local, especialmente la primera semana, que se controla con manejo del dolor indicado y mejora progresivamente con los cuidados recomendados.",
      },
      {
        question: "¿Las hemorroides pueden volver a aparecer después de la cirugía?",
        answer:
          "El riesgo de recurrencia es bajo tras una hemorroidectomía completa, aunque mantener buenos hábitos intestinales (fibra, hidratación, evitar esfuerzo excesivo) ayuda a prevenir nuevos episodios.",
      },
    ],
    relatedConditions: ["d-enfermedad-hemorroidal"],
    lastReviewed: "2026-12-15",
    image: "/images/services/hemorroidectomia.jpeg",
    seo: {
      title: "Hemorroidectomía",
      description: "Cirugía de hemorroides (hemorroidectomía) para enfermedad hemorroidal avanzada, con el Dr. Iván Govea en Celaya y CDMX.",
      keywords: ["hemorroidectomía", "cirugía de hemorroides", "enfermedad hemorroidal tratamiento"],
    },
  },
  {
    id: "sv-balon-intragastrico",
    slug: "balon-intragastrico",
    name: "Colocación de Balón Intragástrico",
    category: "endoscopia-bariatrica",
    description:
      "Procedimiento de endoscopia bariátrica sin cirugía que coloca un balón temporal en el estómago para favorecer la saciedad temprana y apoyar la pérdida de peso bajo seguimiento médico.",
    longDescription:
      "La colocación de balón intragástrico es un procedimiento de endoscopia bariátrica mínimamente invasivo, sin incisiones ni cirugía, diseñado para apoyar la pérdida de peso en pacientes candidatos. Bajo sedación y guía endoscópica, se introduce por vía oral un balón suave de grado médico que se llena una vez posicionado dentro del estómago, ocupando parte de su volumen para generar sensación de saciedad más rápida con porciones menores. Se acompaña de un plan integral de alimentación, actividad física y seguimiento estrecho hasta su retiro endoscópico programado.",
    type: "ambulatorio",
    anesthesiaType: "Sedación",
    duration: "20 a 30 minutos",
    recoveryTime: "El mismo día, con adaptación gradual de la dieta durante los primeros días",
    isPainful: false,
    benefits: [
      "Procedimiento endoscópico sin cirugía, sin incisiones ni cicatrices",
      "Favorece la sensación de saciedad temprana y el control de porciones",
      "Totalmente reversible y temporal, con retiro endoscópico programado",
      "Procedimiento ambulatorio de corta duración bajo sedación",
    ],
    postOpRecommendations: [
      "Seguir de forma estricta la progresión de dieta líquida, blanda y sólida indicada en consulta",
      "Mantener hidratación constante en sorbos pequeños durante los primeros días",
      "Acudir a las consultas de seguimiento médico y nutricional para sostener la pérdida de peso",
      "Programar el retiro endoscópico del balón dentro del plazo establecido por el especialista",
    ],
    faqs: [
      {
        question: "¿Quién es candidato a la colocación de balón intragástrico?",
        answer:
          "Personas con sobrepeso u obesidad que buscan una alternativa endoscópica sin cirugía y no han logrado resultados sostenidos solo con dieta y ejercicio. Siempre se requiere una valoración médica integral previa para confirmar que el estómago es apto y descartar contraindicaciones.",
      },
      {
        question: "¿Requiere hospitalización o cirugía?",
        answer:
          "No. Tanto la colocación como el retiro se realizan por vía endoscópica a través de la boca, bajo sedación y de forma ambulatoria, por lo que el paciente regresa a casa el mismo día.",
      },
      {
        question: "¿Qué molestias son esperables en los primeros días?",
        answer:
          "Durante los primeros días de adaptación pueden presentarse náusea, sensación de plenitud o cólico leve mientras el estómago se acostumbra al balón; se indican pautas claras de alimentación e hidratación y seguimiento cercano para sobrellevar esta etapa.",
      },
    ],
    lastReviewed: "2026-12-16",
    image: "/images/services/balon-intragastrico.jpeg",
    seo: {
      title: "Balón Intragástrico — Endoscopia Bariátrica",
      description:
        "Colocación de balón intragástrico para la pérdida de peso por endoscopia bariátrica sin cirugía, con el Dr. Iván Govea en Celaya y CDMX.",
      keywords: [
        "balón intragástrico",
        "endoscopia bariátrica",
        "pérdida de peso sin cirugía",
        "balón gástrico Celaya",
        "balón intragástrico CDMX",
      ],
    },
  },
];
