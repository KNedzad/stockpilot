/*
  Warnings:

  - Changed the type of `type` on the `StockMovement` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "StockMovementType" AS ENUM ('IN', 'OUT');

-- AlterTable
ALTER TABLE "StockMovement"
ALTER COLUMN "type" TYPE "StockMovementType"
USING "type"::"StockMovementType";
