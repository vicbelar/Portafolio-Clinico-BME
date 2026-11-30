/* ==========================================================
   CONTENIDO DE LAS TECNOLOGÍAS (Etapa 2: Plan tecnológico)
   ----------------------------------------------------------
   Cada equipo tiene:
   - tipo, nombre (corto), titulo, icono
   - clase (COFEPRIS) y cantidad (NOM-025-SSA3-2013)      → 2.1
   - infra: infraestructura necesaria [etiqueta, texto]   → 2.1 / 2.5
   - funcionamiento, interaccion, principio                → 2.1 / 2.5
   - actual / futura: necesidades actuales y ante HVAC     → 2.3
   - seguridad [etiqueta, texto] y contingencia            → 2.5
   - normas: nacionales e internacionales                  → 2.2
   - manuales: ruta al PDF dentro de /manuales.
     Si se deja vacío ("") el botón dice "Disponible próximamente".
     Ejemplo: tecnico: "manuales/ventilador/manual-tecnico.pdf"
   ========================================================== */

const ICONOS = {
  pulmones: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v7"/><path d="M12 10c-1.5 0-3-1.2-4.5-.6C5.4 10.2 4 13 4 16c0 2.4 1.4 4 3 4 1.9 0 3-1.6 3-3.5V12"/><path d="M12 10c1.5 0 3-1.2 4.5-.6 2.1.8 3.5 3.6 3.5 6.6 0 2.4-1.4 4-3 4-1.9 0-3-1.6-3-3.5V12"/></svg>',
  corazon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/><path d="m12.5 8-2 4h3l-2 4"/></svg>',
  suero: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2h8v10a4 4 0 0 1-8 0z"/><path d="M8 7h8"/><path d="M12 16v6"/><path d="M10 22h4"/></svg>',
  jeringa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m18 2 4 4"/><path d="m17 7 3-3"/><path d="M19 9 8.7 19.3a1 1 0 0 1-1.4 0l-2.6-2.6a1 1 0 0 1 0-1.4L15 5"/><path d="m9 11 4 4"/><path d="m5 19-3 3"/><path d="m14 4 6 6"/></svg>',
  gota: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.7S6 9 6 14a6 6 0 0 0 12 0c0-5-6-11.3-6-11.3z"/><path d="M9.5 14.5A2.5 2.5 0 0 0 12 17"/></svg>',
  vacio: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.3 19a10 10 0 1 1 17.4 0"/><path d="m12 14 4-4"/><circle cx="12" cy="14" r="1.5"/></svg>',
  incubadora: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="10" width="18" height="9" rx="2"/><path d="M5 10a7 7 0 0 1 14 0"/><circle cx="12" cy="14.5" r="2"/><path d="M7 19v2M17 19v2"/></svg>',
  monitor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M5 10h3l2-3 3 6 2-3h4"/></svg>',
  signos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
  presion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m12 12 4-3"/><path d="M12 6v1M6 12h1M17 12h1"/></svg>',
  oximetro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 22V8a3 3 0 0 1 6 0v14"/><path d="M6 12h12v5H6z"/><path d="M9 14.5h1l1-1.5 1 3 1-1.5h1"/></svg>',
  termometro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4v10.5a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z"/><path d="M12 9v7"/></svg>',
  cama: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/><circle cx="9.5" cy="12" r="1.5"/></svg>',
  lampara: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>'
};

/* Grupos en el orden en que se muestran */
const TIPOS = ["Soporte vital", "Monitoreo", "Infraestructura"];

/* Descripción breve de cada norma (se muestra en la sección Normativa de cada equipo) */
const NORMAS = {
  "NOM-016-SSA3-2012": "Características mínimas de infraestructura y equipamiento de hospitales y consultorios de atención médica especializada.",
  "NOM-025-SSA3-2013": "Organización y funcionamiento de las unidades de cuidados intensivos.",
  "NOM-003-SSA3-2010": "Práctica de la hemodiálisis.",
  "NOM-253-SSA1-2012": "Disposición de sangre humana y sus componentes con fines terapéuticos.",
  "ISO 80601-2-12": "Seguridad básica y desempeño esencial de ventiladores de cuidados críticos.",
  "ISO 80601-2-87": "Seguridad básica y desempeño esencial de ventiladores de alta frecuencia.",
  "ISO 80601-2-84": "Seguridad básica y desempeño esencial de ventiladores para servicios médicos de emergencia.",
  "ISO 7396-1": "Sistemas de tuberías para gases medicinales comprimidos y vacío.",
  "IEC 60601-2-4": "Seguridad básica y desempeño esencial de desfibriladores cardíacos.",
  "IEC 60601-2-31": "Seguridad básica y desempeño esencial de marcapasos cardíacos externos con fuente de energía interna.",
  "IEC 60601-2-24": "Seguridad básica y desempeño esencial de bombas y controladores de infusión.",
  "IEC 60601-2-16": "Seguridad básica y desempeño esencial de equipos de hemodiálisis, hemodiafiltración y hemofiltración.",
  "ISO 23500": "Preparación y gestión de calidad de los fluidos para hemodiálisis y terapias relacionadas.",
  "ISO 10079-1": "Equipos de aspiración médica de accionamiento eléctrico.",
  "IEC 60601-2-19": "Seguridad básica y desempeño esencial de incubadoras infantiles.",
  "IEC 60601-2-20": "Seguridad básica y desempeño esencial de incubadoras infantiles de transporte.",
  "IEC 60601-2-27": "Seguridad básica y desempeño esencial de equipos de monitoreo electrocardiográfico.",
  "IEC 60601-2-34": "Seguridad básica y desempeño esencial de equipos de monitoreo invasivo de presión arterial.",
  "IEC 80601-2-49": "Seguridad básica y desempeño esencial de monitores multifunción de pacientes (reemplaza a la IEC 60601-2-49).",
  "IEC 60601-1-8": "Requisitos generales para los sistemas de alarma de equipos médicos eléctricos.",
  "IEC 80601-2-30": "Seguridad básica y desempeño esencial de esfigmomanómetros no invasivos automatizados.",
  "ISO 81060-2": "Investigación clínica de esfigmomanómetros no invasivos automatizados.",
  "ISO 80601-2-61": "Seguridad básica y desempeño esencial de oxímetros de pulso.",
  "ISO 80601-2-56": "Seguridad básica y desempeño esencial de termómetros clínicos de temperatura corporal.",
  "IEC 80601-2-52": "Seguridad básica y desempeño esencial de camas médicas para adultos.",
  "IEC 80601-2-89": "Seguridad básica y desempeño esencial de camas médicas para niños.",
  "IEC 60601-2-41": "Seguridad básica y desempeño esencial de luminarias quirúrgicas y de diagnóstico."
};

const SIN_MANUALES = () => ({ tecnico: "", capacitacion: "" });

/* Textos compartidos entre equipos del mismo grupo (así vienen en la tabla 2.3) */
const NEC_INFUSION = "Control y monitoreo de la precisión de la infusión ante cambios de viscosidad por el aumento de temperatura.";
const NEC_MONITOR_ACTUAL = "1 monitor modular por cama con ECG, SpO₂, EtCO₂, PNI, temperatura y presión invasiva.";
const NEC_TERMO_ACTUAL = "Sondas para medición continua de temperatura corporal central (rectal, esofágica o vesical) acopladas a los monitores de signos vitales.";
const NEC_TERMO_FUTURA = "Preferir termistores o termopares de contacto directo (esofágicos, vesicales o rectales) para un monitoreo central real, o termómetros infrarrojos con compensación de temperatura ambiente integrada.";

