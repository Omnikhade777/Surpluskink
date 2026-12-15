-- AlterTable
ALTER TABLE "Claim" ADD COLUMN     "approvalExpiresAt" TIMESTAMP(3),
ADD COLUMN     "approvedAt" TIMESTAMP(3);
