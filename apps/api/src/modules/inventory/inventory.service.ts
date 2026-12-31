import { prisma } from "../../prisma/prisma.js";

export const addStock = async (
  productId: number,
  quantity: number
) => {

        if (!Number.isInteger(quantity) || quantity <= 0) {
        throw new Error("Quantity must be a positive integer");
        }

        return prisma.$transaction(async (tx) => {
        const product = await tx.product.findUnique({
            where: { id: productId }
        });

        if (!product) {
            throw new Error("Product not found");
        }

            const stock = await tx.stock.upsert({
                        where: {
                            productId
                        },
                        update: {
                            quantity: {
                            increment: quantity
                            }
                        },
                        create: {
                            productId,
                            quantity
                        }
                        });

            const movement = await tx.stockMovement.create({
                        data: {
                            productId,
                            quantity,
                            type: "IN"
                        }
                        }); 
                    return {
                    stock,
                    movement
                    };               
        });

       

};

export const removeStock = async (
  productId: number,
  quantity: number
) => {

    if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error("Quantity must be a positive integer");
    }

    return prisma.$transaction(async (tx) => {
    const stock = await tx.stock.findUnique({
        where: { productId }
    });

    if (!stock || stock.quantity < quantity) {
    throw new Error("Insufficient stock");
    }
    const updated = await tx.stock.updateMany({
    where: {
        productId,
        quantity: {
        gte: quantity
        }
    },
    data: {
        quantity: {
        decrement: quantity
        }
    }
    });
    if (updated.count === 0) {
    throw new Error("Insufficient stock");
    }
    const movement = await tx.stockMovement.create({
    data: {
        productId,
        quantity,
        type: "OUT"
    }
    });
    const updatedStock = await tx.stock.findUnique({
  where: { productId }
});

    return {
    stock: updatedStock,
    movement
    };
    });

};
export const getProductInventory = async (
  productId: number
) => {
    const product = await prisma.product.findUnique({
    where: { id: productId }
    });

    if (!product) {
    throw new Error("Product not found");
    }
  const stock = await prisma.stock.findUnique({
        where: { productId }
        });

    const movements = await prisma.stockMovement.findMany({
        where: { productId },
        orderBy: { createdAt: "desc" }
    });  
    
    return {
    stock,
    movements
    };

};
