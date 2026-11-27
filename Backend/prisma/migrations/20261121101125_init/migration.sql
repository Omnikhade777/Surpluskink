-- CreateEnum
CREATE TYPE "OrganizationTypes" AS ENUM ('RESTAURANT', 'BAKERY', 'CAFE', 'HOTEL', 'INDIVIDUAL', 'EVENTORGANIZER', 'OTHER');

-- CreateEnum
CREATE TYPE "AvaibilityStatus" AS ENUM ('ACTIVE', 'INACTIVE', 'SUSPENDED', 'CLOSED');

-- CreateEnum
CREATE TYPE "DietaryTags" AS ENUM ('VEGITARIAN', 'VEGAN', 'JAIN', 'HALAL', 'NON_VEGITARIAN', 'GLUTEN_FREE', 'ANY');

-- CreateEnum
CREATE TYPE "QuantityUnit" AS ENUM ('KG', 'GRAM', 'PACKET', 'LITRE', 'PIECE', 'BOX');

-- CreateEnum
CREATE TYPE "Vehicles" AS ENUM ('WALKING', 'BICYCLE', 'BIKE', 'CAR', 'VAN', 'TRUCK', 'ANY');

-- CreateEnum
CREATE TYPE "DonationStatus" AS ENUM ('DRAFT', 'AVAILABLE', 'RESERVED', 'PICKUP_ASSIGNED', 'PICK_UP', 'DELIVERED', 'EXPIRED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "ClaimeStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "PickupStatus" AS ENUM ('WAITING_FOR_VOLUNTEER', 'ASSIGNED', 'ACCEPTED', 'PICKED_UP', 'DELIVERED', 'FAILED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "VolunteerOfferStatus" AS ENUM ('PENDING', 'ACCEPTED', 'DECLINED', 'EXPIRED');

-- CreateEnum
CREATE TYPE "DocumentType" AS ENUM ('ADHAR', 'ORG_LICENSE', 'DRIVING_LICENSE');

-- CreateEnum
CREATE TYPE "IsdocumentVerified" AS ENUM ('PENDING', 'IN_REVIEW', 'VERIFIED', 'REJECTED');

-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('Admin', 'NGO', 'DONAR', 'VOLUNENTER', 'ANY');

-- CreateTable
CREATE TABLE "User" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "userRole" "UserRole" NOT NULL,
    "dateofBirth" TIMESTAMP(3) NOT NULL,
    "phoneNumber" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "profilePhoto" TEXT,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Admin" (
    "id" UUID NOT NULL,
    "employeeId" TEXT NOT NULL,
    "department" TEXT NOT NULL,
    "userId" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Admin_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Donar" (
    "id" UUID NOT NULL,
    "organizationName" TEXT NOT NULL,
    "organizationType" "OrganizationTypes" NOT NULL DEFAULT 'INDIVIDUAL',
    "description" TEXT,
    "orgAddress" TEXT NOT NULL,
    "isVerified" BOOLEAN NOT NULL DEFAULT false,
    "status" "AvaibilityStatus" NOT NULL DEFAULT 'INACTIVE',
    "preferredNoticeMinutes" TEXT,
    "averageDonationQuantity" INTEGER,
    "averageDonationUnit" "QuantityUnit" DEFAULT 'KG',
    "locality" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "pincode" TEXT NOT NULL,
    "longitude" TEXT NOT NULL,
    "latitude" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" UUID NOT NULL,

    CONSTRAINT "Donar_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NgoOrganizations" (
    "id" UUID NOT NULL,
    "address" TEXT NOT NULL,
    "organizationName" TEXT NOT NULL,
    "isVerified" BOOLEAN NOT NULL DEFAULT false,
    "status" "AvaibilityStatus" NOT NULL DEFAULT 'INACTIVE',
    "pincode" TEXT NOT NULL,
    "locality" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "longitude" TEXT NOT NULL,
    "latitude" TEXT NOT NULL,
    "serviceArea" TEXT NOT NULL,
    "maxDailyCapacity" INTEGER NOT NULL,
    "maxQuantityUnite" "QuantityUnit" NOT NULL DEFAULT 'KG',
    "availableMealCapacity" INTEGER NOT NULL,
    "availableCapacityUnite" "QuantityUnit" NOT NULL DEFAULT 'KG',
    "acceptedDietaryTags" "DietaryTags"[] DEFAULT ARRAY['ANY']::"DietaryTags"[],
    "preferredFoodType" "DietaryTags" DEFAULT 'ANY',
    "pickupAvailableFrom" TIMESTAMP(3) NOT NULL,
    "pickupAvailableUntile" TIMESTAMP(3) NOT NULL,
    "hasOwnVehicle" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" UUID NOT NULL,

    CONSTRAINT "NgoOrganizations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Volunenters" (
    "id" UUID NOT NULL,
    "emergencyContact" TEXT,
    "emergencyContactName" TEXT,
    "vehicleType" "Vehicles" NOT NULL DEFAULT 'BIKE',
    "vehicleNumber" TEXT NOT NULL,
    "isVerified" BOOLEAN NOT NULL DEFAULT false,
    "maxCapacity" INTEGER NOT NULL,
    "maxCapacityUnite" "QuantityUnit" NOT NULL DEFAULT 'KG',
    "serviceArea" TEXT NOT NULL,
    "currentStatus" "AvaibilityStatus" NOT NULL DEFAULT 'INACTIVE',
    "availableFrom" TIMESTAMP(3) NOT NULL,
    "availableTill" TIMESTAMP(3) NOT NULL,
    "currentLocation" TEXT NOT NULL,
    "longitude" TEXT NOT NULL,
    "latitude" TEXT NOT NULL,
    "rating" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" UUID NOT NULL,

    CONSTRAINT "Volunenters_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Donation" (
    "id" UUID NOT NULL,
    "pickUpAddr" TEXT NOT NULL,
    "droppingAdd" TEXT NOT NULL,
    "availableFrom" TIMESTAMP(3) NOT NULL,
    "availableTill" TIMESTAMP(3) NOT NULL,
    "description" TEXT,
    "title" TEXT NOT NULL,
    "publishedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiryDeadLine" TIMESTAMP(3) NOT NULL,
    "estimatedMeal" INTEGER NOT NULL,
    "estimatedMealUnit" "QuantityUnit" NOT NULL DEFAULT 'KG',
    "status" "DonationStatus" NOT NULL DEFAULT 'DRAFT',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "locality" TEXT NOT NULL,
    "city" TEXT NOT NULL,
    "longitude" TEXT NOT NULL,
    "latitude" TEXT NOT NULL,
    "donarId" UUID NOT NULL,

    CONSTRAINT "Donation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DonationItems" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "imageUrl" TEXT,
    "quantity" INTEGER NOT NULL,
    "quantityUnite" "QuantityUnit" NOT NULL DEFAULT 'KG',
    "estimatedmeals" INTEGER NOT NULL,
    "estimatedMealsUnite" "QuantityUnit" NOT NULL,
    "preparedAt" TIMESTAMP(3) NOT NULL,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "dietaryTags" "DietaryTags" NOT NULL DEFAULT 'ANY',
    "donationId" UUID NOT NULL,

    CONSTRAINT "DonationItems_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DonationHistory" (
    "id" UUID NOT NULL,
    "items" JSONB[],
    "oldStatus" "DonationStatus" NOT NULL,
    "newStatus" "DonationStatus" NOT NULL,
    "changedByUserId" TEXT NOT NULL,
    "changedAt" TIMESTAMP(3) NOT NULL,
    "message" TEXT,
    "donationId" UUID NOT NULL,

    CONSTRAINT "DonationHistory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Claim" (
    "id" UUID NOT NULL,
    "status" "ClaimeStatus" NOT NULL DEFAULT 'PENDING',
    "claimedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "respondedAt" TIMESTAMP(3),
    "messageForDonar" TEXT,
    "responseMessage" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "ngoId" UUID NOT NULL,
    "donationId" UUID NOT NULL,

    CONSTRAINT "Claim_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PickUps" (
    "id" UUID NOT NULL,
    "status" "PickupStatus" NOT NULL DEFAULT 'WAITING_FOR_VOLUNTEER',
    "pickUpOtpHash" TEXT NOT NULL,
    "pickUpVerifiedAt" TIMESTAMP(3) NOT NULL,
    "deliveryOtpHash" TEXT NOT NULL,
    "deliveryVerifiedAt" TIMESTAMP(3) NOT NULL,
    "pickUpDeadline" TIMESTAMP(3) NOT NULL,
    "deliveryDeadline" TIMESTAMP(3) NOT NULL,
    "pickUpAt" TIMESTAMP(3) NOT NULL,
    "deliveredAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "claimId" UUID NOT NULL,
    "volunteerAssignedId" UUID NOT NULL,

    CONSTRAINT "PickUps_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VolunenterOffer" (
    "id" UUID NOT NULL,
    "pickupId" UUID NOT NULL,
    "volunteer_id" UUID NOT NULL,
    "status" "VolunteerOfferStatus" NOT NULL DEFAULT 'PENDING',
    "offeredAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "respondedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "VolunenterOffer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Documents" (
    "id" UUID NOT NULL,
    "documentType" "DocumentType" NOT NULL,
    "documentUrl" TEXT NOT NULL,
    "userId" UUID NOT NULL,

    CONSTRAINT "Documents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DocumentVerify" (
    "id" UUID NOT NULL,
    "status" "IsdocumentVerified" NOT NULL DEFAULT 'PENDING',
    "verifyAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "remark" TEXT NOT NULL,
    "documentId" UUID NOT NULL,

    CONSTRAINT "DocumentVerify_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Admin_userId_key" ON "Admin"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Donar_userId_key" ON "Donar"("userId");

-- CreateIndex
CREATE INDEX "Donar_city_idx" ON "Donar"("city");

-- CreateIndex
CREATE UNIQUE INDEX "NgoOrganizations_userId_key" ON "NgoOrganizations"("userId");

-- CreateIndex
CREATE INDEX "NgoOrganizations_organizationName_idx" ON "NgoOrganizations"("organizationName");

-- CreateIndex
CREATE UNIQUE INDEX "Volunenters_emergencyContact_key" ON "Volunenters"("emergencyContact");

-- CreateIndex
CREATE UNIQUE INDEX "Volunenters_vehicleNumber_key" ON "Volunenters"("vehicleNumber");

-- CreateIndex
CREATE UNIQUE INDEX "Volunenters_userId_key" ON "Volunenters"("userId");

-- CreateIndex
CREATE INDEX "Donation_status_idx" ON "Donation"("status");

-- CreateIndex
CREATE INDEX "Donation_donarId_idx" ON "Donation"("donarId");

-- CreateIndex
CREATE INDEX "DonationItems_donationId_idx" ON "DonationItems"("donationId");

-- CreateIndex
CREATE INDEX "DonationHistory_donationId_idx" ON "DonationHistory"("donationId");

-- CreateIndex
CREATE INDEX "Claim_status_ngoId_idx" ON "Claim"("status", "ngoId");

-- CreateIndex
CREATE INDEX "Claim_status_donationId_idx" ON "Claim"("status", "donationId");

-- CreateIndex
CREATE UNIQUE INDEX "Claim_ngoId_donationId_key" ON "Claim"("ngoId", "donationId");

-- CreateIndex
CREATE UNIQUE INDEX "PickUps_claimId_key" ON "PickUps"("claimId");

-- CreateIndex
CREATE INDEX "PickUps_volunteerAssignedId_idx" ON "PickUps"("volunteerAssignedId");

-- CreateIndex
CREATE INDEX "PickUps_status_idx" ON "PickUps"("status");

-- CreateIndex
CREATE UNIQUE INDEX "VolunenterOffer_volunteer_id_pickupId_key" ON "VolunenterOffer"("volunteer_id", "pickupId");

-- CreateIndex
CREATE INDEX "Documents_userId_idx" ON "Documents"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Documents_userId_documentType_documentUrl_key" ON "Documents"("userId", "documentType", "documentUrl");

-- CreateIndex
CREATE UNIQUE INDEX "DocumentVerify_documentId_key" ON "DocumentVerify"("documentId");

-- AddForeignKey
ALTER TABLE "Admin" ADD CONSTRAINT "Admin_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Donar" ADD CONSTRAINT "Donar_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NgoOrganizations" ADD CONSTRAINT "NgoOrganizations_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Volunenters" ADD CONSTRAINT "Volunenters_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Donation" ADD CONSTRAINT "Donation_donarId_fkey" FOREIGN KEY ("donarId") REFERENCES "Donar"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DonationItems" ADD CONSTRAINT "DonationItems_donationId_fkey" FOREIGN KEY ("donationId") REFERENCES "Donation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DonationHistory" ADD CONSTRAINT "DonationHistory_donationId_fkey" FOREIGN KEY ("donationId") REFERENCES "Donation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Claim" ADD CONSTRAINT "Claim_ngoId_fkey" FOREIGN KEY ("ngoId") REFERENCES "NgoOrganizations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Claim" ADD CONSTRAINT "Claim_donationId_fkey" FOREIGN KEY ("donationId") REFERENCES "Donation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PickUps" ADD CONSTRAINT "PickUps_claimId_fkey" FOREIGN KEY ("claimId") REFERENCES "Claim"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PickUps" ADD CONSTRAINT "PickUps_volunteerAssignedId_fkey" FOREIGN KEY ("volunteerAssignedId") REFERENCES "Volunenters"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VolunenterOffer" ADD CONSTRAINT "VolunenterOffer_pickupId_fkey" FOREIGN KEY ("pickupId") REFERENCES "PickUps"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VolunenterOffer" ADD CONSTRAINT "VolunenterOffer_volunteer_id_fkey" FOREIGN KEY ("volunteer_id") REFERENCES "Volunenters"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Documents" ADD CONSTRAINT "Documents_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DocumentVerify" ADD CONSTRAINT "DocumentVerify_documentId_fkey" FOREIGN KEY ("documentId") REFERENCES "Documents"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
