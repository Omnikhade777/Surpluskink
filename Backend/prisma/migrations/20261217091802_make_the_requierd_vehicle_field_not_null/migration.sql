/*
  Warnings:

  - You are about to drop the column `requiredVehicle` on the `Claim` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Claim" DROP COLUMN "requiredVehicle",
ADD COLUMN     "requireVehicle" "Vehicles" NOT NULL DEFAULT 'TWO_WHEELER';
