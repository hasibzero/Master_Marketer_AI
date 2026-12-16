import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const isDemo =
  !process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder");

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const businessId = searchParams.get("business_id");

  if (isDemo) {
    return NextResponse.json([
      {
        id: "demo-strategy-1",
        business_id: businessId || "demo-business-1",
        version: 1,
        title: "Summer Collection Launch Strategy",
        positioning: "Affordable contemporary streetwear",
        customer_segments: [
          { name: "Gen Z urban shoppers", age: "18-25" },
          { name: "Young professionals", age: "25-35" },
        ],
        offers: [{ name: "20% off first order", type: "discount" }],
        channels: ["meta", "tiktok", "google_ads"],
        budget_recommendation: 5000,
        objectives: [{ name: "Sales", kpi: "CPA" }],
        status: "draft",
        created_at: new Date().toISOString(),
      },
    ]);
  }

  const supabase = await createClient();
  let query = supabase.from("strategies").select("*");
  if (businessId) query = query.eq("business_id", businessId);
  const { data, error } = await query.order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data ?? []);
}

export async function POST(req: Request) {
  if (isDemo) {
    const body = await req.json();
    return NextResponse.json(
      { id: "demo-strategy-new", version: 1, ...body, created_at: new Date().toISOString() },
      { status: 201 }
    );
  }

  const supabase = await createClient();
  const body = await req.json();
  const { data, error } = await supabase
    .from("strategies")
    .insert([body])
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
