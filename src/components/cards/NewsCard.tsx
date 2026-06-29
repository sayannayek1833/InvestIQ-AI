'use client';

import React from 'react';
import { Newspaper, ExternalLink } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { NewsArticle } from '@/types/news';
import { formatDate } from '@/utils/date';

export interface NewsCardProps {
  article: NewsArticle;
}

export function NewsCard({ article }: NewsCardProps) {
  const sentimentVariant =
    article.sentimentScore > 0.2
      ? 'success'
      : article.sentimentScore < -0.2
      ? 'danger'
      : 'secondary';

  const sentimentLabel =
    article.sentimentScore > 0.2
      ? 'Bullish'
      : article.sentimentScore < -0.2
      ? 'Bearish'
      : 'Neutral';

  return (
    <Card className="flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-xs font-medium text-[#6E6E73]">
            <Newspaper className="h-3.5 w-3.5" />
            <span>{article.source}</span>
            <span>•</span>
            <span>{formatDate(article.publishedAt)}</span>
          </div>
          <Badge variant={sentimentVariant}>{sentimentLabel}</Badge>
        </div>

        <h4 className="font-semibold text-base text-[#1D1D1F] mb-2 line-clamp-2">
          {article.title}
        </h4>
        <p className="text-xs text-[#6E6E73] line-clamp-3 mb-4">{article.summary}</p>
      </div>

      <div className="pt-3 border-t border-[#E5E5EA] flex items-center justify-between">
        <div className="flex gap-1">
          {article.relatedTickers.map((ticker) => (
            <span key={ticker} className="text-xs font-mono px-2 py-0.5 rounded-md bg-[#F5F5F7] text-[#1D1D1F]">
              ${ticker}
            </span>
          ))}
        </div>
        <a
          href={article.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium text-[#0071E3] hover:text-[#0066CC]"
        >
          Read Article <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </Card>
  );
}
