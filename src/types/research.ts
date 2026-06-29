/**
 * Research session and request interfaces
 */
export type ResearchStatus = 'idle' | 'analyzing' | 'synthesizing' | 'completed' | 'failed';

export interface Research {
  id: string;
  ticker: string;
  query: string;
  status: ResearchStatus;
  progressPercentage: number;
  createdAt: string;
  updatedAt: string;
  summary?: string;
  error?: string;
}
