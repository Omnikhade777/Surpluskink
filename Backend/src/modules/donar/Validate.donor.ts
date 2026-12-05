import {z} from "zod";
import { AvaibilityStatus, OrganizationTypes, QuantityUnit } from "../../../generated/prisma/enums.js";

export const donorCreateObject=z.object({
  organizationName:z.string(),
  organizationType:z.nativeEnum(OrganizationTypes),
  description:z.string().optional(),
  orgAddress:z.string(),         
  isVerified:z.boolean(),
  status:z.nativeEnum(AvaibilityStatus),
  preferredNoticeMinutes:z.string().optional(),
  averageDonationQuantity:z.number().positive(),
  averageDonationUnit:z.nativeEnum(QuantityUnit).optional(),
  locality:z.string(),
  city:z.string(),         
  pincode:z.string(),
  longitude:z.string(),
  latitude:z.string(),
  userId :z.string() 

});


export const donorUpdateObject=donorCreateObject.omit({ userId: true }).partial();