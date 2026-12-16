import { NextResponse } from "next/server";

const isDemo =
  !process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder");

export async function POST(req: Request) {
  if (isDemo) {
    const body = await req.json();
    return NextResponse.json({
      id: "demo-import-1",
      status: "completed",
      rows_imported: 150,
      errors: 0,
      created_at: new Date().toISOString(),
      ...body,
    });
  }

  try {
    const body = await req.json();
    return NextResponse.json(
      { id: "import-new", status: "queued", ...body, created_at: new Date().toISOString() },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
