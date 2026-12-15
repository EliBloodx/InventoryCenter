import { useEffect, useRef } from "react";

/**
 * Modal panel built on <dialog>: focus is trapped, Esc closes it.
 * variant "side" slides out from the right like a pulled drawer;
 * on phones every sheet takes the full screen.
 */
export default function Sheet({ labelledBy, onClose, variant = "side", children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    document.body.classList.add("sheet-open");
    return () => document.body.classList.remove("sheet-open");
  }, []);

  return (
    <dialog
      ref={ref}
      className={`sheet sheet-${variant}`}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onMouseDown={(event) => {
        if (event.target === ref.current) onClose();
      }}
    >
      <div className="sheet-body">{children}</div>
    </dialog>
  );
}
