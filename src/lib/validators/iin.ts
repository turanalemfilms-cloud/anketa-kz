/**
 * Kazakhstan IIN (Individual Identification Number) validator
 * IIN format: YYMMDDGSSSNC (12 digits)
 * YY - year, MM - month, DD - day, G - gender/century, SSS - serial, N - check digit, C - control
 */

export function validateIIN(iin: string): boolean {
  if (!/^\d{12}$/.test(iin)) return false;

  const digits = iin.split("").map(Number);

  // Check digit calculation (weight 1)
  const weights1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  let sum = 0;
  for (let i = 0; i < 11; i++) {
    sum += digits[i] * weights1[i];
  }
  let checkDigit = sum % 11;

  if (checkDigit === 10) {
    // Use weight 2
    const weights2 = [3, 4, 5, 6, 7, 8, 9, 10, 11, 1, 2];
    sum = 0;
    for (let i = 0; i < 11; i++) {
      sum += digits[i] * weights2[i];
    }
    checkDigit = sum % 11;
    if (checkDigit === 10) return false;
  }

  return checkDigit === digits[11];
}

export function extractFromIIN(iin: string): {
  birthDate: string;
  gender: "male" | "female";
} | null {
  if (!validateIIN(iin)) return null;

  const genderDigit = parseInt(iin[6]);
  const centuryMap: Record<number, number> = {
    1: 1800,
    2: 1800,
    3: 1900,
    4: 1900,
    5: 2000,
    6: 2000,
  };

  const century = centuryMap[genderDigit];
  if (!century) return null;

  const year = century + parseInt(iin.substring(0, 2));
  const month = iin.substring(2, 4);
  const day = iin.substring(4, 6);

  return {
    birthDate: `${year}-${month}-${day}`,
    gender: genderDigit % 2 === 1 ? "male" : "female",
  };
}
