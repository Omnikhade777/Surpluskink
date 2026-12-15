-- AlterTable
ALTER TABLE "Claim" ADD COLUMN     "estimatedDistance" TEXT,
ADD COLUMN     "estimatedTime" TEXT;

-- CreateIndex
CREATE INDEX "Claim_DONOR_ACTION_REQUIRE_idx" ON "Claim"("DONOR_ACTION_REQUIRE");
