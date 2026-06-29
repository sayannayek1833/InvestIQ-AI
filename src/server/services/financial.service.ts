import { FinancialData } from '@/types/financial';
import { financialRepository, IFinancialRepository } from '../repositories/financial.repository';

export class FinancialService {
  constructor(private repo: IFinancialRepository = financialRepository) {}

  async getFinancials(ticker: string): Promise<FinancialData> {
    return this.repo.fetchFinancials(ticker);
  }
}

export const financialService = new FinancialService();
