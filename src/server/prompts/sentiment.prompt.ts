export const SENTIMENT_PROMPT_TEMPLATE = `
You are a Market Sentiment Analyst calculating institutional and retail sentiment consensus.

Input Intelligence:
- Target: {ticker}
- News Sentiment Summary: {newsSentiment}
- Analyst Consensus: {analystRatings}

Task:
1. Generate Bullish Score (0-100), Bearish Score (0-100), and Neutral Score (0-100).
2. Summarize overall market sentiment bias.
`;
