import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const isDemo =
  !process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder");

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const businessId = searchParams.get("business_id");
  const platform = searchParams.get("platform");

  if (isDemo) {
    return NextResponse.json([
      {
        id: "demo-metric-1",
        business_id: businessId || "demo-business-1",
        platform: "meta",
        campaign_id: "camp-1",
        date: "2026-12-01",
        impressions: 50000,
        clicks: 1250,
        spend: 450,
        conversions: 25,
        revenue: 1250,
        created_at: new Date().toISOString(),
      },
      {
        id: "demo-metric-2",
        business_id: businessId || "demo-business-1",
        platform: "meta",
        campaign_id: "camp-1",
        date: "2026-12-02",
        impressions: 55000,
        clicks: 1400,
        spend: 520,
        conversions: 30,
        revenue: 1500,
        created_at: new Date().toISOString(),
      },
    ]);
  }

  const supabase = await createClient();
  let query = supabase.from("metric_facts").select("*");
  if (businessId) query = query.eq("business_id", businessId);
  if (platform) query = query.eq("platform", platform);
  const { data, error } = await query.order("date", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data ?? []);
}

export async function POST(req: Request) {
  if (isDemo) {
    const body = await req.json();
    return NextResponse.json(
      { id: "demo-metric-new", ...body, created_at: new Date().toISOString() },
      { status: 201 }
    );
  }

  const supabase = await createClient();
  const body = await req.json();
  const { data, error } = await supabase
    .from("metric_facts")
    .insert([body])
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
