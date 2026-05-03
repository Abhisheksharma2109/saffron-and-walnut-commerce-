import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const lead = await request.json();
  const requiredFields = ["name", "email", "company", "quantity"];
  const missing = requiredFields.filter((field) => !lead[field]);

  if (missing.length > 0) {
    return NextResponse.json({ error: `Missing fields: ${missing.join(", ")}` }, { status: 400 });
  }

  return NextResponse.json({
    ok: true,
    lead: {
      ...lead,
      status: "new",
      source: "corporate-gifting-page",
      createdAt: new Date().toISOString()
    }
  });
}
