import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const isDemo =
  !process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder");

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const businessId = searchParams.get("business_id");
  const status = searchParams.get("status");

  if (isDemo) {
    return NextResponse.json([
      {
        id: "demo-approval-1",
        business_id: businessId || "demo-business-1",
        action_type: "publish_campaign",
        description: "Publish Summer Collection Launch to Meta Ads",
        account_affected: "Demo Ad Account",
        expected_spend: 5000,
        reversible: true,
        status: "pending",
        created_at: new Date().toISOString(),
      },
    ]);
  }

  const supabase = await createClient();
  let query = supabase.from("approval_requests").select("*");
  if (businessId) query = query.eq("business_id", businessId);
  if (status) query = query.eq("status", status);
  const { data, error } = await query.order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data ?? []);
}

export async function POST(req: Request) {
  if (isDemo) {
    const body = await req.json();
    return NextResponse.json(
      { id: "demo-approval-new", ...body, status: "pending", created_at: new Date().toISOString() },
      { status: 201 }
    );
  }

  const supabase = await createClient();
  const body = await req.json();
  const { data, error } = await supabase
    .from("approval_requests")
    .insert([body])
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
