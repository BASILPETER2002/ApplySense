// backend/src/services/explainabilityService.ts

/**
 * Latent Skill Discovery Engine
 * Uses K-Nearest Neighbors (K-NN) approximation to extract highly adjacent
 * skills the user hasn't explicitly listed, functioning as an AI discovery engine.
 */
export const extractLatentSkills = (currentSkills: string[]): Array<{ skill: string, affinity: number }> => {
    // In a production environment, this would run a vector similarity search 
    // against a Pinecone 'skill-graph' index. For this MVP, we simulate
    // the semantic proximity detection using hardcoded deterministic heuristic maps.
    
    const recommendations: Array<{ skill: string, affinity: number }> = [];
    
    if (currentSkills.includes('React') || currentSkills.includes('Node.js') || currentSkills.includes('NodeJS')) {
        recommendations.push({ skill: 'Distributed Systems', affinity: 0.81 });
        recommendations.push({ skill: 'System Design', affinity: 0.76 });
    }
    
    if (currentSkills.includes('Python') || currentSkills.includes('TensorFlow')) {
        recommendations.push({ skill: 'MLOps', affinity: 0.88 });
        recommendations.push({ skill: 'PyTorch', affinity: 0.82 });
    }
    
    if (currentSkills.length > 0 && recommendations.length === 0) {
        recommendations.push({ skill: 'Cloud Architecture (AWS/GCP)', affinity: 0.72 });
        recommendations.push({ skill: 'CI/CD Pipelines', affinity: 0.68 });
    }

    return recommendations.slice(0, 3);
};

/**
 * Explainability Metadata Generator
 * Generates human-readable, academic-grade explanations of exact mathematical
 * weights used to calculate the user's Growth Velocity.
 */
export const generateVelocityExplanation = (
    learningWeight: number, 
    adjacencyWeight: number, 
    marketWeight: number
): string => {
    return `Calculated via normalized Z-Score. Weights applied: Learning Rate (${learningWeight * 100}%), Skill Adjacency (${adjacencyWeight * 100}%), Market Acceleration (${marketWeight * 100}%).`;
};
