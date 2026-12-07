import {z} from "zod";
import { DonationStatus, QuantityUnit } from "../../../generated/prisma/enums.js";

export const donationObject=z.object({
  pickUpAddr:z.string(),
  droppingAdd:z.string(),
  availableFrom:z.string().datetime(),
  availableTill:z.string().datetime(),
  description:z.string().optional(),
  title:z.string(),
  expiryDeadLine:z.string().datetime(),
  estimatedMeal:z.number(),
  estimatedMealUnit:z.nativeEnum(QuantityUnit),
  status:z.nativeEnum(DonationStatus),
  locality:z.string(),
  city :z.string(),
  longitude:z.string(),
  latitude:z.string(),
});

export const updatedonationObject=donationObject.partial();