import { z } from "zod";

export const contactSubmissionSchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(100, "Name must be 100 characters or fewer."),
  email: z.string().trim().email("Enter a valid email address.").max(254, "Email address is too long."),
  subject: z.string().trim().min(1, "Enter a subject or role.").max(160, "Subject must be 160 characters or fewer."),
  message: z.string().trim().min(1, "Write a message.").max(8000, "Message must be 8,000 characters or fewer."),
  website: z.string().max(200).default(""),
});

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>;