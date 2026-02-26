export const estimateOfferProbability = (
  similarityScore: number,
  skillCoveragePercent: number,
  interviewScore: number,
  marketCompetitionScore: number
): number => {
  // Step 1: Weighted Score
  const w1 = 0.4, w2 = 0.3, w3 = 0.2, w4 = -0.1;
  const rawScore = 
    (w1 * similarityScore) + 
    (w2 * skillCoveragePercent) + 
    (w3 * interviewScore) + 
    (w4 * marketCompetitionScore);

  // Step 2: Logistic transformation
  // P(offer) = 1 / (1 + e^-k(x - x0))
  const k = 10;
  const x0 = 0.6; // midpoint
  
  let probability = 1 / (1 + Math.exp(-k * (rawScore - x0)));

  // Return as percentage rounded to 1 decimal
  return Math.round(probability * 1000) / 10;
};
