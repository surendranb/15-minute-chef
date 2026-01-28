import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase-server";

export async function GET() {
  const supabase = createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Get credits, or create if not exists
  let { data, error } = await supabase
    .from("user_credits")
    .select("credits")
    .eq("user_id", user.id)
    .single();

  if (error && error.code === 'PGRST116') {
    // Record not found, create it
    const { data: newData, error: insertError } = await supabase
      .from("user_credits")
      .insert({ user_id: user.id, credits: 50 })
      .select("credits")
      .single();
    
    if (insertError) {
      console.error("Failed to create credits:", insertError);
      return NextResponse.json({ credits: 0 });
    }
    data = newData;
  } else if (error) {
    console.error("Credit fetch error:", error);
    return NextResponse.json({ credits: 0 });
  }

  return NextResponse.json({ credits: data.credits });
}