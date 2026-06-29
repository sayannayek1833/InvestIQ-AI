'use client';

import React from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useThemeStore } from '@/stores/useThemeStore';

export default function SettingsPage() {
  const { theme, toggleTheme } = useThemeStore();

  return (
    <PageLayout>
      <div className="space-y-8 max-w-4xl">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F]">Settings</h1>
          <p className="text-[#6E6E73] mt-1 text-base">Manage application preferences, API keys, and theme settings.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Appearance & Theme</CardTitle>
            <CardDescription>Customize the visual interface appearance.</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-between">
            <div>
              <p className="font-medium text-base text-[#1D1D1F]">Theme Mode</p>
              <p className="text-sm text-[#6E6E73] capitalize">{theme} mode active</p>
            </div>
            <Button variant="secondary" onClick={toggleTheme}>
              Switch Theme
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>API Key Registrations</CardTitle>
            <CardDescription>Status of registered provider credentials in environment.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex items-center justify-between py-2 border-b border-[#E5E5EA]">
              <span className="font-medium text-[#1D1D1F]">Google Gemini AI SDK</span>
              <span className="text-[#6E6E73] font-mono text-xs">GEMINI_API_KEY</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-[#E5E5EA]">
              <span className="font-medium text-[#1D1D1F]">Finnhub Financial Data</span>
              <span className="text-[#6E6E73] font-mono text-xs">FINNHUB_API_KEY</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="font-medium text-[#1D1D1F]">News Service Provider</span>
              <span className="text-[#6E6E73] font-mono text-xs">NEWS_API_KEY</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  );
}
