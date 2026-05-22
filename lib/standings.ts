type Prediction = {
  points_awarded: number;
  player_id: string;
};

type Player = {
  id: string;
  name: string;
};

export function calculateStandings(
  players: Player[],
  predictions: Prediction[]
) {
  return players
    .map((player) => {
      const totalPoints = predictions
        .filter(
          (prediction) =>
            prediction.player_id === player.id
        )
        .reduce(
          (sum, prediction) =>
            sum + prediction.points_awarded,
          0
        );

      return {
        ...player,
        totalPoints,
      };
    })
    .sort((a, b) => b.totalPoints - a.totalPoints);
}