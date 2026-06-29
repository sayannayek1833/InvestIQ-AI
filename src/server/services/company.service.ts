import { Company } from '@/types/company';
import { companyRepository, ICompanyRepository } from '../repositories/company.repository';

export class CompanyService {
  constructor(private repo: ICompanyRepository = companyRepository) {}

  async getProfile(ticker: string): Promise<Company> {
    return this.repo.findByTicker(ticker);
  }

  async search(query: string): Promise<Company[]> {
    return this.repo.searchCompanies(query);
  }
}

export const companyService = new CompanyService();
