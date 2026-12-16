import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const isDemo =
  !process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder");

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  if (isDemo) {
    return NextResponse.json({
      id,
      strategy_id: "demo-strategy-1",
      business_id: "demo-business-1",
      name: "Summer Collection Launch - Meta",
      platform: "meta",
      objective: "sales",
      audience: { primary: "Potential customers", secondary: "Website visitors" },
      budget_daily: 100,
      creative: [{ type: "image", count: 3 }, { type: "video", count: 2 }],
      destination: "/collection/summer",
      kpis: { primary: "Cost per purchase", secondary: ["CTR", "CPC", "conversion_rate", "ROAS"] },
      status: "draft",
    });
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("campaign_plans")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  if (isDemo) {
    const body = await req.json();
    return NextResponse.json({ id, ...body });
  }

  const supabase = await createClient();
  const body = await req.json();
  const { data, error } = await supabase
    .from("campaign_plans")
    .update(body)
    .eq("id", id)
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  if (isDemo) {
    return NextResponse.json({ ok: true });
  }

  const supabase = await createClient();
  const { error } = await supabase.from("campaign_plans").delete().eq("id", id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
