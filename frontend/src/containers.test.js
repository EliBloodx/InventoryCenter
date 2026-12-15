// Run: npm test
import assert from "node:assert/strict";
import test from "node:test";
import { containerOf, renameLocation } from "./containers.js";

test("groups locations into containers", () => {
  assert.equal(containerOf("CAJA-P1").key, containerOf("caja p1").key);
  assert.equal(containerOf("Gabetero A3").key, containerOf("gabetero-B12").key);
  assert.equal(containerOf("Gabetero A3").position, "A3");
  assert.equal(containerOf("").name, "Sin ubicación");
  assert.equal(containerOf("Cajón 4").name, "Cajones");
});

test("renaming keeps furniture positions", () => {
  assert.equal(renameLocation("CAJA-P1", " Caja azul "), "Caja azul");
  assert.equal(renameLocation("Gabetero A3", "Cajonera"), "Cajonera A3");
  assert.equal(renameLocation("Gabetero", "Cajonera"), "Cajonera");
});
