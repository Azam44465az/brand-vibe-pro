import { describe, it } from "node:test";
import { strictEqual } from "node:assert";
import { leadContactSchema, leadIdentitySchema } from "./lead-contact";

const contact = { name: "Test Creator", email: "creator@example.com", creatorProfileLink: "https://www.instagram.com/testcreator/", preferredContactMethod: "Email", whatsappNumber: "" };

describe("Lead contact options", () => {
  it("allows the first step before the final contact preference is filled", () => strictEqual(leadIdentitySchema.safeParse({ ...contact, preferredContactMethod: "WhatsApp", whatsappNumber: "" }).success, true));
  it("accepts a creator profile link", () => strictEqual(leadContactSchema.parse(contact).creatorProfileLink, contact.creatorProfileLink));
  it("rejects unsafe or malformed profile links", () => {
    for (const creatorProfileLink of ["javascript:alert(1)", "not a link", "https://user:pass@example.com"]) {
      strictEqual(leadContactSchema.safeParse({ ...contact, creatorProfileLink }).success, false);
    }
  });
  it("allows email without a WhatsApp number", () => strictEqual(leadContactSchema.safeParse(contact).success, true));
  it("requires a number when WhatsApp is selected", () => strictEqual(leadContactSchema.safeParse({ ...contact, preferredContactMethod: "WhatsApp" }).success, false));
  it("normalizes a WhatsApp number with country code", () => strictEqual(leadContactSchema.parse({ ...contact, preferredContactMethod: "WhatsApp", whatsappNumber: "+1 (202) 555-0123" }).whatsappNumber, "+12025550123"));
  it("rejects invalid WhatsApp numbers", () => {
    for (const whatsappNumber of ["123", "2025550123", "+0000000000", "+1<script>"]) {
      strictEqual(leadContactSchema.safeParse({ ...contact, preferredContactMethod: "WhatsApp", whatsappNumber }).success, false);
    }
  });
  it("omits a stale WhatsApp number after choosing email", () => strictEqual(leadContactSchema.parse({ ...contact, whatsappNumber: "+12025550123" }).whatsappNumber, ""));
});