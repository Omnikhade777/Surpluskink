-- DropForeignKey
ALTER TABLE "PickUps" DROP CONSTRAINT "PickUps_volunteerAssignedId_fkey";

-- AlterTable
ALTER TABLE "PickUps" ALTER COLUMN "pickUpOtpHash" DROP NOT NULL,
ALTER COLUMN "pickUpVerifiedAt" DROP NOT NULL,
ALTER COLUMN "deliveryOtpHash" DROP NOT NULL,
ALTER COLUMN "deliveryVerifiedAt" DROP NOT NULL,
ALTER COLUMN "pickUpDeadline" DROP NOT NULL,
ALTER COLUMN "deliveryDeadline" DROP NOT NULL,
ALTER COLUMN "pickUpAt" DROP NOT NULL,
ALTER COLUMN "deliveredAt" DROP NOT NULL,
ALTER COLUMN "volunteerAssignedId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "PickUps" ADD CONSTRAINT "PickUps_volunteerAssignedId_fkey" FOREIGN KEY ("volunteerAssignedId") REFERENCES "Volunenters"("id") ON DELETE SET NULL ON UPDATE CASCADE;
