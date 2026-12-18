import { NextResponse } from "next/server";
import { signupSchema } from "@/src/app/lib/validation/validation";
import { createClient } from "@/src/app/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validation = signupSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { message: "Please check the submitted information." },
        { status: 400 }
      );
    }

    const {
      firstName,
      lastName,
      dateOfBirth,
      gender,
      email,
      phone,
      password,
      smsReminders,
      agreeToTerms
    } = validation.data;

    // Normalize phone to E.164 format (e.g., +2345552348901)
    const trimmed = phone.trim();
    const digits = trimmed.replace(/\D/g, "");
    const normalizedPhone = trimmed.startsWith("+")
      ? `+${digits}`
      : `+234${digits.replace(/^0/, "")}`;

    const supabase = await createClient();


    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL ?? new URL(req.url).origin}/api/auth/callback`,
        data: {
          first_name: firstName,
          last_name: lastName,
          date_of_birth: dateOfBirth,
          gender,
          phone: normalizedPhone,
          sms_reminders_enabled: smsReminders ?? false,
          agreed_to_terms: agreeToTerms
        },
      },
    });

    if (error) {
      // Avoid logging raw PHI (email/phone/DOB) in server logs
      console.error("Sign-up auth error:", error.code, error.message);
      return NextResponse.json(
        { message: error.message || "Unable to create your account." },
        { status: error.status || 400 }
      );
    }

    // Handle duplicate email when email confirmation is enabled
    if (data.user && data.user.identities?.length === 0) {
      return NextResponse.json(
        { message: "An account with this email already exists." },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { message: "Account created successfully. Please check your email to verify." },
      { status: 201 }
    );
  } catch (error) {
    console.error("Sign-up API error:", error);
    return NextResponse.json(
      { message: "Invalid request or server error." },
      { status: 500 }
    );
  }
}