export const dynamic = "force-dynamic";
import { supabase } from "@/lib/supabase";
import PlayersList from "@/components/players/PlayersList";
import { calculateStandings } from "@/lib/standings";

export default async function HomePage() {
  const { data: players } = await supabase
    .from("players")
    .select("*");

  const { data: predictions } = await supabase
    .from("predictions")
    .select("*");

  const standings = calculateStandings(
    players || [],
    predictions || []
  );

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-4xl font-bold">
          Leaderboard
        </h1>

        <PlayersList players={standings} />
      </div>
    </main>
  );
}