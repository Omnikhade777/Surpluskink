-- CreateEnum
CREATE TYPE "DeliveryRiskStatus" AS ENUM ('SAFE', 'AT_RISK', 'CRITICAL', 'UNSAFE', 'EXPIRED');

-- AlterTable
ALTER TABLE "Donation" ADD COLUMN     "deliveryRiskStatus" "DeliveryRiskStatus";
