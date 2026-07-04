'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Heart, MessageCircle, Share2 } from 'lucide-react';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.18, delayChildren: 0.3 },
  },
};

const lineVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

interface FloatingIconProps {
  icon: React.ReactNode;
  className: string;
}

function FloatingIcon({ icon, className }: FloatingIconProps) {
  return (
    <div
      className={`absolute pointer-events-none opacity-[0.08] text-[#C4A265] ${className}`}
    >
      {icon}
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  const services = [
    'Creative Social Media Marketing',
    'Brand Strategy',
    'Visual Storytelling',
    'Content Creation',
    'Creative Design',
  ];

  return (
    <motion.section
      ref={sectionRef}
      id="home"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 py-20 md:py-24"
      style={{
        background:
          'linear-gradient(180deg, #FDFBF7 0%, #F5F0E8 50%, #FDFBF7 100%)',
      }}
    >
      {/* floating decorative icons */}
      <FloatingIcon
        icon={<Heart size={32} />}
        className="top-[12%] left-[8%] animate-[float_6s_ease-in-out_infinite]"
      />
      <FloatingIcon
        icon={<MessageCircle size={28} />}
        className="top-[20%] right-[10%] animate-[float_7s_ease-in-out_1s_infinite]"
      />
      <FloatingIcon
        icon={<Share2 size={26} />}
        className="bottom-[25%] left-[12%] animate-[float_5s_ease-in-out_0.5s_infinite]"
      />
      <FloatingIcon
        icon={<Heart size={22} />}
        className="top-[55%] right-[7%] animate-[float_8s_ease-in-out_2s_infinite]"
      />
      <FloatingIcon
        icon={<MessageCircle size={20} />}
        className="bottom-[15%] right-[18%] animate-[float_6.5s_ease-in-out_1.5s_infinite]"
      />
      <FloatingIcon
        icon={<Share2 size={24} />}
        className="top-[35%] left-[5%] animate-[float_7.5s_ease-in-out_0.8s_infinite]"
      />

      {/* main content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Headline */}
        <motion.h1
          variants={lineVariants}
          className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight text-[#1A1A1A]"
        >
          I Don&rsquo;t Just Create Posts.
        </motion.h1>

        <motion.h1
          variants={lineVariants}
          className="font-playfair text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] tracking-tight text-[#1A1A1A] mt-2 md:mt-4"
        >
          I Build Brands People <span className="text-[#C4A265]">Remember.</span>
        </motion.h1>

        {/* Services tagline */}
        <motion.p
          variants={lineVariants}
          className="mt-8 md:mt-10 font-cormorant italic text-lg md:text-xl lg:text-2xl text-[#8B7355] tracking-wide"
        >
          {services.map((s, i) => (
            <span key={s}>
              {s}
              {i < services.length - 1 && (
                <span className="mx-2 md:mx-3 opacity-50">•</span>
              )}
            </span>
          ))}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={lineVariants}
          className="mt-10 md:mt-14 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <motion.a
            href="#work"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center rounded-full px-8 py-4 text-sm font-poppins font-semibold uppercase tracking-wider text-white shadow-lg transition-shadow hover:shadow-xl cursor-pointer"
            style={{
              background:
                'linear-gradient(135deg, #C4A265 0%, #2D2D2D 100%)',
            }}
          >
            Explore My Work
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center rounded-full border-2 border-[#C4A265] px-8 py-4 text-sm font-poppins font-semibold uppercase tracking-wider text-[#C4A265] transition-colors hover:bg-[#C4A265]/10 cursor-pointer"
          >
            Let&rsquo;s Collaborate
          </motion.a>
        </motion.div>
      </div>

      {/* scroll indicator */}
      <motion.div
        custom={5}
        variants={fadeUp}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="text-[10px] font-poppins uppercase tracking-[0.25em] text-[#8B7355]/60 font-medium">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} className="text-[#C4A265]" />
        </motion.div>
      </motion.div>
    </motion.section>
  );
}