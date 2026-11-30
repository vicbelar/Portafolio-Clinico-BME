# Portafolio Clínico BME

Portafolio web del proyecto de **Gestión y validación de tecnologías biomédicas (BI2006B)**: estrategia de conversión de la Unidad de Cuidados Intensivos (UCI) ante una **falla en el sistema HVAC** (calefacción, ventilación y aire acondicionado) **causada por una falla eléctrica**.

🔗 **Ver la página:** https://TU-USUARIO.github.io/Portafolio-Clinico-BME/

## De qué trata

Las fallas del sistema HVAC en la UCI comprometen la temperatura, la humedad y la calidad del aire, y aumentan el riesgo de infecciones cruzadas en pacientes críticos. Este portafolio documenta cómo se identificó el problema, qué tecnologías se necesitan para enfrentarlo y el protocolo para convertir la UCI mientras se repara el sistema.

El caso está inspirado en el Hospital Metropolitano de Monterrey.

## Etapas del proyecto

| Etapa | Contenido | Dónde está en la página |
|---|---|---|
| **Etapa 1 · Diagnóstico** | Definición del problema, análisis FMEA, validación con personal médico y objetivos SMART. | Contexto |
| **Etapa 2 · Plan tecnológico** | Identificación de las tecnologías del área, clasificación COFEPRIS, infraestructura, seguridad eléctrica y normativa por equipo. | Tecnologías y ficha de cada equipo |
| **Etapa 3 · Estrategia final** | Evaluación de marcas y selección final, necesidades de infraestructura, protocolo de conversión, entrevista de validación y verificación de cumplimiento regulatorio. | Tecnologías, Protocolo y Normativa |

### Tecnologías seleccionadas

- **Ventilador de UCI** · Mindray SV800
- **Bomba de jeringa** · Fresenius Kabi Agilia SP MC WiFi
- **Monitor fisiológico** · GE HealthCare CARESCAPE Canvas
- **Cama eléctrica** · Baxter (Hillrom) Progressa

## Páginas

- `index.html`: pantalla de inicio. Se escribe el centro médico y un usuario, y se elige el perfil (ingeniería biomédica o personal clínico). No se guarda nada en ningún servidor.
- `contingencia.html`: versión de ingeniería biomédica con Contexto, Tecnologías, Protocolo y Normativa.
- `clinico.html`: versión corta para médicos, enfermería y staff (cuándo actuar, qué le toca a cada función, equipos durante la falla y guías).
- `tecnologia.html?equipo=...`: ficha de cada tecnología (funcionamiento, evaluación, contingencia, manuales y normativa).

## Estructura del repositorio

```
├── index.html
├── contingencia.html
├── clinico.html
├── tecnologia.html
├── css/
│   └── styles.css          Estilos de todo el sitio
├── js/
│   ├── app.js              Menú, pestañas y funciones comunes
│   ├── datos.js            Contenido de cada tecnología y evaluación de marcas
│   └── referencias.js      Referencias en formato APA 7
├── img/
│   ├── logo.svg
│   └── flujo-uci-hvac.png  Diagrama de flujo de conversión
├── manuales/               (pendiente) PDFs de manuales y guías
└── .nojekyll               Necesario para GitHub Pages
```

## Cómo agregar los manuales

1. Crear la carpeta `manuales/` y subir ahí los PDFs.
2. En `js/datos.js`, escribir la ruta del PDF en el campo `archivo` del documento (tecnologías seleccionadas) o en `manuales.tecnico` / `manuales.capacitacion` (las demás). Ejemplo: `"manuales/ventilador/manual-tecnico.pdf"`.
3. Si el campo se deja vacío (`""`), el botón muestra "Disponible próximamente".

## Publicación

El sitio se publica con **GitHub Pages** desde la rama `main`, carpeta raíz (*Settings → Pages*). No hay que instalar nada: son archivos HTML, CSS y JavaScript.
