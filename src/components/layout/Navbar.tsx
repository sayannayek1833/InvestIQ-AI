'use client';

import React, { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp,
  User,
  Sun,
  Moon,
  Laptop,
  History,
  Settings,
  LogOut,
  ChevronDown,
} from 'lucide-react';
import { APP_CONSTANTS } from '@/constants/app.constants';
import { cn } from '@/lib/utils';

const emptySubscribe = () => () => {};

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const [scrolled, setScrolled] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Research', path: '/research' },
    { label: 'History', path: '/history' },
    { label: 'About', path: '/about' },
    { label: 'Settings', path: '/settings' },
  ];

  const handleSignOut = () => {
    setProfileOpen(false);
    router.push('/');
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300 border-b border-transparent',
        scrolled
          ? 'apple-nav-blur border-[#E5E5EA] shadow-xs'
          : 'bg-white/80 backdrop-blur-md'
      )}
    >
      <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0071E3] text-white shadow-xs transition-transform group-hover:scale-105">
            <TrendingUp className="h-5 w-5" />
          </div>
          <span className="font-semibold text-lg text-[#1D1D1F] tracking-tight">
            {APP_CONSTANTS.name}
          </span>
        </Link>

        {/* Top Navigation Links */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.path}
                href={link.path}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all',
                  isActive
                    ? 'text-[#0071E3] bg-[#F5F5F7]'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#F5F5F7]/80'
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Controls & Profile Dropdown */}
        <div className="flex items-center gap-3" ref={dropdownRef}>
          {/* Direct Theme Quick Toggle */}
          {mounted && (
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-full text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-[#F5F5F7] transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5" />}
            </button>
          )}

          {/* Profile Menu Trigger */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-1.5 p-1.5 pl-2.5 rounded-full border border-[#E5E5EA] bg-[#F5F5F7] hover:bg-[#E5E5EA] transition-colors"
            >
              <User className="h-4 w-4 text-[#1D1D1F]" />
              <ChevronDown className={cn('h-3.5 w-3.5 text-[#6E6E73] transition-transform', profileOpen && 'rotate-180')} />
            </button>

            {/* Profile Animated Dropdown Menu */}
            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-56 rounded-2xl bg-white p-2 shadow-xl border border-[#E5E5EA] z-50 text-sm font-medium text-[#1D1D1F]"
                >
                  <div className="px-3 py-2 border-b border-[#E5E5EA] mb-1">
                    <p className="font-semibold text-[#1D1D1F]">Investment Analyst</p>
                    <p className="text-xs text-[#6E6E73]">analyst@investiq.ai</p>
                  </div>

                  <Link
                    href="/dashboard"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 hover:bg-[#F5F5F7] transition-colors"
                  >
                    <User className="h-4 w-4 text-[#6E6E73]" /> Profile Overview
                  </Link>

                  <Link
                    href="/history"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 hover:bg-[#F5F5F7] transition-colors"
                  >
                    <History className="h-4 w-4 text-[#6E6E73]" /> Research History
                  </Link>

                  <Link
                    href="/settings"
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-2.5 rounded-xl px-3 py-2 hover:bg-[#F5F5F7] transition-colors"
                  >
                    <Settings className="h-4 w-4 text-[#6E6E73]" /> Settings
                  </Link>

                  <div className="py-1 my-1 border-t border-[#E5E5EA] space-y-0.5">
                    <span className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[#6E6E73] block mb-1">Theme</span>
                    <button
                      onClick={() => { setTheme('light'); setProfileOpen(false); }}
                      className={cn('flex w-full items-center justify-between rounded-xl px-3 py-1.5 text-xs transition-colors', theme === 'light' ? 'bg-[#E8F2FF] text-[#0071E3] font-semibold' : 'hover:bg-[#F5F5F7]')}
                    >
                      <span className="flex items-center gap-2"><Sun className="h-3.5 w-3.5" /> Light</span>
                    </button>
                    <button
                      onClick={() => { setTheme('dark'); setProfileOpen(false); }}
                      className={cn('flex w-full items-center justify-between rounded-xl px-3 py-1.5 text-xs transition-colors', theme === 'dark' ? 'bg-[#E8F2FF] text-[#0071E3] font-semibold' : 'hover:bg-[#F5F5F7]')}
                    >
                      <span className="flex items-center gap-2"><Moon className="h-3.5 w-3.5" /> Dark</span>
                    </button>
                    <button
                      onClick={() => { setTheme('system'); setProfileOpen(false); }}
                      className={cn('flex w-full items-center justify-between rounded-xl px-3 py-1.5 text-xs transition-colors', theme === 'system' ? 'bg-[#E8F2FF] text-[#0071E3] font-semibold' : 'hover:bg-[#F5F5F7]')}
                    >
                      <span className="flex items-center gap-2"><Laptop className="h-3.5 w-3.5" /> System</span>
                    </button>
                  </div>

                  <div className="pt-1 border-t border-[#E5E5EA]">
                    <button
                      onClick={handleSignOut}
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-rose-600 hover:bg-rose-50 transition-colors"
                    >
                      <LogOut className="h-4 w-4" /> Sign Out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}
