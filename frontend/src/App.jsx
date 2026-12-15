import { useEffect, useMemo, useRef, useState } from "react";
import {
  createItem,
  deleteItem,
  getContainers,
  getItems,
  renameContainer,
  updateContainerPlace,
  updateItem,
} from "./services/items.js";
import { formatNumber, groupInk, groups, stockState } from "./catalog.js";
import { AlertIcon, ChevronIcon, DrawerIcon, PinIcon, PlusIcon, SearchIcon, SettingsIcon } from "./icons.jsx";
import { DEFAULT_COLOR, containerOf, groupByContainer, inkOn, loadPrefs, renameLocation, savePrefs } from "./containers.js";
import ContainerSettings from "./components/ContainerSettings.jsx";
import ItemDetail from "./components/ItemDetail.jsx";
import ItemForm from "./components/ItemForm.jsx";
import "./App.css";

const collator = new Intl.Collator("es", { numeric: true, sensitivity: "base" });
const sorters = {
  location: (a, b) =>
    (a.location ? 0 : 1) - (b.location ? 0 : 1) ||
    collator.compare(a.location || "", b.location || "") ||
    collator.compare(a.name, b.name),
  name: (a, b) => collator.compare(a.name, b.name),
  recent: (a, b) => b.id - a.id,
};

function Drawer({ item, selected, onOpen }) {
  const state = stockState(item);
  const code = containerOf(item.location).position;
  const sub = [item.reference_model || item.main_spec, item.status !== "Nuevo" ? item.status : null]
    .filter(Boolean)
    .join(" · ");
  return (
    <li className={selected ? "drawer is-selected" : "drawer"}>
      <button type="button" className="drawer-face" data-item-id={item.id} onClick={() => onOpen(item)}>
        <span className="label-card">
          {code && <span className="drawer-code">{code}</span>}
          <span className="drawer-name">{item.name}</span>
          {sub && <span className="drawer-sub">{sub}</span>}
          <span className="drawer-foot">
            <span className={`drawer-qty stock-${state}`}>
              {formatNumber(item.quantity)}
              <small>{item.unit === "Unidades" || !item.unit ? (Number(item.quantity) === 1 ? "ud" : "uds") : item.unit.toLocaleLowerCase("es")}</small>
            </span>
            {state === "out" && <span className="tag tag-out">Agotado</span>}
            {state === "low" && <span className="tag tag-low">Reponer</span>}
            <span className="drawer-cat" title={item.category}>
              <i style={{ background: groupInk[item.group_name] }} aria-hidden="true" />
              {item.category}
            </span>
          </span>
        </span>
        <span className="drawer-pull" aria-hidden="true" />
      </button>
    </li>
  );
}

