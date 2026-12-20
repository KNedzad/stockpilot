import express from "express";
import productsRouter from "./modules/products/products.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import cors from "cors";


const app = express();
app.use(cors({
  origin: "http://localhost:5173"
}));
app.use(express.json());

app.use("/products", productsRouter);


app.use(errorHandler);
export default app;
