"use client";

import { useState } from "react";

type Props = {
  matchId: string;

  homeTeam: string;
  awayTeam: string;

  initialHomeScore: number | null;
  initialAwayScore: number | null;
};

export default function ResultForm({
  matchId,
  homeTeam,
  awayTeam,
  initialHomeScore,
  initialAwayScore,
}: Props) {
  const [homeScore, setHomeScore] = useState(
    initialHomeScore?.toString() || ""
  );

  const [awayScore, setAwayScore] = useState(
    initialAwayScore?.toString() || ""
  );

  const [loading, setLoading] =
    useState(false);

  async function handleSave() {
    setLoading(true);

    await fetch("/api/update-result", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        matchId,
        homeScore: Number(homeScore),
        awayScore: Number(awayScore),
      }),
    });

    await fetch("/api/recalculate", {
        method: "POST",
    });

    setLoading(false);

    alert("Result updated");
  }

  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold">
          {homeTeam} vs {awayTeam}
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <input
          type="number"
          value={homeScore}
          onChange={(e) =>
            setHomeScore(e.target.value)
          }
          className="w-20 rounded-lg border p-2 text-center"
        />

        <span className="text-xl font-bold">
          :
        </span>

        <input
          type="number"
          value={awayScore}
          onChange={(e) =>
            setAwayScore(e.target.value)
          }
          className="w-20 rounded-lg border p-2 text-center"
        />

        <button
          onClick={handleSave}
          disabled={loading}
          className="rounded-lg bg-black px-4 py-2 text-white"
        >
          {loading ? "Saving..." : "Save"}
        </button>
      </div>
    </div>
  );
}