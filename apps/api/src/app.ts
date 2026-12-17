import express from "express";
import productsRouter from "./modules/products/products.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();
app.use(express.json());

app.use("/products", productsRouter);


app.use(errorHandler);
export default app;
