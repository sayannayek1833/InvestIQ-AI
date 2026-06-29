import { z } from 'zod';

export const tickerSchema = z.string().min(1, 'Ticker symbol is required').max(10, 'Ticker symbol too long').toUpperCase();

export const companyNameSchema = z.string().min(1, 'Company name is required').max(100, 'Company name too long');

export const searchQuerySchema = z.string().min(1, 'Search query cannot be empty').max(150, 'Search query too long');

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
});

export const companyProfileQuerySchema = z.object({
  ticker: tickerSchema,
});

export const startResearchSchema = z.object({
  ticker: tickerSchema,
  query: searchQuerySchema.optional(),
});

export const researchStatusQuerySchema = z.object({
  researchId: z.string().min(1, 'Research ID is required'),
});
