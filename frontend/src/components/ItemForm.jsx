import { useState } from "react";
import {
  categories,
  customFieldSets,
  dateFields,
  groups,
  numberFields,
  statuses,
} from "../catalog.js";
import { CloseIcon } from "../icons.jsx";
import Sheet from "./Sheet.jsx";

function Field({ label, wide, children, hint }) {
  return (
    <label className={wide ? "field field-wide" : "field"}>
      <span className="field-label">{label}</span>
      {children}
      {hint && <span className="field-hint">{hint}</span>}
    </label>
  );
}

export default function ItemForm({ item, initialLocation = "", onClose, onSubmit }) {
  const editing = Boolean(item);
  const initialGroup = item?.group_name && categories[item.group_name] ? item.group_name : groups[0];
  const [group, setGroup] = useState(initialGroup);
  const [category, setCategory] = useState(
    item?.category && categories[initialGroup].includes(item.category)
      ? item.category
      : categories[initialGroup][0],
  );
  const [customFields, setCustomFields] = useState(item?.custom_fields || {});
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function changeCategory(next) {
    setCategory(next);
    const allowed = new Set(customFieldSets[next] || []);
    setCustomFields((current) =>
      Object.fromEntries(Object.entries(current).filter(([key]) => allowed.has(key))),
    );
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);
    const data = new FormData(event.currentTarget);
    const text = (name) => data.get(name)?.toString().trim() || null;
    const payload = {
      group_name: group,
      category,
      name: text("name") || "",
      reference_model: text("reference_model"),
      main_spec: text("main_spec"),
      package_format: text("package_format"),
      quantity: Number(data.get("quantity") || 0),
      unit: text("unit") || "Unidades",
      status: data.get("status") || "Nuevo",
      location: text("location"),
      min_stock: Number(data.get("min_stock") || 0),
      unit_price: Number(data.get("unit_price") || 0),
      purchase_url: text("purchase_url"),
      acquisition_date: data.get("acquisition_date") || null,
      notes: text("notes"),
      custom_fields: Object.fromEntries(
        Object.entries(customFields).filter(([, value]) => value !== ""),
      ),
    };

    try {
      await onSubmit(payload);
    } catch (requestError) {
      setError(requestError.message);
      setSaving(false);
    }
  }

  const extraFields = customFieldSets[category] || [];

  return (
    <Sheet labelledBy="form-title" onClose={onClose} variant="form">
      <header className="sheet-header">
        <h2 id="form-title">{editing ? "Editar artículo" : "Añadir artículo"}</h2>
        <button className="icon-button" type="button" onClick={onClose} aria-label="Cerrar">
          <CloseIcon />
        </button>
      </header>

      <form className="item-form" onSubmit={submit}>
        <div className="form-scroll">
          <fieldset>
            <legend>Qué es</legend>
            <div className="form-grid">
              <Field label="Grupo">
                <select
                  value={group}
                  onChange={(event) => {
                    setGroup(event.target.value);
                    changeCategory(categories[event.target.value][0]);
                  }}
                >
                  {groups.map((value) => (
                    <option key={value}>{value}</option>
                  ))}
                </select>
              </Field>
              <Field label="Categoría">
                <select value={category} onChange={(event) => changeCategory(event.target.value)}>
                  {categories[group].map((value) => (
                    <option key={value}>{value}</option>
                  ))}
                </select>
              </Field>
              <Field label="Nombre" wide>
                <input
                  name="name"
                  required
                  autoFocus={!editing}
                  defaultValue={item?.name}
                  placeholder="Ej. Resistencia 10 kΩ"
                />
              </Field>
              <Field label="Referencia o modelo">
                <input name="reference_model" defaultValue={item?.reference_model ?? ""} placeholder="Ej. LM7805" />
              </Field>
              <Field label="Especificación principal">
                <input name="main_spec" defaultValue={item?.main_spec ?? ""} placeholder="Ej. 10 kΩ, 5 V" />
              </Field>
              <Field label="Formato o encapsulado">
                <input name="package_format" defaultValue={item?.package_format ?? ""} placeholder="Ej. SMD 0805, TO-220" />
              </Field>
              <Field label="Estado">
                <select name="status" defaultValue={item?.status || "Nuevo"}>
                  {statuses.map((value) => (
                    <option key={value}>{value}</option>
                  ))}
                </select>
              </Field>
            </div>
          </fieldset>

          <fieldset>
            <legend>Dónde está y cuánto hay</legend>
            <div className="form-grid">
              <Field label="Ubicación" wide hint="El código del cajón o caja, tal como está rotulado.">
                <input name="location" defaultValue={item?.location ?? initialLocation} placeholder="Ej. Gabetero A3, CAJA-P1" />
              </Field>
              <Field label="Cantidad">
                <input name="quantity" type="number" inputMode="decimal" min="0" step="any" defaultValue={item?.quantity ?? 0} />
              </Field>
              <Field label="Unidad">
                <input name="unit" defaultValue={item?.unit || "Unidades"} />
              </Field>
              <Field label="Stock mínimo" hint="Avisa para reponer al llegar a esta cantidad.">
                <input name="min_stock" type="number" inputMode="decimal" min="0" step="any" defaultValue={item?.min_stock ?? 0} />
              </Field>
            </div>
          </fieldset>

          <fieldset>
            <legend>Compra</legend>
            <div className="form-grid">
              <Field label="Precio unitario ($)">
                <input name="unit_price" type="number" inputMode="decimal" min="0" step="any" defaultValue={item?.unit_price ?? 0} />
              </Field>
              <Field label="Fecha de adquisición">
                <input name="acquisition_date" type="date" defaultValue={item?.acquisition_date ?? ""} />
              </Field>
              <Field label="Enlace de compra" wide hint="Pega la dirección de la tienda; si falta https:// se añade sola.">
                <input
                  name="purchase_url"
                  type="text"
                  inputMode="url"
                  autoCapitalize="none"
                  spellCheck={false}
                  autoComplete="url"
                  placeholder="https://"
                  defaultValue={item?.purchase_url ?? ""}
                />
              </Field>
            </div>
          </fieldset>

          {extraFields.length > 0 && (
            <fieldset aria-live="polite">
              <legend>Detalles de {category.toLowerCase()}</legend>
              <div className="form-grid">
                {extraFields.map((label) => (
                  <Field label={label} key={label}>
                    <input
                      type={dateFields.has(label) ? "date" : numberFields.has(label) ? "number" : "text"}
                      min={numberFields.has(label) ? "0" : undefined}
                      value={customFields[label] || ""}
                      onChange={(event) =>
                        setCustomFields((current) => ({ ...current, [label]: event.target.value }))
                      }
                    />
                  </Field>
                ))}
              </div>
            </fieldset>
          )}

          <fieldset>
            <Field label="Notas" wide>
              <textarea name="notes" rows="3" defaultValue={item?.notes ?? ""} placeholder="Observaciones, procedencia, estado…" />
            </Field>
          </fieldset>

          {error && (
            <p className="form-error" role="alert">
              No se pudo guardar: {error}
            </p>
          )}
        </div>

        <footer className="sheet-footer">
          <button className="button button-quiet" type="button" onClick={onClose}>
            Cancelar
          </button>
          <button className="button button-primary" type="submit" disabled={saving}>
            {saving ? "Guardando…" : editing ? "Guardar cambios" : "Añadir al inventario"}
          </button>
        </footer>
      </form>
    </Sheet>
  );
}
