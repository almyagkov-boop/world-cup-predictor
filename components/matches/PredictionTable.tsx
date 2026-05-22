type Prediction = {
  id: string;
  predicted_home_score: number;
  predicted_away_score: number;
  points_awarded: number;

  player: {
    name: string;
  } | null;
};

type Props = {
  predictions: Prediction[];
};

export default function PredictionTable({
  predictions,
}: Props) {
  return (
    <div className="overflow-hidden rounded-2xl border bg-white shadow-sm">
      <table className="w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-4 text-left">
              Player
            </th>

            <th className="p-4 text-center">
              Prediction
            </th>

            <th className="p-4 text-right">
              Points
            </th>
          </tr>
        </thead>

        <tbody>
          {predictions.map((prediction) => (
            <tr
              key={prediction.id}
              className="border-t"
            >
              <td className="p-4 font-medium">
                {prediction.player?.name || "Unknown"}
              </td>

              <td className="p-4 text-center">
                {prediction.predicted_home_score}
                :
                {prediction.predicted_away_score}
              </td>

              <td className="p-4 text-right font-bold">
                {prediction.points_awarded}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}