'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import GlassCard from '../ui/GlassCard';

interface Tool {
  name: string;
  emoji: string;
  category: string;
  x: string; // desktop coordinates
  delay: number;
}

const TOOLS_DATA: Tool[] = [
  { name: 'ChatGPT', emoji: '🤖', category: 'AI Copy', x: 'left-[8%] top-[12%]', delay: 0 },
  { name: 'Canva', emoji: '🎨', category: 'Design', x: 'right-[12%] top-[10%]', delay: 1.5 },
  { name: 'Notion', emoji: '📋', category: 'Strategy', x: 'left-[18%] top-[42%]', delay: 0.5 },
  { name: 'InShot', emoji: '🎬', category: 'Video', x: 'right-[20%] top-[38%]', delay: 2.2 },
  { name: 'Meta Suite', emoji: '📱', category: 'Publishing', x: 'left-[6%] bottom-[12%]', delay: 1 },
  { name: 'Analytics', emoji: '📊', category: 'Data', x: 'right-[6%] bottom-[15%]', delay: 3 },
  { name: 'Descript', emoji: '🎙️', category: 'Audio/Video', x: 'left-[45%] top-[18%]', delay: 0.8 },
  { name: 'Trello', emoji: '📌', category: 'Workflow', x: 'left-[36%] bottom-[20%]', delay: 1.8 },
  { name: 'Slack', emoji: '💬', category: 'Comms', x: 'right-[36%] bottom-[22%]', delay: 2.5 },
  { name: 'Workspace', emoji: '📁', category: 'Files', x: 'left-[55%] bottom-[10%]', delay: 1.2 },
];

const sectionFade = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const floatAnimation = (delay: number) => ({
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 5,
      repeat: Infinity,
      repeatType: 'reverse' as const,
      ease: 'easeInOut' as const,
      delay: delay,
    },
  },
});

export default function Tools() {
  const headingRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const headingInView = useInView(headingRef, { once: true, margin: '-80px' });
  const containerInView = useInView(containerRef, { once: true, margin: '-60px' });

  return (
    <section
      id="tools"
      className="relative py-24 md:py-32 px-6 overflow-hidden border-y border-[#E8DFD0]"
      style={{ backgroundColor: '#F5F0E8' }}
    >
      {/* Decorative center blur glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-[#C4A265]/5 blur-[100px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <motion.div
          ref={headingRef}
          initial="hidden"
          animate={headingInView ? 'visible' : 'hidden'}
          variants={sectionFade}
          className="text-center mb-16 md:mb-24"
        >
          <p className="font-poppins text-sm uppercase tracking-[0.25em] text-[#C4A265] mb-4 font-semibold">
            Toolkit
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A]">
            Tools I Work With
          </h2>
          <div className="w-16 h-[2px] bg-[#C4A265] mx-auto mt-6"></div>
        </motion.div>

        {/* Scattered/Orbital layout container */}
        <div ref={containerRef} className="relative min-h-[500px] hidden lg:block">
          {containerInView &&
            TOOLS_DATA.map((tool) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: tool.delay * 0.2, ease: 'easeOut' }}
                className={`absolute ${tool.x}`}
              >
                <motion.div
                  variants={floatAnimation(tool.delay)}
                  animate="animate"
                  whileHover={{ scale: 1.1, boxShadow: '0 8px 30px rgba(196,162,101,0.15)' }}
                  className="cursor-default"
                >
                  <GlassCard className="flex items-center gap-3 p-4 bg-white/70 border border-[#E8DFD0]/60 rounded-full shadow-sm hover:border-[#C4A265]/30 transition-all duration-300">
                    <span className="text-xl select-none">{tool.emoji}</span>
                    <div className="flex flex-col items-start pr-2">
                      <span className="font-poppins text-xs font-bold text-[#1A1A1A] leading-none uppercase tracking-wide">
                        {tool.name}
                      </span>
                      <span className="font-poppins text-[9px] text-[#8B7355] mt-1 uppercase tracking-wider font-semibold">
                        {tool.category}
                      </span>
                    </div>
                  </GlassCard>
                </motion.div>
              </motion.div>
            ))}
        </div>

        {/* Simple responsive grid for mobile and tablet */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:hidden">
          {TOOLS_DATA.map((tool) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <GlassCard className="flex items-center gap-3 p-4 bg-white/70 border border-[#E8DFD0]/60 rounded-2xl shadow-sm">
                <span className="text-2xl select-none">{tool.emoji}</span>
                <div className="flex flex-col items-start pr-1">
                  <span className="font-poppins text-xs font-bold text-[#1A1A1A] uppercase tracking-wide">
                    {tool.name}
                  </span>
                  <span className="font-poppins text-[8px] text-[#8B7355] mt-0.5 uppercase tracking-wider font-semibold">
                    {tool.category}
                  </span>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}