'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import GlassCard from '../ui/GlassCard';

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
    transition: { staggerChildren: 0.05, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

interface SkillTag {
  name: string;
  emoji: string;
}

export default function Skills() {
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const headingInView = useInView(headingRef, { once: true, margin: '-80px' });
  const gridInView = useInView(gridRef, { once: true, margin: '-60px' });

  const skills: SkillTag[] = [
    { name: 'Canva', emoji: '🎨' },
    { name: 'Adobe Express', emoji: '🖌️' },
    { name: 'Photoshop', emoji: '📸' },
    { name: 'InShot', emoji: '🎬' },
    { name: 'Descript', emoji: '✂️' },
    { name: 'AI Marketing', emoji: '🤖' },
    { name: 'ChatGPT', emoji: '💬' },
    { name: 'Content Strategy', emoji: '📋' },
    { name: 'Social Media Marketing', emoji: '📱' },
    { name: 'Brand Identity', emoji: '🏷️' },
    { name: 'LinkedIn Marketing', emoji: '💼' },
    { name: 'Instagram Marketing', emoji: '📷' },
    { name: 'Meta Ads', emoji: '📊' },
    { name: 'Google Analytics', emoji: '📈' },
    { name: 'Project Management', emoji: '📁' },
  ];

  return (
    <section
      id="skills"
      className="relative py-24 md:py-32 px-6 overflow-hidden bg-[#FDFBF7]"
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
            Expertise
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A]">
            Skills &amp; Superpowers
          </h2>
          <div className="w-16 h-[2px] bg-[#C4A265] mx-auto mt-6"></div>
        </motion.div>

        {/* Grid layout */}
        <motion.div
          ref={gridRef}
          initial="hidden"
          animate={gridInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5"
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -4 }}
              className="h-full"
            >
              <GlassCard className="flex flex-col items-center justify-center p-6 text-center h-full border border-[#E8DFD0]/60 bg-white/50 hover:border-[#C4A265]/30 hover:shadow-md transition-all duration-300">
                <span className="text-3xl mb-3 select-none filter drop-shadow-sm">
                  {skill.emoji}
                </span>
                <span className="font-poppins text-xs font-bold uppercase tracking-wider text-[#2D2D2D]">
                  {skill.name}
                </span>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}