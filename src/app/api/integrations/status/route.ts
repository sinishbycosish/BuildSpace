import { NextResponse } from "next/server";
import { getIntegrationStatus } from "@/lib/utils";

export async function GET() {
  return NextResponse.json({
    supabase: {
      status: getIntegrationStatus(process.env.NEXT_PUBLIC_SUPABASE_URL),
      required: ["NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_ANON_KEY"],
    },
    openai: {
      status: getIntegrationStatus(process.env.OPENAI_API_KEY),
      required: ["OPENAI_API_KEY"],
    },
    userIntegrations: {
      status: "user-oauth",
      required: ["Connect each user's own account through Supabase OAuth"],
    },
  });
}
