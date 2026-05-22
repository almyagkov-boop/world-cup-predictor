export function calculatePredictionPoints(
  predictedHome: number,
  predictedAway: number,
  actualHome: number,
  actualAway: number,
  multiplier: number
) {
  // EXACT SCORE
  if (
    predictedHome === actualHome &&
    predictedAway === actualAway
  ) {
    return 3 * multiplier;
  }

  const predictedDiff =
    predictedHome - predictedAway;

  const actualDiff =
    actualHome - actualAway;

  // CORRECT DIFFERENCE
  if (predictedDiff === actualDiff) {
    return 2 * multiplier;
  }

  const predictedOutcome =
    predictedDiff > 0
      ? "HOME"
      : predictedDiff < 0
      ? "AWAY"
      : "DRAW";

  const actualOutcome =
    actualDiff > 0
      ? "HOME"
      : actualDiff < 0
      ? "AWAY"
      : "DRAW";

  // CORRECT OUTCOME
  if (predictedOutcome === actualOutcome) {
    return 1 * multiplier;
  }

  return 0;
}