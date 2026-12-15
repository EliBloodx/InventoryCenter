import { useState } from "react";
import { formatDate, formatNumber, groupInk, stockState } from "../catalog.js";
import { CloseIcon, EditIcon, ExternalIcon, MinusIcon, PlusIcon, TrashIcon } from "../icons.jsx";
import Sheet from "./Sheet.jsx";

function Row({ label, value }) {
  return (
    <div className="data-row">
      <dt>{label}</dt>
      <dd>{value === null || value === undefined || value === "" ? <span className="muted">—</span> : value}</dd>
    </div>
  );
}

function purchaseLink(value) {
  if (!value) return null;
  let url;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return null;
  return (
    <a className="buy-link" href={url.href} target="_blank" rel="noopener noreferrer">
      Abrir en {url.hostname.replace(/^www\./, "")}
      <ExternalIcon size={16} />
    </a>
  );
}

export default function ItemDetail({ item, onClose, onQuantity, onEdit, onDelete }) {
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");
  const state = stockState(item);
  const quantity = Number(item.quantity ?? 0);
  const custom = Object.entries(item.custom_fields || {});
  const unit = (item.unit || "Unidades").toLocaleLowerCase("es");

  async function change(delta) {
    const next = Math.max(0, quantity + delta);
    if (next === quantity) return;
    setError("");
    setSaved("Guardando…");
    try {
      const result = await onQuantity(item, next);
      if (result === "saved") setSaved(`Guardado: ${formatNumber(next)} ${unit}`);
    } catch (requestError) {
      setSaved("");
      setError(`No se pudo guardar la cantidad: ${requestError.message}`);
    }
  }

  async function remove() {
    setDeleting(true);
    try {
      await onDelete(item);
    } catch (requestError) {
      setError(`No se pudo borrar: ${requestError.message}`);
      setDeleting(false);
      setConfirming(false);
    }
  }

  return (
    <Sheet labelledBy="detail-title" onClose={onClose}>
      <header className="sheet-header detail-top">
        <span className="detail-group">
          <i style={{ background: groupInk[item.group_name] }} aria-hidden="true" />
          {item.group_name}
        </span>
        <button className="icon-button" type="button" onClick={onClose} aria-label="Cerrar">
          <CloseIcon />
        </button>
      </header>

      <div className="detail-scroll">
        <section className="detail-label">
          <p className={item.location ? "drawer-code drawer-code-lg" : "drawer-code drawer-code-lg is-missing"}>
            {item.location || "Sin ubicación"}
          </p>
          <h2 id="detail-title">{item.name}</h2>
          <p className="detail-sub">
            {[item.reference_model, item.main_spec, item.package_format].filter(Boolean).join(" · ") ||
              item.category}
          </p>
        </section>

        <section className="stock-panel" aria-label="Cantidad en stock">
          <button className="step-button" type="button" onClick={() => change(-1)} disabled={quantity <= 0} aria-label="Quitar una unidad">
            <MinusIcon size={26} />
          </button>
          <div className="stock-read">
            <strong className={`stock-number stock-${state}`}>{formatNumber(quantity)}</strong>
            <span>{unit}</span>
          </div>
          <button className="step-button" type="button" onClick={() => change(1)} aria-label="Añadir una unidad">
            <PlusIcon size={26} />
          </button>
        </section>
        <p className="stock-note" aria-live="polite">
          {state === "out" && <span className="tag tag-out">Agotado</span>}
          {state === "low" && <span className="tag tag-low">Reponer</span>}
          <span>
            {Number(item.min_stock) > 0
              ? `Mínimo ${formatNumber(item.min_stock)} ${unit}`
              : "Sin stock mínimo"}
          </span>
          {saved && <span className="saved">{saved}</span>}
        </p>
        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}

        <dl className="data-list">
          <Row label="Categoría" value={item.category} />
          <Row label="Estado" value={item.status || "Nuevo"} />
          <Row label="Referencia o modelo" value={item.reference_model} />
          <Row label="Especificación" value={item.main_spec} />
          <Row label="Formato" value={item.package_format} />
          <Row label="Precio unitario" value={Number(item.unit_price) > 0 ? `${formatNumber(item.unit_price)} $` : null} />
          <Row label="Compra" value={purchaseLink(item.purchase_url)} />
          <Row label="Adquirido" value={formatDate(item.acquisition_date)} />
          <Row label="Registrado" value={formatDate(item.created_at)} />
        </dl>

        {custom.length > 0 && (
          <>
            <h3 className="detail-heading">Detalles de {item.category.toLowerCase()}</h3>
            <dl className="data-list">
              {custom.map(([label, value]) => (
                <Row key={label} label={label} value={/^\d{4}-\d{2}-\d{2}$/.test(value) ? formatDate(value) : value} />
              ))}
            </dl>
          </>
        )}

        {item.notes && (
          <>
            <h3 className="detail-heading">Notas</h3>
            <p className="detail-notes">{item.notes}</p>
          </>
        )}
      </div>

      <footer className="sheet-footer detail-actions">
        {confirming ? (
          <div className="confirm" role="alertdialog" aria-label="Confirmar borrado">
            <span>¿Borrar «{item.name}» del inventario?</span>
            <div>
              <button className="button button-quiet" type="button" onClick={() => setConfirming(false)} autoFocus>
                No, mantener
              </button>
              <button className="button button-danger" type="button" onClick={remove} disabled={deleting}>
                {deleting ? "Borrando…" : "Sí, borrar"}
              </button>
            </div>
          </div>
        ) : (
          <>
            <button className="button button-quiet button-danger-text" type="button" onClick={() => setConfirming(true)}>
              <TrashIcon size={18} /> Borrar
            </button>
            <button className="button button-secondary" type="button" onClick={() => onEdit(item)}>
              <EditIcon size={18} /> Editar
            </button>
          </>
        )}
      </footer>
    </Sheet>
  );
}
