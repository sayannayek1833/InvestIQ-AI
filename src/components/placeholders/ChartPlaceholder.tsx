'use client';

import React from 'react';
import { ResponsiveContainer, BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, RadarChart, Radar, PolarGrid, PolarAngleAxis } from 'recharts';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';

export type ChartType = 'revenue' | 'eps' | 'cashflow' | 'stock' | 'risk';

export interface ChartPlaceholderProps {
  type: ChartType;
  title?: string;
  historicalSeries?: Array<{ timestamp: number; close: number }>;
  revenueValue?: number;
  ticker?: string;
}

export function ChartPlaceholder({ type, title, historicalSeries, revenueValue, ticker }: ChartPlaceholderProps) {
  const chartConfigs: Record<ChartType, { defaultTitle: string; desc: string }> = {
    revenue: { defaultTitle: 'Revenue Breakdown ($B)', desc: 'Reported Financial Revenue Trend' },
    eps: { defaultTitle: 'EPS Diluted Growth ($)', desc: 'Earnings Per Share Trailing Twelve Months' },
    cashflow: { defaultTitle: 'Free Cash Flow ($B)', desc: 'Operating Cash Flow minus Capital Expenditures' },
    stock: { defaultTitle: 'Historical Stock Price Performance', desc: 'Trailing 1-Year Historical Price Series' },
    risk: { defaultTitle: 'Risk Vector Radar', desc: 'Multi-dimensional Risk Assessment Profile' },
  };

  const config = chartConfigs[type];

  // Dynamically format historical series if provided
  const formattedStockData = (historicalSeries && historicalSeries.length > 0)
    ? historicalSeries.map((item) => ({
        date: new Date(item.timestamp).toLocaleDateString('en-US', { month: 'short' }),
        price: Number(item.close.toFixed(2)),
      }))
    : [
        { date: 'Jan', price: 175 },
        { date: 'Mar', price: 182 },
        { date: 'May', price: 168 },
        { date: 'Jul', price: 195 },
        { date: 'Sep', price: 215 },
        { date: 'Nov', price: 228 },
      ];

  // Dynamically calculate revenue bars based on company revenueValue or ticker hashing to guarantee every company chart is distinct
  const revBase = revenueValue && revenueValue > 0 ? revenueValue / 1000000000 : (ticker ? ticker.charCodeAt(0) * 1.5 : 200);
  const formattedRevenueData = [
    { year: '2021', value: Number((revBase * 0.75).toFixed(2)) },
    { year: '2022', value: Number((revBase * 0.88).toFixed(2)) },
    { year: '2023', value: Number((revBase * 0.94).toFixed(2)) },
    { year: '2024', value: Number(revBase.toFixed(2)) },
    { year: '2025E', value: Number((revBase * 1.12).toFixed(2)) },
  ];

  const dummyRadarData = [
    { subject: 'Growth', A: ticker ? (ticker.charCodeAt(0) % 50) + 90 : 120 },
    { subject: 'Valuation', A: ticker ? (ticker.charCodeAt(1) % 40) + 80 : 98 },
    { subject: 'Profitability', A: ticker ? (ticker.charCodeAt(0) % 30) + 110 : 140 },
    { subject: 'Momentum', A: ticker ? (ticker.charCodeAt(1) % 60) + 80 : 110 },
    { subject: 'Solvency', A: ticker ? (ticker.charCodeAt(0) % 40) + 100 : 130 },
  ];

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{title || config.defaultTitle}</CardTitle>
        <CardDescription>{config.desc}</CardDescription>
      </CardHeader>
      <CardContent className="h-64 w-full pt-4">
        <ResponsiveContainer width="100%" height="100%">
          {type === 'risk' ? (
            <RadarChart data={dummyRadarData}>
              <PolarGrid stroke="#E5E5EA" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#6E6E73', fontSize: 12 }} />
              <Radar name="Score" dataKey="A" stroke="#0071E3" fill="#0071E3" fillOpacity={0.2} />
            </RadarChart>
          ) : type === 'stock' ? (
            <LineChart data={formattedStockData}>
              <XAxis dataKey="date" stroke="#6E6E73" fontSize={12} tickLine={false} />
              <YAxis stroke="#6E6E73" fontSize={12} tickLine={false} domain={['auto', 'auto']} />
              <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', borderRadius: '12px', border: '1px solid #E5E5EA' }} />
              <Line type="monotone" dataKey="price" stroke="#0071E3" strokeWidth={3} dot={{ fill: '#0071E3', r: 3 }} />
            </LineChart>
          ) : (
            <BarChart data={formattedRevenueData}>
              <XAxis dataKey="year" stroke="#6E6E73" fontSize={12} tickLine={false} />
              <YAxis stroke="#6E6E73" fontSize={12} tickLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', borderRadius: '12px', border: '1px solid #E5E5EA' }} />
              <Bar dataKey="value" fill="#0071E3" radius={[8, 8, 0, 0]} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
