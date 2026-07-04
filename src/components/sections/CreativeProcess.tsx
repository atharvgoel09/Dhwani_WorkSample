'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { PROCESS_STEPS } from '@/lib/constants';

const sectionFade = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const timelineLine = {
  hidden: { scaleY: 0 },
  visible: {
    scaleY: 1,
    transition: { duration: 1.5, ease: 'easeInOut' as const },
  },
};

const stepFadeLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const stepFadeRight = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

interface ProcessStepRowProps {
  step: typeof PROCESS_STEPS[0];
  idx: number;
}

function ProcessStepRow({ step, idx }: ProcessStepRowProps) {
  const stepRef = useRef<HTMLDivElement>(null);
  const stepInView = useInView(stepRef, { once: true, margin: '-120px' });
  const isEven = idx % 2 === 0;

  return (
    <div
      ref={stepRef}
      className="flex flex-col md:flex-row items-stretch relative"
    >
      {/* timeline dot (desktop centered, mobile left aligned) */}
      <div className="absolute left-4 md:left-1/2 top-4 w-4 h-4 rounded-full border-2 border-[#C4A265] bg-[#F5F0E8] z-10 -translate-x-1/2 hidden md:block" />

      {/* Left Side Content Container */}
      <div className="w-full md:w-1/2 flex justify-end md:pr-12">
        {isEven && (
          <motion.div
            initial="hidden"
            animate={stepInView ? 'visible' : 'hidden'}
            variants={stepFadeLeft}
            className="text-left md:text-right w-full bg-white/40 backdrop-blur-sm p-6 rounded-2xl border border-white/20 shadow-sm pl-12 md:pl-6 relative"
          >
            {/* Mobile line marker */}
            <div className="absolute left-4 top-6 w-2 h-2 rounded-full bg-[#C4A265] md:hidden" />
            <span className="font-playfair text-3xl md:text-4xl font-bold text-[#C4A265] block mb-2">
              0{idx + 1}
            </span>
            <h3 className="font-playfair text-xl md:text-2xl font-bold text-[#1A1A1A] mb-3">
              {step.title}
            </h3>
            <p className="font-poppins text-xs md:text-sm leading-relaxed text-[#2D2D2D]/70 max-w-md md:ml-auto">
              {step.description}
            </p>
          </motion.div>
        )}
      </div>

      {/* Spacer or mobile content placeholder */}
      <div className="w-full md:w-1/2 md:pl-12 mt-4 md:mt-0">
        {!isEven && (
          <motion.div
            initial="hidden"
            animate={stepInView ? 'visible' : 'hidden'}
            variants={stepFadeRight}
            className="text-left w-full bg-white/40 backdrop-blur-sm p-6 rounded-2xl border border-white/20 shadow-sm pl-12 md:pl-6 relative"
          >
            {/* Mobile line marker */}
            <div className="absolute left-4 top-6 w-2 h-2 rounded-full bg-[#C4A265] md:hidden" />
            <span className="font-playfair text-3xl md:text-4xl font-bold text-[#C4A265] block mb-2">
              0{idx + 1}
            </span>
            <h3 className="font-playfair text-xl md:text-2xl font-bold text-[#1A1A1A] mb-3">
              {step.title}
            </h3>
            <p className="font-poppins text-xs md:text-sm leading-relaxed text-[#2D2D2D]/70 max-w-md">
              {step.description}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default function CreativeProcess() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  
  const headingInView = useInView(headingRef, { once: true, margin: '-80px' });
  const containerInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section
      id="process"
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
          className="text-center mb-20 md:mb-28"
        >
          <p className="font-poppins text-sm uppercase tracking-[0.25em] text-[#C4A265] mb-4 font-semibold">
            My Process
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A]">
            How I Bring Ideas to Life
          </h2>
          <div className="w-16 h-[2px] bg-[#C4A265] mx-auto mt-6"></div>
        </motion.div>

        {/* Timeline wrapper */}
        <div ref={containerRef} className="relative mt-12 md:mt-20">
          {/* Vertical timeline line (drawn dynamically) */}
          <motion.div
            initial="hidden"
            animate={containerInView ? 'visible' : 'hidden'}
            variants={timelineLine}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#C4A265] via-[#D4C5A9] to-[#C4A265] origin-top -translate-x-1/2 hidden md:block"
          />

          {/* Steps List */}
          <div className="space-y-12 md:space-y-20 relative">
            {PROCESS_STEPS.map((step, idx) => (
              <ProcessStepRow key={step.step} step={step} idx={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}