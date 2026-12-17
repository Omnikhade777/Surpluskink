import {z} from "zod";
import { DietaryTags, DonationStatus, QuantityUnit } from "../../../generated/prisma/enums.js";

export const donationObject=z.object({
  pickUpAddr:z.string(),
  droppingAdd:z.string(),
  availableFrom:z.string().datetime(),
  availableTill:z.string().datetime(),
  description:z.string().optional(),
  title:z.string(),
  publishedAt:z.string().datetime().optional(),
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


export const donationItems=z.object({
  name:z.string(),
  description:z.string().optional(),
  imageUrl:z.string().optional(),
  quantity:z.number(),
  quantityUnite:z.nativeEnum(QuantityUnit),
  estimatedmeals:z.number(),
  estimatedMealsUnite:z.nativeEnum(QuantityUnit),
  preparedAt:z.string().datetime(),
  expiresAt:z.string().datetime(),
  dietaryTags:z.nativeEnum(DietaryTags),
  donationId :z.string(),
});

export const updatedonationitemObject=donationItems.omit({donationId:true}).partial();

export const ResponseForNgo=z.object({
 responseMessage:z.string().optional(),
 approvalExpiresAt:z.string().datetime()
})