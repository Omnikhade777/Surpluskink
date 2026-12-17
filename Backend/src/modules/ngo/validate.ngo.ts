import {z} from "zod";
import { AvaibilityStatus, DietaryTags, QuantityUnit, Vehicles } from "../../../generated/prisma/enums.js";

export const ngoObject = z.object({

  address: z.string().min(5),
  organizationName: z.string().min(3),
  isVerified: z.boolean(),
  status: z.nativeEnum(AvaibilityStatus),
  pincode: z.string().length(6),
  locality: z.string().min(2),
  city: z.string().min(2),
  longitude: z.string(),
  latitude: z.string(),
  serviceArea: z.string().min(2),
  maxDailyCapacity: z.number().int().positive(), //0 is not accepted
  maxQuantityUnite: z.nativeEnum(QuantityUnit),
  availableMealCapacity: z.number().int().nonnegative(), // 0 is accepted
  availableCapacityUnite: z.nativeEnum(QuantityUnit),
  acceptedDietaryTags: z.array(z.nativeEnum(DietaryTags)),
  preferredFoodType: z.nativeEnum(DietaryTags),
  pickupAvailableFrom: z.string().datetime(),
  pickupAvailableUntile: z.string().datetime(),
  hasOwnVehicle: z.boolean(),
});



export const updatengoObject=ngoObject.partial();

export const claimObject=z.object({
   messageForDonar:z.string().optional(),
})

export const claimCanceledObject=z.object({
   messageForDonar:z.string().optional(),
   cancellationReason :z.string()
})


export const requireVehicleObject=z.object({
   requireVehicle:z.nativeEnum(Vehicles)
})