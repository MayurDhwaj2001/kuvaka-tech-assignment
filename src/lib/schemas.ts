import { z } from "zod";

// Zod schema for validating the phone number login form
export const phoneLoginSchema = z.object({
  countryCode: z.string().min(1, "Please select a country"),
  phoneNumber: z
    .string()
    .min(10, "Phone number must be 10 digits")
    .max(10, "Phone number must be 10 digits")
    .regex(/^[0-9]+$/, "Phone number must only contain digits"),
});

// Define the type based on the schema for TypeScript
export type PhoneLoginData = z.infer<typeof phoneLoginSchema>;
