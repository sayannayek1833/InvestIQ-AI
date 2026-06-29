import { NextRequest } from 'next/server';
import { companyController } from '@/server/controllers/company.controller';

export async function GET(req: NextRequest) {
  return companyController.getFinancials(req);
}
