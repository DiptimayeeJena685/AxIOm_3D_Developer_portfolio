import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter at least 2 characters.").max(80, "Name is too long."),
  email: z.string().trim().email("Enter a valid email address.").max(254, "Email is too long."),
  subject: z.string().trim().min(3, "Please enter a subject.").max(100, "Subject is too long."),
  message: z.string().trim().min(10, "Please enter at least 10 characters.").max(2000, "Message is too long."),
  website: z.string().max(0, "Invalid submission.").optional(),
});
export type ContactInput = z.infer<typeof contactSchema>;
export function formatMessage(values: ContactInput) {
  return `Subject: ${values.subject}\n\n${values.message}\n\nFrom: ${values.name} <${values.email}>`;
}
