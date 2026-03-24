import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { pool } from "./config/db.js";

import usersRouter from "./routes/users/users.router.js";
import storesRouter from "./routes/stores/stores.router.js";
import productsRouter from "./routes/products/products.router.js";
import ordersRouter from "./routes/orders/orders.router.js";
import deliveryRouter from "./routes/delivery/delivery.router.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "API Delivery funcionando" });
});

app.use("/api/users", usersRouter);
app.use("/api/stores", storesRouter);
app.use("/api/products", productsRouter);
app.use("/api/orders", ordersRouter);
app.use("/api/delivery", deliveryRouter);

const PORT = process.env.PORT || 3000;

pool.connect()
  .then(() => {
    console.log("Conectado a PostgreSQL");
  })
  .catch((err) => {
    console.error("Error conectando a PostgreSQL:", err.message);
  });

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});