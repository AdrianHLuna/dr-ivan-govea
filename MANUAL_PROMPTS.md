# Manual de Prompts de Imágenes e Ilustraciones Médicas (AISO v3)
## Dr. Iván Govea Hernández — Cirugía General y Endoscopia Gastrointestinal
**Ciudades:** Celaya, Guanajuato y Ciudad de México
**Especialidad:** Cirugía General con Alta Especialidad en Endoscopia Gastrointestinal

**Nota de discreción clínica:** este catálogo cubre patología digestiva (tubo digestivo, vía biliar, pared abdominal, región anorrectal). Para temas visualmente sensibles — sangrado digestivo (melena), dolor anal/rectal, enfermedad hemorroidal, cirugías abdominales — los prompts son **clínicos y editoriales, nunca gráficos**: diagramas anatómicos esquemáticos de corte/sección (sin sangre visible más allá de un tono rojo tenue cuando es clínicamente necesario, p. ej. inflamación), fotografía clínica discreta de quirófano/consultorio sin pacientes expuestos, o escenas cotidianas que sugieren el síntoma por reacción corporal (una mano sobre el abdomen, una expresión de malestar) en vez de representarlo literalmente. Cero desnudez, cero gore, cero instrumentos invasivos en primer plano.

Cada prompt indica entre paréntesis la ruta de archivo exacta a la que corresponde en el sitio (`public/images/...jpeg`), tomada directamente de los IDs de `src/data`.

---

## 🤖 PROMPT INICIAL DE CONTEXTO MASTER PARA GEMINI / CHATGPT / MIDJOURNEY

```text
Rol: Experto en generación de imágenes e ilustraciones médicas fotorrealistas de nivel premium para marketing de salud y sitios web de Cirugía General y Endoscopia Gastrointestinal de alta gama.
Tono: Clínico, preciso y de autoridad quirúrgica — editorial y sobrio, nunca frío-genérico ni gráfico.
Estilo: Renders 3D anatómicos de corte/sección (tubo digestivo, vía biliar, pared abdominal, colon, recto) para enfermedades; fotografía clínica discreta de quirófano/sala de endoscopia de alta gama para servicios y procedimientos; fotografía editorial de escenas cotidianas que sugieren el síntoma por reacción corporal, nunca por representación literal, para síntomas.
Identidad visual OBLIGATORIA (paleta real de marca del doctor — usar SOLO estos tonos, nunca el acento de alarma rojo-ladrillo que es exclusivo de la interfaz de urgencias del sitio): azul acero (#4B708E) y azul marino profundo (#1F3952) como acentos y líneas estructurales principales, blanco hueso cálido (#FAF9F6) como fondo dominante, gris cálido neutro (#6B6459) para detalle secundario.
Restricciones: Cero desnudez, cero exposición explícita de pacientes, cero sangre abundante ni gore — usar diagramas anatómicos esquemáticos, bata/guantes quirúrgicos o encuadres discretos en su lugar. Prohibidos hologramas, neones, HUDs interactivos o elementos de ciencia ficción. Cero palabras, texto, marcas de agua, firmas o números.
Formato: JPEG horizontal de aspecto 16:9 (--ar 16:9 --v 6.0).

Instrucciones generales de color y estilo:
- Lighting: Clean clinical studio lighting, soft and precise, never dark/moody.
- Color Palette: Steel Blue (#4B708E), Deep Navy (#1F3952), Warm Bone White (#FAF9F6), Warm Neutral Grey (#6B6459), natural skin tones.
- Composition: Centered, calm, editorial framing with generous negative space — precise and reassuring, never cluttered or sensationalist.
- Suffixes: realistic medical CGI or high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:9 --v 6.0
- Negative Prompt: hologram, sci-fi, futuristic, neon, glowing digital UI, hud, blueprints, user interface, text, words, letters, watermark, signature, nudity, explicit content, excessive blood, gore, dark/cold background.

Estas son instrucciones, no hagas imágenes todavía.
```

---

## 🩺 SECCIÓN 1: PROMPTS PARA ENFERMEDADES (20)

