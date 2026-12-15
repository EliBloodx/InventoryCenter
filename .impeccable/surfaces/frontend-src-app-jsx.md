---
version: 1
slug: "frontend-src-app-jsx"
primary_target: "frontend/src/App.jsx"
related_targets: []
---

Scope: whole inventory surface (list, detail, create/edit) in frontend/src. Replacement world.
Mode: Operate.
Audience: the workshop owner, at the bench PC and on a phone in the aisles.
Job: find where something is in seconds; adjust quantities on the spot; view, edit and delete an item.
Constraints: Spanish UI; existing REST API (GET/POST/PUT/DELETE /api/items); no invented asset photos.
Open decisions: list/table view toggle for density; item illustrations (planned).

## Direction contract

THESIS: The inventory is a parts cabinet. Every item is a drawer with a label card in its metal frame, and the drawer code (the location) is the first thing printed on it. It refuses the category default: a grey admin table with a blue button and a sidebar.

OWN-WORLD: Powder-coated steel blue shell (#2F4A63) over a cool steel-grey ground (#E7EBEE); drawers are pale steel faces (#C9D3DB) holding white label cards inside a grey frame (#8C99A4) with a pull beneath; ink #1A232B; one red drawer-pull accent (#D2452F) reserved for the primary action and the selected drawer. Low stock uses amber, out of stock red text. Barlow for everything, Barlow Condensed caps for drawer codes and quantities. Squared corners (3-6px), 1px rules, no soft card shadows.

STORY: The owner opens it, types part of a name, sees the drawer code in red caps on the label, and walks to it. On the phone they tap a drawer, the drawer pulls out as a panel, they tap minus or plus and it is saved. At the desk they add or edit items in a form that keeps the trade's category fields.

FIRST VIEWPORT: Steel-blue top bar with name, search field and red "Añadir artículo" button; group chips plus a "Reponer" filter; below, the cabinet frame: a dark steel grid of drawers, 4-5 columns on desktop, 2 on phone, each showing drawer code, name, reference and quantity. Phone: search sticks under the bar, add is a bottom-right floating button.

FORM: Gabetero de piezas (small-parts cabinet), position 1 of the grounded list, chosen as IMPECCABLE'S PICK over assigned position 5; seed:39652448af3da127.

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