const EQUIPOS = {
  /* ---------------- SOPORTE VITAL ---------------- */
  ventilador: {
    tipo: "Soporte vital", icono: "pulmones",
    nombre: "Ventilador de UCI",
    titulo: "Ventilador de cuidados intensivos",
    clase: "III",
    cantidad: "UCI adultos y pediátrica: suficientes · UCI neonatal: 1 por módulo",
    infra: [
      ["Energía", "Contacto de pared 100-240 VCA, 50/60 Hz, 40-200 W. Batería interna de 0.5 a 4 h."],
      ["Gases", "Aire y O₂ en tomas de pared (50 psi), o turbina o compresor integrado."],
      ["Espacio", "Equipo compacto (6-20 kg) o unidad de carro (60-65 kg), con puertos de datos para red."]
    ],
    funcionamiento: "Dispositivo electromecánico de soporte vital que desplaza gas (aire y/u oxígeno) hacia y desde los pulmones del paciente, manteniendo el intercambio de gases mientras descansan sus músculos respiratorios.",
    interaccion: "Ventilación invasiva (tubo endotraqueal o traqueostomía) o no invasiva (mascarilla facial).",
    principio: "Suministra gas a presión positiva para expandir los pulmones hasta un límite de presión, volumen o tiempo. Después se abre la válvula de exhalación y el paciente exhala de forma pasiva, con una relación I:E habitual de 1:2 o 1:3. La resistencia de la válvula genera una presión positiva al final de la espiración (PEEP/CPAP) que mantiene inflados los alvéolos y mejora la oxigenación.",
    actual: "1 equipo por cama censable, con métodos invasivos y no invasivos, control por volumen y presión, PEEP y cálculo de compliancia. Batería de respaldo de al menos 1 hora.",
    futura: "Protección de las turbinas ante partículas y un módulo de control de densidad del aire y temperatura para prevenir la descalibración de los sensores de flujo.",
    seguridad: [
      ["Batería de respaldo", "Batería integrada obligatoria para mantener la ventilación durante cortes de energía o traslados."],
      ["Resistencia a fluidos", "Controles sellados herméticamente. Grado IPX1, Clase I."],
      ["Alarmas", "Falla de suministro eléctrico, batería baja y fallo del sistema, con rutinas automáticas de autodiagnóstico."]
    ],
    contingencia: "Filtros antimicrobianos de alta eficiencia en las ramas inspiratoria y espiratoria, trampas de agua para drenar la condensación por humedad, disipación térmica y desinfección de superficies para prevenir sobrecalentamiento e infecciones cruzadas.",
    normas: { nacional: ["NOM-025-SSA3-2013", "NOM-016-SSA3-2012"], internacional: ["ISO 80601-2-12", "ISO 7396-1"] },
    manuales: SIN_MANUALES()
  },

  "ventilador-alta-frecuencia": {
    tipo: "Soporte vital", icono: "pulmones",
    nombre: "Ventilador de alta frecuencia",
    titulo: "Ventilador de alta frecuencia",
    clase: "III",
    cantidad: "UCI pediátrica: suficientes · UCI neonatal: en cada ventilador",
    infra: [
      ["Energía", "Corriente de línea, sin batería interna; conectado a circuitos de emergencia."],
      ["Gases", "Alarma de falla de suministro de gas; flujo de 0 a 100 L/min."],
      ["Espacio", "2-65 kg."]
    ],
    funcionamiento: "Soporte ventilatorio especializado que mejora o estabiliza los gases en sangre arterial (pH, pCO₂, pO₂). Puede requerirse para mantener un campo inmóvil durante cirugías cerca de los pulmones o las vías respiratorias.",
    interaccion: "Ventilación invasiva (tubo endotraqueal o traqueostomía).",
    principio: "Entrega volúmenes corrientes pequeños a frecuencias muy altas, por lo que las presiones en la vía aérea son mucho menores que en la ventilación convencional y se protege al pulmón frágil. Existen tres tipos: oscilatorio, jet y percusivo; pueden usarse solos o junto con un ventilador convencional.",
    actual: "Se emplea ante una falla respiratoria aguda severa y refractaria, para reclutamiento alveolar sin barotrauma mediante oscilaciones de alta frecuencia.",
    futura: "Enfriamiento integrado para evitar el sobrecalentamiento causado por el aumento de la temperatura ambiente y por el propio oscilador.",
    seguridad: [
      ["Batería", "Batería de respaldo externa opcional; algunos equipos la incluyen."],
      ["Resistencia a fluidos", "Controles sellados herméticamente. Grado IP21."],
      ["Alarmas", "Falla eléctrica, batería baja, desconexiones y pérdida del suministro de gas, con autodiagnóstico."]
    ],
    contingencia: "Monitoreo continuo de la temperatura del gas administrado, trampas de condensación de alta capacidad y filtros microbiológicos de retención superior contra hongos y bacterias por exceso de humedad. Verificar el flujo de aire que disipa el calor del compresor.",
    normas: { nacional: ["NOM-025-SSA3-2013", "NOM-016-SSA3-2012"], internacional: ["ISO 80601-2-87", "ISO 7396-1"] },
    manuales: SIN_MANUALES()
  },

  "ventilador-transporte": {
    tipo: "Soporte vital", icono: "pulmones",
    nombre: "Ventilador de transporte",
    titulo: "Ventilador de transporte",
    clase: "III",
    cantidad: "UCI adultos, pediátrica y neonatal: 1 en cada una",
    infra: [
      ["Energía", "Batería interna de 3 a 10 h y red 100-240 VCA; existen modelos 100% neumáticos sin electricidad."],
      ["Gases", "Entrada de alta presión (50 psi, tanque o red) o bajo flujo (1-15 L/min); en traslado requiere cilindro de O₂."],
      ["Espacio", "2.4-5 kg; 32 × 19 × 11 cm."]
    ],
    funcionamiento: "Ventiladores pequeños y portátiles diseñados para el transporte intra o interhospitalario de pacientes ventilados, con modos básicos o avanzados para pacientes neonatales, pediátricos o adultos.",
    interaccion: "Ventilación invasiva (tubo endotraqueal o traqueostomía) o no invasiva (mascarilla facial).",
    principio: "Usa el mismo principio de presión positiva que el ventilador de UCI, con menos modos. Los modelos básicos equivalen a un resucitador manual automatizado con FiO₂ fija (40% o 100%); los avanzados regulan presión, volumen, flujo y FiO₂ (21-100%) con un mezclador de aire y oxígeno.",
    actual: "Al menos 1 equipo por UCI para traslados intrahospitalarios; ligero y con batería de más de 2 horas.",
    futura: "Aumentar a más de 3 equipos disponibles, por si se requieren traslados dentro del área.",
    seguridad: [
      ["Batería", "Batería de respaldo externa opcional."],
      ["Resistencia a fluidos", "Controles sellados herméticamente. Grado IPX1."],
      ["Alarmas", "Falla eléctrica, batería baja, desconexiones y pérdida del suministro de gas, con autodiagnóstico."]
    ],
    contingencia: "Filtros de barrera bacteriana desechables en el circuito e inspección frecuente de la trampa de humedad. Proteger el chasis contra la condensación y vigilar su ventilación interna para disipar el calor en ambientes no climatizados.",
    normas: { nacional: ["NOM-025-SSA3-2013", "NOM-016-SSA3-2012"], internacional: ["ISO 80601-2-84", "ISO 7396-1"] },
    manuales: SIN_MANUALES()
  },

  desfibrilador: {
    tipo: "Soporte vital", icono: "corazon",
    nombre: "Desfibrilador / marcapasos",
    titulo: "Desfibrilador externo manual / marcapasos externo",
    clase: "III",
    cantidad: "UCI adultos, pediátrica y neonatal: 1 en el carro rojo",
    infra: [
      ["Energía", "100-240 VCA; batería de 3 a 5 h."],
      ["Espacio", "5-7 kg; 33 × 29 × 16 cm. Se ubica en el carro rojo."]
    ],
    funcionamiento: "Suministra un impulso eléctrico de alto voltaje al corazón para restablecer el ritmo en fibrilación ventricular, taquicardia ventricular u otros ritmos desfibrilables. Su monitor de ECG verifica el ritmo y la eficacia, e incluye un marcapasos externo no invasivo.",
    interaccion: "No invasivo: electrodos de desfibrilación o palas sobre la piel del paciente.",
    principio: "Un capacitor descarga un choque de 2,000 a 4,000 V en menos de 20 ms a través del tórax. El choque despolariza el miocardio, corta la fibrilación y permite que el nodo sinusal retome el ritmo. El marcapasos externo envía pulsos periódicos cuando el corazón no genera o no conduce su propio estímulo.",
    actual: "1 equipo por cada carro de paro en UCI, con cardioversión, marcapasos transcutáneo y monitoreo de ECG continuo.",
    futura: "Responder a la sudoración y al aumento de humedad: vigilar el contacto de los parches y evitar su degradación por el aumento de temperatura.",
    seguridad: [
      ["Alimentación", "Baterías recargables internas (SLA, Ni-MH, Li-ion, Li-Mn o Ni-Cd) o línea de CA. Las Ni-Cd deben descargarse a fondo periódicamente."],
      ["Resistencia a fluidos", "Controles sellados herméticamente. Grado IPX1."],
      ["Autodiagnóstico", "Pruebas automáticas de circuito, software, conexión a CA, electrodos, baterías y capacidad de descarga."]
    ],
    contingencia: "Verificar el sellado contra la condensación, desinfectar los parches con bactericidas no corrosivos entre pacientes y mantener el chasis lejos de fuentes de calor continuo.",
    normas: { nacional: ["NOM-025-SSA3-2013", "NOM-016-SSA3-2012"], internacional: ["IEC 60601-2-4", "IEC 60601-2-31"] },
    manuales: SIN_MANUALES()
  },

  "bomba-gran-volumen": {
    tipo: "Soporte vital", icono: "suero",
    nombre: "Bomba de gran volumen",
    titulo: "Bomba de infusión de gran volumen",
    clase: "III",
    cantidad: "UCI adultos, pediátrica y neonatal: suficientes",
    infra: [
      ["Energía", "100-240 VCA; batería de 6 a 12 h."],
      ["Espacio", "1.4-5 kg."]
    ],
    funcionamiento: "Administra líquidos por vía intravenosa o epidural con mayor precisión que un equipo por gravedad ajustado manualmente.",
    interaccion: "Invasiva: vía intravenosa o epidural mediante catéter o aguja.",
    principio: "Un mecanismo peristáltico o de casete, impulsado por un motor paso a paso, empuja el líquido a una velocidad precisa y mantiene niveles constantes en plasma. Conserva la vía permeable con un flujo basal mínimo (KVO), coordina medicaciones secundarias (piggyback) y reduce errores de dosis con bibliotecas de fármacos (DERS).",
    actual: "De 3 a 5 por cama, con detección de burbujas de aire y precisión volumétrica menor al 5%.",
    futura: NEC_INFUSION,
    seguridad: [
      ["Batería", "Al menos 5 h de operación a 25 mL/h y recarga completa en menos de 8 h, independiente del interruptor principal."],
      ["Resistencia a fluidos", "A prueba de fluidos. Grado IPX4."],
      ["Falla eléctrica", "Cambio automático a batería, conservando los ajustes y el volumen infundido; alarmas de batería baja y autodiagnóstico."]
    ],
    contingencia: "Sanitizar las carcasas con desinfectantes de nivel intermedio a alto sin comprometer el sellado, y verificar los sensores de oclusión y de aire en ambientes con alta humedad.",
    normas: { nacional: ["NOM-025-SSA3-2013"], internacional: ["IEC 60601-2-24"] },
    manuales: SIN_MANUALES()
  },

  "bomba-jeringa": {
    tipo: "Soporte vital", icono: "jeringa",
    nombre: "Bomba de jeringa",
    titulo: "Bomba de infusión de jeringa",
    clase: "II o III",
    cantidad: "UCI neonatal: suficientes",
    infra: [
      ["Energía", "100-240 VCA; batería de 6 a 12 h."],
      ["Espacio", "2 kg."]
    ],
    funcionamiento: "Administra volúmenes pequeños (60 mL o menos) de fármacos potentes —antibióticos, anestésicos, antiarrítmicos— con flujo constante, habitualmente entre 0.5 y 10 mL/h.",
    interaccion: "Invasiva: vía intravenosa o epidural mediante catéter o aguja.",
    principio: "Un motor paso a paso gira un tornillo (husillo) que avanza el émbolo de la jeringa a una velocidad programada en mL/h. Sirve para dosis muy pequeñas y exactas, como vasoactivos o sedantes, o en neonatos.",
    actual: "De 2 a 4 por cama para fármacos vasoactivos, inotrópicos y sedantes a microflujos.",
    futura: NEC_INFUSION,
    seguridad: [
      ["Alimentación", "Recarga en 12 h encendida y 10 h apagada; conectar solo a red con tierra."],
      ["Resistencia a fluidos", "Grado IPX4, Clase I tipo CF. No usar ni guardar en lugares con humedad, polvo o salpicaduras."],
      ["Falla eléctrica", "Cambio automático a batería con alarma; alarmas de batería baja y autodiagnóstico."]
    ],
    contingencia: "Desinfectar el mecanismo de empuje y los sensores entre pacientes, y vigilar la tolerancia a temperaturas elevadas para asegurar la dosificación de vasoactivos y sedantes.",
    normas: { nacional: ["NOM-025-SSA3-2013"], internacional: ["IEC 60601-2-24"] },
    manuales: SIN_MANUALES()
  },

  hemodialisis: {
    tipo: "Soporte vital", icono: "gota",
    nombre: "Unidad de hemodiálisis",
    titulo: "Unidad de hemodiálisis",
    clase: "II o III",
    cantidad: "Sí, según la necesidad del área",
    infra: [
      ["Energía", "110-120 o 220-240 VCA, con respaldo de batería."],
      ["Plomería", "Agua tratada: filtración, suavizador, carbón activado, ósmosis inversa y desionización."],
      ["Espacio", "146-174 cm de alto; 0.34-0.41 m²; 60-130 kg."]
    ],
    funcionamiento: "Realiza diálisis extracorpórea para sustituir la función renal, eliminando desechos metabólicos, iones y sales orgánicas del torrente sanguíneo.",
    interaccion: "Invasiva: acceso intravenoso o arteriovenoso con catéter o aguja.",
    principio: "La sangre sale por un circuito extracorpóreo y pasa por un dializador con membrana semipermeable: los desechos pasan al dializado por difusión, el exceso de agua sale por ultrafiltración y la convección arrastra moléculas medianas. La sangre limpia regresa al paciente.",
    actual: "Terapias de reemplazo renal continuo ante falla renal aguda e inestabilidad hemodinámica, con agua tratada por ósmosis inversa, balance hídrico automatizado de alta precisión y detección de aire en sangre.",
    futura: "Disipación del calor para evitar alarmas por aumento de temperatura en la sangre.",
    seguridad: [
      ["Alimentación", "En unidades portátiles, baterías de larga duración que no generen calor excesivo."],
      ["Resistencia a fluidos", "Protectores de transductor como barrera contra líquidos. Grado IPX1."],
      ["Alarmas", "Falla eléctrica, batería baja, desconexiones y autodiagnóstico."]
    ],
    contingencia: "Controlar la temperatura del dializado para compensar la hipertermia del paciente, desinfectar el circuito química o térmicamente y mantener libres las rejillas de ventilación para evitar el sobrecalentamiento de la bomba.",
    normas: { nacional: ["NOM-003-SSA3-2010", "NOM-025-SSA3-2013", "NOM-253-SSA1-2012"], internacional: ["IEC 60601-2-16", "ISO 23500"] },
    manuales: SIN_MANUALES()
  },

  "aspirador-toracico": {
    tipo: "Soporte vital", icono: "vacio",
    nombre: "Aspirador torácico",
    titulo: "Aspirador torácico",
    clase: "II",
    cantidad: "Sí, según la necesidad del área",
    infra: [
      ["Energía", "110/220 VCA."],
      ["Gases", "Bomba integrada que genera su propio vacío."],
      ["Espacio", "1.3-24 kg; 84 × 46 × 43 cm."]
    ],
    funcionamiento: "Proporciona succión para evacuar líquidos o aire acumulados en el espacio pleural tras cirugía torácica, heridas penetrantes, barotrauma, ruptura traqueal o bronquial, o por enfermedad.",
    interaccion: "Invasiva: conectado a un tubo de tórax o catéter pleural.",
    principio: "Aplica presión negativa al espacio pleural con una bomba de alto volumen y bajo vacío; al sacar el aire o el líquido, el pulmón se vuelve a expandir. El sello de agua impide que el aire regrese al tórax.",
    actual: "Sistemas de bajo vacío continuo o intermitente con frascos de recolección graduados y sellados.",
    futura: "Filtros hidrofóbicos con indicador visual de saturación por humedad y trampas de condensación integradas en el circuito de recolección.",
    seguridad: [
      ["Batería", "Se recomienda una batería de respaldo de al menos 2 horas."],
      ["Resistencia a fluidos", "Grado IP2X, con protección contra desbordamiento y filtros hidrofóbicos/bacterianos."],
      ["Alarmas", "Falla eléctrica, batería baja y autodiagnóstico."]
    ],
    contingencia: "Filtros hidrofóbicos y microbiológicos en la línea de aspiración para retener humedad y evitar la propagación de patógenos; sanitizar los frascos recolectores y vigilar la temperatura del motor de vacío.",
    normas: { nacional: ["NOM-025-SSA3-2013", "NOM-016-SSA3-2012"], internacional: ["ISO 10079-1"] },
    manuales: SIN_MANUALES()
  },

  incubadora: {
    tipo: "Soporte vital", icono: "incubadora",
    nombre: "Incubadora infantil",
    titulo: "Incubadora infantil",
    clase: "II",
    cantidad: "UCI neonatal: 1 de traslado",
    infra: [
      ["Energía", "120 VCA."],
      ["Gases", "1 o 2 puertos; cilindros de O₂ en transporte."],
      ["Espacio", "133-157 × 100 × 100 cm; 80-110 kg."]
    ],
    funcionamiento: "Proporciona un entorno cerrado y controlado que calienta al recién nacido con aire caliente; idealmente, la temperatura cutánea y la central se mantienen con variaciones mínimas.",
    interaccion: "No invasiva: soporte ambiental para el paciente.",
    principio: "Mantiene un ambiente térmico neutro que reduce el consumo de oxígeno y el gasto metabólico del neonato. El aire caliente y humidificado circula en un compartimento cerrado, y un control proporcional ajusta el calentador según la diferencia entre la temperatura medida y la deseada.",
    actual: "Control de temperatura cutánea, temperatura ambiente y humedad, con aislamiento térmico y acústico.",
    futura: "Módulos de enfriamiento activo independientes de la ventilación y de la temperatura externa.",
    seguridad: [
      ["Batería", "Baterías internas recargables de al menos 2 h, con recarga en 16 h o menos."],
      ["Resistencia a fluidos", "Grado IPX1, Clase I tipo BF. No retirar los depósitos de humidificación mientras estén calientes."],
      ["Alarmas", "Termostato de respaldo y alarmas de ventilador, sensor y temperatura; apaga el calentador si la alarma no se restablece en 3 a 5 minutos."]
    ],
    contingencia: "Ajustar y calibrar constantemente el control de temperatura y humedad, y desinfectar o reemplazar los depósitos de agua e intercambiadores para eliminar colonias de hongos y bacterias.",
    normas: { nacional: ["NOM-025-SSA3-2013"], internacional: ["IEC 60601-2-19", "IEC 60601-2-20"] },
    manuales: SIN_MANUALES()
  },

  /* ---------------- MONITOREO ---------------- */
  monitor: {
    tipo: "Monitoreo", icono: "monitor",
    nombre: "Monitor fisiológico",
    titulo: "Sistema de monitoreo fisiológico (cuidados agudos)",
    clase: "II",
    cantidad: "UCI adultos y pediátrica: 1 o más para transporte · UCI neonatal: suficientes",
    infra: [
      ["Energía", "100-240 VCA más batería Li-ion (2-9 h); red cableada o inalámbrica y conexión a central de monitoreo."],
      ["Espacio", "Monitor de 25 × 28 × 13 cm, 4-12 kg; montaje en pared o brazo."]
    ],
    funcionamiento: "Muestra formas de onda y datos numéricos de parámetros como ECG, frecuencia respiratoria, presión arterial no invasiva e invasiva, temperatura, SpO₂, gasto cardíaco y ETCO₂, entre otros.",
    interaccion: "No invasivo (electrodos, manguito y sensores en piel o vía aérea) e invasivo (catéteres o sondas para presión arterial o intracraneal).",
    principio: "Sensores en el paciente convierten sus señales fisiológicas en señales eléctricas: los electrodos registran la actividad eléctrica del corazón, los transductores miden la presión invasiva y se miden también SpO₂ y temperatura. El equipo lanza alarmas si una variable sale del rango establecido.",
    actual: NEC_MONITOR_ACTUAL,
    futura: "Enfriamiento pasivo.",
    seguridad: [
      ["Alimentación", "Red eléctrica o baterías (especialmente en monitores de transporte)."],
      ["Resistencia a fluidos", "Grado IPX1."],
      ["Alarmas", "Falla eléctrica, batería baja, desconexión de derivaciones y parámetros fuera de los límites configurados."]
    ],
    contingencia: "Desinfectar módulos y cables con virucidas tras el contacto con el paciente, proteger las ranuras contra la humedad y asegurar el flujo de aire interno de la central.",
    extra: {
      titulo: "Monitoreo en la UCI",
      datos: [
        ["Tipos de monitores", "Monitores de alta complejidad estacionarios en cada cama, monitores modulares que integran distintos parámetros y monitores intrahospitalarios para vigilar al paciente cuando se retira de su cama."],
        ["Parámetros críticos", "Frecuencia cardíaca, frecuencia respiratoria, presión arterial, PANI, SpO₂, temperatura y ETCO₂, más los parámetros específicos que requiera cada paciente."],
        ["Características a exigir", "Alarmas visuales y audibles en distintos tonos, conexión a estación central, batería de respaldo, almacenamiento de datos numéricos y gráficos, facilidad de limpieza y buena ventilación."]
      ]
    },
    normas: { nacional: ["NOM-025-SSA3-2013"], internacional: ["IEC 60601-2-27", "IEC 60601-2-34", "IEC 80601-2-49", "IEC 60601-1-8"] },
    manuales: SIN_MANUALES()
  },

  "monitor-signos": {
    tipo: "Monitoreo", icono: "signos",
    nombre: "Monitor de signos vitales",
    titulo: "Monitor de signos vitales",
    clase: "II",
    cantidad: "UCI pediátrica y neonatal: suficientes",
    infra: [
      ["Energía", "100-240 VCA más batería Li-ion."],
      ["Espacio", "3 kg; montaje en pared o pedestal rodable."]
    ],
    funcionamiento: "Mide parámetros básicos (PANI, frecuencia cardíaca, SpO₂, temperatura y frecuencia respiratoria) para seguir el estado de pacientes de menor agudeza.",
    interaccion: "Generalmente no invasivo: manguito, sensor de SpO₂ y electrodos sobre la piel.",
    principio: "Mide la presión arterial no invasiva por oscilometría: un brazalete se infla y desinfla, y el equipo detecta las oscilaciones de la pared arterial con cada latido. La oscilación máxima corresponde a la presión media, y con ella se calculan la sistólica y la diastólica.",
    actual: NEC_MONITOR_ACTUAL,
    futura: "Enfriamiento pasivo.",
    seguridad: [
      ["Batería", "Autonomía mínima de 4 horas."],
      ["Resistencia a fluidos", "Grado IPX1."],
      ["Alarmas", "Falla eléctrica, batería baja, desconexión del brazalete, errores de inflado y estado de las sondas."]
    ],
    contingencia: "Limpiar y desinfectar pantallas, manguitos y sensores de SpO₂; usar fundas impermeables en las zonas de contacto y revisar la disipación de calor del chasis.",
    normas: { nacional: ["NOM-025-SSA3-2013"], internacional: ["IEC 80601-2-30", "IEC 80601-2-49"] },
    manuales: SIN_MANUALES()
  },

  esfigmomanometro: {
    tipo: "Monitoreo", icono: "presion",
    nombre: "Esfigmomanómetro",
    titulo: "Esfigmomanómetro electrónico",
    clase: "II",
    cantidad: "UCI adultos: 1 por cubículo · UCI pediátrica: suficientes",
    infra: [
      ["Energía", "Red, pilas AA o batería de plomo-gel."],
      ["Espacio", "Sobre mesa, pared o poste."]
    ],
    funcionamiento: "Brazalete inflable, sistema de medición y, en los modelos manuales, estetoscopio para registrar la presión sistólica y diastólica.",
    interaccion: "No invasivo, sobre la piel del paciente.",
    principio: "Ocluye temporalmente una arteria principal (la braquial) con un brazalete. Los modelos oscilométricos detectan las oscilaciones arteriales y los auscultatorios detectan electrónicamente los ruidos de Korotkoff.",
    actual: "Equipos aneroides o digitales calibrados, 100% libres de mercurio, con brazaletes sin látex en varios tamaños.",
    futura: "Brazaletes impermeables y fáciles de limpiar antes de cada paciente para evitar infecciones cutáneas.",
    seguridad: [
      ["Alimentación", "Cambio periódico de baterías."],
      ["Resistencia a fluidos", "Grado IP22."],
      ["Control", "Aprobación del modelo, verificación inicial y subsecuentes, y calibraciones periódicas."]
    ],
    contingencia: "Manguitos desinfectables de secado rápido tratables con soluciones antibacterianas, guardados en zonas secas lejos del calor de otros equipos.",
    normas: { nacional: ["NOM-025-SSA3-2013", "NOM-016-SSA3-2012"], internacional: ["IEC 80601-2-30", "ISO 81060-2"] },
    manuales: SIN_MANUALES()
  },

  oximetro: {
    tipo: "Monitoreo", icono: "oximetro",
    nombre: "Oxímetro de pulso",
    titulo: "Oxímetro de pulso",
    clase: "II",
    cantidad: "Integrado en el monitor",
    infra: [
      ["Energía", "100-240 VCA con batería."],
      ["Espacio", "1 kg; montaje en poste."]
    ],
    funcionamiento: "Mide la saturación de oxígeno arterial (SpO₂) y la frecuencia de pulso con un sensor en dedo, oreja o frente.",
    interaccion: "No invasiva, sobre la piel intacta.",
    principio: "Dos LED (rojo, 660 nm, e infrarrojo, 930 nm) atraviesan el tejido. La oxihemoglobina absorbe más infrarrojo y la desoxihemoglobina más rojo; un fotodetector mide la luz y, usando solo la parte pulsátil (sangre arterial), se calcula la SpO₂.",
    actual: "Integrado en el monitor, con equipos aptos para lectura con bajo índice de perfusión.",
    futura: "Como el aumento de temperatura influye en la perfusión, capacidad para medir hemoglobina total, carboxihemoglobina y metahemoglobina.",
    seguridad: [
      ["Batería", "Al menos 4 h para transporte intrahospitalario y 8 h para extrahospitalario."],
      ["Resistencia a fluidos", "Grado IP22."],
      ["Alarmas", "Falla eléctrica, batería baja, desconexión del sensor, baja perfusión y baja intensidad de señal."]
    ],
    contingencia: "Desinfectar los sensores reutilizables con alcohol isopropílico al 70% o preferir sensores desechables, y secar la piel del paciente para evitar lecturas imprecisas por sudoración.",
    normas: { nacional: ["NOM-025-SSA3-2013"], internacional: ["ISO 80601-2-61"] },
    manuales: SIN_MANUALES()
  },

  "termometro-infrarrojo": {
    tipo: "Monitoreo", icono: "termometro",
    nombre: "Termómetro infrarrojo",
    titulo: "Termómetro electrónico infrarrojo",
    clase: "II",
    cantidad: "UCI adultos y pediátrica: 1 por cubículo · UCI neonatal: 1 por módulo",
    infra: [
      ["Energía", "Pilas."],
      ["Espacio", "0.4 kg; sin infraestructura adicional."]
    ],
    funcionamiento: "Capta la radiación infrarroja de la membrana timpánica o de la piel con un sensor óptico y muestra la temperatura en segundos, con cubiertas desechables para la sonda.",
    interaccion: "No invasiva, sin penetrar la piel.",
    principio: "Todos los tejidos emiten radiación infrarroja proporcional a su temperatura. La membrana timpánica comparte irrigación con el hipotálamo, por lo que en el oído refleja bien la temperatura central; en la piel, la estima.",
    actual: NEC_TERMO_ACTUAL,
    futura: NEC_TERMO_FUTURA,
    seguridad: [
      ["Alimentación", "Cambio de baterías después de 5,000 mediciones."],
      ["Resistencia a fluidos", "Grado IP22."],
      ["Autodiagnóstico", "Autoevaluación, calibración y alertas de temperatura fuera del rango de operación."]
    ],
    contingencia: "Medición a distancia sin contacto para eliminar la contaminación cruzada, compensación por temperatura ambiente elevada y desinfección periódica de la lente.",
    normas: { nacional: ["NOM-025-SSA3-2013"], internacional: ["ISO 80601-2-56"] },
    manuales: SIN_MANUALES()
  },

  "termometro-termistor": {
    tipo: "Monitoreo", icono: "termometro",
    nombre: "Termómetro de termistor",
    titulo: "Termómetro electrónico de termistor / termopar",
    clase: "II",
    cantidad: "UCI adultos y pediátrica: 1 por cubículo · UCI neonatal: 1 por módulo",
    infra: [
      ["Energía", "Pilas."],
      ["Espacio", "0.4 kg; sin infraestructura adicional."]
    ],
    funcionamiento: "Mide la temperatura oral, axilar o rectal con una sonda de termistor o termopar, en modo estable (espera el equilibrio térmico) o predictivo (extrapola la temperatura final).",
    interaccion: "No invasiva: contacto con la piel intacta o las mucosas.",
    principio: "En el termistor, la resistencia baja cuando sube la temperatura; en el termopar, dos metales distintos generan un voltaje proporcional a la temperatura. El calor pasa por conducción del tejido a la sonda hasta alcanzar el equilibrio.",
    actual: NEC_TERMO_ACTUAL,
    futura: NEC_TERMO_FUTURA,
    seguridad: [
      ["Alimentación", "Cambio de baterías después de 1,000 mediciones."],
      ["Resistencia a fluidos", "Cubiertas desechables para la sonda. Grado IP22."],
      ["Autodiagnóstico", "Autoevaluación, calibración y alertas de temperatura fuera del rango de operación."]
    ],
    contingencia: "Fundas desechables y estériles por paciente, y revisión del aislamiento en las conexiones de la sonda para evitar fallas por condensación.",
    normas: { nacional: ["NOM-025-SSA3-2013"], internacional: ["ISO 80601-2-56"] },
    manuales: SIN_MANUALES()
  },

  /* ---------------- INFRAESTRUCTURA ---------------- */
  cama: {
    tipo: "Infraestructura", icono: "cama",
    nombre: "Cama eléctrica",
    titulo: "Cama eléctrica de UCI",
    clase: "I",
    cantidad: "UCI adultos y pediátrica: suficientes",
    infra: [
      ["Energía", "Red eléctrica; manivela manual para ajustar la posición ante un corte de energía."],
      ["Espacio", "Pesa 180-250 kg y soporta 230-386 kg."]
    ],
    funcionamiento: "Motores eléctricos ajustan la altura y articulan el somier en posiciones como Fowler, Trendelenburg o RCP. En UCI incluyen barandales con bloqueo, freno centralizado, ventanas radiotransparentes y báscula integrada.",
    interaccion: "No invasiva: contacto con la superficie de la piel.",
    principio: "Los motores mueven las secciones a distintas posiciones: Fowler (cabecera elevada) favorece la ventilación y reduce el riesgo de broncoaspiración, y Trendelenburg (pies elevados) aumenta el retorno venoso. Cambiar de posición ayuda a prevenir úlceras por presión.",
    actual: "Control de posiciones, palanca de RCP de liberación rápida manual, báscula integrada, freno centralizado y barandales normados contra atrapamiento.",
    futura: "",
    seguridad: [
      ["Alimentación", "Conectada a la red eléctrica, sin reserva de batería."],
      ["Resistencia a fluidos", "Controles de los barandales sellados. Grado IP54."],
      ["Alarmas", "Alarma de salida de cama ante riesgo de caída."]
    ],
    contingencia: "Desinfección profunda de las superficies de contacto e inspección del sellado de motores y actuadores para evitar cortocircuitos por humedad o sobrecalentamiento.",
    normas: { nacional: ["NOM-025-SSA3-2013", "NOM-016-SSA3-2012"], internacional: ["IEC 80601-2-52"] },
    manuales: SIN_MANUALES()
  },

  "cama-pediatrica": {
    tipo: "Infraestructura", icono: "cama",
    nombre: "Cama pediátrica",
    titulo: "Cama pediátrica",
    clase: "I",
    cantidad: "UCI pediátrica: suficientes",
    infra: [
      ["Energía", "Fija o mecánica; no requiere electricidad."],
      ["Espacio", "71 × 107 a 86 × 147 cm; capacidad de 30-90 kg."]
    ],
    funcionamiento: "Superficie de soporte e inmovilización segura para niños, con ajustes Fowler y Trendelenburg por manivela o mando eléctrico, barandales con poco espacio entre barrotes, frenos y cubiertas superiores opcionales.",
    interaccion: "No invasiva: soporte físico y contención externa.",
    principio: "Mismo principio de posicionamiento que la cama eléctrica, adaptado a niños. Los barandales evitan caídas y los accesos permiten atender al paciente sin retirarle equipos como el tubo torácico.",
    actual: "",
    futura: "",
    seguridad: [
      ["Alimentación", "Red eléctrica sin batería, con bloqueo contra uso no autorizado."],
      ["Resistencia a fluidos", "Grado IPX4."],
      ["Alarmas", "Alarma sonora si los barandales no quedan bloqueados, y alarmas de falla eléctrica."]
    ],
    contingencia: "Higiene continua de la estructura y de colchones con funda impermeable sellada, y revisión de las articulaciones mecánicas para evitar humedad y proliferación de patógenos.",
    normas: { nacional: ["NOM-025-SSA3-2013", "NOM-016-SSA3-2012"], internacional: ["IEC 80601-2-89"] },
    manuales: SIN_MANUALES()
  },

  lampara: {
    tipo: "Infraestructura", icono: "lampara",
    nombre: "Lámpara de exploración",
    titulo: "Lámpara de exploración",
    clase: "I",
    cantidad: "UCI adultos: 1 por cubículo · UCI pediátrica: 1 · UCI neonatal: 1 por unidad",
    infra: [
      ["Energía", "100-240 VCA; 24-160 W."],
      ["Espacio", "Montaje en techo (37 kg), pared o pedestal."]
    ],
    funcionamiento: "Fuente de luz LED o halógena en un brazo articulado que se orienta a la zona a examinar; regula la intensidad, la temperatura de color y el índice de reproducción cromática (CRI).",
    interaccion: "No invasiva: luz sobre la piel, mucosas o cavidades.",
    principio: "Permite valorar visualmente al paciente (color de piel, cianosis, heridas) y hacer procedimientos a pie de cama. Un CRI de 85 o más permite distinguir con fidelidad el color real de los tejidos sin fatiga visual.",
    actual: "Alta fidelidad de color, mangos esterilizables y baja generación de calor.",
    futura: "Disipación de calor para no aumentar la temperatura del área.",
    seguridad: [
      ["Alimentación", "Red eléctrica; la batería interna es poco común."],
      ["Resistencia a fluidos", "Grado IP42 preferible."],
      ["Falla eléctrica", "Activar un sistema externo de iluminación; revisión diaria de funcionamiento."]
    ],
    contingencia: "Usar luz fría LED para no añadir calor al ambiente del paciente con fiebre, sanitizar la lámpara y revisar las rejillas de enfriamiento.",
    normas: { nacional: ["NOM-025-SSA3-2013"], internacional: ["IEC 60601-2-41"] },
    manuales: SIN_MANUALES()
  }
};

