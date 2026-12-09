import {z} from "zod";
import { AvaibilityStatus, DietaryTags, QuantityUnit } from "../../../generated/prisma/enums.js";

export const ngoObject = z.object({

  address: z.string().min(5),
  organizationName: z.string().min(3),
  isVerified: z.boolean().optional(),
  status: z.nativeEnum(AvaibilityStatus),
  pincode: z.string().length(6),
  locality: z.string().min(2),
  city: z.string().min(2),
  longitude: z.string(),
  latitude: z.string(),
  serviceArea: z.string().min(2),
  maxDailyCapacity: z.number().int().positive(),
  maxQuantityUnite: z.nativeEnum(QuantityUnit),
  availableMealCapacity: z.number().int().nonnegative(),
  availableCapacityUnite: z.nativeEnum(QuantityUnit),
  acceptedDietaryTags: z.array(z.nativeEnum(DietaryTags)),
  preferredFoodType: z.nativeEnum(DietaryTags).nullable().optional(),
  pickupAvailableFrom: z.string().datetime(),
  pickupAvailableUntile: z.string().datetime(),
  hasOwnVehicle: z.boolean().optional(),
  userId: z.string().uuid()
  
});