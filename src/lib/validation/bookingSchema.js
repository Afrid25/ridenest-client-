import { z } from "zod";
import { MAX_RENTAL_DAYS, countRentalDays, getTodayInDhaka } from "@/lib/bookingDates";

// Start/end date er rule: past na, end >= start, 30 dinar beshi na. Booking form ar edit dialog duto-i use kore
function checkDates(values, context) {
  // Duto date na thakle upore-i error ashe geche
  if (!values.startDate || !values.endDate) return;

  // "YYYY-MM-DD" string gulo dictionary order e tarikh er order-i hoy, tai string tulona-i jothesto
  if (values.startDate < getTodayInDhaka()) {
    context.addIssue({ code: "custom", path: ["startDate"], message: "Start date cannot be in the past" });
  }
  if (values.endDate < values.startDate) {
    context.addIssue({ code: "custom", path: ["endDate"], message: "End date cannot be before the start date" });
    return;
  }
  if (countRentalDays(values.startDate, values.endDate) > MAX_RENTAL_DAYS) {
    context.addIssue({ code: "custom", path: ["endDate"], message: `You can rent for at most ${MAX_RENTAL_DAYS} days` });
  }
}

const dateFields = {
  startDate: z.string().min(1, "Choose a start date"),
  endDate: z.string().min(1, "Choose an end date"),
};

// Shudhu date (booking edit)
export const bookingDatesSchema = z.object(dateFields).superRefine(checkDates);

// Date + rental mode (notun booking)
export const bookingSchema = z
  .object({ rentalMode: z.enum(["self_drive", "with_driver"], "Choose a rental mode"), ...dateFields })
  .superRefine(checkDates);
