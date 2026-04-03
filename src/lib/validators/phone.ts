/**
 * Kazakhstan phone number validator
 * Format: +7 7XX XXX XX XX
 */

const KZ_PHONE_REGEX = /^\+7\s?7\d{2}\s?\d{3}\s?\d{2}\s?\d{2}$/;

export function validateKZPhone(phone: string): boolean {
  return KZ_PHONE_REGEX.test(phone);
}

export function formatKZPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length !== 11) return phone;
  return `+${digits[0]} ${digits.substring(1, 4)} ${digits.substring(4, 7)} ${digits.substring(7, 9)} ${digits.substring(9, 11)}`;
}

export function cleanPhone(phone: string): string {
  return phone.replace(/\D/g, "");
}