### 1. Sangrado Gastrointestinal Alto y Bajo (`public/images/diseases/sangrado-gastrointestinal.jpeg`)
```text
3D anatomical cross-section illustration of the upper and lower digestive tract outlined schematically, with a single subtle highlighted zone indicating bleeding origin, clean educational textbook style, non-graphic.
Lighting: Clean clinical studio lighting. Color Palette: Steel Blue (#4B708E) tissue outline, Deep Navy (#1F3952) accent, Warm Bone White (#FAF9F6) background. Composition: Centered full-tract diagram, generous negative space. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: excessive blood, gore, text, watermark.
```

### 2. Várices Esofágicas y Gástricas (`public/images/diseases/varices-esofagicas-gastricas.jpeg`)
```text
3D anatomical cross-section illustration of the esophagus and stomach wall showing dilated submucosal vessels, clean educational style conveying venous engorgement without graphic detail.
Lighting: Soft studio lighting. Color Palette: Steel Blue (#4B708E) vessel tone, Deep Navy (#1F3952) outline, Warm Bone White (#FAF9F6) background. Composition: Centered macro cross-section. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: blood, gore, text.
```

### 3. Estenosis Esofágica y Colónica (`public/images/diseases/estenosis-esofagica-colonica.jpeg`)
```text
3D anatomical schematic illustration of a tubular digestive segment narrowing gradually toward a constricted point, clean educational diagram style, non-graphic.
Lighting: Soft studio lighting. Color Palette: Steel Blue (#4B708E), Deep Navy (#1F3952) outline, Warm Bone White (#FAF9F6). Composition: Centered longitudinal cross-section. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text, watermark.
```

### 4. Infección por H. Pylori (`public/images/diseases/helicobacter-pylori.jpeg`)
```text
3D microscopic-style illustration of stylized spiral bacteria rendered abstractly over a soft stomach lining cross-section diagram, clean editorial medical infographic tone.
Lighting: Soft studio light. Color Palette: Steel Blue (#4B708E) bacteria accent, Deep Navy (#1F3952) lining outline, Warm Bone White (#FAF9F6). Composition: Centered, balanced negative space. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark, gore.
```

