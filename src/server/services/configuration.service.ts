import { SERVER_CONFIG } from '../config/server.config';
import { serverEnv } from '../config/env.config';

export class ConfigurationService {
  getConfig() {
    return SERVER_CONFIG;
  }

  getConfiguredApis() {
    return {
      gemini: !!serverEnv.GEMINI_API_KEY,
      finnhub: !!serverEnv.FINNHUB_API_KEY,
      newsApi: !!serverEnv.NEWS_API_KEY,
      alphaVantage: !!serverEnv.ALPHA_VANTAGE_API_KEY,
    };
  }
}

export const configurationService = new ConfigurationService();
