import { NextResponse } from "next/server";
import { createClient } from "@/src/app/lib/supabase/server";

export async function GET(req: Request) {
  const { searchParams, origin } = new URL(req.url);
  const code = searchParams.get("code");

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}/patient-care`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth-callback-failed`);
}