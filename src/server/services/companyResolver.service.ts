export interface ResolvedTickerResult {
  exactTicker: string;
  matches: Array<{ name: string; ticker: string }>;
}

export class CompanyResolverService {
  private dictionary: Array<{ name: string; ticker: string; keywords: string[] }> = [
    { name: 'Apple Inc.', ticker: 'AAPL', keywords: ['apple', 'aapl', 'iphone', 'mac'] },
    { name: 'Microsoft Corporation', ticker: 'MSFT', keywords: ['microsoft', 'msft', 'windows', 'azure'] },
    { name: 'Alphabet Inc. (Google)', ticker: 'GOOGL', keywords: ['google', 'alphabet', 'googl', 'goog'] },
    { name: 'Tesla, Inc.', ticker: 'TSLA', keywords: ['tesla', 'tsla', 'ev'] },
    { name: 'Amazon.com, Inc.', ticker: 'AMZN', keywords: ['amazon', 'amzn', 'aws'] },
    { name: 'Meta Platforms, Inc.', ticker: 'META', keywords: ['meta', 'facebook', 'instagram'] },
    { name: 'NVIDIA Corporation', ticker: 'NVDA', keywords: ['nvidia', 'nvda', 'gpu'] },
    { name: 'Netflix, Inc.', ticker: 'NFLX', keywords: ['netflix', 'nflx'] },
    { name: 'Reliance Industries', ticker: 'RELIANCE.NS', keywords: ['reliance', 'jio', 'ril'] },
    { name: 'Infosys Limited', ticker: 'INFY.NS', keywords: ['infosys', 'infy'] },
    { name: 'Tata Consultancy Services', ticker: 'TCS.NS', keywords: ['tcs', 'tata consultancy'] },
    { name: 'HDFC Bank Limited', ticker: 'HDFCBANK.NS', keywords: ['hdfc', 'hdfc bank', 'hdfcbank'] },
  ];

  resolve(input: string): ResolvedTickerResult {
    const cleaned = input.trim().toLowerCase();
    if (!cleaned) {
      return { exactTicker: 'AAPL', matches: [] };
    }

    // Direct ticker match
    const exactMatch = this.dictionary.find(
      (item) => item.ticker.toLowerCase() === cleaned || item.name.toLowerCase() === cleaned
    );
    if (exactMatch) {
      return { exactTicker: exactMatch.ticker, matches: [{ name: exactMatch.name, ticker: exactMatch.ticker }] };
    }

    // Keyword / partial match
    const matches = this.dictionary.filter(
      (item) => item.keywords.some((kw) => cleaned.includes(kw) || kw.includes(cleaned)) || item.name.toLowerCase().includes(cleaned)
    );

    if (matches.length > 0) {
      return {
        exactTicker: matches[0].ticker,
        matches: matches.map((m) => ({ name: m.name, ticker: m.ticker })),
      };
    }

    // Default uppercase ticker if not in static dictionary
    const fallbackTicker = input.trim().toUpperCase();
    return {
      exactTicker: fallbackTicker,
      matches: [{ name: `${fallbackTicker} Corporation`, ticker: fallbackTicker }],
    };
  }
}

export const companyResolverService = new CompanyResolverService();
