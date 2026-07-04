'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '@/lib/constants';

const sectionFade = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const slideFromLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const slideFromRight = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const tagVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay: 0.3 + i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

function ProjectCard({ project, idx }: { project: typeof PROJECTS[0]; idx: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const isReversed = idx % 2 !== 0;

  const imageBlock = (
    <motion.div
      variants={isReversed ? slideFromRight : slideFromLeft}
      className="relative group overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-500"
    >
      <div className="overflow-hidden rounded-2xl">
        <Image
          src={project.images[0].src}
          alt={project.images[0].alt}
          width={600}
          height={600}
          className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
    </motion.div>
  );

  const textBlock = (
    <motion.div
      variants={isReversed ? slideFromLeft : slideFromRight}
      className="relative flex flex-col justify-center"
    >
      {/* Project number - large faded */}
      <span className="font-playfair text-[120px] md:text-[160px] lg:text-[200px] font-bold leading-none text-[#E8DFD0]/40 select-none absolute -top-8 md:-top-12 lg:-top-16 left-0 pointer-events-none z-0">
        0{idx + 1}
      </span>

      <div className="relative z-10 pt-16 md:pt-20">
        {/* Title */}
        <h3 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-[#1A1A1A] mb-2 tracking-tight">
          {project.title}
        </h3>

        {/* Subtitle */}
        <p className="font-cormorant italic text-xl md:text-2xl text-[#8B7355] mb-6">
          {project.subtitle}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.highlights.slice(0, 4).map((tag, i) => (
            <motion.span
              key={tag}
              custom={i}
              variants={tagVariants}
              className="font-poppins text-[10px] font-medium uppercase tracking-wider px-4 py-1.5 rounded-full border border-[#C4A265]/30 text-[#8B7355] bg-[#C4A265]/5"
            >
              {tag}
            </motion.span>
          ))}
        </div>

        {/* Description */}
        <p className="font-poppins text-sm md:text-base leading-relaxed text-[#2D2D2D]/80 mb-8 max-w-lg">
          {project.description}
        </p>

        {/* CTA Link */}
        <Link
          href={`/work/${project.id}`}
          className="group/btn inline-flex items-center gap-2 font-poppins text-xs font-semibold uppercase tracking-widest text-[#C4A265] hover:text-[#8B7355] transition-colors duration-300"
        >
          View Case Study
          <ArrowRight
            size={16}
            className="transition-transform duration-300 group-hover/btn:translate-x-1"
          />
        </Link>
      </div>
    </motion.div>
  );

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className="pb-16 md:pb-24 mb-16 md:mb-24 border-b border-[#E8DFD0] last:border-b-0 last:mb-0 last:pb-0"
    >
      <div
        className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
          isReversed ? 'lg:[direction:rtl]' : ''
        }`}
      >
        <div className={isReversed ? 'lg:[direction:ltr]' : ''}>
          {isReversed ? textBlock : imageBlock}
        </div>
        <div className={isReversed ? 'lg:[direction:ltr]' : ''}>
          {isReversed ? imageBlock : textBlock}
        </div>
      </div>
    </motion.div>
  );
}

export default function FeaturedWork() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, margin: '-80px' });

  return (
    <section
      id="work"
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
            Featured Work
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A]">
            Selected Projects
          </h2>
          <div className="w-16 h-[2px] bg-[#C4A265] mx-auto mt-6"></div>
        </motion.div>

        {/* Projects list */}
        {PROJECTS.map((project, idx) => (
          <ProjectCard key={project.id} project={project} idx={idx} />
        ))}
      </div>
    </section>
  );
}