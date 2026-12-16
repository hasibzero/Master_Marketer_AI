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
        id: "demo-usage-1",
        business_id: businessId || "demo-business-1",
        provider: "openai",
        model: "gpt-4o",
        job_id: "job-1",
        actual_cost: 0.04,
        credits_deducted: 4,
        created_at: new Date().toISOString(),
      },
      {
        id: "demo-usage-2",
        business_id: businessId || "demo-business-1",
        provider: "kling",
        model: "kling-1.5",
        job_id: "job-2",
        actual_cost: 0.50,
        credits_deducted: 50,
        created_at: new Date(Date.now() - 3600000).toISOString(),
      },
    ]);
  }

  const supabase = await createClient();
  let query = supabase.from("usage_ledger").select("*");
  if (businessId) query = query.eq("business_id", businessId);
  const { data, error } = await query.order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data ?? []);
}

export async function POST(req: Request) {
  if (isDemo) {
    const body = await req.json();
    return NextResponse.json(
      { id: "demo-usage-new", ...body, created_at: new Date().toISOString() },
      { status: 201 }
    );
  }

  const supabase = await createClient();
  const body = await req.json();
  const { data, error } = await supabase
    .from("usage_ledger")
    .insert([body])
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
