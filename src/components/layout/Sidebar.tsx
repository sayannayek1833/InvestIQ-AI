'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Search,
  History,
  Settings,
  Info,
  ChevronLeft,
} from 'lucide-react';
import { useAppStore } from '@/stores/useAppStore';
import { NAV_ROUTES } from '@/config/routes.config';
import { cn } from '@/lib/utils';

const iconMap: Record<string, React.ReactNode> = {
  LayoutDashboard: <LayoutDashboard className="h-5 w-5" />,
  Search: <Search className="h-5 w-5" />,
  History: <History className="h-5 w-5" />,
  Settings: <Settings className="h-5 w-5" />,
  Info: <Info className="h-5 w-5" />,
};

export function Sidebar() {
  const pathname = usePathname();
  const { isSidebarOpen, setSidebarOpen } = useAppStore();

  return (
    <>
      {/* Mobile overlay backdrop */}
      {isSidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-20 bg-black/20 backdrop-blur-xs lg:hidden"
        />
      )}

      <motion.aside
        initial={false}
        animate={{
          width: isSidebarOpen ? 260 : 80,
        }}
        className={cn(
          'fixed left-0 top-16 bottom-0 z-30 flex flex-col border-r border-[#E5E5EA] bg-white transition-all overflow-hidden'
        )}
      >
        <div className="flex-1 px-3 py-4 space-y-1">
          {NAV_ROUTES.map((route) => {
            const isActive = pathname === route.path;
            return (
              <Link
                key={route.path}
                href={route.path}
                className={cn(
                  'flex items-center gap-3.5 rounded-xl px-3.5 py-3 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-[#E8F2FF] text-[#0071E3]'
                    : 'text-[#1D1D1F] hover:bg-[#F5F5F7]'
                )}
              >
                <div className="flex-shrink-0">{iconMap[route.iconName]}</div>
                {isSidebarOpen && <span className="truncate">{route.label}</span>}
              </Link>
            );
          })}
        </div>

        <div className="p-3 border-t border-[#E5E5EA]">
          <button
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            className="flex w-full items-center justify-center rounded-xl p-2.5 text-[#86868B] hover:bg-[#F5F5F7] hover:text-[#1D1D1F] transition-colors"
          >
            <ChevronLeft
              className={cn('h-5 w-5 transition-transform', !isSidebarOpen && 'rotate-180')}
            />
          </button>
        </div>
      </motion.aside>
    </>
  );
}
