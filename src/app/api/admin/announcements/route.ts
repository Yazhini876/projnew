import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { verifyToken } from "@/lib/auth";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token");
  if (!token || !verifyToken(token.value)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { title, summary, event_date, type } = await request.json();
  const dateObj = event_date ? new Date(event_date).toISOString() : null;

  const { data, error } = await supabase
    .from("announcements")
    .insert([{ title, summary, event_date: dateObj, type }]);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true, data });
}
