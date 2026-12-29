import { describe, expect, it } from "vitest";
import { contactSubmissionSchema } from "@/lib/contact-validation";

describe("contact submission validation", () => {
  it("trims valid contact details and preserves an empty honeypot", () => {
    const parsed = contactSubmissionSchema.parse({
      name: "  Yuvaraj  ",
      email: "  yuva@example.com  ",
      subject: "  Senior role  ",
      message: "  I would like to discuss the role.  ",
      website: "",
    });

    expect(parsed.name).toBe("Yuvaraj");
    expect(parsed.email).toBe("yuva@example.com");
    expect(parsed.subject).toBe("Senior role");
    expect(parsed.message).toBe("I would like to discuss the role.");
    expect(parsed.website).toBe("");
  });

  it("rejects malformed email addresses and empty required fields", () => {
    const parsed = contactSubmissionSchema.safeParse({ name: "", email: "not-an-email", subject: "", message: "" });

    expect(parsed.success).toBe(false);
  });
});