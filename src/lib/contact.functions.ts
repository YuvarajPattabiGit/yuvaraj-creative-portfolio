import { createServerFn } from "@tanstack/react-start";
import { contactSubmissionSchema } from "./contact-validation";

export const submitContactForm = createServerFn({ method: "POST" })
  .inputValidator((input) => contactSubmissionSchema.parse(input))
  .handler(async ({ data }) => {
    const submissionId = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert({
      id: submissionId,
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message,
    });

    if (error) {
      throw new Error("Your message could not be saved. Please try again.");
    }

    if (data.website) return { ok: true as const };

    const { notifyOwner } = await import("@lovable.dev/email-js");
    await notifyOwner(
      {
        subject: "New portfolio contact message",
        text: `Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`,
        replyTo: data.email,
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `portfolio-contact-${submissionId}`,
      },
    );

    return { ok: true as const };
  });