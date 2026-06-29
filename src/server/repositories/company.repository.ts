import { Company } from '@/types/company';
import { marketDataService, MarketDataService } from '../services/marketData.service';

export interface ICompanyRepository {
  findByTicker(ticker: string): Promise<Company>;
  searchCompanies(query: string): Promise<Company[]>;
}

export class CompanyRepository implements ICompanyRepository {
  constructor(private marketData: MarketDataService = marketDataService) {}

  async findByTicker(ticker: string): Promise<Company> {
    const payload = await this.marketData.getMarketData(ticker);
    return payload.company;
  }

  async searchCompanies(query: string): Promise<Company[]> {
    const payload = await this.marketData.getMarketData(query);
    return [payload.company];
  }
}

export const companyRepository = new CompanyRepository();
