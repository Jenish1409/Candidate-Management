import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const applicantSchema = z.object({
  fullName: z
    .string()
    .min(1, "Full name is required")
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  phone: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/, "Please enter a valid phone number"),
  college: z
    .string()
    .min(1, "College name is required")
    .max(200, "College name must be less than 200 characters"),
  skills: z
    .string()
    .min(1, "At least one skill is required")
    .refine(
      (val) => val.split(",").filter(Boolean).length >= 1,
      "Enter at least one skill (comma-separated)"
    ),
  experience: z
    .string()
    .min(1, "Experience is required"),
  status: z.enum(["Pending", "Interview", "Accepted", "Rejected"], {
    message: "Status is required",
  }),
  resumeUrl: z
    .string()
    .url("Please enter a valid URL")
    .or(z.literal(""))
    .optional(),
  notes: z
    .string()
    .max(500, "Notes must be less than 500 characters")
    .optional(),
});

export type ApplicantFormData = z.infer<typeof applicantSchema>;
