'use client';

import { motion } from 'framer-motion';
import { Linkedin, Mail, Phone, ArrowUp } from 'lucide-react';
import { SOCIAL_LINKS } from '@/lib/constants';

const iconMap = {
  linkedin: Linkedin,
  mail: Mail,
  phone: Phone,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter out any Instagram links if present
  const footerLinks = SOCIAL_LINKS.filter(link => link.platform.toLowerCase() !== 'instagram' && link.platform.toLowerCase() !== 'whatsapp');

  return (
    <footer className="relative bg-[#2D2D2D] text-[#FDFBF7] z-10">
      {/* Gold gradient top border */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C4A265] to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-16 md:py-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex flex-col items-center text-center"
        >
          {/* Name */}
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-4xl lg:text-5xl tracking-[0.25em] font-light font-playfair"
          >
            DHWANI AGGARWAL
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="mt-4 text-sm md:text-base tracking-[0.15em] text-[#FDFBF7]/60 uppercase font-cormorant"
          >
            Creative Social Media Marketer &amp; Brand Designer
          </motion.p>

          {/* Decorative divider */}
          <motion.div
            variants={itemVariants}
            className="mt-10 w-20 h-[1px] bg-gradient-to-r from-transparent via-[#C4A265]/50 to-transparent"
          />

          {/* Social Icons */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex items-center gap-6"
          >
            {footerLinks.map((social) => {
              const Icon = iconMap[social.icon as keyof typeof iconMap] || Mail;
              return (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="group relative p-3 rounded-full border border-[#FDFBF7]/10 hover:border-[#C4A265]/50 transition-all duration-300"
                >
                  <Icon
                    size={18}
                    className="text-[#FDFBF7]/60 group-hover:text-[#C4A265] transition-colors duration-300"
                  />
                  <span className="absolute inset-0 rounded-full bg-[#C4A265]/0 group-hover:bg-[#C4A265]/5 transition-all duration-300" />
                </a>
              );
            })}
          </motion.div>

          {/* Back to Top */}
          <motion.button
            variants={itemVariants}
            onClick={scrollToTop}
            className="mt-12 group flex flex-col items-center gap-2 text-[#FDFBF7]/40 hover:text-[#C4A265] transition-colors duration-300"
          >
            <span className="p-2 rounded-full border border-[#FDFBF7]/10 group-hover:border-[#C4A265]/40 transition-all duration-300 group-hover:-translate-y-1">
              <ArrowUp size={16} />
            </span>
            <span
              className="text-xs tracking-[0.2em] uppercase font-poppins"
            >
              Back to Top
            </span>
          </motion.button>

          {/* Copyright */}
          <motion.p
            variants={itemVariants}
            className="mt-12 text-xs tracking-[0.1em] text-[#FDFBF7]/30 font-poppins"
          >
            &copy; {new Date().getFullYear()} Dhwani Aggarwal. Crafted with creativity.
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
}