import { NextRequest, NextResponse } from "next/server";

import { supabase } from "@/lib/supabase";

export async function POST(
  request: NextRequest
) {
  const body = await request.json();

  const {
    matchId,
    homeScore,
    awayScore,
  } = body;

  await supabase
    .from("matches")
    .update({
      home_score: homeScore,
      away_score: awayScore,
      status: "finished",
    })
    .eq("id", matchId);

  return NextResponse.json({
    success: true,
  });
}