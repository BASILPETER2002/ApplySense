import { useEffect } from 'react';
import { io } from 'socket.io-client';
import { useAppStore } from '../store/useAppStore';

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:5000';
const socket = io(SOCKET_URL, { autoConnect: false });

export const useSocket = () => {
  const { 
    user, 
    setProcessingStatus, 
    setProcessingProgress, 
    setMarketFitPercent, 
    setExtractedSkills, 
    setOfferProbability, 
    setMomentumIndex,
    setLatentSkills,
    setCognitiveScores,
    setGrowthVelocity,
    setAutomationRiskPercentage
  } = useAppStore();

  useEffect(() => {
    if (!user) return;

    socket.connect();

    const eventName = `resume-status-${user.id}`;
    
    socket.on(eventName, (data: { 
      status: string; 
      progress: number; 
      marketFitPercent?: number; 
      extractedSkills?: string[]; 
      offerProbability?: number; 
      momentumIndex?: number; 
      error?: string;
      latentSkills?: Array<{skill: string, affinity: number}>;
      cognitiveScores?: any;
      growthVelocity?: number;
      automationRiskPercentage?: number;
    }) => {
      setProcessingStatus(data.status);
      setProcessingProgress(data.progress);
      
      if (data.marketFitPercent !== undefined) {
        setMarketFitPercent(data.marketFitPercent);
      }
      if (data.extractedSkills !== undefined) {
        setExtractedSkills(data.extractedSkills);
      }
      if (data.offerProbability !== undefined) {
        setOfferProbability(data.offerProbability);
      }
      if (data.momentumIndex !== undefined) {
        setMomentumIndex(data.momentumIndex);
      }
      if (data.latentSkills !== undefined) {
        setLatentSkills(data.latentSkills);
      }
      if (data.cognitiveScores !== undefined) {
        setCognitiveScores(data.cognitiveScores);
      }
      if (data.growthVelocity !== undefined) {
        setGrowthVelocity(data.growthVelocity);
      }
      if (data.automationRiskPercentage !== undefined) {
        setAutomationRiskPercentage(data.automationRiskPercentage);
      }
    });

    return () => {
      socket.off(eventName);
      socket.disconnect();
    };
  }, [user, setProcessingStatus, setProcessingProgress]);

  return { socket };
};
