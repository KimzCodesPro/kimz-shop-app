import { MAX_EXPIRY_YEARS_AHEAD } from "./AddNewPaymentMethodScreen.constants";

// Can the digits typed so far still become a number between min and max?
// The missing digit is filled with the smallest (0) and largest (9) choice:
//   "3"  -> 30 to 39 -> overlaps 26–36 -> yes
//   "5"  -> 50 to 59 -> no
//   "25" -> 25       -> no
const canBecomeInRange = (digits: string, min: number, max: number) => {
  const smallest = Number(digits.padEnd(2, "0"));
  const largest = Number(digits.padEnd(2, "9"));
  return largest >= min && smallest <= max;
};

// Formats what the user types in the card expiry field as MM/YY.
//   Month: 01 to 12.
//   Year:  this year up to MAX_EXPIRY_YEARS_AHEAD years later.
// A digit that would make the date invalid is ignored.
export const formatExpiryDate = (text: string) => {
  const minYear = new Date().getFullYear() % 100; // 2026 -> 26
  const maxYear = minYear + MAX_EXPIRY_YEARS_AHEAD; // 26 -> 36

  // Keep digits only, so a typed or pasted "/" is ignored.
  let digits = text.replace(/\D/g, "");

  // A month starting with 2–9 can only be that one digit: "5" -> "05".
  if (/^[2-9]/.test(digits)) {
    digits = `0${digits}`;
  }

  // Month 00 or above 12: keep only the first digit.
  const month = digits.slice(0, 2);
  if (!canBecomeInRange(month, 1, 12)) {
    return month[0];
  }

  // Remove year digits from the end until what is left can still be valid:
  // "25" -> "2" (could become 26–29), "99" -> "9" -> "" (nothing fits).
  let year = digits.slice(2, 4);
  while (year !== "" && !canBecomeInRange(year, minYear, maxYear)) {
    year = year.slice(0, -1);
  }

  return year === "" ? month : `${month}/${year}`;
};
