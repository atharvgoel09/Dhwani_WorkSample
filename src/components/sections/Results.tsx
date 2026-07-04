'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import AnimatedCounter from '../ui/AnimatedCounter';

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Results() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: '-80px' });

  const stats = [
    { target: 100, suffix: '+', label: 'Creative Designs' },
    { target: 20, suffix: '+', label: 'Brand Campaigns' },
    { target: 10, suffix: '+', label: 'Happy Clients' },
  ];

  return (
    <section
      id="results"
      className="relative py-20 md:py-28 px-6 overflow-hidden bg-[#2D2D2D] text-[#FDFBF7]"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={containerRef}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-3 gap-10 md:gap-12 relative"
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="text-center relative flex flex-col items-center group"
            >
              {/* Divider lines between grid items */}
              {idx < 2 && (
                <div className="absolute right-[-20px] top-[10%] bottom-[10%] w-[1px] bg-white/10 hidden sm:block" />
              )}

              {/* Number */}
              <AnimatedCounter
                target={stat.target}
                suffix={stat.suffix}
                duration={2200}
                className="font-playfair text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-r from-[#C4A265] to-[#D4C5A9] bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300 block mb-3"
              />

              {/* Label */}
              <span className="font-poppins text-xs font-semibold uppercase tracking-[0.2em] text-[#FDFBF7]/60">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}