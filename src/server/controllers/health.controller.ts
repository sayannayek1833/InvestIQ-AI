import { NextResponse } from 'next/server';
import { SERVER_CONFIG } from '../config/server.config';
import { configurationService, ConfigurationService } from '../services/configuration.service';
import { formatSuccessResponse } from '../middleware/response.formatter';

export class HealthController {
  constructor(private configSvc: ConfigurationService = configurationService) {}

  async check(): Promise<NextResponse> {
    const data = {
      status: 'UP',
      appName: SERVER_CONFIG.appName,
      version: SERVER_CONFIG.version,
      environment: process.env.NODE_ENV || 'development',
      configuredApis: this.configSvc.getConfiguredApis(),
      timestamp: new Date().toISOString(),
    };
    return formatSuccessResponse(data, 'Application health status retrieved');
  }
}

export const healthController = new HealthController();
