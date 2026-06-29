'use client';

import React from 'react';
import { APP_CONSTANTS } from '@/constants/app.constants';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[#E5E5EA] bg-white py-6 px-6 text-center text-xs text-[#86868B]">
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} {APP_CONSTANTS.name}. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-[#1D1D1F] transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-[#1D1D1F] transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-[#1D1D1F] transition-colors">Documentation</a>
        </div>
      </div>
    </footer>
  );
}
