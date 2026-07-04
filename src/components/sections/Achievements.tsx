'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Trophy, Award, BadgeCheck, Sparkles } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import { ACHIEVEMENTS } from '@/lib/constants';

const iconMap = {
  Trophy: Trophy,
  Award: Award,
  BadgeCheck: BadgeCheck,
  Sparkles: Sparkles,
};

const sectionFade = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Achievements() {
  const headingRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const headingInView = useInView(headingRef, { once: true, margin: '-80px' });
  const listInView = useInView(listRef, { once: true, margin: '-60px' });

  // Separate awards and certifications
  const awards = ACHIEVEMENTS.filter((item) => item.type === 'award');
  const certs = ACHIEVEMENTS.filter((item) => item.type === 'certification');

  return (
    <section
      id="achievements"
      className="relative py-24 md:py-32 px-6 overflow-hidden"
      style={{ backgroundColor: '#F5F0E8' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          ref={headingRef}
          initial="hidden"
          animate={headingInView ? 'visible' : 'hidden'}
          variants={sectionFade}
          className="text-center mb-16 md:mb-24"
        >
          <p className="font-poppins text-sm uppercase tracking-[0.25em] text-[#C4A265] mb-4 font-semibold">
            Achievements
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A]">
            Recognition &amp; Certifications
          </h2>
          <div className="w-16 h-[2px] bg-[#C4A265] mx-auto mt-6"></div>
        </motion.div>

        {/* Content Lists */}
        <div ref={listRef} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Column 1 - Awards */}
          <motion.div
            initial="hidden"
            animate={listInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="space-y-6"
          >
            <h3 className="font-playfair text-2xl font-bold text-[#1A1A1A] mb-8 border-b border-[#E8DFD0] pb-4 tracking-wide flex items-center gap-2">
              <Trophy className="text-[#C4A265]" size={22} />
              Honors &amp; Awards
            </h3>

            {awards.map((award) => {
              const Icon = iconMap[award.icon as keyof typeof iconMap] || Award;
              return (
                <motion.div key={award.id} variants={itemVariants}>
                  <GlassCard className="flex gap-4 p-5 items-start bg-white/50 border border-white/30 rounded-2xl shadow-sm hover:border-[#C4A265]/30">
                    <div className="p-3 bg-[#C4A265]/10 rounded-xl text-[#C4A265] flex-shrink-0">
                      <Icon size={22} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h4 className="font-playfair text-lg font-bold text-[#1A1A1A] leading-snug">
                        {award.title}
                      </h4>
                      <p className="font-poppins text-xs font-semibold uppercase tracking-wider text-[#8B7355] mt-1">
                        {award.issuer}
                      </p>
                      <p className="font-poppins text-xs text-[#2D2D2D]/70 mt-2 leading-relaxed">
                        {award.description}
                      </p>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Column 2 - Certifications */}
          <motion.div
            initial="hidden"
            animate={listInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="space-y-6"
          >
            <h3 className="font-playfair text-2xl font-bold text-[#1A1A1A] mb-8 border-b border-[#E8DFD0] pb-4 tracking-wide flex items-center gap-2">
              <BadgeCheck className="text-[#C4A265]" size={22} />
              Certifications &amp; Credentials
            </h3>

            <div className="grid grid-cols-1 gap-4">
              {certs.map((cert) => {
                const Icon = iconMap[cert.icon as keyof typeof iconMap] || BadgeCheck;
                return (
                  <motion.div key={cert.id} variants={itemVariants}>
                    <GlassCard className="flex gap-4 p-5 items-start bg-white/50 border border-white/30 rounded-2xl shadow-sm hover:border-[#C4A265]/30">
                      <div className="p-3 bg-[#C4A265]/10 rounded-xl text-[#C4A265] flex-shrink-0">
                        <Icon size={20} strokeWidth={1.5} />
                      </div>
                      <div>
                        <h4 className="font-playfair text-base font-bold text-[#1A1A1A] leading-snug">
                          {cert.title}
                        </h4>
                        <p className="font-poppins text-xs font-semibold uppercase tracking-wider text-[#8B7355] mt-1">
                          {cert.issuer}
                        </p>
                        {cert.description && (
                          <p className="font-poppins text-xs text-[#2D2D2D]/70 mt-2 leading-relaxed">
                            {cert.description}
                          </p>
                        )}
                      </div>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}