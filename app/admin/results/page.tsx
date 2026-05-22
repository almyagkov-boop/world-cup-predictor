import { supabase } from "@/lib/supabase";

import ResultForm from "../../../components/admin/ResultForm";

export default async function AdminResultsPage() {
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
          Admin Results
        </h1>

        <div className="space-y-4">
          {matches?.map((match) => (
            <ResultForm
              key={match.id}
              matchId={match.id}
              homeTeam={
                match.home_team?.name || "TBD"
              }
              awayTeam={
                match.away_team?.name || "TBD"
              }
              initialHomeScore={
                match.home_score
              }
              initialAwayScore={
                match.away_score
              }
            />
          ))}
        </div>
      </div>
    </main>
  );
}