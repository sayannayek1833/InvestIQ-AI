import { z } from 'zod';

const envSchema = z.object({
  GEMINI_API_KEY: z.string().optional().default(''),
  FINNHUB_API_KEY: z.string().optional().default(''),
  NEWS_API_KEY: z.string().optional().default(''),
  ALPHA_VANTAGE_API_KEY: z.string().optional().default(''),
  NEXT_PUBLIC_APP_URL: z.string().optional().default('http://localhost:3000'),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
});

export type ServerEnv = z.infer<typeof envSchema>;

export function validateServerEnv(): ServerEnv {
  const result = envSchema.safeParse(process.env);
  if (!result.success) {
    const formatted = result.error.issues
      .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
      .join(', ');
    throw new Error(`[ConfigurationError] Environment validation failed: ${formatted}`);
  }
  return result.data;
}

export const serverEnv = validateServerEnv();
