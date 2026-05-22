import { NextResponse } from "next/server";

import { supabase } from "@/lib/supabase";
import { calculatePredictionPoints } from "@/lib/scoring";

export async function GET() {
  const { data: matches } = await supabase
    .from("matches")
    .select("*")
    .not("home_score", "is", null)
    .not("away_score", "is", null);

  if (!matches) {
    return NextResponse.json({
      error: "No matches found",
    });
  }

  for (const match of matches) {
    const { data: predictions } = await supabase
      .from("predictions")
      .select("*")
      .eq("match_id", match.id);

    if (!predictions) continue;

    for (const prediction of predictions) {
      const points =
        calculatePredictionPoints(
          prediction.predicted_home_score,
          prediction.predicted_away_score,
          match.home_score,
          match.away_score,
          match.multiplier
        );

      await supabase
        .from("predictions")
        .update({
          points_awarded: points,
        })
        .eq("id", prediction.id);
    }
  }

  return NextResponse.json({
    success: true,
  });
}