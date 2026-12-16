import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const isDemo =
  !process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder");

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const briefId = searchParams.get("brief_id");
  const businessId = searchParams.get("business_id");

  if (isDemo) {
    return NextResponse.json([
      {
        id: "demo-concept-1",
        creative_brief_id: briefId || "demo-brief-1",
        business_id: businessId || "demo-business-1",
        title: "Urban Heat",
        description: "Bold streetwear visual with city backdrop",
        copy: "Summer 2025. Own the streets.",
        image_prompt: "Contemporary streetwear model, urban city background, bold graphics, summer vibe",
        video_prompt: "Fast-paced streetwear showcase, urban setting, summer collection",
        status: "selected",
        created_at: new Date().toISOString(),
      },
      {
        id: "demo-concept-2",
        creative_brief_id: briefId || "demo-brief-1",
        business_id: businessId || "demo-business-1",
        title: "Minimal Drop",
        description: "Clean minimal aesthetic with product focus",
        copy: "Less is more. Summer essentials.",
        image_prompt: "Minimal studio shot, streetwear t-shirt, clean background, soft lighting",
        video_prompt: "Slow motion product reveal, minimal studio, soft lighting",
        status: "draft",
        created_at: new Date().toISOString(),
      },
    ]);
  }

  const supabase = await createClient();
  let query = supabase.from("creative_concepts").select("*");
  if (briefId) query = query.eq("creative_brief_id", briefId);
  if (businessId) query = query.eq("business_id", businessId);
  const { data, error } = await query.order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data ?? []);
}

export async function POST(req: Request) {
  if (isDemo) {
    const body = await req.json();
    return NextResponse.json(
      { id: "demo-concept-new", ...body, created_at: new Date().toISOString() },
      { status: 201 }
    );
  }

  const supabase = await createClient();
  const body = await req.json();
  const { data, error } = await supabase
    .from("creative_concepts")
    .insert([body])
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
