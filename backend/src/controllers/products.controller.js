const database = require("../config/database");

const itemFields = [
  "group_name",
  "category",
  "subcategory",
  "item_type",
  "name",
  "reference_model",
  "main_spec",
  "package_format",
  "quantity",
  "unit",
  "status",
  "location",
  "min_stock",
  "unit_price",
  "purchase_url",
  "acquisition_date",
  "notes",
  "custom_fields",
];

function badRequest(message) {
  const error = new Error(message);
  error.status = 400;
  return error;
}

function sendError(response, error) {
  const status =
    error.status || (error.code?.startsWith("SQLITE_CONSTRAINT") ? 400 : 500);
  response
    .status(status)
    .json({
      error: status === 500 ? "Error interno del servidor" : error.message,
    });
}

function parseCustomFields(value) {
  if (value == null) return null;

  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

function serializeCustomFields(value) {
  if (value == null) return null;

  if (typeof value === "string") {
    try {
      JSON.parse(value);
      return value;
    } catch {
      throw badRequest("custom_fields debe contener JSON válido.");
    }
  }

  if (typeof value === "object" && !Array.isArray(value)) {
    return JSON.stringify(value);
  }

  throw badRequest("custom_fields debe ser un objeto JSON.");
}

function formatItem(item) {
  if (!item) return item;
  return { ...item, custom_fields: parseCustomFields(item.custom_fields) };
}

function getItemId(value) {
  const id = Number(value);
  if (!Number.isSafeInteger(id) || id < 1) {
    throw badRequest("El ID debe ser un entero positivo.");
  }
  return id;
}

function normalizePurchaseUrl(value) {
  if (value == null || value === "") return null;
  if (typeof value !== "string") throw badRequest("purchase_url debe ser texto.");
  const text = value.trim();
  if (!text) return null;
  let url;
  try {
    url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(text) ? text : `https://${text}`);
  } catch {
    throw badRequest("El enlace de compra no es una dirección web válida.");
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw badRequest("El enlace de compra debe empezar por http:// o https://.");
  }
  return url.href;
}

function getFields(body) {
  const fields = {};
  for (const field of itemFields) {
    if (Object.hasOwn(body, field)) {
      fields[field] =
        field === "custom_fields"
          ? serializeCustomFields(body[field])
          : field === "purchase_url"
            ? normalizePurchaseUrl(body[field])
            : body[field];
    }
  }
  return fields;
}

function getItems(request, response) {
  try {
    const group = request.query.group;
    const items =
      typeof group === "string"
        ? database
            .prepare("SELECT * FROM items WHERE group_name = ? ORDER BY id")
            .all(group)
        : database.prepare("SELECT * FROM items ORDER BY id").all();

    response.json(items.map(formatItem));
  } catch (error) {
    sendError(response, error);
  }
}

function getItemById(request, response) {
  try {
    const id = getItemId(request.params.id);
    const item = database.prepare("SELECT * FROM items WHERE id = ?").get(id);

    if (!item) {
      return response.status(404).json({ error: "Ítem no encontrado." });
    }

    response.json(formatItem(item));
  } catch (error) {
    sendError(response, error);
  }
}

function createItem(request, response) {
  try {
    const body = request.body;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      throw badRequest("El cuerpo debe ser un objeto JSON.");
    }

    for (const field of ["group_name", "category", "name"]) {
      if (typeof body[field] !== "string" || !body[field].trim()) {
        throw badRequest(`El campo ${field} es obligatorio.`);
      }
    }

    const fields = getFields(body);
    const columns = Object.keys(fields);
    const placeholders = columns.map(() => "?").join(", ");
    const values = columns.map((column) => fields[column]);
    const result = database
      .prepare(
        `INSERT INTO items (${columns.join(", ")}) VALUES (${placeholders})`,
      )
      .run(...values);
    const item = database
      .prepare("SELECT * FROM items WHERE id = ?")
      .get(result.lastInsertRowid);

    response.status(201).json(formatItem(item));
  } catch (error) {
    sendError(response, error);
  }
}

function updateItem(request, response) {
  try {
    const id = getItemId(request.params.id);
    const body = request.body;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      throw badRequest("El cuerpo debe ser un objeto JSON.");
    }

    const fields = getFields(body);
    const columns = Object.keys(fields);
    if (columns.length === 0) {
      throw badRequest("Indica al menos un campo válido para actualizar.");
    }

    const assignments = columns.map((column) => `${column} = ?`).join(", ");
    const result = database
      .prepare(`UPDATE items SET ${assignments} WHERE id = ?`)
      .run(...columns.map((column) => fields[column]), id);

    if (result.changes === 0) {
      return response.status(404).json({ error: "Ítem no encontrado." });
    }

    const item = database.prepare("SELECT * FROM items WHERE id = ?").get(id);
    response.json(formatItem(item));
  } catch (error) {
    sendError(response, error);
  }
}

function deleteItem(request, response) {
  try {
    const id = getItemId(request.params.id);
    const result = database.prepare("DELETE FROM items WHERE id = ?").run(id);

    if (result.changes === 0) {
      return response.status(404).json({ error: "Ítem no encontrado." });
    }

    response.status(204).end();
  } catch (error) {
    sendError(response, error);
  }
}

module.exports = { getItems, getItemById, createItem, updateItem, deleteItem, badRequest, sendError };
