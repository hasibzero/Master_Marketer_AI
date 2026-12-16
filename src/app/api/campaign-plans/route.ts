import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const isDemo =
  !process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder");

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const strategyId = searchParams.get("strategy_id");
  const businessId = searchParams.get("business_id");

  if (isDemo) {
    return NextResponse.json([
      {
        id: "demo-campaign-1",
        strategy_id: strategyId || "demo-strategy-1",
        business_id: businessId || "demo-business-1",
        name: "Summer Collection Launch - Meta",
        platform: "meta",
        objective: "sales",
        audience: { primary: "Potential customers", secondary: "Website visitors" },
        budget_daily: 100,
        creative: [{ type: "image", count: 3 }, { type: "video", count: 2 }],
        destination: "/collection/summer",
        kpis: { primary: "Cost per purchase", secondary: ["CTR", "CPC", "conversion_rate", "ROAS"] },
        status: "draft",
        created_at: new Date().toISOString(),
      },
    ]);
  }

  const supabase = await createClient();
  let query = supabase.from("campaign_plans").select("*");
  if (strategyId) query = query.eq("strategy_id", strategyId);
  if (businessId) query = query.eq("business_id", businessId);
  const { data, error } = await query.order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data ?? []);
}

export async function POST(req: Request) {
  if (isDemo) {
    const body = await req.json();
    return NextResponse.json(
      { id: "demo-campaign-new", ...body, created_at: new Date().toISOString() },
      { status: 201 }
    );
  }

  const supabase = await createClient();
  const body = await req.json();
  const { data, error } = await supabase
    .from("campaign_plans")
    .insert([body])
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
