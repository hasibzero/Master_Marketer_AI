import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const isDemo =
  !process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder");

const PROVIDERS = ["meta", "google_ads", "tiktok", "shopify", "woocommerce", "ga4"];

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const businessId = searchParams.get("business_id");

  if (isDemo) {
    return NextResponse.json([
      {
        id: "demo-integration-1",
        business_id: businessId || "demo-business-1",
        provider: "meta",
        account_id: "act_123456789",
        account_name: "Demo Ad Account",
        token_expires_at: null,
        created_at: new Date().toISOString(),
        status: "connected",
      },
      {
        id: "demo-integration-2",
        business_id: businessId || "demo-business-1",
        provider: "ga4",
        account_id: "GA4-123",
        account_name: "Demo GA4 Property",
        token_expires_at: null,
        created_at: new Date().toISOString(),
        status: "connected",
      },
    ]);
  }

  const supabase = await createClient();
  let query = supabase.from("integrations").select("*");
  if (businessId) query = query.eq("business_id", businessId);
  const { data, error } = await query.order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data ?? []);
}

export async function POST(req: Request) {
  if (isDemo) {
    const body = await req.json();
    return NextResponse.json(
      { id: "demo-integration-new", ...body, status: "connected", created_at: new Date().toISOString() },
      { status: 201 }
    );
  }

  const supabase = await createClient();
  const body = await req.json();
  const { data, error } = await supabase
    .from("integrations")
    .insert([body])
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}

export { PROVIDERS };
