import {z} from "zod"
import { AvaibilityStatus, QuantityUnit, Vehicles } from "../../../generated/prisma/enums.js"

export const VolunentersObject=z.object({

  emergencyContact:z.string().min(10).max(10).optional(),
  emergencyContactName:z.string().optional(),
  vehicleType:z.nativeEnum(Vehicles),
  vehicleNumber:z.string(),
  maxCapacity:z.number().int(),
  maxCapacityUnite:z.nativeEnum(QuantityUnit),
  serviceArea:z.string(),
  currentStatus :z.nativeEnum(AvaibilityStatus),
  availableFrom :z.string().datetime(),
  availableTill :z.string().datetime(),
  currentLocation :z.string(),
  longitude :z.string(),
  latitude  :z.string(),
});

export const UpdateVolunenterObject=VolunentersObject.partial();

export const pickupOtpObject=z.object({
  PickupOtp:z.string().min(6).max(6)
})