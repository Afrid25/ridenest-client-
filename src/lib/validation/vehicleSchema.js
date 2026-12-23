import { z } from "zod";
import { isAllowedImageUrl, parseImageUrls, ALLOWED_IMAGE_HOST } from "@/lib/vehicleForm";

const MIN_YEAR = 1990;
const MIN_PRICE = 100;
const MAX_PRICE = 15000;
const MAX_IMAGES = 5;

const requiredText = (label) =>
  z.string().trim().min(2, `${label} must be at least 2 characters`).max(100, `${label} must be at most 100 characters`);

// Rule gulo database/SCHEMAS.md er vehicles table er moto. Server o abar check kore
export const vehicleSchema = z
  .object({
    category: z.enum(["car", "bike"], "Choose car or bike"),
    title: requiredText("Title"),
    brand: requiredText("Brand"),
    location: requiredText("Location"),
    description: z.string().trim().max(1000, "Description must be at most 1000 characters"),
    year: z.coerce
      .number({ error: "Enter a year" })
      .int("Year must be a whole number")
      .min(MIN_YEAR, `Year must be ${MIN_YEAR} or later`)
      .max(new Date().getFullYear() + 1, "Year cannot be that far in the future"),
    pricePerDay: z.coerce
      .number({ error: "Enter a price" })
      .int("Price must be a whole number")
      .min(MIN_PRICE, `Price must be at least BDT ${MIN_PRICE}`)
      .max(MAX_PRICE, `Price must be at most BDT ${MAX_PRICE}`),
    rentalModes: z.array(z.enum(["self_drive", "with_driver"])).min(1, "Choose at least one rental mode"),
    imageUrls: z.string().superRefine((text, context) => {
      const urls = parseImageUrls(text);
      if (urls.length < 1 || urls.length > MAX_IMAGES) {
        context.addIssue({ code: "custom", message: `Add 1 to ${MAX_IMAGES} image URLs, one per line` });
      } else if (!urls.every(isAllowedImageUrl)) {
        context.addIssue({ code: "custom", message: `Every image must be an https URL from ${ALLOWED_IMAGE_HOST}` });
      }
    }),
  })
  .refine((values) => !(values.category === "bike" && values.rentalModes.includes("with_driver")), {
    path: ["rentalModes"],
    message: "Bikes can only be self drive",
  });
