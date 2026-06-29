import { z } from 'zod';
import { ValidationError } from '../errors/custom.errors';

export class ValidationService {
  validate<T>(schema: z.ZodSchema<T>, data: unknown): T {
    const result = schema.safeParse(data);
    if (!result.success) {
      const details: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        details[issue.path.join('.') || 'root'] = issue.message;
      });
      throw new ValidationError('Request validation failed', details);
    }
    return result.data;
  }
}

export const validationService = new ValidationService();
