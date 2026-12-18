import { NextResponse } from "next/server";
import { contactFormSchema } from "@/src/app/lib/validation/validation";
import { createClient } from "@/src/app/lib/supabase/server";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const validation = contactFormSchema.safeParse(body);

        if (!validation.success) {
            return NextResponse.json(
                { message: "Please check the submitted information." },
                { status: 400 }
            );
        }

        const supabase = await createClient();
        const { fullName, email, inquiryTopic, message } = validation.data;
        const { error } = await supabase.from("contact_submissions").insert({
            full_name: fullName,
            email,
            inquiry_topic: inquiryTopic,
            message
        });

        if (error) {
            console.error("Contact submission error:", error);
            return NextResponse.json(
                { message: "Unable to submit your message" },
                { status: 500 }
            );
        }

        return NextResponse.json(
            { message: "Your meesage was submitted successfully." },
            { status: 201 }
        );

    } catch (error) {
        console.error("Contact API error:", error);
        return NextResponse.json(
            { message: "Invalid request or server error." },
            { status: 400 }
        );
    }
}