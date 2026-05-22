type MatchCardProps = {
  homeTeam: string;
  awayTeam: string;
  stage: string;
  multiplier: number;
  homeScore: number | null;
  awayScore: number | null;
};

export default function MatchCard({
  homeTeam,
  awayTeam,
  stage,
  multiplier,
  homeScore,
  awayScore,
}: MatchCardProps) {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <span className="rounded-full bg-gray-200 px-3 py-1 text-sm font-medium">
          {stage}
        </span>

        <span className="text-sm font-semibold">
          x{multiplier}
        </span>
      </div>

      <div className="flex items-center justify-between text-xl font-bold">
        <span>{homeTeam}</span>

        <div className="flex items-center gap-2">
          <span>{homeScore ?? "-"}</span>
          <span>:</span>
          <span>{awayScore ?? "-"}</span>
        </div>

        <span>{awayTeam}</span>
      </div>
    </div>
  );
}