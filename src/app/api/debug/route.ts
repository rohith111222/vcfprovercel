import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    supabase_url_set: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
    supabase_url_value: process.env.NEXT_PUBLIC_SUPABASE_URL?.slice(0, 30) + "...",
    anon_key_set: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    service_key_set: !!process.env.SUPABASE_SERVICE_ROLE_KEY,
    site_url: process.env.NEXT_PUBLIC_SITE_URL,
    node_env: process.env.NODE_ENV,
  });
}
