const PROTO = "https:";
const BASE_IG = [PROTO, "", ["www", "instagram", "com"].join("."), "karventek_automotriz"].join("/");
const BASE_WA = [PROTO, "", ["wa", "me"].join("."), ""].join("/");
const BASE_MAPS = [PROTO, "", ["maps", "google", "com"].join("."), "maps"].join("/");
const DIRECCION_TEXTO =
  "Camino San Guillermo, Condominio Santa Isabel, Talagante, Región Metropolitana, Chile";

const serieFotos = (numero, letras) =>
  letras.split("").map((letra) => `/ig/trabajo-${numero}${letra}.jpg`);

const fotosAuto = (numero, cantidad) =>
  Array.from({ length: cantidad }, (_, i) => `/autos/auto-${numero} (${i + 1}).jpg`);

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
      "Cambio de aceite y filtros según pauta del fabricante, con soporte integral e instrumentos. Incluye chequeo de niveles y escáner preventivo gratis a los 5.000 km o 6 meses.",
    puntos: [
      "Aceite y filtros según norma del fabricante",
      "Revisión visual completa y niveles al día",
      "Salud de batería medida con instrumento",
      "Escáner profesional con informe técnico",
      "Estado de líquidos evaluado con instrumentos",
      "Chequeo gratis a los 5.000 km o 6 meses",
    ],
  },
  {
    id: "precompra",
    titulo: "Inspección Precompra",
    precio: "Desde $79.990",
    resumen:
      "Evaluación integral en terreno antes de cerrar trato (tope máximo $99.990 en toda la RM). Si el primer auto no te convence, tu 2ª inspección dentro del mismo mes tiene $15.000 de descuento.",
    puntos: [
      "Provincia de Talagante: $79.990 traslado incluido",
      "Tope máximo en toda la RM: $99.990",
      "2ª inspección en el mes: -$15.000 de dcto.",
      "Revisión visual completa y chequeo de niveles",
      "Salud de batería y líquidos con instrumentos",
      "Escáner profesional con informe detallado",
    ],
    tituloTarifas: "Ver valores de visita por sector (Región Metropolitana)",
    tarifas: [
      {
        sector: "Provincia de Talagante (Talagante, Peñaflor, El Monte, Isla de Maipo, Padre Hurtado)",
        detalle: "Traslado incluido ($0)",
        valor: "$79.990",
      },
      {
        sector: "Anillo cercano (Maipú, Cerrillos, Melipilla, Calera de Tango, San Bernardo)",
        detalle: "Adicional traslado +$15.000",
        valor: "$94.990",
      },
      {
        sector: "Resto de Santiago (Centro, Sur, Oriente y Norte de la RM)",
        detalle: "Tarifa tope preferencial (+$20.000)",
        valor: "$99.990",
      },
    ],
    notaTarifas:
      "Beneficio comprador seguro: si descartas el primer vehículo tras nuestro informe, obtienes $15.000 de descuento en la segunda inspección realizada dentro del mismo mes.",
  },
  {
    id: "diagnostico",
    titulo: "Diagnóstico por Falla",
    precio: "$45.000",
    resumen:
      "Apoyo técnico completo frente a ruidos, vibraciones, testigos encendidos o fallas eléctricas. Si reparas con nosotros dentro de 15 días, abonamos $20.000 directo a tu presupuesto.",
    puntos: [
      "$20.000 abonables si reparas en 15 días",
      "Escáner profesional con informe de códigos",
      "Revisión visual completa y chequeo de niveles",
      "Salud de batería medida con instrumento",
      "Estado de líquidos evaluado con instrumentos",
      "Repuestos originales o alternativos a elección",
    ],
  },
  {
    id: "frenos",
    titulo: "Diagnóstico y Frenos",
    precio: "Desde $28.900",
    resumen:
      "Medición real de pastillas, discos y estado del líquido de frenos para cambiar solo lo necesario. Descontamos el 100% de la revisión si realizas el cambio de pastillas o discos con nosotros.",
    puntos: [
      "100% descontable al cambiar pastillas o discos",
      "Prueba de humedad en líquido con instrumento",
      "Garantía en mano de obra",
    ],
  },
  {
    id: "traslado",
    titulo: "Retiro y Traslado (Carro Romano)",
    precio: "Desde $20.000",
    resumen:
      "Carro tipo romano propio con tarifa preferencial para clientes de taller y retiro gratis dentro de Talagante en trabajos sobre $180.000. Para automáticos que requieren cama baja o AWD/4x4, coordinamos grúa rampa externa.",
    puntos: [
      "Retiro gratis en Talagante sobre $180.000",
      "15% dcto. en el segundo tramo (retiro + entrega)",
      "Automáticos/AWD: coordinación con grúa rampa externa",
    ],
    tituloTarifas: "Ver valores por tramo en carro tipo romano (solo ida)",
    tarifas: [
      {
        sector: "Talagante urbano y Condominio Santa Isabel",
        detalle: "Gratis en órdenes sobre $180.000 · Solo traslado: $30.000",
        valor: "$20.000 cliente taller",
      },
      {
        sector: "Peñaflor, El Monte e Isla de Maipo",
        detalle: "Solo traslado: $35.000",
        valor: "$25.000 cliente taller",
      },
      {
        sector: "Padre Hurtado, Calera de Tango y Melipilla",
        detalle: "Solo traslado: $45.000",
        valor: "$35.000 cliente taller",
      },
      {
        sector: "Maipú, Cerrillos y San Bernardo",
        detalle: "Solo traslado: $50.000",
        valor: "$35.000 cliente taller",
      },
      {
        sector: "Resto de Santiago (+ $1.000 por km extra)",
        detalle: "Solo traslado: desde $65.000",
        valor: "Desde $50.000 taller",
      },
    ],
    notaTarifas:
      "Autos automáticos de tracción trasera, AWD / 4x4 permanente, híbridos/eléctricos o con caja trabada en P requieren grúa rampa (cama baja), la cual coordinamos con proveedor externo de confianza.",
  },
];

