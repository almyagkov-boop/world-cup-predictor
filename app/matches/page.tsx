import { supabase } from "@/lib/supabase";
import MatchCard from "@/components/matches/MatchCard";

export default async function MatchesPage() {
  const { data: matches } = await supabase
    .from("matches")
    .select(`
      *,
      home_team:teams!matches_home_team_id_fkey(name),
      away_team:teams!matches_away_team_id_fkey(name)
    `);

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-4xl font-bold">
          Matches
        </h1>

        <div className="space-y-4">
          {matches?.map((match) => (
            <MatchCard
              key={match.id}
              homeTeam={match.home_team?.name || "TBD"}
              awayTeam={match.away_team?.name || "TBD"}
              stage={match.stage}
              multiplier={match.multiplier}
              homeScore={match.home_score}
              awayScore={match.away_score}
            />
          ))}
        </div>
      </div>
    </main>
  );
}