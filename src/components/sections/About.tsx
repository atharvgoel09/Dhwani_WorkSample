'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import {
  BarChart3,
  Fingerprint,
  Compass,
  Instagram,
  Linkedin,
  PenTool,
  Video,
  Sparkles,
  Mail,
  Users,
} from 'lucide-react';
import { ABOUT_PARAGRAPHS } from '@/lib/constants';

const skillIcons = {
  'Content Strategy': BarChart3,
  'Brand Identity': Fingerprint,
  'Creative Direction': Compass,
  'Instagram Marketing': Instagram,
  'LinkedIn Branding': Linkedin,
  'Content Creation': PenTool,
  'Video Editing': Video,
  'AI Powered Marketing': Sparkles,
  'Email Marketing': Mail,
  'Client Communication': Users,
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
    transition: { staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.9, x: 40 },
  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function About() {
  const headingRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  const headingInView = useInView(headingRef, { once: true, margin: '-80px' });
  const skillsInView = useInView(skillsRef, { once: true, margin: '-60px' });

  const skillsList = Object.entries(skillIcons).map(([name, Icon]) => ({
    name,
    icon: Icon,
  }));

  return (
    <section
      id="about"
      className="relative py-24 md:py-32 px-6 overflow-hidden"
      style={{ backgroundColor: '#F5F0E8' }}
    >
      <div className="max-w-7xl mx-auto">
        {/* header + intro */}
        <motion.div
          ref={headingRef}
          initial="hidden"
          animate={headingInView ? 'visible' : 'hidden'}
          variants={sectionFade}
        >
          <p className="font-poppins text-sm uppercase tracking-[0.25em] text-[#C4A265] mb-4 font-semibold">
            About Me
          </p>

          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A] mb-12 md:mb-16">
            The Story Behind the Brand
          </h2>
        </motion.div>

        {/* content: text + image */}
        <motion.div
          initial="hidden"
          animate={headingInView ? 'visible' : 'hidden'}
          variants={sectionFade}
          className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start mb-20 md:mb-28"
        >
          {/* Text column (takes 3/5 on large screens) */}
          <div className="lg:col-span-3 space-y-6">
            {ABOUT_PARAGRAPHS.map((p, idx) => (
              <p
                key={idx}
                className="font-poppins text-base md:text-lg leading-relaxed text-[#2D2D2D]/80"
              >
                {idx === ABOUT_PARAGRAPHS.length - 1 ? (
                  <span className="font-cormorant italic text-2xl text-[#8B7355] block mt-4">
                    {p}
                  </span>
                ) : (
                  p
                )}
              </p>
            ))}
          </div>

          {/* Image column (takes 2/5 on large screens) */}
          <motion.div
            variants={imageVariants}
            className="lg:col-span-2 flex justify-center lg:justify-end"
          >
            <div className="relative">
              <div className="absolute -inset-3 rounded-2xl border-2 border-[#C4A265]/20" />
              <Image
                src="/profile.jpg"
                alt="Dhwani Aggarwal"
                width={400}
                height={400}
                className="relative rounded-2xl shadow-xl object-cover w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] lg:w-[400px] lg:h-[400px]"
                priority
              />
            </div>
          </motion.div>
        </motion.div>

        {/* skills grid */}
        <motion.div
          ref={skillsRef}
          initial="hidden"
          animate={skillsInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
        >
          <p className="font-poppins text-sm uppercase tracking-[0.25em] text-[#C4A265] mb-8 text-center font-semibold">
            What I Bring to the Table
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-5">
            {skillsList.map(({ name, icon: Icon }) => (
              <motion.div
                key={name}
                variants={cardVariants}
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 8px 30px rgba(196,162,101,0.18)',
                  borderColor: 'rgba(196,162,101,0.4)',
                }}
                className="group flex flex-col items-center gap-3 rounded-xl border border-[#E8DFD0] bg-white/60 backdrop-blur-sm px-4 py-6 text-center transition-all duration-300 cursor-default"
              >
                <Icon
                  size={28}
                  className="text-[#C4A265] transition-transform group-hover:scale-110"
                  strokeWidth={1.5}
                />
                <span className="font-poppins text-xs font-semibold uppercase tracking-wider text-[#2D2D2D]">
                  {name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}