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
      business_id: "demo-business-1",
      version: 1,
      title: "Summer Collection Launch Strategy",
      positioning: "Affordable contemporary streetwear",
      usp: "High-quality urban fashion at accessible prices",
      customer_segments: [
        { name: "Gen Z urban shoppers", age: "18-25" },
        { name: "Young professionals", age: "25-35" },
      ],
      offers: [{ name: "20% off first order", type: "discount" }],
      channels: ["meta", "tiktok", "google_ads"],
      budget_recommendation: 5000,
      objectives: [{ name: "Sales", kpi: "CPA" }],
      status: "draft",
    });
  }

  const supabase = await createClient();
  const { data, error } = await supabase.from("strategies").select("*").eq("id", id).single();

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
    .from("strategies")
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
  const { error } = await supabase.from("strategies").delete().eq("id", id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
