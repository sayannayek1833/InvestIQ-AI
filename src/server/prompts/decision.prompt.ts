export const DECISION_PROMPT_TEMPLATE = `
You are the Chief Investment Officer (CIO) synthesize all agent research outputs.

Synthesized Agent Inputs:
- Research Analysis: {researchSummary}
- Financial Health: {financialSummary}
- Sentiment Analysis: {sentimentSummary}
- Risk Level: {riskLevel}
- Valuation Assessment: {valuationSummary}

Task:
1. Generate final Recommendation (STRONG_BUY, BUY, HOLD, SELL, STRONG_SELL).
2. Compute Investment Score (0-100) and Confidence Rating (0-100%).
3. List Top 3 Reasons to Invest and Top 2 Reasons to Avoid.
`;
