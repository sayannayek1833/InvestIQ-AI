import { NextRequest } from 'next/server';
import { researchController } from '@/server/controllers/research.controller';

export async function GET(req: NextRequest) {
  return researchController.getReport(req);
}
