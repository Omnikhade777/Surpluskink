/*
  Warnings:

  - Made the column `preferredFoodType` on table `NgoOrganizations` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Claim" ADD COLUMN     "cancellationReason" TEXT,
ADD COLUMN     "cancelledAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "NgoOrganizations" ALTER COLUMN "preferredFoodType" SET NOT NULL;
