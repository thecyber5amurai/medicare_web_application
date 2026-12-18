import { email, z } from "zod";

export const contactFormSchema = z.object({
    fullName: z.string().trim().min(2, "Name is too short").max(1000),
    email: z.string().trim().email("Enter a valid email").toLowerCase(),
    inquiryTopic: z.enum([
        "In-Clinic Appointment Scheduling",
        "Pediatrics & Family Medicine",
        "Cardiology & Heart Health",
        "Orthopedics & Sport Medicine"
    ], { error: "Please select an inquiry topic." }),
    message: z.string().min(10, "Message is too short").max(300)
});

export const signupSchema = z.object({
    firstName: z.string().min(1, "First legal name is required"),
    lastName: z.string().min(1, "Last legal name is required"),
    dateOfBirth: z.string().min(1, "Date of birth is required"),
    gender: z.enum(["female", "male", "non-binary", "prefer-not-to-say"], { error: "Please select a gender" }),
    email: z.string().email("Enter a valid email address").toLowerCase(),
    phone: z.string().min(11, "Mobile phone is required for 2FA"),
    password: z
        .string()
        .min(8, "Minimum 8 characters")
        .regex(/[0-9]/, "Include at least one number")
        .regex(/[^A-Za-z0-9]/, "Include at least one symbol"),
    confirmPassword: z.string(),
    agreeToTerms: z.boolean().refine((val) => val === true, {
        message: "You must agree to the terms to create an account",
    }),
    smsReminders: z.boolean().optional(),
})
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],
    });


export const loginSchema = z.object({
  email: z.string().trim().min(1, "Please enter your email address").email("Please enter a valid email address."),
  password: z.string().min(8, "Please enter your password."),
  rememberDevice: z.boolean().optional(),
});


export type LoginInput = z.infer<typeof loginSchema>;
export type ContactFormValues = z.infer<typeof contactFormSchema>;
export type SignUpInput = z.infer<typeof signupSchema>;