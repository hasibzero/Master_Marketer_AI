import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const isDemo =
  !process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder");

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const businessId = searchParams.get("business_id");
  const campaignPlanId = searchParams.get("campaign_plan_id");

  if (isDemo) {
    return NextResponse.json([
      {
        id: "demo-brief-1",
        campaign_plan_id: campaignPlanId || "demo-campaign-1",
        business_id: businessId || "demo-business-1",
        hook: "Summer style that turns heads",
        offer: "20% off your first order",
        placement: "meta_feed",
        audience: "Gen Z urban shoppers 18-25",
        usps: ["Sustainable cotton", "Bold graphics", "Fast shipping"],
        created_at: new Date().toISOString(),
      },
    ]);
  }

  const supabase = await createClient();
  let query = supabase.from("creative_briefs").select("*");
  if (businessId) query = query.eq("business_id", businessId);
  if (campaignPlanId) query = query.eq("campaign_plan_id", campaignPlanId);
  const { data, error } = await query.order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data ?? []);
}

export async function POST(req: Request) {
  if (isDemo) {
    const body = await req.json();
    return NextResponse.json(
      { id: "demo-brief-new", ...body, created_at: new Date().toISOString() },
      { status: 201 }
    );
  }

  const supabase = await createClient();
  const body = await req.json();
  const { data, error } = await supabase
    .from("creative_briefs")
    .insert([body])
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
