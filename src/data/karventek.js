export const EMPRESA = {
  nombre: "Karventek Automotriz",
  whatsappTaller: "56977493609",
  whatsappVentas: "56937525353",
  correo: "contacto@karventek.cl",
  horario: "Lunes a viernes de 09:00 a 18:30 hrs",
  instagram: "https://instagram.com",
  instagramUsuario: "@karventek",
};

export const SERVICIOS = [
  {
    id: "mantencion",
    titulo: "Mantención por kilometraje",
    precio: "Desde $69.990",
    resumen: "Cambio de aceite, filtros y revisión de puntos de seguridad según pauta del fabricante.",
    puntos: [
      "Aceite y filtros según norma",
      "Revisión de frenos y fluidos",
      "Respaldo fotográfico del trabajo",
    ],
  },
  {
    id: "escaner",
    titulo: "Diagnóstico con escáner",
    precio: "Desde $25.000",
    resumen: "Lectura de códigos de falla y revisión de sensores explicada en palabras simples.",
    puntos: [
      "Lectura electrónica multimarca",
      "Informe claro de fallas activas",
      "Presupuesto antes de reparar",
    ],
  },
  {
    id: "precompra",
    titulo: "Inspección precompra",
    precio: "Desde $45.000",
    resumen: "Revisión mecánica y electrónica antes de comprar un vehículo usado.",
    puntos: [
      "Escáner y prueba en ruta",
      "Revisión de tren delantero y frenos",
      "Fotos reales de hallazgos",
    ],
  },
];

export const VEHICULOS = [
  {
    id: 1,
    estado: "Disponible",
    marca: "Peugeot",
    modelo: "208 Active",
    anio: 2021,
    km: "48.000 km",
    transmision: "Manual",
    combustible: "Bencina",
    precio: "$9.490.000",
    foto: "/autos/auto-1.webp",
  },
];

export const POSTS_INSTAGRAM = [
  {
    id: 1,
    titulo: "Mantención completa y revisión de frenos",
    imagen: "/ig/trabajo-1.webp",
    url: "https://instagram.com",
  },
  {
    id: 2,
    titulo: "Diagnóstico electrónico multimarca",
    imagen: "/ig/trabajo-2.webp",
    url: "https://instagram.com",
  },
  {
    id: 3,
    titulo: "Inspección precompra en terreno",
    imagen: "/ig/trabajo-3.webp",
    url: "https://instagram.com",
  },
];

export const linkWhatsapp = (numero, mensaje) =>
  `https://wa.me{numero}?text=${encodeURIComponent(mensaje)}`;
