import { describe, it } from "node:test";
import { strictEqual } from "node:assert";
import { leadEmailSchema, suggestEmailCorrection } from "./email-validation";

describe("Lead email checks without OTP", () => {
  it("rejects random text without an email structure", () => {
    for (const email of ["12345678", "asdfghjkl", "name@", "name@gmail", "name@@gmail.com", "name@domain.123", "name@-domain.com"]) {
      strictEqual(leadEmailSchema.safeParse(email).success, false);
    }
  });
  it("detects common Gmail typos", () => {
    for (const domain of ["gmial.com", "gamil.com", "gmil.com", "gmail.con", "gmailcom"]) {
      strictEqual(suggestEmailCorrection(`creator@${domain}`), "creator@gmail.com");
      strictEqual(leadEmailSchema.safeParse(`creator@${domain}`).success, false);
    }
  });
  it("blocks the reported gmil.com address until its domain is corrected", () => {
    const email = "azamtariq711@gmil.com";
    strictEqual(leadEmailSchema.safeParse(email).success, false);
    strictEqual(suggestEmailCorrection(email), "azamtariq711@gmail.com");
    strictEqual(leadEmailSchema.safeParse("azamtariq711@gmail.com").success, true);
  });
  it("detects Outlook, Yahoo and Hotmail typos", () => {
    strictEqual(suggestEmailCorrection("creator@outlok.com"), "creator@outlook.com");
    strictEqual(suggestEmailCorrection("creator@yahooo.com"), "creator@yahoo.com");
    strictEqual(suggestEmailCorrection("creator@hotmial.com"), "creator@hotmail.com");
  });
  it("preserves valid numeric, tagged and custom-domain addresses", () => {
    for (const email of ["creator123@gmail.com", "123456@gmail.com", "creator+videos@gmail.com", "hello@my-studio.co.uk"]) {
      strictEqual(leadEmailSchema.safeParse(email).success, true);
      strictEqual(suggestEmailCorrection(email), null);
    }
  });
  it("trims spaces and detects domain typos case-insensitively", () => strictEqual(suggestEmailCorrection(" Creator@GMIAL.COM "), "Creator@gmail.com"));
});