/**
 * Company entity domain interface
 */
export interface Company {
  id: string;
  ticker: string;
  name: string;
  sector: string;
  industry: string;
  marketCap: number;
  currency: string;
  description?: string;
  ceo?: string;
  employees?: number;
  website?: string;
}
