import { create } from 'zustand';

interface User {
  id: string;
  email: string;
  token: string;
}

interface AppState {
  user: User | null;
  setUser: (user: User | null) => void;
  
  // Real-time Resume Processing State
  processingStatus: string;
  setProcessingStatus: (status: string) => void;
  processingProgress: number;
  setProcessingProgress: (progress: number) => void;

  // Analysis Results
  marketFitPercent: number | null;
  setMarketFitPercent: (percent: number) => void;
  extractedSkills: string[];
  setExtractedSkills: (skills: string[]) => void;
  offerProbability: number | null;
  setOfferProbability: (prob: number) => void;
  momentumIndex: number | null;
  setMomentumIndex: (momentum: number) => void;
  
  latentSkills: Array<{skill: string, affinity: number}>;
  setLatentSkills: (skills: Array<{skill: string, affinity: number}>) => void;
  
  cognitiveScores: {
    risk_appetite: number;
    systems_thinking: number;
    execution_bias: number;
    innovation_drive: number;
  } | null;
  setCognitiveScores: (scores: any) => void;
  
  growthVelocity: number | null;
  setGrowthVelocity: (vel: number) => void;
  
  automationRiskPercentage: number | null;
  setAutomationRiskPercentage: (risk: number) => void;

  isAdvancedMode: boolean;
  setIsAdvancedMode: (mode: boolean) => void;

  resetStore: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  processingStatus: 'Idle',
  setProcessingStatus: (status) => set({ processingStatus: status }),
  processingProgress: 0,
  setProcessingProgress: (progress) => set({ processingProgress: progress }),
  marketFitPercent: null,
  setMarketFitPercent: (percent) => set({ marketFitPercent: percent }),
  extractedSkills: [],
  setExtractedSkills: (skills) => set({ extractedSkills: skills }),
  offerProbability: null,
  setOfferProbability: (prob) => set({ offerProbability: prob }),
  momentumIndex: null,
  setMomentumIndex: (momentum) => set({ momentumIndex: momentum }),
  
  latentSkills: [],
  setLatentSkills: (skills) => set({ latentSkills: skills }),
  
  cognitiveScores: null,
  setCognitiveScores: (scores) => set({ cognitiveScores: scores }),
  
  growthVelocity: null,
  setGrowthVelocity: (vel) => set({ growthVelocity: vel }),
  
  automationRiskPercentage: null,
  setAutomationRiskPercentage: (risk) => set({ automationRiskPercentage: risk }),

  isAdvancedMode: false,
  setIsAdvancedMode: (mode) => set({ isAdvancedMode: mode }),

  resetStore: () => set({
    processingStatus: 'Idle',
    processingProgress: 0,
    marketFitPercent: null,
    extractedSkills: [],
    offerProbability: null,
    momentumIndex: null,
    latentSkills: [],
    cognitiveScores: null,
    growthVelocity: null,
    automationRiskPercentage: null,
  })
}));
