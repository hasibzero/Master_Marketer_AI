import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const isDemo =
  !process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder");

export async function GET() {
  if (isDemo) {
    return NextResponse.json([
      {
        id: "demo-business-1",
        name: "Demo Clothing Brand",
        industry: "fashion",
        country: "US",
        language: "en",
        currency: "USD",
        website: "https://demo.example.com",
        description: "A contemporary fashion brand for urban streetwear.",
        logo_url: null,
        created_at: new Date().toISOString(),
      },
    ]);
  }

  const supabase = await createClient();
  const { data, error } = await supabase.from("businesses").select("*");

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data ?? []);
}

export async function POST(req: Request) {
  if (isDemo) {
    const body = await req.json();
    return NextResponse.json(
      { id: "demo-business-new", ...body, created_at: new Date().toISOString() },
      { status: 201 }
    );
  }

  const supabase = await createClient();
  const body = await req.json();
  const { data, error } = await supabase
    .from("businesses")
    .insert([body])
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data, { status: 201 });
}
