/**
 * Financial metrics and statement structures
 */
export interface FinancialData {
  ticker: string;
  revenue: number;
  netIncome: number;
  eps: number;
  peRatio: number;
  pbRatio: number;
  freeCashFlow: number;
  debtToEquity: number;
  operatingMargin: number;
  grossMargin: number;
  fiscalYear: string;
}
