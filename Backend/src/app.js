const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const sequelize = require("./db");
const eventRoutes = require("./routes/events");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Swagger docs route
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/events", eventRoutes);

sequelize.sync().then(() => {
  app.listen(5000, () => console.log("Server running on http://localhost:5000"));
});
