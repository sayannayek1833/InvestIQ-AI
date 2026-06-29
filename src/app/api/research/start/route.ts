import { NextRequest } from 'next/server';
import { researchController } from '@/server/controllers/research.controller';

export async function POST(req: NextRequest) {
  return researchController.start(req);
}
