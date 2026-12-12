import {z} from "zod";
import { DocumentType, IsdocumentVerified } from "../../../generated/prisma/enums.js";

export const documentObject=z.object({
   documentType:z.nativeEnum(DocumentType),
   documentUrl:z.string(),
});

export const documentVerify=z.object({
    status:z.nativeEnum(IsdocumentVerified),
    remart:z.string().optional(),

});
