import { NextResponse } from 'next/server';
import { configurationService, ConfigurationService } from '../services/configuration.service';
import { formatSuccessResponse } from '../middleware/response.formatter';

export class SettingsController {
  constructor(private configSvc: ConfigurationService = configurationService) {}

  async getSettings(): Promise<NextResponse> {
    const data = {
      config: this.configSvc.getConfig(),
      apis: this.configSvc.getConfiguredApis(),
    };
    return formatSuccessResponse(data, 'System settings retrieved');
  }
}

export const settingsController = new SettingsController();
