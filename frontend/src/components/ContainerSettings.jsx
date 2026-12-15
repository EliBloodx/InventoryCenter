import { useState } from "react";
import { DEFAULT_COLOR, NO_LOCATION, editableName, inkOn, presetColors } from "../containers.js";
import { CheckIcon, CloseIcon, EditIcon, PinIcon } from "../icons.jsx";
import Sheet from "./Sheet.jsx";

function EditForm({ container, place, knownPlaces, onSave, onCancel }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const furniture = container.key.startsWith("mueble:");

  async function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    if (!name) {
      setError("El nombre no puede quedar vacío.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await onSave(container, name, String(data.get("place") || "").trim());
    } catch (saveError) {
      setError(`No se pudo guardar: ${saveError.message}`);
      setSaving(false);
    }
  }

  return (
    <form className="settings-edit" onSubmit={submit}>
      <label className="field">
        <span className="field-label">Nombre</span>
        <input name="name" defaultValue={editableName(container)} required autoFocus autoComplete="off" />
        <span className="field-hint">
          {furniture
            ? `Cambia la palabra en sus ${container.items.length} cajones; la posición (A3…) se mantiene.`
            : `Se cambiará la ubicación de ${container.items.length === 1 ? "la pieza" : `las ${container.items.length} piezas`}.`}
        </span>
      </label>
      <label className="field">
        <span className="field-label">Ubicación del contenedor</span>
        <input
          name="place"
          defaultValue={place}
          placeholder="Ej. Estante 2, piso 1"
          list="known-places"
          autoComplete="off"
        />
        <datalist id="known-places">
          {knownPlaces.map((value) => (
            <option key={value} value={value} />
          ))}
        </datalist>
      </label>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <div className="settings-edit-actions">
        <button className="button button-quiet" type="button" onClick={onCancel} disabled={saving}>
          Cancelar
        </button>
        <button className="button button-primary" type="submit" disabled={saving}>
          {saving ? "Guardando…" : "Guardar"}
        </button>
      </div>
    </form>
  );
}

export default function ContainerSettings({ containers, colors, places, onColor, onSave, onClose }) {
  const [editing, setEditing] = useState(null);
  const knownPlaces = [...new Set(Object.values(places))].sort((a, b) => a.localeCompare(b, "es", { numeric: true }));

  return (
    <Sheet labelledBy="settings-title" onClose={onClose}>
      <header className="sheet-header">
        <h2 id="settings-title">Contenedores</h2>
        <button className="icon-button" type="button" onClick={onClose} aria-label="Cerrar">
          <CloseIcon />
        </button>
      </header>

      <div className="detail-scroll settings-list">
        <p className="settings-intro">
          Cambia el nombre, la ubicación o el color de cada contenedor. El color se guarda en este dispositivo.
        </p>
        {containers.length === 0 && <p className="muted">Aún no hay contenedores.</p>}
        {containers.map((container) => {
          const current = colors[container.key] || DEFAULT_COLOR;
          const place = places[container.key] || "";
          const editable = container.key !== NO_LOCATION;
          return (
            <fieldset className="settings-row" key={container.key}>
              <legend className="settings-preview" style={{ background: current, color: inkOn(current) }}>
                <span>{container.name}</span>
                <small>
                  {container.items.length} {container.items.length === 1 ? "pieza" : "piezas"}
                </small>
              </legend>

              {editing === container.key ? (
                <EditForm
                  container={container}
                  place={place}
                  knownPlaces={knownPlaces}
                  onCancel={() => setEditing(null)}
                  onSave={async (...args) => {
                    await onSave(...args);
                    setEditing(null);
                  }}
                />
              ) : (
                editable && (
                  <div className="settings-place">
                    <span className={place ? "" : "muted"}>
                      <PinIcon size={18} />
                      {place || "Sin ubicación asignada"}
                    </span>
                    <button
                      className="button button-secondary settings-edit-button"
                      type="button"
                      onClick={() => setEditing(container.key)}
                      aria-label={`Editar ${container.name}`}
                    >
                      <EditIcon size={18} /> Editar
                    </button>
                  </div>
                )
              )}

              <div className="swatches">
                {presetColors.map((preset) => {
                  const active = current.toLowerCase() === preset.value;
                  return (
                    <button
                      key={preset.value}
                      type="button"
                      className="swatch"
                      style={{ background: preset.value, color: inkOn(preset.value) }}
                      aria-pressed={active}
                      aria-label={`${preset.name} para ${container.name}`}
                      title={preset.name}
                      onClick={() => onColor(container.key, preset.value === DEFAULT_COLOR ? null : preset.value)}
                    >
                      {active && <CheckIcon size={18} />}
                    </button>
                  );
                })}
                <label
                  className="swatch swatch-custom"
                  title="Otro color"
                  aria-label={`Otro color para ${container.name}`}
                >
                  <input
                    type="color"
                    value={current}
                    onChange={(event) => onColor(container.key, event.target.value)}
                  />
                </label>
              </div>
            </fieldset>
          );
        })}
      </div>

      <footer className="sheet-footer">
        <button className="button button-primary" type="button" onClick={onClose}>
          Listo
        </button>
      </footer>
    </Sheet>
  );
}
