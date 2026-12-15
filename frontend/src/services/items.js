const itemsUrl =
  import.meta.env.VITE_API_URL || "/api/items";

async function request(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    const result = await response.json().catch(() => ({}));
    throw new Error(result.error || `Error HTTP ${response.status}`);
  }
  if (response.status === 204) return null;
  return response.json();
}

function sendJson(url, method, body) {
  return request(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

export function getItems() {
  return request(itemsUrl);
}

export function createItem(item) {
  return sendJson(itemsUrl, "POST", item);
}

export function updateItem(id, changes) {
  return sendJson(`${itemsUrl}/${id}`, "PUT", changes);
}

export function deleteItem(id) {
  return request(`${itemsUrl}/${id}`, { method: "DELETE" });
}

const containersUrl = itemsUrl.replace(/items$/, "containers");

export function getContainers() {
  return request(containersUrl);
}

export function updateContainerPlace(key, place) {
  return sendJson(`${containersUrl}/${encodeURIComponent(key)}`, "PUT", { place });
}

export function renameContainer(change) {
  return sendJson(`${containersUrl}/rename`, "POST", change);
}
