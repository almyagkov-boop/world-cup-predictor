import { supabase } from "@/lib/supabase";
import PredictionTable from "../../../components/matches/PredictionTable";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function MatchPage({
  params,
}: Props) {
  const { id } = await params;

  const { data: match } = await supabase
    .from("matches")
    .select(`
      *,
      home_team:teams!matches_home_team_id_fkey(name),
      away_team:teams!matches_away_team_id_fkey(name)
    `)
    .eq("id", id)
    .single();

  const { data: predictions } = await supabase
    .from("predictions")
    .select(`
      *,
      player:players(name)
    `)
    .eq("match_id", id);

  if (!match) {
    return (
      <main className="p-8">
        <p>Match not found</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <span className="rounded-full bg-gray-200 px-3 py-1 text-sm font-medium">
              {match.stage}
            </span>

            <span className="font-semibold">
              x{match.multiplier}
            </span>
          </div>

          <div className="flex items-center justify-between text-3xl font-bold">
            <span>
              {match.home_team?.name}
            </span>

            <div className="flex items-center gap-3">
              <span>
                {match.home_score ?? "-"}
              </span>

              <span>:</span>

              <span>
                {match.away_score ?? "-"}
              </span>
            </div>

            <span>
              {match.away_team?.name}
            </span>
          </div>
        </div>

        <PredictionTable 
        predictions={predictions || []}
        />
      </div>
    </main>
  );
}