'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastProps {
  isVisible: boolean;
  message: string;
  type?: ToastType;
  onClose: () => void;
}

export function Toast({ isVisible, message, type = 'info', onClose }: ToastProps) {
  const icons = {
    success: <CheckCircle2 className="h-5 w-5 text-emerald-500" />,
    error: <AlertCircle className="h-5 w-5 text-rose-500" />,
    info: <Info className="h-5 w-5 text-[#0071E3]" />,
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className={cn(
            'fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-lg border border-[#E5E5EA] min-w-[280px]'
          )}
        >
          {icons[type]}
          <p className="flex-1 text-sm font-medium text-[#1D1D1F]">{message}</p>
          <button
            onClick={onClose}
            className="rounded-full p-1 text-[#86868B] hover:bg-[#F5F5F7] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
