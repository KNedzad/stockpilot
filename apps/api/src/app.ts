import express from "express";
import productsRouter from "./modules/products/products.routes.js";

const app = express();
app.use(express.json());

app.use("/products", productsRouter);
app.get("/health", (_request, response) => {
  response.json({
    status: "ok",
  });
});

app.get("/about", (_request, response) => {
  response.json({
    app: "StockPilot ERP",
    version: "1.0.1",
  });
});


export default app;
