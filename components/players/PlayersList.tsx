type Player = {
  id: string;
  name: string;
  totalPoints?: number;
};

type Props = {
  players: Player[];
};

export default function PlayersList({
  players,
}: Props) {
  return (
    <div className="space-y-4">
      {players.map((player, index) => (
        <div
          key={player.id}
          className="flex items-center justify-between rounded-xl border bg-white p-4 shadow-sm"
        >
          <div className="flex items-center gap-4">
            <span className="text-lg font-bold">
              #{index + 1}
            </span>

            <h2 className="text-xl font-semibold">
              {player.name}
            </h2>
          </div>

          <div className="text-lg font-bold">
            {player.totalPoints || 0} pts
          </div>
        </div>
      ))}
    </div>
  );
}