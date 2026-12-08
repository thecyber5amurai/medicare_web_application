import { z } from "zod";

export const contactFormSchema = z.object({
    fullName: z.string().trim().min(2, "Name is too short").max(1000),
    email: z.string().trim().email("Enter a valid email").toLowerCase(),
    inquiryTopic: z.enum([
        "In-Clinic Appointment Scheduling",
        "Pediatrics & Family Medicine",
        "Cardiology & Heart Health",
        "Orthopedics & Sport Medicine"
    ], {error: "Please select an inquiry topic."}),
    message: z.string().min(10, "Message is too short").max(300)
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;