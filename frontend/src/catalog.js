export const categories = {
  Equipamiento: [
    "Herramientas manuales",
    "Herramientas eléctricas",
    "Instrumentos de medición",
    "PCB y prototipado",
    "Programadores y tarjetas",
    "Mecánica y montaje",
    "Almacenamiento y organización",
  ],
  Electrónicos: [
    "Componentes electrónicos pasivos",
    "Semiconductores",
    "Circuitos integrados",
    "Conectores y terminales",
    "Cables y conductores",
    "Alimentación y energía",
    "Interruptores y controles",
    "Displays e indicadores",
    "Sensores y transductores",
    "Actuadores",
    "RF y comunicación",
    "Protecciones y seguridad",
  ],
  Consumibles: ["Químicos (estaño, flux, alcohol)", "Repuestos electrónicos"],
  "Repuestos y Recuperación": [
    "Recuperación y reciclaje",
    "Software y documentación",
  ],
};

export const groups = Object.keys(categories);

/* Each group owns one ink, used only as a small swatch. */
export const groupInk = {
  Equipamiento: "#4A78A8",
  Electrónicos: "#3C8A57",
  Consumibles: "#B98216",
  "Repuestos y Recuperación": "#7A5CA3",
};

export const statuses = ["Nuevo", "En uso", "Mantenimiento", "Recuperado"];

export const customFieldSets = {
  "Herramientas manuales": ["Marca", "Material", "Tamaño o medida", "Mantenimiento"],
  "Herramientas eléctricas": ["Marca", "Modelo", "Voltaje", "Potencia", "Mantenimiento"],
  "Instrumentos de medición": [
    "Marca",
    "Modelo",
    "Rango",
    "Resolución",
    "Última calibración",
    "Próxima calibración",
    "Mantenimiento",
  ],
  "PCB y prototipado": ["Marca", "Material", "Dimensiones", "Número de capas"],
  "Programadores y tarjetas": ["Marca", "Modelo", "Interfaz o conexión", "Chips compatibles", "Voltaje"],
  "Mecánica y montaje": ["Marca", "Material", "Dimensiones", "Medida de rosca"],
  "Almacenamiento y organización": ["Marca", "Material", "Capacidad", "Dimensiones"],
  "Componentes electrónicos pasivos": [
    "Voltaje",
    "Tolerancia",
    "Encapsulado",
    "Coeficiente o potencia",
  ],
  Semiconductores: ["Voltaje", "Corriente", "Encapsulado", "Polaridad o tipo"],
  "Circuitos integrados": [
    "Voltaje de alimentación",
    "Corriente",
    "Tolerancia",
    "Encapsulado",
    "Número de pines",
  ],
  "Conectores y terminales": [
    "Corriente nominal",
    "Voltaje nominal",
    "Número de contactos",
    "Paso",
    "Tipo de montaje",
  ],
  "Cables y conductores": ["Voltaje", "Corriente", "Calibre", "Longitud", "Material conductor"],
  "Alimentación y energía": [
    "Voltaje de entrada",
    "Voltaje de salida",
    "Corriente máxima",
    "Potencia",
    "Tipo de batería",
  ],
  "Interruptores y controles": ["Voltaje", "Corriente", "Tipo de contacto", "Número de polos"],
  "Displays e indicadores": ["Voltaje", "Corriente", "Tamaño", "Resolución", "Interfaz"],
  "Sensores y transductores": [
    "Voltaje de alimentación",
    "Corriente",
    "Rango de medición",
    "Precisión o tolerancia",
    "Tipo de salida",
  ],
  Actuadores: ["Voltaje", "Corriente", "Potencia o torque", "Velocidad"],
  "RF y comunicación": ["Frecuencia", "Voltaje", "Corriente", "Impedancia", "Interfaz o protocolo"],
  "Protecciones y seguridad": [
    "Voltaje nominal",
    "Corriente nominal",
    "Corriente de disparo",
    "Tipo de protección",
  ],
  "Químicos (estaño, flux, alcohol)": ["Marca", "Composición", "Presentación", "Fecha de vencimiento"],
  "Repuestos electrónicos": ["Marca", "Modelo compatible", "Voltaje", "Corriente", "Encapsulado"],
  "Recuperación y reciclaje": ["Equipo de origen", "Estado de recuperación", "Componentes aprovechables"],
  "Software y documentación": ["Fabricante o autor", "Versión", "Licencia", "Ubicación del archivo"],
};

export const dateFields = new Set(["Última calibración", "Próxima calibración", "Fecha de vencimiento"]);
export const numberFields = new Set([
  "Número de capas",
  "Número de pines",
  "Número de contactos",
  "Número de polos",
]);

/** "out" when nothing is left, "low" when at or under a set minimum. */
export function stockState(item) {
  const quantity = Number(item.quantity ?? 0);
  const minimum = Number(item.min_stock ?? 0);
  if (quantity <= 0) return "out";
  if (minimum > 0 && quantity <= minimum) return "low";
  return "ok";
}

const dateFormat = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

export function formatDate(value) {
  if (!value) return null;
  const date = new Date(value.length === 10 ? `${value}T00:00:00` : value.replace(" ", "T"));
  return Number.isNaN(date.getTime()) ? value : dateFormat.format(date);
}

const moneyFormat = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 2 });
export function formatNumber(value) {
  return moneyFormat.format(Number(value ?? 0));
}
