import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const isDemo =
  !process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder");

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const businessId = searchParams.get("business_id");
  const conceptId = searchParams.get("concept_id");

  if (isDemo) {
    return NextResponse.json([
      {
        id: "demo-asset-1",
        creative_concept_id: conceptId || "demo-concept-1",
        business_id: businessId || "demo-business-1",
        kind: "image",
        storage_path: "r2://adpilot-assets/demo/image-1.png",
        mime_type: "image/png",
        width: 1080,
        height: 1080,
        duration_seconds: null,
        prompt: "Contemporary streetwear model, urban city background",
        provider: "openai",
        job_id: "job-1",
        status: "ready",
        created_at: new Date().toISOString(),
      },
      {
        id: "demo-asset-2",
        creative_concept_id: conceptId || "demo-concept-1",
        business_id: businessId || "demo-business-1",
        kind: "video",
        storage_path: "r2://adpilot-assets/demo/video-1.mp4",
        mime_type: "video/mp4",
        width: 1080,
        height: 1920,
        duration_seconds: 15,
        prompt: "Fast-paced streetwear showcase, urban setting",
        provider: "kling",
        job_id: "job-2",
        status: "ready",
        created_at: new Date().toISOString(),
      },
    ]);
  }

  const supabase = await createClient();
  let query = supabase.from("creative_assets").select("*");
  if (businessId) query = query.eq("business_id", businessId);
  if (conceptId) query = query.eq("creative_concept_id", conceptId);
  const { data, error } = await query.order("created_at", { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data ?? []);
}

export async function POST(req: Request) {
  if (isDemo) {
    const body = await req.json();
    return NextResponse.json(
      { id: "demo-asset-new", ...body, status: "queued", created_at: new Date().toISOString() },
      { status: 201 }
    );
  }

  const supabase = await createClient();
  const body = await req.json();
  const { data, error } = await supabase
    .from("creative_assets")
    .insert([body])
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
