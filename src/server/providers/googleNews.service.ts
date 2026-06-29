import { httpClient } from '../http/httpClient';
import { serverLogger } from '../logger/server.logger';

export interface GoogleNewsItem {
  title: string;
  link: string;
  pubDate: string;
  source: string;
}

export class GoogleNewsService {
  private rssUrl = 'https://news.google.com/rss/search';

  async getRssNews(query: string): Promise<GoogleNewsItem[] | null> {
    try {
      const url = `${this.rssUrl}?q=${encodeURIComponent(query)}&hl=en-US&gl=US&ceid=US:en`;
      const xmlText = await httpClient.get<string>(url, {
        headers: { Accept: 'application/xml, text/xml' },
      });
      if (typeof xmlText !== 'string') return null;

      // Extract basic RSS item titles using regex matches cleanly
      const items: GoogleNewsItem[] = [];
      const titleMatches = xmlText.match(/<title>(.*?)<\/title>/g);
      const linkMatches = xmlText.match(/<link>(.*?)<\/link>/g);

      if (titleMatches && linkMatches) {
        for (let i = 1; i < Math.min(titleMatches.length, 6); i++) {
          const rawTitle = titleMatches[i]?.replace(/<\/?title>/g, '') || '';
          const rawLink = linkMatches[i]?.replace(/<\/?link>/g, '') || '';
          if (rawTitle) {
            items.push({
              title: rawTitle,
              link: rawLink,
              pubDate: new Date().toISOString(),
              source: 'Google News',
            });
          }
        }
      }
      return items.length > 0 ? items : null;
    } catch (err) {
      serverLogger.warn(`[GoogleNewsService] RSS fetch failed for ${query}: ${err instanceof Error ? err.message : err}`);
      return null;
    }
  }
}

export const googleNewsService = new GoogleNewsService();
