const database = require("../config/database");
const { badRequest, sendError } = require("./products.controller");

const MAX_TEXT = 200;

function text(value, field, { required = false } = {}) {
  if (value == null || value === "") {
    if (required) throw badRequest(`El campo ${field} es obligatorio.`);
    return "";
  }
  if (typeof value !== "string") throw badRequest(`El campo ${field} debe ser texto.`);
  const trimmed = value.trim();
  if (required && !trimmed) throw badRequest(`El campo ${field} es obligatorio.`);
  if (trimmed.length > MAX_TEXT) throw badRequest(`El campo ${field} es demasiado largo.`);
  return trimmed;
}

const setPlace = database.prepare(
  "INSERT INTO containers (key, place) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET place = excluded.place",
);
const clearPlace = database.prepare("DELETE FROM containers WHERE key = ?");
const getPlace = database.prepare("SELECT place FROM containers WHERE key = ?");
const moveItem = database.prepare("UPDATE items SET location = ? WHERE id = ?");

function savePlace(key, place) {
  if (place) setPlace.run(key, place);
  else clearPlace.run(key);
}

function getContainers(request, response) {
  try {
    response.json(database.prepare("SELECT key, place FROM containers ORDER BY key").all());
  } catch (error) {
    sendError(response, error);
  }
}

function updateContainer(request, response) {
  try {
    const key = text(request.params.key, "key", { required: true });
    const place = text(request.body?.place, "place");
    savePlace(key, place);
    response.json({ key, place });
  } catch (error) {
    sendError(response, error);
  }
}

/* Renames a container: every item gets its new location and the container's
   place moves to the new key, all in one transaction. */
const renameAll = database.transaction((from, to, items, place) => {
  for (const { id, location } of items) {
    if (moveItem.run(location, id).changes === 0) {
      throw badRequest(`El artículo ${id} no existe.`);
    }
  }
  if (from !== to) clearPlace.run(from);
  savePlace(to, place);
});

function renameContainer(request, response) {
  try {
    const body = request.body || {};
    const from = text(body.from, "from", { required: true });
    const to = text(body.to, "to", { required: true });
    if (!Array.isArray(body.items) || body.items.length === 0) {
      throw badRequest("Indica los artículos del contenedor.");
    }
    const items = body.items.map((item) => {
      const id = Number(item?.id);
      if (!Number.isSafeInteger(id) || id < 1) throw badRequest("ID de artículo no válido.");
      return { id, location: text(item.location, "location", { required: true }) };
    });
    // Keep the old place unless a new one is sent.
    const place =
      body.place === undefined ? getPlace.get(from)?.place || getPlace.get(to)?.place || "" : text(body.place, "place");
    renameAll(from, to, items, place);
    response.json({ key: to, place });
  } catch (error) {
    sendError(response, error);
  }
}

module.exports = { getContainers, updateContainer, renameContainer };
