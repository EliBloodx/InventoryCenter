const express = require("express");
const productsController = require("../controllers/products.controller");

const router = express.Router();

router.get("/", productsController.getItems);
router.get("/:id", productsController.getItemById);
router.post("/", productsController.createItem);
router.put("/:id", productsController.updateItem);
router.delete("/:id", productsController.deleteItem);

module.exports = router;