export const VEHICULOS = [
  {
    id: "kv-01",
    marca: "Infiniti",
    modelo: "Q50 2.0 AUT",
    anio: 2016,
    km: "Consultar km",
    transmision: "Automático",
    combustible: "Bencina",
    color: "Azul",
    procedencia: "Japón",
    sello: "Sello verde",
    precio: "Consultar valor",
    estado: "Disponible",
    foto: "/autos/auto-1 (1).jpg",
    fotos: fotosAuto(1, 16),
  },
];

export const POSTS_INSTAGRAM = [
  {
    id: "ig-1",
    archivos: serieFotos(1, "abcdefghijkl"),
    titulo: "Mantención completa con respaldo fotográfico",
    url: `${BASE_IG}/`,
  },
  {
    id: "ig-2",
    archivos: serieFotos(2, "abcdefghijklmno"),
    titulo: "Inspección precompra antes de cerrar trato",
    url: `${BASE_IG}/`,
  },
  {
    id: "ig-3",
    archivos: serieFotos(3, "abcdefgh"),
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
    pregunta: "¿Qué promociones y descuentos tienen vigentes en el taller?",
    respuesta:
      "En mantención por kilometraje incluimos chequeo de niveles y escáner preventivo gratis a los 5.000 km o 6 meses. En diagnóstico por falla abonamos $20.000 si reparas dentro de 15 días, en frenos descontamos el 100% de la revisión al cambiar pastillas o discos, y dentro de Talagante el retiro en carro romano es gratis en órdenes sobre $180.000.",
  },
  {
    pregunta: "¿Qué incluye la Inspección Precompra y cuánto cuesta fuera de Talagante?",
    respuesta:
      "Incluye revisión visual completa, chequeo de niveles, salud de batería y estado de líquidos con instrumentos, más escáner profesional con informe. Cuesta $79.990 sin recargo en la Provincia de Talagante y tiene un tope máximo de $99.990 en toda la Región Metropolitana. Si descartas el primer auto, tienes $15.000 de descuento en la segunda revisión del mismo mes.",
  },
  {
    pregunta: "¿Cuándo se puede trasladar un auto en carro tipo romano y qué pasa con los automáticos?",
    respuesta:
      "El carro tipo romano es seguro cuando las ruedas motrices van montadas sobre el carro (como la mayoría de los tracción delantera) y tiene 15% de descuento en el segundo tramo si pides retiro y entrega. En automáticos de tracción trasera, AWD / 4x4 permanente, híbridos/eléctricos o con caja trabada en P, coordinamos grúa rampa (cama baja) con un proveedor externo de confianza para proteger la transmisión.",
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
