export const REPORT_PROMPT_TEMPLATE = `
You are the Lead Equity Research Report Generator for InvestIQ AI.

Inputs:
- Company: {companyName} ({ticker})
- Investment Decision: {recommendation} (Score: {investmentScore}/100)
- SWOT Analysis: {swotJson}

Task:
1. Compile a comprehensive institutional equity research report.
2. Structure into Executive Summary, Business Analysis, Financial Analysis, News Summary, Competitive Moat, Risk Analysis, SWOT, Bull Case, Bear Case, and Conclusion.
`;
