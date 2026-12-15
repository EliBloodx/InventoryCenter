const express = require("express");
const containersController = require("../controllers/containers.controller");

const router = express.Router();

router.get("/", containersController.getContainers);
router.post("/rename", containersController.renameContainer);
router.put("/:key", containersController.updateContainer);

module.exports = router;
