import { Request, Response } from 'express';
import { GoogleGenAI } from '@google/genai';

export const askStrategicBrain = async (req: Request, res: Response): Promise<void> => {
    try {
        const { question, userDNA, targetRole } = req.body;

        if (!process.env.GEMINI_API_KEY) {
            res.status(500).json({ error: 'LLM not configured.' });
            return;
        }

        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

        const prompt = `
            You are an elite, quantitative AI Career Strategist advising a software engineer.
            
            Current Vector Profile (Zustand State):
            - Growth Velocity: ${userDNA.growthVelocity}
            - Risk Index: ${userDNA.riskIndex}% (Automation Exposure: ${userDNA.automationRiskPercentage}%)
            - Cognitive Scores: High Systems Thinking (${userDNA.cognitiveScores?.systems_thinking}), Risk Appetite (${userDNA.cognitiveScores?.risk_appetite})
            - Latent Skills Discovered: ${userDNA.latentSkills?.map((s:any)=>s.skill).join(', ')}
            
            Target Market Role: ${targetRole || 'Software Engineering'}
            User's Query: "${question}"
            
            Provide structured Analyst-Grade Reasoning explaining your strategic advice mathematically based on the exact input DNA parameters.

            Format your response STRICTLY as a JSON object matching this schema:
            {
                "situation": "A 1-2 sentence objective summary of the user's vector.",
                "dataInterpretation": "A 1-2 sentence mathematical reasoning referencing their exact Growth Velocity, Risk Index, or Cognitive Scores.",
                "strategy": "A 2-3 sentence strategic recommendation based on their Latent Skills.",
                "riskProjection": "A 1-2 sentence projection of their automation risk.",
                "disclaimer": "Predictions are advisory and based on vector heuristics."
            }
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json'
            }
        });

        const jsonStr = response.text || "{}";
        const parsedReply = JSON.parse(jsonStr);

        res.status(200).json(parsedReply);
    } catch (error: any) {
        console.error('Chat AI failed:', error);
        res.status(500).json({ error: error.message });
    }
};
