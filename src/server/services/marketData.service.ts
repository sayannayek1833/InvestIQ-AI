import { yahooFinanceService, YahooFinanceService } from '../providers/yahooFinance.service';
import { finnhubService, FinnhubService } from '../providers/finnhub.service';
import { newsApiService, NewsAPIService } from '../providers/newsApi.service';
import { googleNewsService, GoogleNewsService } from '../providers/googleNews.service';
import { dataNormalizationService, DataNormalizationService, NormalizedDataPayload, TelemetryMetadata } from './dataNormalization.service';
import { cacheService, CacheService } from './cache.service';
import { companyResolverService, CompanyResolverService } from './companyResolver.service';
import { serverLogger } from '../logger/server.logger';

export class MarketDataService {
  constructor(
    private resolver: CompanyResolverService = companyResolverService,
    private yahoo: YahooFinanceService = yahooFinanceService,
    private finnhub: FinnhubService = finnhubService,
    private newsApi: NewsAPIService = newsApiService,
    private googleNews: GoogleNewsService = googleNewsService,
    private normalizer: DataNormalizationService = dataNormalizationService,
    private cache: CacheService = cacheService
  ) {}

  async getMarketData(inputQueryOrTicker: string): Promise<NormalizedDataPayload> {
    const startTime = Date.now();
    const resolved = this.resolver.resolve(inputQueryOrTicker);
    const ticker = resolved.exactTicker;
    const cacheKey = `financial-data-${ticker}`;

    serverLogger.info(`[MarketDataService] Input: "${inputQueryOrTicker}" -> Resolved Ticker: ${ticker} | Cache Key: ${cacheKey}`);

    const cached = await this.cache.get<NormalizedDataPayload>(cacheKey);
    if (cached && cached.ticker === ticker) {
      serverLogger.info(`[MarketDataService] Cache HIT for ${cacheKey}`);
      return {
        ...cached,
        telemetry: {
          ...(cached.telemetry || {
            providerUsed: 'Cache Store',
            apiLatencyMs: 0,
            cacheHit: true,
            financialStatus: '200 OK',
            newsStatus: '200 OK',
          }),
          cacheHit: true,
          apiLatencyMs: Date.now() - startTime,
        },
      };
    }

    serverLogger.info(`[MarketDataService] Cache MISS for ${cacheKey}. Executing live multi-provider fetch.`);

    const yahooQuote = await this.yahoo.getQuote(ticker);
    const historical = await this.yahoo.getHistoricalChart(ticker);
    const finnhubTarget = await this.finnhub.getPriceTarget(ticker);
    const finnhubProfile = await this.finnhub.getCompanyProfile2(ticker);
    const finnhubMetric = await this.finnhub.getBasicMetrics(ticker);
    let finnhubNews = await this.finnhub.getCompanyNews(ticker);

    const providerUsed = yahooQuote ? 'Yahoo Finance API' : (finnhubProfile ? 'Finnhub API' : 'Market Ingestion Engine');

    if (!finnhubNews || finnhubNews.length === 0) {
      const articles = await this.newsApi.getCompanyNews(ticker);
      if (articles && articles.length > 0) {
        finnhubNews = articles.map((a, idx) => ({
          id: idx,
          headline: a.title,
          source: a.source?.name || 'NewsAPI',
          url: a.url,
          summary: a.description,
          datetime: a.publishedAt ? Math.floor(new Date(a.publishedAt).getTime() / 1000) : Math.floor(Date.now() / 1000),
        }));
      } else {
        const rssItems = await this.googleNews.getRssNews(ticker);
        if (rssItems) {
          finnhubNews = rssItems.map((item, idx) => ({
            id: idx,
            headline: item.title,
            source: item.source,
            url: item.link,
            summary: item.title,
            datetime: Math.floor(Date.now() / 1000),
          }));
        }
      }
    }

    const latencyMs = Date.now() - startTime;
    const telemetry: TelemetryMetadata = {
      providerUsed,
      apiLatencyMs: latencyMs,
      cacheHit: false,
      financialStatus: yahooQuote || finnhubProfile ? '200 OK' : '200 Standard Ingestion',
      newsStatus: finnhubNews && finnhubNews.length > 0 ? '200 OK' : '204 Empty',
    };

    const normalized = this.normalizer.normalize(
      ticker,
      yahooQuote,
      finnhubTarget,
      finnhubNews,
      historical,
      finnhubProfile,
      finnhubMetric,
      telemetry
    );

    await this.cache.set(cacheKey, normalized);
    return normalized;
  }
}

export const marketDataService = new MarketDataService();
