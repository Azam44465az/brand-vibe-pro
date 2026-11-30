import { z } from "zod";

export const leadIdentitySchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(80),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  creatorProfileLink: z.string().trim().max(500).refine((value) => {
    if (!value) return true;
    try {
      const url = new URL(value);
      return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password && url.hostname.includes(".");
    } catch {
      return false;
    }
  }, "Please enter a full profile link starting with https://."),
});

export const leadContactSchema = leadIdentitySchema.extend({
  preferredContactMethod: z.enum(["Email", "WhatsApp"]),
  whatsappNumber: z.string().trim().max(30),
}).superRefine((value, ctx) => {
  if (value.preferredContactMethod === "WhatsApp" && !/^\+[1-9]\d{6,14}$/.test(value.whatsappNumber.replace(/[\s()-]/g, ""))) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["whatsappNumber"], message: "Please enter a valid WhatsApp number with country code, e.g. +1 202 555 0123." });
  }
}).transform((value) => ({
  ...value,
  whatsappNumber: value.preferredContactMethod === "WhatsApp" ? value.whatsappNumber.replace(/[\s()-]/g, "") : "",
}));