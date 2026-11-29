/* ==========================================================
   CONTENIDO EDITABLE DE LOS EQUIPOS
   ----------------------------------------------------------
   - "descripcion" y "normativa": texto de cada sección.
     Si se deja vacío ("") se muestra un aviso de "contenido pendiente".
   - "manuales": ruta al archivo dentro de la carpeta /manuales.
     Si se deja vacío ("") el botón aparece como "Disponible próximamente".
     Ejemplo: tecnico: "manuales/ventilador/manual-tecnico.pdf"
   ========================================================== */

const ICONOS = {
  ventilador: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v7"/><path d="M12 10c-1.5 0-3-1.2-4.5-.6C5.4 10.2 4 13 4 16c0 2.4 1.4 4 3 4 1.9 0 3-1.6 3-3.5V12"/><path d="M12 10c1.5 0 3-1.2 4.5-.6 2.1.8 3.5 3.6 3.5 6.6 0 2.4-1.4 4-3 4-1.9 0-3-1.6-3-3.5V12"/></svg>',
  "bomba-jeringa": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m18 2 4 4"/><path d="m17 7 3-3"/><path d="M19 9 8.7 19.3a1 1 0 0 1-1.4 0l-2.6-2.6a1 1 0 0 1 0-1.4L15 5"/><path d="m9 11 4 4"/><path d="m5 19-3 3"/><path d="m14 4 6 6"/></svg>',
  monitor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M5 10h3l2-3 3 6 2-3h4"/></svg>',
  cama: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/><circle cx="9.5" cy="12" r="1.5"/></svg>'
};

const EQUIPOS = {
  ventilador: {
    nombre: "Ventilador",
    titulo: "Ventilador mecánico",
    descripcion: "",
    manuales: {
      tecnico: "",       // ej: "manuales/ventilador/manual-tecnico.pdf"
      capacitacion: ""   // ej: "manuales/ventilador/capacitacion-personal.pdf"
    },
    normativa: ""
  },
  "bomba-jeringa": {
    nombre: "Bomba de jeringa",
    titulo: "Bomba de infusión de jeringa",
    descripcion: "",
    manuales: { tecnico: "", capacitacion: "" },
    normativa: ""
  },
  monitor: {
    nombre: "Monitor",
    titulo: "Monitor multiparámetro",
    descripcion: "",
    manuales: { tecnico: "", capacitacion: "" },
    normativa: ""
  },
  cama: {
    nombre: "Cama",
    titulo: "Cama clínica UCI",
    descripcion: "",
    manuales: { tecnico: "", capacitacion: "" },
    normativa: ""
  }
};
