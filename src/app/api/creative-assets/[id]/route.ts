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
      creative_concept_id: "demo-concept-1",
      business_id: "demo-business-1",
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
    });
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("creative_assets")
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
    .from("creative_assets")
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
  const { error } = await supabase.from("creative_assets").delete().eq("id", id);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
