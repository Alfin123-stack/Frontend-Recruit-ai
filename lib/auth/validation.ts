// lib/auth/validation.ts

export type AuthFieldErrors = {
  email?: string;
  password?: string;
  fullName?: string;
  role?: string;
};

export function validateEmail(email: string): string | undefined {
  if (!email.trim()) return "You haven’t entered an email address";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return "Invalid email format";
}

export function validatePassword(password: string): string | undefined {
  if (!password.trim()) return "You haven’t entered a password";
}

export function validateStrongPassword(password: string): string | undefined {
  if (!password) return "You haven’t entered a password";
  if (getPasswordStrength(password) < 2)
    return "Password is too weak — meet at least 2 of the requirements above";
}

export function validateFullName(fullName: string): string | undefined {
  if (!fullName.trim()) return "You haven’t entered your full name";
  if (fullName.trim().length < 2) return "Name must be at least 2 characters";
}

export function validateRole(role: string): string | undefined {
  if (!role) return "You haven’t selected a role";
}

export function getPasswordStrength(pw: string): number {
  if (!pw) return 0;
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return s;
}

export const PASSWORD_STRENGTH_META = [
  { label: "Too short", color: "bg-[#df2f4a]", text: "text-[#df2f4a]" },
  { label: "Weak", color: "bg-[#ffb900]", text: "text-[#b86e00]" },
  { label: "Medium", color: "bg-[#ffb900]", text: "text-[#b86e00]" },
  { label: "Strong", color: "bg-violet", text: "text-violet" },
  { label: "Very strong", color: "bg-violet", text: "text-violet" },
] as const;

export const PASSWORD_RULES = (password: string) => [
  { ok: password.length >= 8, label: "At least 8 characters" },
  { ok: /[A-Z]/.test(password), label: "Uppercase letter (A–Z)" },
  { ok: /[0-9]/.test(password), label: "Contains a number" },
  { ok: /[^A-Za-z0-9]/.test(password), label: "Simbol (!@#$...)" },
];
