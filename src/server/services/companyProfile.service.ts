import { Company } from '@/types/company';
import { yahooFinanceService, YahooFinanceService } from '../providers/yahooFinance.service';

export class CompanyProfileService {
  constructor(private yahoo: YahooFinanceService = yahooFinanceService) {}

  async getProfile(ticker: string): Promise<Company> {
    const formattedTicker = ticker.toUpperCase();
    const quote = await this.yahoo.getQuote(formattedTicker);

    return {
      id: `cmp-${formattedTicker}`,
      ticker: formattedTicker,
      name: quote?.longName || quote?.shortName || `${formattedTicker} Corporation`,
      sector: quote?.sector || 'Technology',
      industry: quote?.industry || 'Commercial Services',
      marketCap: quote?.marketCap || 0,
      currency: 'USD',
    };
  }
}

export const companyProfileService = new CompanyProfileService();
