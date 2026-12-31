const PROTO = "https:";
const BASE_IG = [PROTO, "", ["www", "instagram", "com"].join("."), "karventek_automotriz"].join("/");
const BASE_WA = [PROTO, "", ["wa", "me"].join("."), ""].join("/");
const BASE_MAPS = [PROTO, "", ["maps", "google", "com"].join("."), "maps"].join("/");
const DIRECCION_TEXTO =
  "Camino San Guillermo, Condominio Santa Isabel, Talagante, Región Metropolitana, Chile";

const serieFotos = (numero, letras) =>
  letras.split("").map((letra) => `/ig/trabajo-${numero}${letra}.jpg`);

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
      "Cambio de aceite y filtros según pauta del fabricante, con soporte integral: revisión visual completa, salud de batería con instrumento, escáner profesional con informe, revisión de niveles y estado de líquidos medido con instrumentos.",
    puntos: [
      "Aceite y filtros según norma del fabricante",
      "Revisión visual completa y niveles al día",
      "Salud de batería medida con instrumento",
      "Escáner profesional con informe técnico",
      "Estado de líquidos evaluado con instrumentos",
      "Acompañamiento y fotos claras por WhatsApp",
    ],
  },
  {
    id: "precompra",
    titulo: "Inspección Precompra",
    precio: "Desde $79.990",
    resumen:
      "Evaluación integral en terreno para respaldar tu compra antes de cerrar trato: revisión visual completa, salud de batería y estado de líquidos con instrumentos, niveles y escáner profesional con informe.",
    puntos: [
      "Provincia de Talagante: $79.990 traslado incluido",
      "Santiago según anillo: +$15.000 a +$30.000",
      "Revisión visual completa y chequeo de niveles",
      "Salud de batería medida con instrumento",
      "Escáner profesional con informe detallado",
      "Estado de líquidos evaluado con instrumentos",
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
        sector: "Santiago centro y pericentro (Santiago, Estación Central, Quinta Normal, La Florida, Puente Alto, Macul, Ñuñoa)",
        detalle: "Adicional traslado +$20.000",
        valor: "$99.990",
      },
      {
        sector: "Sector oriente y norte lejano (Providencia, Las Condes, Vitacura, Lo Barnechea, Huechuraba, Quilicura, Colina)",
        detalle: "Adicional traslado +$25.000 a +$30.000",
        valor: "$104.990 a $109.990",
      },
    ],
  },
  {
    id: "diagnostico",
    titulo: "Diagnóstico por Falla",
    precio: "$45.000",
    resumen:
      "Apoyo técnico completo frente a ruidos, vibraciones, testigos encendidos o fallas eléctricas: revisión visual completa, niveles, salud de batería y estado de líquidos con instrumentos, más escáner profesional con informe antes de presupuestar.",
    puntos: [
      "Escáner profesional con informe de códigos",
      "Revisión visual completa y chequeo de niveles",
      "Salud de batería medida con instrumento",
      "Estado de líquidos evaluado con instrumentos",
      "Presupuesto transparente antes de reparar",
      "Alternativas de repuestos originales o alternativos",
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
      "Prueba de humedad en líquido con instrumento",
      "Garantía en mano de obra",
    ],
  },
  {
    id: "traslado",
    titulo: "Retiro y Traslado (Carro Romano)",
    precio: "Desde $20.000",
    resumen:
      "Carro tipo romano propio con valor preferencial para clientes de taller. Para automáticos que requieren cama baja o tracción AWD/4x4, coordinamos grúa rampa con proveedor externo.",
    puntos: [
      "Talagante $20.000 · Peñaflor/El Monte/Isla $25.000",
      "15% dcto. en el segundo tramo (retiro + entrega)",
      "Automáticos/AWD: coordinación con grúa rampa externa",
    ],
    tituloTarifas: "Ver valores por tramo en carro tipo romano (solo ida)",
    tarifas: [
      {
        sector: "Talagante urbano y Condominio Santa Isabel",
        detalle: "Solo traslado: $30.000",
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
        detalle: "Solo traslado: $60.000",
        valor: "$45.000 cliente taller",
      },
      {
        sector: "Resto de Santiago (+ $1.000 por km extra)",
        detalle: "Solo traslado: desde $70.000",
        valor: "Desde $55.000 taller",
      },
    ],
    notaTarifas:
      "Autos automáticos de tracción trasera, AWD / 4x4 permanente, híbridos/eléctricos o con caja trabada en P requieren grúa rampa (cama baja), la cual coordinamos con proveedor externo de confianza.",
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
