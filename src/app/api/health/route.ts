import { healthController } from '@/server/controllers/health.controller';

export async function GET() {
  return healthController.check();
}
