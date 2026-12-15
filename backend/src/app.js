const express = require("express");
const cors = require("cors");
const productsRoutes = require("./routes/products.routes");
const containersRoutes = require("./routes/containers.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/items", productsRoutes);
app.use("/api/containers", containersRoutes);

app.use((request, response) => {
  response.status(404).json({ error: "Ruta no encontrada." });
});

app.use((error, request, response, next) => {
  if (error.type === "entity.parse.failed") {
    return response
      .status(400)
      .json({ error: "El cuerpo de la petición no contiene JSON válido." });
  }

  response.status(500).json({ error: "Error interno del servidor." });
});

module.exports = app;
