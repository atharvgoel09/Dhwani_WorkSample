'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function GlassCard({ children, className, hover = true }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -6, scale: 1.01 } : undefined}
      transition={hover ? { type: 'spring' as const, stiffness: 350, damping: 25 } : undefined}
      className={cn(
        'relative bg-white/40 backdrop-blur-xl border border-white/30 rounded-2xl p-6 shadow-sm',
        hover && 'hover:shadow-lg hover:border-[#C4A265]/20 transition-all duration-300',
        className
      )}
    >
      {/* Subtle top edge highlight */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent pointer-events-none rounded-t-2xl" />
      {children}
    </motion.div>
  );
}