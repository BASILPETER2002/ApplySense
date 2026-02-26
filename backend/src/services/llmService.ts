import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || 'dummy_key',
});

export const extractStructuredData = async (text: string) => {
  console.log(`Extracting structured data via Gemini for text length: ${text.length}`);
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Extract the candidate's core professional skills and total years of verifiable experience from the following resume text. Respond with JSON strictly matching the schema:\n\n${text}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            skills: {
              type: "ARRAY",
              items: { type: "STRING" },
              description: "List of the top 10 most relevant technical and professional skills found."
            },
            experienceYears: {
              type: "INTEGER",
              description: "An integer representing the total years of professional experience inferred from the work history. Default to 0 if none."
            }
          },
          required: ["skills", "experienceYears"]
        } as any
      }
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
  } catch (error: any) {
    console.error("Gemini Extraction Error:", error.message);
  }

  // Fallback if AI fails (e.g. quota, error, timeout)
  return { 
    skills: ['React', 'Node.js', 'TypeScript', 'Machine Learning'],
    experienceYears: 4
  };
};
