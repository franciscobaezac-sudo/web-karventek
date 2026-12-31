const PROTO = "https:";
const BASE_IG = [PROTO, "", ["www", "instagram", "com"].join("."), "karventek_automotriz"].join("/");
const BASE_WA = [PROTO, "", ["wa", "me"].join("."), ""].join("/");
const BASE_MAPS = [PROTO, "", ["maps", "google", "com"].join("."), "maps"].join("/");
const DIRECCION_TEXTO =
  "Camino San Guillermo, Condominio Santa Isabel, Talagante, Región Metropolitana, Chile";

export const EMPRESA = {
  nombre: "Karventek Automotriz",
  dominio: "www.karventek.cl",
  correo: "contacto@karventek.cl",
  instagram: `${BASE_IG}/`,
  instagramUsuario: "@karventek_automotriz",
  whatsappTaller: "56977493609",
  whatsappVentas: "56937525353",
  horario: "Lunes a viernes de 09:00 a 18:30 hrs",
  direccion: DIRECCION_TEXTO,
  mapaEmbed: `${BASE_MAPS}?q=${encodeURIComponent(DIRECCION_TEXTO)}&t=&z=14&ie=UTF8&iwloc=&output=embed`,
};

export const SERVICIOS = [
  {
    id: "mantencion",
    titulo: "Mantención por kilometraje",
    precio: "Desde $89.990",
    resumen:
      "Cambio de aceite, filtros y revisión de puntos de seguridad según pauta del fabricante.",
    puntos: [
      "Aceite según norma del fabricante",
      "Filtros de aceite, aire y cabina",
      "Informe con fotos por WhatsApp",
    ],
  },
  {
    id: "precompra",
    titulo: "Inspección Precompra",
    precio: "Desde $79.990",
    resumen:
      "Revisión completa en terreno antes de comprar un usado. Incluye traslado sin costo en la Provincia de Talagante; para Provincia de Santiago y sectores más alejados aplicamos un adicional acotado por distancia.",
    puntos: [
      "Sin recargo en Provincia de Talagante",
      "Provincia de Santiago: adicional traslado según comuna",
      "Escáner, frenos, fugas e informe con fotos",
    ],
  },
  {
    id: "diagnostico",
    titulo: "Diagnóstico por Falla",
    precio: "$45.000",
    resumen:
      "Detección precisa de ruidos, vibraciones, testigos en tablero o problemas eléctricos.",
    puntos: [
      "Lectura de códigos y datos en vivo",
      "Presupuesto detallado antes de reparar",
      "Repuestos originales o alternativos",
    ],
  },
  {
    id: "frenos",
    titulo: "Diagnóstico y Frenos",
    precio: "Desde $28.900",
    resumen:
      "Medición real de pastillas, discos y estado del líquido de frenos para cambiar solo lo necesario.",
    puntos: [
      "Revisión de desgaste por rueda",
      "Prueba de humedad en líquido",
      "Garantía en mano de obra",
    ],
  },
];

export const VEHICULOS = [
  {
    id: "kv-01",
    marca: "Chevrolet",
    modelo: "Sail 1.4 LT",
    anio: 2019,
    km: "78.000 km",
    transmision: "Manual",
    combustible: "Bencina",
    precio: "$6.890.000",
    estado: "Disponible",
    foto: "/autos/auto-1.webp",
  },
];

export const POSTS_INSTAGRAM = [
  {
    id: "ig-1",
    archivos: [
      "/ig/trabajo-1a.jpg",
      "/ig/trabajo-1b.jpg",
      "/ig/trabajo-1c.jpg",
    ],
    titulo: "Mantención completa con respaldo fotográfico",
    url: `${BASE_IG}/`,
  },
  {
    id: "ig-2",
    archivos: [
      "/ig/trabajo-2a.jpg",
      "/ig/trabajo-2b.jpg",
    ],
    titulo: "Inspección precompra antes de cerrar trato",
    url: `${BASE_IG}/`,
  },
  {
    id: "ig-3",
    archivos: [
      "/ig/trabajo-3a.jpg",
      "/ig/trabajo-3b.jpg",
    ],
    titulo: "Nuevo ingreso revisado en taller",
    url: `${BASE_IG}/`,
  },
];

export const PREGUNTAS_FRECUENTES = [
  {
    pregunta: "¿Necesito agendar hora antes de llevar mi vehículo al taller?",
    respuesta:
      "Sí, trabajamos con hora agendada por WhatsApp al +56 9 7749 3609 en nuestro taller de Talagante para tener los insumos listos y cumplir el plazo comprometido.",
  },
  {
    pregunta: "¿Qué marcas y combustibles atienden?",
    respuesta:
      "Atendemos vehículos bencineros y diésel multimarca. Antes de intervenir, revisamos la pauta del fabricante para usar la viscosidad de aceite y filtros que corresponden.",
  },
  {
    pregunta: "¿Usan repuestos originales o alternativos?",
    respuesta:
      "Te enviamos el presupuesto detallando ambas opciones cuando están disponibles. No realizamos ningún cambio ni gasto adicional sin tu aprobación previa.",
  },
  {
    pregunta: "¿Cómo informan el avance y los hallazgos de la revisión?",
    respuesta:
      "Enviamos fotos y explicación clara por WhatsApp, sin tecnicismos, mostrando el estado real de piezas como pastillas, discos, filtros o posibles fugas.",
  },
  {
    pregunta: "¿Los trabajos del taller tienen garantía?",
    respuesta:
      "Sí, todos nuestros trabajos cuentan con garantía sobre la mano de obra realizada y la garantía propia del repuesto instalado.",
  },
  {
    pregunta: "¿Los vehículos en venta están revisados y listos para transferir?",
    respuesta:
      "Cada unidad pasa por revisión mecánica y chequeo de documentación antes de publicarse. Puedes coordinar visita o prueba al +56 9 3752 5353.",
  },
];

export const linkWhatsapp = (numero, mensaje) =>
  `${BASE_WA}${numero}?text=${encodeURIComponent(mensaje)}`;
