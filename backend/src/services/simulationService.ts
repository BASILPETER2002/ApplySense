// backend/src/services/simulationService.ts

/**
 * Z-Score Normalization
 * Standardizes raw mathematical scores so they are statistically comparable and stable.
 * Formula: Z = (x - μ) / σ
 * 
 * @param rawScore The raw mathematical score 
 * @param mean The historical average for this metric
 * @param stdDev The standard deviation
 * @returns The Z-Score, which can be mapped to a percentile curve.
 */
export const calculateZScore = (rawScore: number, mean: number, stdDev: number): number => {
  if (stdDev === 0) return 0; // Prevent divide by zero
  return (rawScore - mean) / stdDev;
};

/**
 * Growth Velocity Predictor
 * Computes the candidate's mathematical growth trajectory.
 * Formula: GrowthVelocity = LearningRate × SkillAdjacency × MarketAcceleration
 */
export const calculateGrowthVelocity = (
  learningRate: number,
  skillAdjacency: number,   // Overlap/proximity computed via Embeddings
  marketAcceleration: number
): number => {
  // Raw mathematical product
  const rawVelocity = learningRate * skillAdjacency * marketAcceleration;
  
  // Convert raw product into a scalable normalized factor
  // Assuming a historical mean of 0.4 and stdDev of 0.15 for this model
  const zScore = calculateZScore(rawVelocity, 0.4, 0.15);
  
  // We can convert the Z-Score into an intuitive 0-100 index mapping
  // A Z-score of 0 (average) maps to roughly 50.
  let velocityIndex = 50 + (zScore * 15);
  
  // Clamp boundaries
  velocityIndex = Math.max(10, Math.min(99, velocityIndex));

  // Return the rounded integer index
  return Math.round(velocityIndex);
};

/**
 * Career Momentum Index (The Master Metric)
 * Concept: Momentum = (GrowthVelocity + MarketAlignment) - RiskIndex
 */
export const calculateCareerMomentum = (
  normalizedGrowthVelocity: number, 
  marketFitPercent: number,
  normalizedAutomationRisk: number // e.g., 0-100 scale
): number => {
  // Combine factors to create a definitive single master metric.
  // Weighting biases heavily toward market alignment and velocity, penalized linearly by automation.
  const momentum = (normalizedGrowthVelocity * 0.4) + (marketFitPercent * 0.8) - (normalizedAutomationRisk * 0.5);
  
  // Return clamped momentum out of a theoretical maximum ~200, normalized to 10
  const normalizedMomentum = momentum / 10;
  return Math.max(0.1, Math.min(9.9, normalizedMomentum));
};
