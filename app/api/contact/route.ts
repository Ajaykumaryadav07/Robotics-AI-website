import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { name, email, phone, subject, message } = data;

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // For now, just log the message server-side. In production, hook this to email or DB.
    // eslint-disable-next-line no-console
    console.log("Contact form submission:", { name, email, phone, subject, message });

    return NextResponse.json({ ok: true });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("Error in /api/contact:", err);
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
