import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase-server";
import { analyzeFridgeImage } from "@/lib/gemini";

export async function POST(req: NextRequest) {
  try {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Session expired. Please log in again." }, { status: 401 });
    }

    // 1. Get or Create Credits
    let { data: creditData, error: creditError } = await supabase
      .from('user_credits')
      .select('credits')
      .eq('user_id', user.id)
      .single();

    if (creditError && creditError.code === 'PGRST116') {
      const { data: newData } = await supabase
        .from('user_credits')
        .insert({ user_id: user.id, credits: 50 })
        .select('credits')
        .single();
      creditData = newData;
    }

    if (!creditData || creditData.credits <= 0) {
      return NextResponse.json({ error: "Out of credits. Refilling tomorrow!" }, { status: 403 });
    }

    // 2. Process image
    const body = await req.json();
    if (!body.image) {
      return NextResponse.json({ error: "No image found in request." }, { status: 400 });
    }

    const result = await analyzeFridgeImage(body.image);

    // 3. Post-processing (Async/Parallel)
    supabase.from('user_credits').update({ credits: creditData.credits - 1 }).eq('user_id', user.id).then();
    supabase.from('usage_logs').insert({ user_id: user.id }).then();

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("API Analyze Error:", error);
    return NextResponse.json({ error: error.message || "Chef is having a break. Try again." }, { status: 500 });
  }
}