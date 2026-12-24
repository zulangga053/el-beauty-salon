import { business } from "../data/business";

export function normalizePhone(value: string) {
  const digits = value.replace(/\D/g, "");
  if (digits.startsWith("08")) return `62${digits.slice(1)}`;
  if (digits.startsWith("8")) return `62${digits}`;
  if (digits.startsWith("6208")) return `62${digits.slice(3)}`;
  return digits;
}

export function isValidPhone(value: string) {
  return /^628\d{8,11}$/.test(normalizePhone(value));
}

export function isValidBookingTime(value: string) {
  return value >= business.openingTime && value <= business.closingTime;
}

const assert = (condition: boolean, message: string) => {
  if (!condition) throw new Error(message);
};

export function runBookingValidationSelfCheck() {
  const cases = [
    ["085333242342", true],
    ["+62 853-3324-2342", true],
    ["6285333242342", true],
    ["0812345678", true],
    ["123456", false],
    ["+62 12345678", false],
    ["", false],
  ] as const;

  for (const [phone, expected] of cases) {
    assert(isValidPhone(phone) === expected, `Phone case failed: ${phone}`);
  }

  assert(isValidBookingTime("09:00"), "Opening time must be valid");
  assert(isValidBookingTime("22:00"), "Closing time must be valid");
  assert(isValidBookingTime("12:00"), "Midday must be valid");
  assert(!isValidBookingTime("08:59"), "Before opening must be invalid");
  assert(!isValidBookingTime("22:01"), "After closing must be invalid");
  assert(!isValidBookingTime("03:37"), "Outside hours must be invalid");
}
