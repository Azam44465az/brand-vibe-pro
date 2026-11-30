import { z } from "zod";

const DOMAIN_CORRECTIONS: Record<string, string> = {
  "gmial.com": "gmail.com",
  "gamil.com": "gmail.com",
  "gmal.com": "gmail.com",
  "gmil.com": "gmail.com",
  "gmaill.com": "gmail.com",
  "gmail.con": "gmail.com",
  "gmail.cmo": "gmail.com",
  "gmail.co": "gmail.com",
  "gmailcom": "gmail.com",
  "hotmial.com": "hotmail.com",
  "hotamil.com": "hotmail.com",
  "hotmail.con": "hotmail.com",
  "outlok.com": "outlook.com",
  "outloook.com": "outlook.com",
  "outlook.con": "outlook.com",
  "yaho.com": "yahoo.com",
  "yahooo.com": "yahoo.com",
  "yahoo.con": "yahoo.com",
  "icloud.con": "icloud.com",
  "icoud.com": "icloud.com",
};

export function suggestEmailCorrection(value: string): string | null {
  const email = value.trim();
  const at = email.lastIndexOf("@");
  if (at <= 0) return null;
  const correction = DOMAIN_CORRECTIONS[email.slice(at + 1).toLowerCase()];
  return correction ? `${email.slice(0, at)}@${correction}` : null;
}

export const leadEmailSchema = z.string().trim().max(200)
  .superRefine((email, ctx) => {
    const suggestion = suggestEmailCorrection(email);
    if (suggestion) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: `Check the email domain. Did you mean ${suggestion}?` });
      return;
    }
    if (!z.string().email().safeParse(email).success) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Please enter a valid email address, such as name@gmail.com." });
      return;
    }
    const domain = email.split("@")[1] ?? "";
    if (!domain.split(".").every((label) => /^[a-z\d](?:[a-z\d-]*[a-z\d])?$/i.test(label)) || !/\.[a-z]{2,}$/i.test(domain)) {
      ctx.addIssue({ code: z.ZodIssueCode.custom, message: "Please check the email domain and enter a valid address." });
    }
  });