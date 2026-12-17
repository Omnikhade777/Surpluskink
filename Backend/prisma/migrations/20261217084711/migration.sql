/*
  Warnings:

  - The values [BICYCLE,BIKE,CAR,VAN] on the enum `Vehicles` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "Vehicles_new" AS ENUM ('WALKING', 'TWO_WHEELER', 'THREE_WHEELER', 'FOUR_WHEELER', 'TRUCK', 'ANY');
ALTER TABLE "public"."Volunenters" ALTER COLUMN "vehicleType" DROP DEFAULT;
ALTER TABLE "Volunenters" ALTER COLUMN "vehicleType" TYPE "Vehicles_new" USING ("vehicleType"::text::"Vehicles_new");
ALTER TYPE "Vehicles" RENAME TO "Vehicles_old";
ALTER TYPE "Vehicles_new" RENAME TO "Vehicles";
DROP TYPE "public"."Vehicles_old";
ALTER TABLE "Volunenters" ALTER COLUMN "vehicleType" SET DEFAULT 'TWO_WHEELER';
ALTER TABLE "Claim" ADD COLUMN     "requiredVehicle" "Vehicles" NOT NULL DEFAULT 'TWO_WHEELER';
COMMIT;

-- AlterTable

-- AlterTable
ALTER TABLE "Volunenters" ALTER COLUMN "vehicleType" SET DEFAULT 'TWO_WHEELER';
