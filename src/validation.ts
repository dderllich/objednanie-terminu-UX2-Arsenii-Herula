import type { Booking, BookingErrors } from "./booking";

export function validateDetails(booking: Booking): BookingErrors {
  const errors: BookingErrors = {};
  if (!booking.firstName.trim()) errors.firstName = "Zadajte meno.";
  if (!booking.lastName.trim()) errors.lastName = "Zadajte priezvisko.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.email))
    errors.email = "Zadajte platnú e-mailovú adresu.";
  if (booking.phone.replace(/\D/g, "").length < 9)
    errors.phone = "Zadajte platné telefónne číslo.";
  return errors;
}