/* ==========================================================
   ETAPA 3: Del plan a la prueba
   ----------------------------------------------------------
   Las 4 tecnologías seleccionadas y, para cada una:
   - criterios: comparación de 3 marcas (3.1). Cada criterio es
     [criterio, requisito, [texto, pts], [texto, pts], [texto, pts]]
   - infraestructura: necesidades (3.2)
     [qué revisar, valor requerido, estado, acción, a quién, norma]
   - documentos: documentación de conversión (3.2).
     "archivo" vacío = "Disponible próximamente".
     Ejemplo: archivo: "manuales/ventilador/guia-rapida.pdf"
   ========================================================== */

const SELECCIONADAS = ["ventilador", "bomba-jeringa", "monitor", "cama"];

const ETAPA3 = {
  ventilador: {
    modelo: "Mindray SV800",
    resumen: "Batería de litio-ion de 180 a 360 min y turbina integrada si falla el aire comprimido.",
    marcas: ["GE HealthCare CARESCAPE R860", "Dräger Evita V800", "Mindray SV800"],
    totales: [28, 32, 32],
    seleccion: 2, segunda: 1, descartadas: [],
    criterios: [
      ["Registro sanitario COFEPRIS", "Obligatorio para uso en México", ["Vigente", 3], ["Vigente", 3], ["Vigente (reciente)", 3]],
      ["Aprobación de la FDA", "Referencia internacional", ["Autorizado (510(k))", 3], ["Autorizado (510(k))", 3], ["Autorizado (510(k))", 3]],
      ["Modos ventilatorios", "Invasiva y no invasiva; control por volumen y presión", ["Base: A/C VC, A/C PC, A/C PRVC, SIMV VC, SIMV PC, CPAP/PS y SBT. Opcionales: APRV, BiLevel, BiLevel VG, SIMV PRVC, VS y VNI", 2], ["Por volumen: VC-CMV, VC-AC, VC-SIMV y VC-MMV. Por presión: PC-CMV, PC-AC, PC-BIPAP/SIMV+, PC-APRV, PC-SIMV y PC-PSV. Espontáneos: SPN-CPAP/PS, SPN-CPAP, SPN-CPAP/VS y SPN-PPS", 3], ["V-A/C, P-A/C, V-SIMV, P-SIMV, DuoLevel, CPAP, PSV, VS, APRV, PRVC, PRVC-SIMV, AMV, CPRV, PSV-S/T, nCPAP y VNI", 2]],
      ["Poblaciones atendidas", "UCI adulto, pediátrica y neonatal (NOM-025)", ["Neonatos, pediátricos y adultos desde 0.25 kg", 3], ["Adultos, pediátricos y neonatos", 3], ["Adulto, pediátrico y neonato (módulo neonatal opcional)", 3]],
      ["Volumen tidal", "Ventilación protectora (ISO 80601-2-12)", ["Neonato 2–50 mL; pediátrico 20–300 mL; adulto 100–2000 mL", 2], ["Adulto 0.1–3.0 L; pediátrico 0.02–0.3 L; neonato 0.002–0.1 L", 3], ["Neonato 2–100 mL; pediátrico 20–300 mL; adulto 100–4000 mL", 3]],
      ["Rango de PEEP", "Control de PEEP", ["Off, 1–50 cmH₂O", 2], ["0–50 cmH₂O", 3], ["0–50 cmH₂O", 3]],
      ["Rango de FiO₂", "21–100 %", ["21–100 %", 3], ["21–100 %", 3], ["21–100 %", 3]],
      ["Exactitud de volumen", "ISO 80601-2-12", ["±10 % o ±5 mL; ±1 mL con sensor neonatal proximal", 3], ["±10 % o ±10 mL; neonatos ±(10 % + 0.6 mL)", 2], ["±(10 mL + 10 %) en adultos; ±(2 mL + 10 %) en neonatos", 1]],
      ["Trigger y fugas", "Sincronía paciente–ventilador y VNI", ["Flujo 0.2–9 L/min o presión; compensación de fugas activable", 2], ["Flujo 0.2–5 L/min; compensación de fugas On/Off", 2], ["Flujo 0.5–20 L/min (adulto/pediátrico) y 0.1–5 L/min (neonato), o presión de −20 a −0.5 cmH₂O; compensación automática de fugas hasta 65 L/min", 3]],
      ["Fuente de gas", "Operar si falla el aire comprimido", ["Aire y O₂ de pared (35–94 psi); compresor opcional; opera con un solo gas", 3], ["Aire y O₂ de pared (39–87 psi); unidad GS500 opcional", 2], ["Aire y O₂ de pared; turbina de respaldo integrada", 3]],
      ["Autonomía de batería", "≥ 1 h de respaldo", ["Plomo-gel: hasta 85 min (mínimo 30 min)", 1], ["NiMH: 30 min (15 min con GS500); 240 min con PS500 opcional (120 min con GS500)", 2], ["Litio-ion: 180 min con una batería; 360 min con dos", 3]],
      ["Temperatura y humedad", "Operar sin HVAC", ["10–40 °C; 15–95 % HR", 1], ["10–40 °C; 5–95 % HR", 3], ["10–40 °C; 10–95 % HR", 2]]
    ],
    justificacion: "Mindray SV800 cuenta con registro sanitario COFEPRIS vigente y autorización de la FDA; cumple los requisitos de la contingencia sin compras adicionales. Además, ofrece compensación automática de fugas hasta 65 L/min y opera a 10–40 °C y 10–95 % HR.\n\nEmpata con Dräger con 32 pts; aun así, el desempate se hace con los dos criterios críticos de la contingencia: (1) autonomía de batería: el SV800 trae batería de litio-ion de 180 min (360 min con dos), muy por encima del requisito de ≥ 1 h (2.3), mientras que Dräger solo da 30 min de serie y necesita la unidad opcional PS500; (2) respaldo de aire: el SV800 integra una turbina que sigue ventilando si falla el aire comprimido, mientras que Dräger requiere la unidad opcional GS500.\n\nDräger queda como segunda prioridad ya que tiene mejor exactitud de volumen entregado y su rango de humedad más amplio (5–95 % HR).",
    infraestructura: [
      ["Alimentación eléctrica", "100–240 V, 50/60 Hz (2.7–1.1 A)", "Verificar con el hospital", "Conectar a contacto grado hospital del circuito crítico (planta de emergencia)", "Mantenimiento", "NOM-001-SEDE-2012, Art. 517"],
      ["Autonomía de batería", "≥ 1 h (requisito 2.3); litio-ion: 180 min con una batería, 360 min con dos", "Cumple", "Adquirir con dos baterías (360 min) e incluir prueba de batería en el mantenimiento preventivo", "Ingeniería biomédica", "NOM-016-SSA3-2012"],
      ["Presión de O₂ y aire", "280–600 kPa (≈ 40–87 psi) en cada toma", "Verificar con el hospital", "Medir la presión en las tomas de O₂ y aire de cada cama", "Mantenimiento", "ISO 7396-1:2016"],
      ["Respaldo si falla el aire comprimido", "Turbina de respaldo integrada (flujo ≥ 210 L/min)", "Cumple", "Ninguna compra; mantener un cilindro de O₂ de respaldo por módulo", "Mantenimiento", "NOM-025-SSA3-2013"],
      ["Red de datos", "Conexión al sistema de información clínica (HL7, BeneLink/eGateway)", "Verificar con el hospital", "Confirmar punto de red hacia la central de enfermería", "TI", "NOM-025-SSA3-2013"],
      ["Espacio en cabecera", "≈ 45 kg con carro y turbina; 1395 × 530 × 674 mm", "Verificar con el hospital", "Medir el espacio libre junto a la cabecera sin bloquear el acceso al paciente", "Ingeniería biomédica", "NOM-025-SSA3-2013"],
      ["Turbina y sensores después de la contingencia", "Opera a 10–40 °C y 10–95 % HR; mantenimiento de la turbina cada 20 000 h", "Verificar con el hospital", "Después de la contingencia: revisar filtros de entrada de aire de la turbina y calibrar sensores de flujo y O₂", "Ingeniería biomédica", "ASHRAE 170-2025; NOM-045-SSA2-2005"]
    ],
    manuales: [
      {"tipo": "tecnico", "titulo": "Manual técnico", "publico": "Ingeniería biomédica, terapia respiratoria y mantenimiento", "contenido": "Respaldo eléctrico, suministro de gases, requisitos del área receptora, alarmas por prioridad, revisión previa al traslado e inspección posterior a la contingencia.", "archivo": "manuales/ventilador-mindray-sv800-tecnico.pdf"},
      {"tipo": "capacitacion", "titulo": "Guía de capacitación del personal", "publico": "Enfermería y terapia respiratoria", "contenido": "Niveles de respuesta, lista de preparación para un traslado autorizado, reconocimiento de alarmas, simulacro y evaluación práctica.", "archivo": "manuales/ventilador-mindray-sv800-capacitacion.pdf"}
    ],
    documentos: [
      { titulo: "Guía rápida", publico: "Enfermería y terapia respiratoria", contenido: "Qué hacer en la falla: paso automático a batería (3–6 h) y a la turbina de respaldo, y alarmas de suministro de gas y de batería.", fase: "Fases 2 y 4", archivo: "", en: "capacitacion" },
      { titulo: "Protocolo de contingencia", publico: "Médicos intensivistas", contenido: "Criterios para mantener, ajustar o trasladar al paciente ventilado según la temperatura y la humedad del área.", fase: "Fase 1", archivo: "", en: "capacitacion" },
      { titulo: "Lista de verificación", publico: "Ingeniería biomédica y enfermería", contenido: "Carga de las dos baterías, cilindro de O₂ y accesorios antes de cada traslado.", fase: "Fase 2", archivo: "", en: "capacitacion" },
      { titulo: "Manual técnico de mantenimiento", publico: "Ingeniería biomédica", contenido: "Revisión de filtros de entrada de aire y turbina, calibración de sensores de flujo y O₂ y prueba de batería tras la contingencia.", fase: "Fase 5", archivo: "", en: "tecnico" }
    ]
  },

  "bomba-jeringa": {
    modelo: "Fresenius Kabi Agilia SP MC WiFi",
    resumen: "Única opción con registro COFEPRIS vigente; batería de más de 9 h y biblioteca de fármacos.",
    marcas: ["B. Braun Perfusor Space plus", "Fresenius Kabi Agilia SP MC WiFi", "Mindray BeneFusion u (jeringa)"],
    totales: [27, 23, 26],
    seleccion: 1, segunda: null, descartadas: [0, 2],
    criterios: [
      ["Registro sanitario COFEPRIS", "Obligatorio para uso en México", ["No tiene", 1], ["Vigente", 3], ["No tiene", 1]],
      ["Aprobación de la FDA", "Referencia internacional", ["Autorizado (510(k))", 3], ["Autorizado (510(k))", 3], ["Sin autorización", 1]],
      ["Exactitud de flujo", "±2 % (IEC 60601-2-24); estable con calor", ["±2 %", 2], ["±1 % en el mecanismo; ±2 % con jeringa", 2], ["±1.8 % o ±0.005 mL/h", 3]],
      ["Rango de flujo", "Microflujos de vasoactivos, inotrópicos y sedantes", ["0.01–1800 mL/h", 3], ["0.1–1200 mL/h, según la jeringa", 2], ["0.01–2300 mL/h", 3]],
      ["Resolución mínima", "Dosis muy pequeñas; uso neonatal", ["0.01 mL/h", 3], ["0.1 mL/h (0.01 si la biblioteca limita el peso a 20 kg)", 2], ["0.01 mL/h", 3]],
      ["Jeringas compatibles", "Adulto, pediatría y neonatos", ["2/3 a 50/60 mL; B. Braun, BD, Terumo y Monoject", 3], ["5 a 50/60 mL; hasta 100 tipos", 2], ["2/3 a 50/60 mL con reconocimiento automático", 3]],
      ["Umbral de oclusión", "Detección de oclusión (IEC 60601-2-24)", ["9 niveles, 75–900 mmHg", 2], ["Variable o 3 niveles, 50–900 mmHg", 2], ["50–1125 mmHg en pasos de 1 mmHg", 3]],
      ["Alarma de oclusión a 1 mL/h", "Seguridad en microflujos", ["A 1 mL/h: ≈ 9 min (P1, ~225 mmHg) a ≈ 47 min (P9, ~900 mmHg)", 2], ["Jeringa de 50 mL: < 30 min (50 mmHg) a < 3 h (900 mmHg); de 20 mL: < 20 min a < 75 min", 1], ["Jeringa de 50 mL: < 9 min 28 s (bajo) a < 2 h 44 min (alto); de 20 mL: < 3 min 55 s a < 52 min", 3]],
      ["Reducción de errores (DERS)", "Biblioteca con límites duros y blandos", ["10 000 fármacos y 32 perfiles", 3], ["19 perfiles con Vigilant Drug'Lib", 2], ["≥ 5000 fármacos; requiere licencia", 2]],
      ["Autonomía de batería", "Continuidad ante falla eléctrica y traslados", ["≈ 11 h a 25 mL/h con WiFi; recarga ≈ 4 h", 3], ["> 9 h a 5 mL/h con WiFi; > 13 h sin WiFi", 2], ["≥ 5.5 h a 25 mL/h; recarga ≤ 5 h", 1]],
      ["Temperatura y humedad", "Precisión con aumento de temperatura", ["5–40 °C (humedad por confirmar)", 2], ["5–40 °C; 20–90 % HR", 2], ["5–40 °C; 15–95 % HR; IP44", 3]]
    ],
    justificacion: "Fresenius cuenta con registro sanitario COFEPRIS vigente y autorización de la FDA. Además, cumple los criterios críticos de la contingencia: batería de más de 9 h a 5 mL/h con WiFi activo (más de 13 h sin WiFi), operación a 5–40 °C y 20–90 % HR, y biblioteca de fármacos Vigilant Drug'Lib con límites duros y blandos por fármaco para reducir errores de dosificación.\n\nComo limitación, su alarma de oclusión a flujo bajo es la más lenta (< 30 min a 1 mL/h con jeringa de 50 mL y umbral bajo), por lo que para infusiones críticas se recomienda usar jeringas de 20 mL y el umbral de oclusión más bajo (< 20 min).\n\nAunque B. Braun Perfusor Space plus y Mindray BeneFusion obtienen más puntos, ninguno cuenta con registro sanitario COFEPRIS vigente, requisito obligatorio para su uso en México.",
    infraestructura: [
      ["Alimentación eléctrica", "100–240 V, 50/60 Hz (plataforma Agilia); 2–4 bombas por cama", "Verificar con el hospital", "Instalar rack o regleta grado hospital por cama conectada al circuito crítico", "Mantenimiento", "NOM-001-SEDE-2012, Art. 517"],
      ["Autonomía de batería", "> 9 h a 5 mL/h con WiFi activo; > 13 h sin WiFi; recarga < 6 h", "Cumple", "Ninguna; incluir prueba de batería en el mantenimiento preventivo", "Ingeniería biomédica", "IEC 60601-2-24:2012"],
      ["Conectividad", "WiFi para actualizar la biblioteca Vigilant Drug'Lib y gestionar las bombas", "Verificar con el hospital", "Medir cobertura WiFi en la UCI y confirmar con el distribuidor el software de gestión Vigilant", "TI", "NOM-025-SSA3-2013"],
      ["Montaje", "Poste o rack apilable", "Verificar con el hospital", "Poste o rack por cama para 2–4 bombas apiladas", "Mantenimiento", "NOM-016-SSA3-2012"],
      ["Condiciones ambientales", "5–40 °C; 20–90 % HR sin condensación; 700–1060 hPa", "Verificar con el hospital", "Vigilar la humedad: su límite de 90 % HR es igual al del monitor", "Ingeniería hospitalaria", "ASHRAE 170-2025; NOM-045-SSA2-2005"]
    ],
    manuales: [
      {"tipo": "tecnico", "titulo": "Manual técnico", "publico": "Ingeniería biomédica, farmacia y TI", "contenido": "Umbral de oclusión por tipo de infusión, operación en batería, biblioteca Vigilant Drug'Lib, alarmas y verificación post-contingencia.", "archivo": "manuales/bomba-fresenius-agilia-tecnico.pdf"},
      {"tipo": "capacitacion", "titulo": "Manual de capacitación", "publico": "Enfermería, médicos, farmacia, TI y mantenimiento", "contenido": "Programa de 3 h en cinco módulos: traslado con la bomba en batería, umbral de oclusión para microflujos, alarmas y evaluación.", "archivo": "manuales/bomba-fresenius-agilia-capacitacion-v3.pdf"}
    ],
    documentos: [
      { titulo: "Guía rápida", publico: "Enfermería", contenido: "Carga de jeringa, ajuste del umbral de oclusión para microflujos (jeringa de 20 mL y umbral bajo en infusiones críticas), respuesta a alarmas y operación con batería.", fase: "Fase 4", archivo: "", en: "capacitacion" },
      { titulo: "Guía de biblioteca de fármacos", publico: "Farmacia y médicos", contenido: "Límites duros y blandos de vasoactivos, sedantes e inotrópicos para microdosis en Vigilant Drug'Lib.", fase: "Fase 4", archivo: "", en: "tecnico" },
      { titulo: "Guía de revisión de equipos", publico: "Ingeniería biomédica y enfermería", contenido: "Verificación de alarmas, batería y conexión WiFi de las bombas en uso.", fase: "Fase 4", archivo: "", en: "tecnico" },
      { titulo: "Formato de inspección", publico: "Ingeniería biomédica", contenido: "Prueba de exactitud de flujo y de alarma de oclusión antes de reincorporar la bomba.", fase: "Fase 5", archivo: "", en: "tecnico" }
    ]
  },

  monitor: {
    modelo: "GE HealthCare CARESCAPE Canvas",
    resumen: "Mantiene el monitoreo con su batería (≈ 1.5 h) y ofrece la mejor precisión en ST y QT.",
    marcas: ["GE HealthCare CARESCAPE Canvas", "Spacelabs Xprezzon 91393", "Philips IntelliVue MX800"],
    totales: [29, 29, 31],   // suma de los puntos de cada criterio. OJO: el PDF dice 27, 26 y 28 (error de suma)
    seleccion: 0, segunda: null, descartadas: [1],
    criterios: [
      ["Registro sanitario COFEPRIS", "Obligatorio para uso en México", ["Vigente", 3], ["No tiene", 1], ["Vigente", 3]],
      ["Aprobación de la FDA", "Referencia internacional", ["Autorizado (510(k))", 3], ["Autorizado (510(k))", 3], ["Autorizado (510(k))", 3]],
      ["Parámetros disponibles", "FC, FR, PA invasiva, PANI, SpO₂, temperatura y EtCO₂", ["ECG, respiración, temperatura, presión invasiva, PANI, gasto cardiaco, SpO₂, rSO₂ y SvO₂", 2], ["ECG de 3, 5 o 12 derivaciones, hasta 8 presiones invasivas; capnografía y multigas opcionales", 3], ["ECG de 12 derivaciones con arritmia; SvO₂, EEG, BIS y gasto cardiaco opcionales", 3]],
      ["Modularidad", "Monitores modulares", ["Micro-módulos plug-and-play; compatible con el Patient Data Module", 3], ["Dos ranuras de serie, ampliables", 2], ["Módulo multimedición (MMS) y extensiones", 3]],
      ["Exactitud de SpO₂", "ISO 80601-2-61", ["GE TruSignal o Masimo", 2], ["±3 % (70–100 %); Masimo ±2 %", 3], ["FAST SpO₂, Masimo o Nellcor", 2]],
      ["Validación de PANI", "IEC 80601-2-30 / ISO 81060-2", ["DINAMAP SuperSTAT", 2], ["Error medio ±4.5 mmHg; cumple ANSI/AAMI SP-10", 3], ["Oscilométrica", 2]],
      ["Análisis de arritmias", "IEC 60601-2-27", ["EK-Pro con 4 derivaciones; fibrilación auricular", 2], ["FA, asistolia, TSV, FV y serie ventricular", 3], ["Multiderivación; asistolia, bradicardia y FV", 2]],
      ["Análisis de ST y QT", "IEC 60601-2-27", ["ST ±0.3 mm o 20 %; QT 100–900 ms ±30 ms", 3], ["ST en 12 derivaciones con licencia; QT no reportado", 2], ["ST en 12 derivaciones; QT y QTc", 3]],
      ["Sistema de alarmas", "Alarmas por prioridad (IEC 60601-1-8)", ["Visualización de alarmas a 360°", 2], ["Luces LED al frente y atrás", 2], ["Rojas, amarillas y técnicas conforme a IEC 60601-1-8", 3]],
      ["Conexión a central", "Conexión a estación central", ["3 puertos Ethernet, red Unity", 2], ["Xhibit Central Station e Intesys", 3], ["IntelliVue Information Center, cable o inalámbrico", 3]],
      ["Batería de respaldo", "Batería de respaldo", ["≈ 1.5 h; carga ≈ 2.5 h", 3], ["Solo para guardar datos; requiere red eléctrica", 1], ["Sin batería principal; requiere red y UPS", 1]],
      ["Temperatura y humedad", "Operar sin HVAC", ["10–40 °C; 15–90 % HR", 2], ["10–40 °C; hasta 95 % HR", 3], ["0–40 °C; 15–95 % HR", 3]]
    ],
    justificacion: "GE cuenta con registro sanitario COFEPRIS vigente y autorización de la FDA. Spacelabs Xprezzon queda descartado por no tener registro. GE ofrece la mejor precisión en el análisis de ST y QT, modularidad con micro-módulos compatibles con el Patient Data Module para traslados, y opera a 10–40 °C.\n\nGE quedó por debajo de Philips en puntaje, por lo que se evaluó el criterio más importante de la contingencia: la falla eléctrica. El MX800 no tiene batería interna principal y depende por completo de la red eléctrica y de la UPS del hospital, por lo que un corte dejaría al paciente crítico sin monitoreo en cabecera. GE mantiene el monitoreo de forma autónoma con su batería (≈ 1.5 h).",
    infraestructura: [
      ["Alimentación eléctrica", "Corriente AC; batería interna ≈ 1.5 h", "Verificar con el hospital", "Conectar a contacto del circuito crítico", "Mantenimiento", "NOM-001-SEDE-2012, Art. 517"],
      ["Respaldo de la central de monitoreo", "Central y switches de red sin cortes durante el apagón", "Falta", "Comprar UPS para la central de monitoreo y los switches de red", "Dirección / TI", "NOM-001-SEDE-2012; IEC 60601-1-8"],
      ["Red de datos", "3 puertos Ethernet (red Unity de GE)", "Verificar con el hospital", "Tender cable de red dedicado de cada cama a la central de enfermería", "TI", "NOM-025-SSA3-2013"],
      ["Montaje", "Pared o brazo articulado en la cabecera", "Falta", "Instalar riel o brazo en cada cubículo", "Mantenimiento", "NOM-016-SSA3-2012"],
      ["Humedad del área", "Máx. 90 % HR (el límite más bajo, igual que la bomba Fresenius); 10–40 °C", "Verificar con el hospital", "Registrar la humedad; si pasa de 90 % HR, reubicar al paciente o usar deshumidificador", "Ingeniería hospitalaria", "ASHRAE 170-2025; CDC/HICPAC (2024)"]
    ],
    manuales: [
      {"tipo": "tecnico", "titulo": "Manual técnico", "publico": "Ingeniería biomédica, TI y mantenimiento", "contenido": "Infraestructura y red Unity, traslado con el Patient Data Module, alarmas por prioridad y verificación post-contingencia.", "archivo": "manuales/monitor-ge-carescape-tecnico.pdf"},
      {"tipo": "capacitacion", "titulo": "Manual de capacitación", "publico": "Enfermería, médicos, TI y mantenimiento", "contenido": "Programa de 3 h en cinco módulos: traslado con el Patient Data Module, prioridades de alarma, reconexión a la central y evaluación.", "archivo": "manuales/monitor-ge-carescape-capacitacion-v3.pdf"}
    ],
    documentos: [
      { titulo: "Guía rápida", publico: "Enfermería", contenido: "Prioridades de alarma, operación con batería (≈ 1.5 h) y traslado con el Patient Data Module.", fase: "Fase 3", archivo: "", en: "capacitacion" },
      { titulo: "Protocolo de traslado seguro", publico: "Médicos y enfermería", contenido: "Monitoreo continuo durante la reubicación del paciente.", fase: "Fase 3", archivo: "", en: "capacitacion" },
      { titulo: "Manual técnico de red", publico: "Ingeniería biomédica y TI", contenido: "Conexión a la red Unity y a la central de monitoreo, UPS y recuperación del enlace tras la falla.", fase: "Fase 4", archivo: "", en: "tecnico" },
      { titulo: "Formato de registro", publico: "Ingeniería hospitalaria y responsables de la UCI", contenido: "Registro de temperatura y humedad del área durante la contingencia.", fase: "Fase 4", archivo: "", en: "tecnico" }
    ]
  },

  cama: {
    modelo: "Baxter (Hillrom) Progressa",
    resumen: "Mayor puntaje: superficie Advanced Microclimate, RCP manos libres y batería de respaldo.",
    marcas: ["Stryker ProCuity ZM", "Baxter (Hillrom) Progressa", "Linet Multicare"],
    totales: [25, 33, 30],
    seleccion: 1, segunda: null, descartadas: [0],
    criterios: [
      ["Registro sanitario COFEPRIS", "Obligatorio para uso en México", ["No tiene", 1], ["Vigente", 3], ["Vigente", 3]],
      ["Aprobación de la FDA", "Referencia internacional", ["Clase II exenta de 510(k)", 3], ["Autorizado (510(k))", 3], ["Autorizado (510(k))", 3]],
      ["Carga segura de trabajo", "IEC 80601-2-52", ["249.5 kg", 2], ["295 kg", 3], ["250 kg", 2]],
      ["Rango de altura", "Prevención de caídas y ergonomía", ["35.6–81.3 cm", 3], ["41.9–90.7 cm", 2], ["44–82 cm", 2]],
      ["Ángulo de respaldo", "Fowler: ventilación y menor broncoaspiración", ["0–65°", 2], ["0–67° (77° con Chair Egress)", 3], ["0–70°", 3]],
      ["Trendelenburg", "Retorno venoso", ["±12°", 2], ["13° / 18°", 3], ["13° / 16° e inclinación lateral de 30°", 3]],
      ["Posición de silla", "Movilización temprana", ["Botón de silla cardíaca automática", 2], ["Dining Chair o FullChair con Chair Egress", 3], ["Silla ortopneica", 3]],
      ["Liberación para RCP", "Respuesta a paro cardiorrespiratorio", ["Manija de liberación", 2], ["Liberación manos libres (HandsFree)", 3], ["Botón que aplana, baja la cama y desinfla el colchón", 3]],
      ["Báscula integrada", "Balance hídrico y dosis por peso", ["De serie, ±1.4 kg", 3], ["Sí; calcula el IMC", 2], ["Opcional", 1]],
      ["Superficie terapéutica", "Prevención de úlceras por presión", ["Air Pod, Low Air Loss y Turn Assist (verificar si son de serie)", 2], ["Advanced Microclimate; rotación lateral opcional", 3], ["Terapia lateral automática; colchón opcional", 2]],
      ["Respaldo radiotransparente", "Rayos X sin mover al paciente", ["No de serie", 1], ["Plataforma de 45 × 58.5 cm y espacio para arco en C", 3], ["Plataforma y portachasis", 3]],
      ["Batería de respaldo", "Movimiento durante la falla eléctrica", ["2 baterías de plomo-ácido; autonomía no publicada", 2], ["Batería de respaldo completa", 2], ["Batería de respaldo", 2]]
    ],
    justificacion: "Progressa cuenta con registro sanitario COFEPRIS vigente y autorización de la FDA.\n\nObtiene el mayor puntaje por su mayor carga segura de trabajo (295 kg), respaldo de 0–67° (77° con Chair Egress), Trendelenburg 13°/18°, posición de silla completa para movilización temprana, liberación de RCP manos libres y superficie de redistribución de presión con tecnología Advanced Microclimate, que retira calor y humedad de la piel del paciente, especialmente útil cuando la UCI pierde el HVAC.\n\nAdemás, cuenta con plataforma radiotransparente con funda para chasis y espacio para arco en C, y batería de respaldo para seguir operando durante la falla eléctrica.",
    infraestructura: [
      ["Alimentación eléctrica", "100/240 V; 6/12 A; 50/60 Hz; batería de respaldo completa", "Verificar con el hospital", "Contacto grado hospital de la red de emergencia en cada cubículo", "Mantenimiento", "NOM-001-SEDE-2012, Art. 517; IEC 80601-2-52"],
      ["Espacio y rutas de traslado", "223.5 cm de largo (ver ficha técnica); transporte motorizado IntelliDrive", "Verificar con el hospital", "Medir cubículo, ancho de puertas y elevadores", "Ingeniería biomédica", "NOM-016-SSA3-2012"],
      ["Carga del piso", "Carga segura de trabajo de 295 kg + peso de la cama (ver ficha técnica)", "Verificar con el hospital", "Confirmar la capacidad de carga del piso de la UCI", "Mantenimiento", "NOM-016-SSA3-2012"],
      ["Comunicación", "Llamado de enfermería, estado de la cama y alarma de salida en tiempo real; integración con el expediente electrónico", "Verificar con el hospital", "Conectar la cama al sistema de llamado de enfermería y a la red del hospital", "Mantenimiento / TI", "NOM-025-SSA3-2013"],
      ["Rayos X en cama", "Plataforma radiotransparente de 45 × 58.5 cm con funda para chasis; espacio para arco en C de 17.8–38.1 cm", "Cumple", "Confirmar que el equipo de rayos X portátil y los chasis del hospital sean compatibles con la funda de la cama", "Imagenología (Radiología)", "NOM-016-SSA3-2012"],
      ["Limpieza y microclima", "Protección IPX4; superficie Advanced Microclimate que retira calor y humedad de la piel", "Cumple", "Incluir la cama en el procedimiento de limpieza; aprovechar el microclima durante la falla del HVAC", "Control de infecciones", "NOM-045-SSA2-2005"]
    ],
    manuales: [
      {"tipo": "tecnico", "titulo": "Manual técnico", "publico": "Ingeniería biomédica, mantenimiento y control de infecciones", "contenido": "Especificaciones, funciones críticas, requisitos del área receptora, traslado con IntelliDrive, alarmas, limpieza y lista de verificación antes del retorno.", "archivo": "manuales/cama-baxter-progressa-tecnico.pdf"},
      {"tipo": "capacitacion", "titulo": "Guía de capacitación del personal", "publico": "Enfermería, camilleros y personal de apoyo", "contenido": "RCP manos libres, alarmas, lista de preparación para el traslado, simulacro y evaluación práctica.", "archivo": "manuales/cama-baxter-progressa-capacitacion.pdf"}
    ],
    documentos: [
      { titulo: "Guía rápida", publico: "Enfermería", contenido: "RCP manos libres, posición de silla (Chair Egress), rotación lateral, alarmas de salida de cama y batería.", fase: "Fases 2 y 3", archivo: "", en: "capacitacion" },
      { titulo: "Guía de traslado", publico: "Camilleros y enfermería", contenido: "Uso del transporte motorizado IntelliDrive, frenos, batería y rutas de traslado (puertas y elevadores).", fase: "Fase 3", archivo: "", en: "capacitacion" },
      { titulo: "Procedimiento de limpieza y desinfección", publico: "Control de infecciones y limpieza", contenido: "Desinfección de la cama y la superficie antes de recibir pacientes en el área receptora.", fase: "Fase 3", archivo: "", en: "tecnico" },
      { titulo: "Lista de verificación", publico: "Ingeniería biomédica", contenido: "Funciones de la cama, batería, báscula y superficie de microclima antes del retorno de pacientes.", fase: "Fase 5", archivo: "", en: "tecnico" }
    ]
  }
};
