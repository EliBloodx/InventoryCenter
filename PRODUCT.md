# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

One person: the workshop owner, who registers, finds and maintains every material and asset themselves. They work in an electronics/mechanical workshop, switching between the PC at the workbench and a phone or tablet while moving between shelves.

## Product Purpose

Taller Inventario is the workshop's control center. Today it registers components, tools and consumables with their location, quantity, minimum stock and category-specific technical fields. Success means it becomes the hub of the workshop: inventory, working hours, users and the future NAS together in one place, not separate tools.

## Positioning

It is built for one specific workshop's taxonomy, not as a generic inventory: four groups (Equipamiento, Electrónicos, Consumibles, Repuestos y Recuperación) and around 22 categories. Each category has its own technical fields, such as calibration dates for measuring instruments or package and pin count for ICs. It runs locally and is owned by the person who uses it.

## Operating Context

- Desktop at the workbench, often mid-task; also a phone or tablet in the aisles, looking up where something is.
- A local backend (Express + SQLite) on the workshop machine; a NAS on the internal network is planned.
- QR generation already exists in the backend (`backend/src/utils/qr.js`), intended for labeling boxes and equipment.
- Interface language: Spanish.

## Capabilities and Constraints

- Existing codebase: React 19 + Vite frontend (`frontend/`), Express 5 + better-sqlite3 backend (`backend/`), REST at `/api/items` (CRUD).
- Item model: group, category, name, reference/model, main spec, package/format, quantity + unit, status (Nuevo / En uso / Mantenimiento / Recuperado), location, min stock, unit price, acquisition date, notes, JSON custom fields per category.
- The list view has group tabs, search, a count of items at minimum stock, and a create modal. There is no detail, edit or delete UI yet (the API supports edit and delete).
- Planned (from `FEATEURES.TXT`): a friendlier interface; an illustration or graphic for each asset; a detail panel per asset with all its data and entry/exit dates; a user manager; integration with the working-hours app and the future NAS.
- Undecided: how the hours app and NAS integrate (shared DB, API, or SSO); whether multi-user arrives with the user manager or stays single-user; entry/exit movement history is not yet in the data model.

## Brand Commitments

Name in use: "Inventario del taller" / "Taller · Control de materiales". No logo or other brand assets yet.

## Evidence on Hand

- Real taxonomy and per-category field sets in `frontend/src/App.jsx`.
- Real data in `backend/database/inventario.sqlite`.
- No screenshots, illustrations or photographs of the assets yet. Do not invent them as if they were real.

## Product Principles

1. Find it fast: whether something exists and where it is should be answerable in seconds, on a phone, in the aisle.
2. The workshop's vocabulary, not generic inventory: categories and technical fields come from the trade.
3. One hub, growing: new modules (hours, users, NAS) join the same app instead of spawning new ones.
4. Local and owned: the data lives in the workshop.
