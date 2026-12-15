/*
  Warnings:

  - The `estimatedDistance` column on the `Claim` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `estimatedTime` column on the `Claim` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Claim" DROP COLUMN "estimatedDistance",
ADD COLUMN     "estimatedDistance" DOUBLE PRECISION,
DROP COLUMN "estimatedTime",
ADD COLUMN     "estimatedTime" INTEGER;
