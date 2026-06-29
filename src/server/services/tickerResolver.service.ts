export class TickerResolverService {
  private knownMappings: Record<string, string> = {
    apple: 'AAPL',
    microsoft: 'MSFT',
    tesla: 'TSLA',
    amazon: 'AMZN',
    nvidia: 'NVDA',
    google: 'GOOGL',
    meta: 'META',
  };

  resolve(input: string): string {
    const cleaned = input.trim().toLowerCase();
    if (this.knownMappings[cleaned]) {
      return this.knownMappings[cleaned];
    }
    return input.trim().toUpperCase();
  }
}

export const tickerResolverService = new TickerResolverService();
