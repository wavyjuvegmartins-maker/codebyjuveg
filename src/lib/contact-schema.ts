import { z } from "zod";

// Shared by the form (instant feedback) and the server action (the real check).
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(100, "Keep your name under 100 characters."),
  email: z.email("Enter an email address like name@example.com."),
  message: z
    .string()
    .trim()
    .min(10, "Write at least a sentence so I know what it's about.")
    .max(5000, "Keep the message under 5,000 characters."),
  // Hidden from people; bots that fill every field get caught by it.
  company: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
