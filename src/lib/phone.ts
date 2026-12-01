// Indian mobile numbers, the only kind Tenzy Cloud accepts for now. Stored and sent as E.164 (+91XXXXXXXXXX).
export function toE164(input: string): string | null {
  const digits = input.replace(/\D/g, "");
  const local = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits.length === 11 && digits.startsWith("0") ? digits.slice(1) : digits;
  return /^[6-9][0-9]{9}$/.test(local) ? `+91${local}` : null;
}

/** What was typed in the sign-in box: an email or an Indian mobile number. */
export function parseLoginId(input: string): { email: string } | { phone: string } | null {
  const value = input.trim();
  if (value.includes("@")) return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(value) ? { email: value.toLowerCase() } : null;
  const phone = toE164(value);
  return phone ? { phone } : null;
}

/** "+919876543210" → "98765 43210" for display. */
export function formatPhone(e164: string | null | undefined): string {
  const local = (e164 ?? "").replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "");
  return local.length === 10 ? `${local.slice(0, 5)} ${local.slice(5)}` : (e164 ?? "");
}

export const PASSWORD_RULES = [
  { id: "len", label: "At least 8 characters", test: (p: string) => p.length >= 8 },
  { id: "letter", label: "A letter", test: (p: string) => /[A-Za-z]/.test(p) },
  { id: "digit", label: "A number", test: (p: string) => /[0-9]/.test(p) },
] as const;

export function passwordProblem(password: string): string | null {
  if (password.length > 72) return "Use 72 characters or fewer.";
  const failed = PASSWORD_RULES.find((r) => !r.test(password));
  return failed ? `Password needs: ${failed.label.toLowerCase()}.` : null;
}
