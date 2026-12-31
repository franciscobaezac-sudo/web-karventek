const BASE_IG = ["https://instagram.com", "karventek_automotriz"].join("/");
const BASE_WA = ["https://wa.me", ""].join("/");

export const EMPRESA = {
  nombre: "Karventek Automotriz",
  dominio: "www.karventek.cl",
  correo: "contacto@karventek.cl",
  instagram: `${BASE_IG}/`,
  instagramUsuario: "@karventek_automotriz",
  whatsappTaller: "56977493609",
  whatsappVentas: "56937525353",
  horario: "Lunes a viernes de 09:00 a 18:30 hrs",
};

export const SERVICIOS = [
  {
    id: "mantencion",
    titulo: "Mantención por kilometraje",
    precio: "Desde $69.990",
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
    precio: "$69.900",
    resumen:
      "Revisión completa antes de comprar un vehículo usado para evitar fallas ocultas y gastos sorpresa.",
    puntos: [
      "Escáner electrónico multimarca",
      "Revisión de frenos, tren delantero y fugas",
      "Informe claro sin tecnicismos",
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
    imagen: "/ig/trabajo-1.webp",
    titulo: "Mantención completa con respaldo fotográfico",
    url: `${BASE_IG}/`,
  },
  {
    id: "ig-2",
    imagen: "/ig/trabajo-2.webp",
    titulo: "Inspección precompra antes de cerrar trato",
    url: `${BASE_IG}/`,
  },
  {
    id: "ig-3",
    imagen: "/ig/trabajo-3.webp",
    titulo: "Nuevo ingreso revisado en taller",
    url: `${BASE_IG}/`,
  },
];

export const linkWhatsapp = (numero, mensaje) =>
  `${BASE_WA}${numero}?text=${encodeURIComponent(mensaje)}`;
