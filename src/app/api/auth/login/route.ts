import { NextResponse } from "next/server";
import { loginSchema } from "@/src/app/lib/validation/validation";
import { createClient } from "@/src/app/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const body: unknown = await req.json();

    const validation = loginSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { message: "Please provide a valid email address and password." },
        { status: 400 }
      );
    }

    const { email, password } = validation.data;
    const supabase = await createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error("Login failed:", error.code);

      if (error.code === "email_not_confirmed") {
        return NextResponse.json(
          { message: "Please verify your email address before signing in." },
          { status: 403 }
        );
      }

      return NextResponse.json(
        { message: "Invalid email or password." },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { message: "Signed in successfully." },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { message: "Invalid request payload." },
        { status: 400 }
      );
    }

    console.error(
      "Authentication error:",
      error instanceof Error ? error.message : "Unknown error"
    );
    return NextResponse.json(
      { message: "Unable to process sign-in request right now." },
      { status: 500 }
    );
  }
}