/* Containers group drawers by where they physically live.
   - A location that starts with a piece of furniture ("Gabetero A3",
     "Estante 2") joins one container per kind of furniture: "Gabeteros".
   - Any other location is its own container: "CAJA-P1", "Caja p1" and
     "caja p1" all land in CAJA-P1.
   - New locations create new containers automatically. */

const furniture = {
  gabetero: "Gabeteros",
  gavetero: "Gabeteros",
  gaveta: "Gavetas",
  cajonera: "Cajoneras",
  cajon: "Cajones",
  estante: "Estantes",
  estanteria: "Estanterías",
  repisa: "Repisas",
  armario: "Armarios",
  rack: "Racks",
  mueble: "Muebles",
};

export const NO_LOCATION = "__sin-ubicacion";

const plain = (text) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLocaleLowerCase("es");

export function containerOf(location) {
  const value = (location || "").trim();
  if (!value) return { key: NO_LOCATION, name: "Sin ubicación" };
  const first = plain(value.split(/[\s\-_/.]+/)[0]);
  if (furniture[first]) {
    const position = value.replace(/^[^\s\-_/.]+[\s\-_/.]*/, "");
    const word = value.match(/^[^\s\-_/.]+/)[0];
    return { key: `mueble:${first}`, name: furniture[first], position: position || value, prefill: `${word} ` };
  }
  const name = value.toLocaleUpperCase("es").replace(/[\s_]+/g, "-").replace(/-+/g, "-");
  return { key: `lugar:${plain(name)}`, name, prefill: name };
}

/** The name the user edits: "CAJA-P1" for a box, "Gabetero" for furniture. */
export function editableName(container) {
  return (container.prefill || "").trim();
}

/** New location for an item when its container is renamed.
    Furniture keeps the position: "Gabetero A3" -> "Cajonera A3". */
export function renameLocation(location, newName) {
  const name = newName.trim();
  const { key } = containerOf(location);
  if (!key.startsWith("mueble:")) return name;
  const position = (location || "").trim().replace(/^[^\s\-_/.]+[\s\-_/.]*/, "");
  return position ? `${name} ${position}` : name;
}

const collator = new Intl.Collator("es", { numeric: true, sensitivity: "base" });

/** Splits already-sorted items into containers, keeping item order inside each. */
export function groupByContainer(items) {
  const map = new Map();
  for (const item of items) {
    const { key, name } = containerOf(item.location);
    if (!map.has(key)) map.set(key, { key, name, prefill: containerOf(item.location).prefill || "", items: [] });
    map.get(key).items.push(item);
  }
  return [...map.values()].sort(
    (a, b) =>
      (a.key === NO_LOCATION) - (b.key === NO_LOCATION) ||
      (a.key.startsWith("mueble:")) - (b.key.startsWith("mueble:")) ||
      collator.compare(a.name, b.name),
  );
}

export const DEFAULT_COLOR = "#3b566f";

export const presetColors = [
  { name: "Acero", value: "#3b566f" },
  { name: "Grafito", value: "#3d434a" },
  { name: "Azul", value: "#2b4f86" },
  { name: "Verde", value: "#2f5d4a" },
  { name: "Oliva", value: "#5a6330" },
  { name: "Ocre", value: "#8a5a1c" },
  { name: "Burdeos", value: "#6b2e35" },
  { name: "Violeta", value: "#4f3f78" },
];

/** Header text colour that stays readable on the chosen background. */
export function inkOn(hex) {
  const n = parseInt(hex.slice(1), 16);
  const channel = (c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  const lum = 0.2126 * channel(n >> 16) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
  return lum > 0.32 ? "#1a232b" : "#ffffff";
}

const STORAGE_KEY = "inventario.contenedores";

export function loadPrefs() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return { colors: saved?.colors || {}, collapsed: saved?.collapsed || {} };
  } catch {
    return { colors: {}, collapsed: {} };
  }
}

export function savePrefs(prefs) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    /* private mode: preferences last for this visit only */
  }
}
