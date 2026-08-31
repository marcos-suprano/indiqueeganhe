export function normalizePhone(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  // Add Brazil country code if missing (11 digits = DDD + 9-digit mobile, 10 = DDD + 8-digit landline)
  if (digits.length === 10 || digits.length === 11) {
    digits = "55" + digits;
  }
  return digits;
}

export function isValidPhone(raw: string): boolean {
  const digits = normalizePhone(raw);
  // 55 + DDD (2) + number (8 or 9 digits) = 12 or 13 digits
  return /^55\d{10,11}$/.test(digits);
}

export function isValidName(raw: string): boolean {
  return raw.trim().length >= 2;
}