### 5. Coledocolitiasis (CPRE) (`public/images/diseases/coledocolitiasis.jpeg`)
```text
3D anatomical schematic illustration of the bile duct and gallbladder with a small smooth stone lodged in the common duct, clean educational textbook style, non-threatening tone.
Lighting: Soft studio lighting. Color Palette: Deep Navy (#1F3952) duct outline, Steel Blue (#4B708E) stone highlight, Warm Bone White (#FAF9F6). Composition: Centered macro diagram. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 6. Pólipos Gástricos y Colónicos (`public/images/diseases/polipos-gastricos-colonicos.jpeg`)
```text
3D anatomical cross-section illustration of a stomach or colon lining with a small smooth polyp protrusion, clean educational medical textbook style.
Lighting: Soft studio lighting. Color Palette: Steel Blue (#4B708E), Deep Navy (#1F3952) outline, Warm Bone White (#FAF9F6). Composition: Centered macro cross-section. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 7. Hernia Hiatal (`public/images/diseases/hernia-hiatal.jpeg`)
```text
3D anatomical schematic illustration of the diaphragm and upper stomach showing a portion of stomach tissue protruding gently through the diaphragmatic opening, clean educational diagram style.
Lighting: Soft studio lighting. Color Palette: Deep Navy (#1F3952) diaphragm outline, Steel Blue (#4B708E) stomach tissue, Warm Bone White (#FAF9F6). Composition: Centered cross-section. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 8. Esofagitis y Gastritis (`public/images/diseases/esofagitis-gastritis.jpeg`)
```text
3D anatomical cross-section illustration of the esophagus-stomach junction lining with subtle reddened inflammation highlighted, clean educational textbook style.
Lighting: Soft studio lighting. Color Palette: Steel Blue (#4B708E) tissue tone, soft warm red inflammation highlight, Warm Bone White (#FAF9F6) background. Composition: Centered macro cross-section. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: excessive blood, gore, text.
```

### 9. Úlceras Gástricas y Duodenales (`public/images/diseases/ulceras-gastricas-duodenales.jpeg`)
```text
3D anatomical cross-section illustration of the stomach-duodenum lining with a small, well-defined shallow erosion highlighted, clean educational diagram style, non-graphic.
Lighting: Soft studio lighting. Color Palette: Steel Blue (#4B708E), Deep Navy (#1F3952) outline, Warm Bone White (#FAF9F6). Composition: Centered macro cross-section. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: blood, gore, text.
```

### 10. Litiasis Vesicular (`public/images/diseases/litiasis-vesicular.jpeg`)
```text
3D anatomical cross-section illustration of the gallbladder containing several smooth, rounded gallstones, clean educational medical textbook style.
Lighting: Soft studio lighting. Color Palette: Deep Navy (#1F3952) organ outline, Steel Blue (#4B708E) stone highlight, Warm Bone White (#FAF9F6). Composition: Centered macro cross-section. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 11. Hernias de Pared Abdominal (`public/images/diseases/hernias-pared-abdominal.jpeg`)
```text
3D anatomical schematic illustration of the abdominal wall layers showing a gentle, well-contained bulge through the muscle layer, clean educational diagram style, non-alarming tone.
Lighting: Soft studio lighting. Color Palette: Steel Blue (#4B708E), Deep Navy (#1F3952) outline, Warm Bone White (#FAF9F6). Composition: Centered layered cross-section. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 12. Apendicitis Aguda (`public/images/diseases/apendicitis-aguda.jpeg`)
```text
3D anatomical schematic illustration of the cecum and appendix with the appendix subtly highlighted and swollen, clean educational diagram style, non-graphic urgency tone.
Lighting: Soft studio lighting. Color Palette: Deep Navy (#1F3952) outline, Steel Blue (#4B708E) highlight, Warm Bone White (#FAF9F6). Composition: Centered anatomical diagram. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 13. Enfermedad Inflamatoria Intestinal (`public/images/diseases/enfermedad-inflamatoria-intestinal.jpeg`)
```text
3D anatomical cross-section illustration of a segment of small or large intestine with patchy, subtle inflammation highlighted along the lining, clean educational textbook style.
Lighting: Soft studio lighting. Color Palette: Steel Blue (#4B708E) tissue tone, soft warm highlight for inflamed segments, Warm Bone White (#FAF9F6). Composition: Centered macro cross-section. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 14. Colitis (`public/images/diseases/colitis.jpeg`)
```text
3D anatomical cross-section illustration of the colon lining with diffuse, even inflammation subtly highlighted, clean educational diagram style, non-graphic.
Lighting: Soft studio lighting. Color Palette: Steel Blue (#4B708E), Deep Navy (#1F3952) outline, Warm Bone White (#FAF9F6). Composition: Centered macro cross-section. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 15. Síndrome de Intestino Irritable (`public/images/diseases/sindrome-intestino-irritable.jpeg`)
```text
Warm editorial lifestyle photo of a person sitting calmly with a hand resting gently on their abdomen, soft natural light, composed and reassuring expression, no clinical setting.
Lighting: Soft natural window light. Color Palette: Steel Blue (#4B708E) clothing accent, Warm Bone White (#FAF9F6) background. Composition: Centered, calm home setting. Suffixes: high-fidelity lifestyle photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 16. Acalasia (`public/images/diseases/acalasia.jpeg`)
```text
3D anatomical cross-section illustration of the esophagus showing a tight, non-relaxing lower sphincter with mild upstream dilation, clean educational diagram style.
Lighting: Soft studio lighting. Color Palette: Deep Navy (#1F3952) outline, Steel Blue (#4B708E) accent, Warm Bone White (#FAF9F6). Composition: Centered longitudinal cross-section. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 17. Enfermedad Diverticular (`public/images/diseases/enfermedad-diverticular.jpeg`)
```text
3D anatomical cross-section illustration of a colon segment with a few small, smooth pouch-like outpouchings along the wall, clean educational textbook style.
Lighting: Soft studio lighting. Color Palette: Steel Blue (#4B708E), Deep Navy (#1F3952) outline, Warm Bone White (#FAF9F6). Composition: Centered macro cross-section. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 18. Enfermedad Hemorroidal (`public/images/diseases/enfermedad-hemorroidal.jpeg`)
```text
Clean 3D schematic illustration of the lower rectal vascular cushions shown as a simple abstract anatomical diagram, flat educational infographic tone, fully non-graphic and discreet, no external body depiction.
Lighting: Soft studio light. Color Palette: Steel Blue (#4B708E), Deep Navy (#1F3952) outline, Warm Bone White (#FAF9F6). Composition: Centered abstract diagram, generous negative space. Suffixes: clean flat illustration, realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, explicit, gore, text.
```

### 19. Pancreatitis (`public/images/diseases/pancreatitis.jpeg`)
```text
3D anatomical cross-section illustration of the pancreas and surrounding digestive organs with the pancreas subtly highlighted showing diffuse inflammation, clean educational diagram style.
Lighting: Soft studio lighting. Color Palette: Steel Blue (#4B708E) organ tone, Deep Navy (#1F3952) outline, Warm Bone White (#FAF9F6). Composition: Centered anatomical diagram. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 20. Colangitis (`public/images/diseases/colangitis.jpeg`)
```text
3D anatomical cross-section illustration of the bile duct system with a segment subtly highlighted indicating infection/obstruction, clean educational diagram style conveying urgency without graphic detail.
Lighting: Soft studio lighting. Color Palette: Deep Navy (#1F3952) duct outline, Steel Blue (#4B708E) highlight, Warm Bone White (#FAF9F6). Composition: Centered anatomical diagram. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

---

## 💉 SECCIÓN 2: PROMPTS PARA SERVICIOS Y PROCEDIMIENTOS (15)

### 1. Valoración Médica Integral (`public/images/services/valoracion-medica-integral.jpeg`)
```text
Warm editorial photo of a surgeon's hands reviewing a patient chart and digestive-tract anatomical model on a clean consultation desk, calm professional tone, no patient face shown.
Lighting: Soft warm studio light. Color Palette: Steel Blue (#4B708E), Deep Navy (#1F3952), Warm Bone White (#FAF9F6). Composition: Centered close-up on hands and desk. Suffixes: high-fidelity clinical photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 2. Endoscopia Digestiva Alta (`public/images/services/endoscopia-digestiva-alta.jpeg`)
```text
Discreet clinical photo of a modern endoscopy suite with a clean procedure bed and monitor displaying a soft abstract waveform, no patient shown, calm and precise tone.
Lighting: Warm clinical light. Color Palette: Steel Blue (#4B708E), Warm Bone White (#FAF9F6). Composition: Centered room shot. Suffixes: high-fidelity clinical photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark, nudity.
```

### 3. Colonoscopia (`public/images/services/colonoscopia.jpeg`)
```text
Discreet clinical photo of an endoscopy suite prep room with a clean procedure bed and soft folded linens, calm reassuring tone, no patient shown.
Lighting: Warm clinical light. Color Palette: Deep Navy (#1F3952), Warm Bone White (#FAF9F6). Composition: Centered room shot. Suffixes: high-fidelity clinical photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 4. CPRE (Colangiopancreatografía Retrógrada Endoscópica) (`public/images/services/cpre.jpeg`)
```text
Discreet clinical photo of an advanced endoscopy procedure room with imaging equipment softly visible in the background, no patient shown, precise professional tone.
Lighting: Clean clinical light. Color Palette: Steel Blue (#4B708E), Deep Navy (#1F3952), Warm Bone White (#FAF9F6). Composition: Centered room shot. Suffixes: high-fidelity clinical photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 5. Colecistectomía Laparoscópica (`public/images/services/colecistectomia-laparoscopica.jpeg`)
```text
Discreet clinical photo of a clean modern operating room with laparoscopic equipment visible, soft overhead surgical lighting, no patient shown, precise professional tone.
Lighting: Clean surgical lighting. Color Palette: Deep Navy (#1F3952), Steel Blue (#4B708E), Warm Bone White (#FAF9F6). Composition: Centered room shot. Suffixes: high-fidelity clinical photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: blood, gore, text.
```

### 6. Apendicectomía Laparoscópica (`public/images/services/apendicectomia-laparoscopica.jpeg`)
```text
Discreet clinical photo of a surgical team's gloved hands arranging sterile laparoscopic instruments on a tray, calm precise tone, no patient shown.
Lighting: Clean surgical lighting. Color Palette: Steel Blue (#4B708E), Warm Bone White (#FAF9F6). Composition: Centered close-up on instruments. Suffixes: high-fidelity clinical photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: blood, gore, text.
```

### 7. Hernioplastía (Reparación de Hernias de Pared Abdominal) (`public/images/services/hernioplastia.jpeg`)
```text
Clean 3D product-style illustration of a surgical mesh patch rendered abstractly beside a stylized abdominal wall outline, medical infographic tone, non-graphic.
Lighting: Soft studio light. Color Palette: Steel Blue (#4B708E), Warm Bone White (#FAF9F6). Composition: Centered product diagram. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark, gore.
```

### 8. Funduplicatura (Cirugía Antirreflujo) (`public/images/services/funduplicatura.jpeg`)
```text
3D anatomical schematic illustration of the stomach fundus wrapped gently around the lower esophagus, clean educational surgical-planning diagram style, non-graphic.
Lighting: Soft studio lighting. Color Palette: Steel Blue (#4B708E), Deep Navy (#1F3952) outline, Warm Bone White (#FAF9F6). Composition: Centered anatomical diagram. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 9. Dilatación Endoscópica de Estenosis (`public/images/services/dilatacion-endoscopica.jpeg`)
```text
3D anatomical schematic illustration of a narrowed digestive segment being gently widened by a soft balloon-shaped device, clean educational surgical-planning style.
Lighting: Soft studio lighting. Color Palette: Steel Blue (#4B708E), Deep Navy (#1F3952) outline, Warm Bone White (#FAF9F6). Composition: Centered diagram. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 10. Polipectomía Endoscópica (`public/images/services/polipectomia-endoscopica.jpeg`)
```text
3D anatomical schematic illustration of a colon lining with a polyp outlined for removal by a thin snare instrument, clean educational surgical-planning diagram style, non-graphic.
Lighting: Soft studio lighting. Color Palette: Deep Navy (#1F3952), Steel Blue (#4B708E) accent, Warm Bone White (#FAF9F6). Composition: Centered diagram. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 11. Tratamiento Endoscópico de Várices (`public/images/services/tratamiento-endoscopico-varices.jpeg`)
```text
3D anatomical schematic illustration of esophageal varices being gently banded by small elastic rings, clean educational surgical-planning diagram style, non-graphic.
Lighting: Soft studio lighting. Color Palette: Steel Blue (#4B708E), Deep Navy (#1F3952) outline, Warm Bone White (#FAF9F6). Composition: Centered macro diagram. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: blood, gore, text.
```

### 12. Hemostasia Endoscópica (`public/images/services/hemostasia-endoscopica.jpeg`)
```text
3D anatomical schematic illustration of a stomach lining with a small vessel being sealed by a clip device, clean educational diagram style, non-graphic, no visible blood.
Lighting: Soft studio lighting. Color Palette: Steel Blue (#4B708E), Deep Navy (#1F3952) outline, Warm Bone White (#FAF9F6). Composition: Centered macro diagram. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: blood, gore, text.
```

### 13. Cirugía Laparoscópica de Colon (`public/images/services/cirugia-laparoscopica-colon.jpeg`)
```text
Discreet clinical photo of a clean modern operating room set up for laparoscopic colon surgery, monitors and instrument towers softly visible, no patient shown.
Lighting: Clean surgical lighting. Color Palette: Deep Navy (#1F3952), Steel Blue (#4B708E), Warm Bone White (#FAF9F6). Composition: Centered room shot. Suffixes: high-fidelity clinical photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: blood, gore, text.
```

### 14. Hemorroidectomía (`public/images/services/hemorroidectomia.jpeg`)
```text
Discreet clinical photo of a calm, softly lit minor-procedure recovery room with clean linens and a glass of water on a side table, reassuring professional tone, no patient or anatomy shown.
Lighting: Warm clinical light. Color Palette: Steel Blue (#4B708E), Warm Bone White (#FAF9F6). Composition: Centered room shot. Suffixes: high-fidelity clinical photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: blood, gore, nudity, text.
```

### 15. Colocación de Balón Intragástrico — Endoscopia Bariátrica (`public/images/services/balon-intragastrico.jpeg`)
```text
3D anatomical cross-section illustration of the stomach containing a smooth, rounded translucent steel-blue intragastric balloon resting gently inside the upper cavity, clean educational medical textbook diagram style, non-graphic.
Lighting: Soft clinical studio lighting. Color Palette: Steel Blue (#4B708E) balloon accent, Deep Navy (#1F3952) outline, Warm Bone White (#FAF9F6) background, Warm Neutral Grey (#6B6459) shading. Composition: Centered anatomical cross-section with generous negative space. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: blood, gore, text, watermark, hologram, neon.
```

---

## ⚠️ SECCIÓN 3: PROMPTS PARA SÍNTOMAS (14)

### 1. Dolor Abdominal (`public/images/symptoms/dolor-abdominal.jpeg`)
```text
Warm editorial lifestyle photo of a person gently pressing a hand against their upper abdomen while sitting, soft natural light, calm discreet composition.
Lighting: Soft natural light. Color Palette: Steel Blue (#4B708E) clothing accent, Warm Bone White (#FAF9F6). Composition: Centered, discreet upper-body framing. Suffixes: high-fidelity lifestyle photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, explicit, text.
```

### 2. Diarrea Crónica (`public/images/symptoms/diarrea-cronica.jpeg`)
```text
Warm editorial lifestyle photo of a glass of water and a light, simple meal on a clean kitchen table, symbolizing digestive care and hydration, discreet and abstract.
Lighting: Soft warm light. Color Palette: Steel Blue (#4B708E), Warm Bone White (#FAF9F6). Composition: Centered flat-lay. Suffixes: high-fidelity lifestyle photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 3. Reflujo Gastroesofágico (`public/images/symptoms/reflujo-gastroesofagico.jpeg`)
```text
Warm editorial lifestyle photo of a person sitting upright at a table after a meal, gently touching their chest with a composed expression, soft natural light.
Lighting: Soft natural light. Color Palette: Deep Navy (#1F3952), Warm Bone White (#FAF9F6). Composition: Centered, discreet upper-body framing. Suffixes: high-fidelity lifestyle photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text.
```

### 4. Disfagia (`public/images/symptoms/disfagia.jpeg`)
```text
Warm editorial lifestyle photo of a person pausing thoughtfully with a glass of water at the table, calm contemplative expression, soft natural light, no graphic content.
Lighting: Soft natural light. Color Palette: Steel Blue (#4B708E), Warm Bone White (#FAF9F6). Composition: Centered, discreet. Suffixes: high-fidelity lifestyle photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 5. Odinofagia (`public/images/symptoms/odinofagia.jpeg`)
```text
Warm editorial lifestyle photo of a person gently touching the front of their throat with a composed, discreet expression, soft natural light.
Lighting: Soft natural light. Color Palette: Steel Blue (#4B708E), Warm Bone White (#FAF9F6). Composition: Centered upper-body portrait. Suffixes: high-fidelity lifestyle photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, text.
```

### 6. Estreñimiento (`public/images/symptoms/estrenimiento.jpeg`)
```text
Warm editorial lifestyle photo of a simple bowl of high-fiber food (fruit, oats, whole grains) on a clean kitchen counter, symbolizing digestive care, discreet and abstract.
Lighting: Soft warm light. Color Palette: Steel Blue (#4B708E), Warm Bone White (#FAF9F6). Composition: Centered flat-lay. Suffixes: high-fidelity lifestyle photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 7. Distensión Abdominal (`public/images/symptoms/distension-abdominal.jpeg`)
```text
Warm editorial lifestyle photo of a person resting a hand gently over their lower abdomen while seated comfortably, soft natural light, calm discreet composition.
Lighting: Soft natural light. Color Palette: Deep Navy (#1F3952), Warm Bone White (#FAF9F6). Composition: Centered, discreet framing. Suffixes: high-fidelity lifestyle photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, explicit, text.
```

### 8. Exceso de Gases (`public/images/symptoms/exceso-gases.jpeg`)
```text
Warm editorial lifestyle photo of a person walking calmly outdoors after a meal, light stretch gesture, soft natural light, symbolizing gentle relief, discreet tone.
Lighting: Warm natural light. Color Palette: Steel Blue (#4B708E), Warm Bone White (#FAF9F6). Composition: Centered, outdoor setting. Suffixes: high-fidelity lifestyle photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 9. Náusea y Vómito Crónico (`public/images/symptoms/nausea-vomito-cronico.jpeg`)
```text
Warm editorial lifestyle photo of a person sitting quietly with a hand resting near their chest/upper abdomen, composed and discreet expression, soft natural light.
Lighting: Soft natural light. Color Palette: Steel Blue (#4B708E), Warm Bone White (#FAF9F6). Composition: Centered, discreet upper-body framing. Suffixes: high-fidelity lifestyle photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: explicit, text.
```

### 10. Dispepsia (`public/images/symptoms/dispepsia.jpeg`)
```text
Warm editorial lifestyle photo of a person pausing after a meal at a clean table, gentle composed expression, soft natural light, symbolizing mild digestive discomfort.
Lighting: Soft warm light. Color Palette: Steel Blue (#4B708E), Warm Bone White (#FAF9F6). Composition: Centered, discreet. Suffixes: high-fidelity lifestyle photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 11. Melena (`public/images/symptoms/melena.jpeg`)
```text
Discreet clinical photo of a calm consultation room with a clean exam table and soft warm lighting, suggesting an urgent but composed medical evaluation, no patient or bodily content shown.
Lighting: Warm clinical light. Color Palette: Deep Navy (#1F3952), Steel Blue (#4B708E), Warm Bone White (#FAF9F6). Composition: Centered room shot. Suffixes: high-fidelity clinical photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: blood, gore, nudity, explicit, text.
```

### 12. Pérdida de Peso (`public/images/symptoms/perdida-peso.jpeg`)
```text
Warm editorial lifestyle photo of a person standing thoughtfully by a sunlit window, calm reflective expression, soft natural light, discreet and dignified tone.
Lighting: Warm natural window light. Color Palette: Steel Blue (#4B708E), Warm Bone White (#FAF9F6). Composition: Centered portrait, soft background blur. Suffixes: high-fidelity lifestyle photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: text, watermark.
```

### 13. Ictericia (`public/images/symptoms/ictericia.jpeg`)
```text
3D anatomical schematic illustration of the liver and bile duct system rendered abstractly in soft focus, clean educational textbook style, non-graphic, no skin tone depiction.
Lighting: Soft studio lighting. Color Palette: Steel Blue (#4B708E), Deep Navy (#1F3952) outline, Warm Bone White (#FAF9F6). Composition: Centered anatomical diagram. Suffixes: realistic medical CGI, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: gore, text.
```

### 14. Dolor Anal y Rectal (`public/images/symptoms/dolor-anal-rectal.jpeg`)
```text
Warm editorial lifestyle photo of a person sitting calmly on a soft cushioned chair at home, composed and discreet posture, soft natural light, no anatomical or explicit content.
Lighting: Soft natural light. Color Palette: Steel Blue (#4B708E), Warm Bone White (#FAF9F6). Composition: Centered, fully discreet framing. Suffixes: high-fidelity lifestyle photography, 8k, soft editorial grade --ar 16:9 --v 6.0. Negative Prompt: nudity, explicit, gore, text.
```
