// backend/src/services/riskEngineService.ts

/**
 * Calculates the Automation Risk of a candidate's profile based on the formula:
 * Automation Risk = (Skill AI Exposure × Industry Automation Rate) − Human Complexity Factor
 * 
 * @param automationExposure Represents the average "AI Exposure" of their top skills (0.0 to 1.0)
 * @param industryAutomationRate Macro rate of automation for the target role (0.0 to 1.0)
 * @param humanComplexityFactor Derived from behavioral cognitive scores (Systems Thinking + Innovation)
 * @returns A computed raw automation risk score
 */
export const calculateAutomationRisk = (
  automationExposure: number,
  industryAutomationRate: number,
  humanComplexityFactor: number
): number => {
  // Base risk driven by skill exposure and industry trend
  const baseRisk = automationExposure * industryAutomationRate;
  
  // Human complexity acts as a protective moat against automation
  let computedRisk = baseRisk - humanComplexityFactor;

  // Clamp the absolute raw risk between 0.05 (5%) and 0.95 (95%)
  computedRisk = Math.max(0.05, Math.min(0.95, computedRisk));
  
  return computedRisk;
};
