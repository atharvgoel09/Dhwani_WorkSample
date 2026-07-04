'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import { TESTIMONIALS } from '@/lib/constants';

const sectionFade = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Testimonials() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, margin: '-80px' });

  // Duplicate testimonials for infinite loop
  const listItems = [...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section
      id="testimonials"
      className="relative py-24 md:py-32 overflow-hidden bg-[#FDFBF7]"
    >
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-6 mb-16 md:mb-24 text-center">
        <motion.div
          ref={headingRef}
          initial="hidden"
          animate={headingInView ? 'visible' : 'hidden'}
          variants={sectionFade}
        >
          <p className="font-poppins text-sm uppercase tracking-[0.25em] text-[#C4A265] mb-4 font-semibold">
            Testimonials
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A]">
            What Clients Say
          </h2>
          <div className="w-16 h-[2px] bg-[#C4A265] mx-auto mt-6"></div>
        </motion.div>
      </div>

      {/* Infinite scrolling carousel wrapper */}
      <div className="relative w-full overflow-hidden py-4 select-none">
        {/* Shadow masks at edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-[#FDFBF7] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-[#FDFBF7] to-transparent z-10 pointer-events-none" />

        <div className="flex w-max gap-6 animate-scroll hover:[animation-play-state:paused]">
          {listItems.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="w-[300px] sm:w-[350px] md:w-[400px] flex-shrink-0"
            >
              <GlassCard className="h-full flex flex-col justify-between border border-[#E8DFD0]/60 p-6 sm:p-8 bg-white/70 rounded-2xl relative">
                {/* Large decorative quotation mark */}
                <span className="font-playfair text-6xl font-extrabold leading-none text-[#C4A265]/15 absolute top-4 left-4 select-none">
                  &ldquo;
                </span>

                {/* Content */}
                <div className="relative z-10">
                  {/* Stars */}
                  <div className="flex gap-1 mb-5">
                    {[...Array(item.stars)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        fill="#C4A265"
                        stroke="none"
                        className="text-[#C4A265]"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="font-poppins text-xs sm:text-sm italic leading-relaxed text-[#2D2D2D]/80 mb-6">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                {/* Client Info */}
                <div className="border-t border-[#E8DFD0]/40 pt-4 flex items-center gap-3">
                  <div>
                    <h4 className="font-poppins text-xs font-bold text-[#1A1A1A] uppercase tracking-wider">
                      {item.name}
                    </h4>
                    <p className="font-poppins text-[10px] text-[#2D2D2D]/50 font-medium mt-0.5">
                      {item.role}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}