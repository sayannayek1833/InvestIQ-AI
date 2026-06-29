'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { PageLayout } from '@/components/layout/PageLayout';
import { EmptyState } from '@/components/common/EmptyState';

export default function HistoryPage() {
  const router = useRouter();

  return (
    <PageLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F]">Research History</h1>
          <p className="text-[#6E6E73] mt-1 text-base">Access past investment reports and historical market analyses.</p>
        </div>

        <EmptyState
          title="Start your first AI research"
          description="Your completed equity research sessions and institutional reports will appear here."
          actionLabel="Research Company"
          onAction={() => router.push('/research')}
        />
      </div>
    </PageLayout>
  );
}
