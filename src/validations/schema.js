import { z } from "zod";

export const schema = z.object({
  "first-name": z
    .string()
    .trim()
    .min(1, "First name is required.")
    .min(2, "First name must be between 2 and 50 characters.")
    .max(50, "First name must be between 2 and 50 characters.")
    .regex(
      /^[\p{L}\p{M} '’-]+$/u,
      "Use letters, spaces, apostrophes, or hyphens only.",
    )
    .regex(/\p{L}/u, "Use letters, spaces, apostrophes, or hyphens only."),

  "last-name": z
    .string()
    .trim()
    .min(1, "Last name is required.")
    .min(2, "Last name must be between 2 and 50 characters.")
    .max(50, "Last name must be between 2 and 50 characters.")
    .regex(
      /^[\p{L}\p{M} '’-]+$/u,
      "Use letters, spaces, apostrophes, or hyphens only.",
    )
    .regex(/\p{L}/u, "Use letters, spaces, apostrophes, or hyphens only."),

  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .max(254, "Email must not exceed 254 characters.")
    .email("Enter a valid email address."),

  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required.")
    .regex(/^\+?[\d\s()-]+$/, "Enter a valid phone number with 7–15 digits.")
    .refine((value) => {
      const digits = value.replace(/\D/g, "");
      return digits.length >= 7 && digits.length <= 15;
    }, "Enter a valid phone number with 7–15 digits."),

  company: z
    .string()
    .trim()
    .max(100, "Company name must not exceed 100 characters.")
    .refine(
      (value) => value === "" || value.length >= 2,
      "Company name must be at least 2 characters.",
    ),

  dietaryText: z.string(),

  terms: z
    .boolean()
    .refine(
      (value) => value === true,
      "You must accept the terms and conditions to continue.",
    ),

  ticketType: z
    .string()
    .min(1, "Please select a ticket type.")
    .refine(
      (value) => ["student", "standard", "vip"].includes(value),
      "Please select a valid ticket type.",
    ),

  dietary: z
    .string()
    .min(1, "Please select a dietary preference.")
    .refine(
      (value) =>
        ["No preference", "Vegetarian", "Vegan", "Other"].includes(value),
      "Please select a valid dietary preference.",
    ),
})

  .refine(
    (data) => data.dietary !== "Other" || data.dietaryText.length >= 1,
    {
      message: "Please describe your dietary preference.",
      path: ["dietaryText"],
    },
  )

  .refine(
    (data) =>
      data.dietary !== "Other" ||
      (data.dietaryText.length >= 3 && data.dietaryText.length <= 200),
    {
      message: "Please enter between 3 and 200 characters.",
      path: ["dietaryText"],
    },
  );
;

