const fs = require("node:fs");
const path = require("node:path");
const Database = require("better-sqlite3");

const databaseDirectory = path.resolve(__dirname, "../../database");
fs.mkdirSync(databaseDirectory, { recursive: true });

const database = new Database(
  path.join(databaseDirectory, "inventario.sqlite"),
);

database.exec(`
	CREATE TABLE IF NOT EXISTS items (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		group_name TEXT NOT NULL,
		category TEXT NOT NULL,
		subcategory TEXT,
		item_type TEXT,
		name TEXT NOT NULL,
		reference_model TEXT,
		main_spec TEXT,
		package_format TEXT,
		quantity REAL DEFAULT 0,
		unit TEXT DEFAULT 'Unidades',
		status TEXT DEFAULT 'Nuevo',
		location TEXT,
		min_stock REAL DEFAULT 0,
		unit_price REAL DEFAULT 0.0,
		acquisition_date TEXT,
		notes TEXT,
		custom_fields TEXT,
		created_at DATETIME DEFAULT CURRENT_TIMESTAMP
	);
`);

// Columns added after the first release: add them to existing databases.
const columns = new Set(
  database.prepare("PRAGMA table_info(items)").all().map((column) => column.name),
);
if (!columns.has("purchase_url")) {
  database.exec("ALTER TABLE items ADD COLUMN purchase_url TEXT");
}

// Where each container (box, gabetero…) physically sits. key = container key from the frontend.
database.exec(`
	CREATE TABLE IF NOT EXISTS containers (
		key TEXT PRIMARY KEY,
		place TEXT NOT NULL
	);
`);

module.exports = database;
