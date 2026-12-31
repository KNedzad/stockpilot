import type { Request, Response } from "express";
import { addStock, removeStock, getProductInventory } from "./inventory.service.js";

export const addStockController = async (
  req: Request,
  res: Response
) => {
  const { productId, quantity } = req.body;

  if (
    !Number.isInteger(productId) ||
    productId <= 0 ||
    !Number.isInteger(quantity) ||
    quantity <= 0
  ) {
    res.status(400).json({
      message: "Invalid productId or quantity"
    });
    return;
  }
    try {
    const result = await addStock(productId, quantity);
    res.status(201).json(result);
    } catch (error) {
    if (
        error instanceof Error &&
        error.message === "Product not found"
    ) {
        res.status(404).json({
        message: "Product not found"
        });
        return;
    }

    throw error;
    }
    
};

export const removeStockController = async (
  req: Request,
  res: Response
) => {
    const { productId, quantity } = req.body;
    
    if (
    !Number.isInteger(productId) ||
    productId <= 0 ||
    !Number.isInteger(quantity) ||
    quantity <= 0 
  ) {
    res.status(400).json({
      message: "Invalid productId or quantity"
    });
    return;
  }
  try {
    const result = await removeStock(productId, quantity);
    res.status(201).json(result);
    } catch (error) {
    if (
        error instanceof Error &&
        error.message === "Insufficient stock"
        ) {
        res.status(409).json({
            message: "Insufficient stock"
        });
        return;
        }

    throw error;
    }

};
export const getProductInventoryController = async (
  req: Request,
  res: Response
) => {
  const productId = Number(req.params.productId);

  if (!Number.isInteger(productId) || productId <= 0) {
    res.status(400).json({
        message: "Invalid product ID"
    });
    return;
    }

  try {
        const stock = await getProductInventory(productId);

        res.status(200).json(stock);

        } catch (error) {
        if (
            error instanceof Error &&
            error.message === "Product not found"
        ) {
            res.status(404).json({
            message: "Product not found"
            });
            return;
        }

        throw error;
        }
};