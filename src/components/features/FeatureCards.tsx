'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Bot, LineChart, FileSpreadsheet } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';

const features = [
  {
    title: 'AI Research',
    description: 'Autonomous multi-agent synthesis parsing earnings transcripts, SEC filings, and global market signals.',
    icon: <Bot className="h-6 w-6 text-[#0071E3]" />,
  },
  {
    title: 'Financial Analysis',
    description: 'Deep fundamental valuation modeling, DCF estimates, and historical growth breakdown.',
    icon: <LineChart className="h-6 w-6 text-[#0071E3]" />,
  },
  {
    title: 'Investment Reports',
    description: 'Structured institutional equity summaries with clear target prices, catalysts, and risk factors.',
    icon: <FileSpreadsheet className="h-6 w-6 text-[#0071E3]" />,
  },
];

export function FeatureCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full pt-8 pb-16">
      {features.map((feature, idx) => (
        <motion.div
          key={feature.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 + idx * 0.1 }}
        >
          <Card className="h-full bg-white border-[#E5E5EA]">
            <CardHeader>
              <div className="h-12 w-12 rounded-2xl bg-[#E8F2FF] flex items-center justify-center mb-4">
                {feature.icon}
              </div>
              <CardTitle>{feature.title}</CardTitle>
              <CardDescription className="text-base leading-relaxed mt-2">
                {feature.description}
              </CardDescription>
            </CardHeader>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