function Container({ container, place, color, collapsed, onToggle, onAdd, selectedId, onOpen, index }) {
  const bodyId = `contenedor-${index}`;
  const restock = container.items.filter((item) => stockState(item) !== "ok").length;
  return (
    <section
      className={collapsed ? "cabinet is-collapsed" : "cabinet"}
      style={{ "--cabinet-bg": color, "--cabinet-ink": inkOn(color), "--enter-delay": `${Math.min(index, 6) * 45}ms` }}
      aria-label={container.name}
    >
      <div className="cabinet-head">
        <h2>
        <button type="button" className="cabinet-toggle" aria-expanded={!collapsed} aria-controls={bodyId} onClick={onToggle}>
          <span className="cabinet-name">{container.name}</span>
          <span className="cabinet-meta">
            {container.items.length} {container.items.length === 1 ? "pieza" : "piezas"}
            {restock > 0 && <span className="cabinet-alert">{restock} por reponer</span>}
          </span>
          {place && (
            <span className="cabinet-place">
              <PinIcon size={16} />
              {place}
            </span>
          )}
          <ChevronIcon className="cabinet-chevron" size={22} />
        </button>
        </h2>
        <button
          type="button"
          className="cabinet-add"
          onClick={onAdd}
          aria-label={`Añadir artículo a ${container.name}`}
          title={`Añadir a ${container.name}`}
        >
          <PlusIcon size={20} />
          <span>Añadir</span>
        </button>
      </div>
      <div className="cabinet-body" id={bodyId}>
        <div className="cabinet-inner">
          <ul className="drawers">
            {container.items.map((item) => (
              <Drawer key={item.id} item={item} selected={item.id === selectedId} onOpen={onOpen} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function App() {
  const [items, setItems] = useState([]);
  const [activeGroup, setActiveGroup] = useState("Todos");
  const [restockOnly, setRestockOnly] = useState(false);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("location");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [panel, setPanel] = useState(null); // { type: "detail" | "edit" | "create", id? }
  const [selectedId, setSelectedId] = useState(null);
  const [prefs, setPrefs] = useState(loadPrefs);
  const [places, setPlaces] = useState({});
  const confirmedQuantity = useRef({});
  const pendingSave = useRef({});
  const saveChain = useRef({});

  function openItem(id) {
    setSelectedId(id);
    setPanel({ type: "detail", id });
  }

  function closePanel() {
    setPanel(null);
    if (selectedId) {
      requestAnimationFrame(() => document.querySelector(`[data-item-id="${selectedId}"]`)?.focus());
    }
  }

  function fetchItems() {
    // Places are extra information: if they fail to load, the inventory still shows.
    getContainers()
      .then((rows) => setPlaces(Object.fromEntries(rows.map((row) => [row.key, row.place]))))
      .catch(() => {});
    return getItems()
      .then((data) => {
        setItems(data);
        setLoadError("");
      })
      .catch((error) => setLoadError(error.message))
      .finally(() => setLoading(false));
  }

  function load() {
    setLoading(true);
    fetchItems();
  }

  useEffect(() => {
    fetchItems();
  }, []);

  const restockCount = items.filter((item) => stockState(item) !== "ok").length;

  const visibleItems = useMemo(() => {
    const query = search.trim().toLocaleLowerCase("es");
    return items
      .filter((item) => activeGroup === "Todos" || item.group_name === activeGroup)
      .filter((item) => !restockOnly || stockState(item) !== "ok")
      .filter(
        (item) =>
          !query ||
          [
            item.name,
            item.category,
            item.reference_model,
            item.main_spec,
            item.package_format,
            item.location,
            places[containerOf(item.location).key],
          ].some((value) => value?.toLocaleLowerCase("es").includes(query)),
      )
      .sort(sorters[sort]);
  }, [items, places, activeGroup, restockOnly, search, sort]);

  const containers = useMemo(() => groupByContainer(visibleItems), [visibleItems]);
  const allContainers = useMemo(() => groupByContainer([...items].sort(sorters.location)), [items]);

  function updatePrefs(change) {
    setPrefs((current) => {
      const next = change(current);
      savePrefs(next);
      return next;
    });
  }

  function setContainerColor(key, color) {
    updatePrefs((current) => {
      const colors = { ...current.colors };
      if (color) colors[key] = color;
      else delete colors[key];
      return { ...current, colors };
    });
  }

  async function saveContainer(container, name, place) {
    const moves = container.items.map((item) => ({ id: item.id, location: renameLocation(item.location, name) }));
    const to = containerOf(moves[0].location).key;
    const renamed = moves.some((move, index) => move.location !== container.items[index].location);
    if (!renamed) {
      await updateContainerPlace(container.key, place);
      setPlaces((current) => ({ ...current, [container.key]: place }));
      return;
    }
    await renameContainer({ from: container.key, to, items: moves, place });
    const byId = new Map(moves.map((move) => [move.id, move.location]));
    setItems((current) =>
      current.map((item) => (byId.has(item.id) ? { ...item, location: byId.get(item.id) } : item)),
    );
    setPlaces((current) => {
      const next = { ...current };
      delete next[container.key];
      if (place) next[to] = place;
      return next;
    });
    // The colour and folded state follow the container to its new name.
    if (to !== container.key) {
      updatePrefs((current) => {
        const colors = { ...current.colors };
        const collapsed = { ...current.collapsed };
        if (colors[container.key] && !colors[to]) colors[to] = colors[container.key];
        if (collapsed[container.key] && !(to in collapsed)) collapsed[to] = true;
        delete colors[container.key];
        delete collapsed[container.key];
        return { colors, collapsed };
      });
    }
  }

  function toggleContainer(key) {
    updatePrefs((current) => {
      const collapsed = { ...current.collapsed };
      if (collapsed[key]) delete collapsed[key];
      else collapsed[key] = true;
      return { ...current, collapsed };
    });
  }

  const panelItem = panel?.id ? items.find((item) => item.id === panel.id) : null;

  async function handleCreate(payload) {
    const created = await createItem(payload);
    setItems((current) => [...current, created]);
    openItem(created.id);
  }

  async function handleEdit(payload) {
    const updated = await updateItem(panel.id, payload);
    setItems((current) => current.map((item) => (item.id === updated.id ? updated : item)));
    setPanel({ type: "detail", id: updated.id });
  }

  function patchQuantity(id, quantity) {
    setItems((current) => current.map((entry) => (entry.id === id ? { ...entry, quantity } : entry)));
  }

  /* Taps update the screen at once; the server gets only the latest value,
     and saves for one item run strictly one after another. */
  function handleQuantity(item, quantity) {
    const id = item.id;
    if (!(id in confirmedQuantity.current)) confirmedQuantity.current[id] = item.quantity;
    patchQuantity(id, quantity);
    const previous = pendingSave.current[id];
    if (previous) {
      clearTimeout(previous.timer);
      previous.resolve("superseded");
    }
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        delete pendingSave.current[id];
        const run = (saveChain.current[id] || Promise.resolve()).then(() => updateItem(id, { quantity }));
        saveChain.current[id] = run.catch(() => {});
        run
          .then(() => {
            confirmedQuantity.current[id] = quantity;
            resolve("saved");
          })
          .catch((error) => {
            patchQuantity(id, confirmedQuantity.current[id]);
            reject(error);
          });
      }, 400);
      pendingSave.current[id] = { timer, resolve };
    });
  }

  async function handleDelete(item) {
    await deleteItem(item.id);
    setItems((current) => current.filter((entry) => entry.id !== item.id));
    setSelectedId(null);
    setPanel(null);
  }

  const filtersActive = search || activeGroup !== "Todos" || restockOnly;

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <DrawerIcon size={26} />
            <div>
              <h1>Inventario del taller</h1>
              <p>Taller · Control de materiales</p>
            </div>
          </div>
          <label className="search">
            <SearchIcon />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar pieza, referencia o cajón"
              aria-label="Buscar en el inventario"
              enterKeyHint="search"
            />
          </label>
          <div className="topbar-actions">
          <button
            className="icon-button settings-button"
            type="button"
            onClick={() => setPanel({ type: "settings" })}
            aria-label="Configuración de contenedores"
            title="Contenedores"
          >
            <SettingsIcon size={22} />
          </button>
          <button className="button button-primary add-button" type="button" onClick={() => setPanel({ type: "create" })}>
            <PlusIcon size={20} />
            <span>Añadir artículo</span>
          </button>
          </div>
        </div>
      </header>

      <main className="content">
        <div className="filters">
          <nav className="chips" aria-label="Filtrar por grupo">
            {["Todos", ...groups].map((group) => (
              <button
                key={group}
                type="button"
                className="chip"
                aria-pressed={activeGroup === group}
                onClick={() => setActiveGroup(group)}
              >
                {group !== "Todos" && <i style={{ background: groupInk[group] }} aria-hidden="true" />}
                {group}
                <span className="chip-count">
                  {group === "Todos" ? items.length : items.filter((item) => item.group_name === group).length}
                </span>
              </button>
            ))}
          </nav>
          <div className="filters-end">
            <button
              type="button"
              className="chip chip-restock"
              aria-pressed={restockOnly}
              onClick={() => setRestockOnly((value) => !value)}
            >
              <AlertIcon size={16} />
              Reponer
              <span className="chip-count">{restockCount}</span>
            </button>
            <label className="sort">
              <span>Ordenar</span>
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                <option value="location">Por ubicación</option>
                <option value="name">Por nombre</option>
                <option value="recent">Más recientes</option>
              </select>
            </label>
          </div>
        </div>

        <p className="result-count" aria-live="polite">
          {loading
            ? "Cargando inventario…"
            : `${visibleItems.length} ${visibleItems.length === 1 ? "artículo" : "artículos"}${filtersActive ? " con estos filtros" : ""}`}
        </p>

        {loadError && (
          <div className="banner" role="alert">
            <AlertIcon />
            <span>No se pudo conectar con el inventario ({loadError}). Comprueba que el servidor está en marcha.</span>
            <button className="button button-secondary" type="button" onClick={load}>
              Reintentar
            </button>
          </div>
        )}

        <div className="cabinets" aria-label="Artículos por contenedor">
          {loading ? (
            <section className="cabinet" aria-hidden="true">
            <div className="cabinet-inner">
            <ul className="drawers">
              {Array.from({ length: 8 }, (_, index) => (
                <li className="drawer drawer-skeleton" key={index}>
                  <span className="drawer-face">
                    <span className="label-card" />
                    <span className="drawer-pull" />
                  </span>
                </li>
              ))}
            </ul>
            </div>
            </section>
          ) : visibleItems.length > 0 ? (
            containers.map((container, index) => (
              <Container
                key={container.key}
                index={index}
                container={container}
                place={places[container.key]}
                color={prefs.colors[container.key] || DEFAULT_COLOR}
                collapsed={Boolean(prefs.collapsed[container.key]) && !filtersActive}
                onToggle={() => toggleContainer(container.key)}
                onAdd={() => setPanel({ type: "create", location: container.prefill })}
                selectedId={selectedId}
                onOpen={(entry) => openItem(entry.id)}
              />
            ))
          ) : (
            !loadError && (
              <div className="empty">
                <DrawerIcon size={40} />
                <h2>{items.length === 0 ? "El gabetero está vacío" : "Ningún cajón coincide"}</h2>
                <p>
                  {items.length === 0
                    ? "Registra la primera pieza con su ubicación y la encontrarás aquí."
                    : "Prueba con otra palabra, otro grupo o quita el filtro de reponer."}
                </p>
                {items.length === 0 ? (
                  <button className="button button-primary" type="button" onClick={() => setPanel({ type: "create" })}>
                    <PlusIcon size={20} /> Añadir artículo
                  </button>
                ) : (
                  <button
                    className="button button-secondary"
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setActiveGroup("Todos");
                      setRestockOnly(false);
                    }}
                  >
                    Quitar filtros
                  </button>
                )}
              </div>
            )
          )}
        </div>
      </main>

      {panel?.type === "detail" && panelItem && (
        <ItemDetail
          key={panelItem.id}
          item={panelItem}
          onClose={closePanel}
          onQuantity={handleQuantity}
          onEdit={(item) => setPanel({ type: "edit", id: item.id })}
          onDelete={handleDelete}
        />
      )}
      {panel?.type === "edit" && panelItem && (
        <ItemForm item={panelItem} onClose={() => setPanel({ type: "detail", id: panelItem.id })} onSubmit={handleEdit} />
      )}
      {panel?.type === "settings" && (
        <ContainerSettings
          containers={allContainers}
          colors={prefs.colors}
          places={places}
          onColor={setContainerColor}
          onSave={saveContainer}
          onClose={() => setPanel(null)}
        />
      )}
      {panel?.type === "create" && (
        <ItemForm initialLocation={panel.location || ""} onClose={closePanel} onSubmit={handleCreate} />
      )}
    </div>
  );
}

export default App;
