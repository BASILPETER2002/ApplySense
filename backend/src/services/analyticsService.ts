import { CareerDNA } from '../models/CareerDNA';

export const getUserAnalytics = async (userId: string) => {
  const history = await CareerDNA.find({ userId }).sort({ timestamp: 1 });
  
  if (history.length === 0) {
    return {
      history: [],
      momentumIndex: 0,
      trend: 'flat'
    };
  }

  const latest = history[history.length - 1];
  const previous = history.length > 1 ? history[history.length - 2] : null;

  let trend = 'flat';
  if (previous) {
    if (latest.confidenceScore > previous.confidenceScore) trend = 'up';
    else if (latest.confidenceScore < previous.confidenceScore) trend = 'down';
  }

  return {
    history: history.map(h => ({
      date: h.timestamp,
      score: h.confidenceScore,
      momentum: h.momentumIndex
    })),
    momentumIndex: latest.momentumIndex,
    trend
  };
};
