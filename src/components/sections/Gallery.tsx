'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import Image from 'next/image';
import { FileText } from 'lucide-react';
import Lightbox from '../ui/Lightbox';
import { GALLERY_ITEMS } from '@/lib/constants';

const sectionFade = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const CATEGORIES = ['All', 'Instagram', 'Branding', 'Luxury', 'Corporate', 'Social Media'];

export default function Gallery() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, margin: '-80px' });

  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedImageIdx, setSelectedImageIdx] = useState<number | null>(null);

  // Filter items based on active category
  const filteredItems = activeCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="gallery"
      className="relative py-24 md:py-32 px-6 overflow-hidden bg-[#FDFBF7]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          ref={headingRef}
          initial="hidden"
          animate={headingInView ? 'visible' : 'hidden'}
          variants={sectionFade}
          className="text-center mb-12 md:mb-16"
        >
          <p className="font-poppins text-sm uppercase tracking-[0.25em] text-[#C4A265] mb-4 font-semibold">
            Creative Gallery
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A]">
            A Collection of My Work
          </h2>
          <div className="w-16 h-[2px] bg-[#C4A265] mx-auto mt-6"></div>
        </motion.div>

        {/* Categories / Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12 md:mb-16">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative px-6 py-2.5 rounded-full font-poppins text-xs font-semibold uppercase tracking-wider transition-colors duration-300 border ${
                  isActive
                    ? 'border-[#C4A265] bg-[#C4A265] text-white'
                    : 'border-[#E8DFD0] bg-transparent text-[#2D2D2D]/60 hover:text-[#2D2D2D] hover:border-[#C4A265]/50'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Structured Editorial Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              // Find index of this item in the global GALLERY_ITEMS list for Lightbox navigation
              const globalIdx = GALLERY_ITEMS.findIndex((gi) => gi.id === item.id);

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
                  onClick={() => {
                    if (item.pdfUrl) {
                      window.open(item.pdfUrl, '_blank', 'noopener,noreferrer');
                    } else {
                      setSelectedImageIdx(globalIdx);
                    }
                  }}
                  className="flex flex-col relative overflow-hidden rounded-2xl border border-[#E8DFD0]/60 bg-white/40 shadow-sm hover:shadow-lg group cursor-pointer transition-all duration-300 h-full"
                >
                  {/* Image container with fixed aspect ratio for clean alignment */}
                  <div className="relative w-full aspect-[4/3] overflow-hidden rounded-t-2xl">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Glassmorphism Hover Overlay */}
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6 select-none pointer-events-none">
                      <span className="font-poppins text-xs font-semibold uppercase tracking-widest text-white border border-white/20 bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full">
                        {item.pdfUrl ? 'View PDF Report' : 'Zoom Image'}
                      </span>
                    </div>
                  </div>

                  {/* Editorial Text info block below the image */}
                  <div className="p-5 flex-grow flex flex-col justify-between bg-white/70 border-t border-[#E8DFD0]/30">
                    <div>
                      <span className="font-poppins text-[10px] uppercase tracking-widest text-[#C4A265] font-bold block mb-1">
                        {item.category}
                      </span>
                      <h4 className="font-playfair text-lg font-bold text-[#1A1A1A] leading-snug">
                        {item.title}
                      </h4>
                    </div>
                  </div>

                  {/* Bottom View PDF option for PDF items */}
                  {item.pdfUrl && (
                    <div className="bg-[#C4A265] text-white text-center py-2.5 font-poppins text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 hover:bg-[#8B7355] transition-colors duration-300">
                      <FileText size={12} />
                      View PDF Report
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Fullscreen Lightbox Integration */}
        {selectedImageIdx !== null && (
          <Lightbox
            images={GALLERY_ITEMS}
            currentIndex={selectedImageIdx}
            onClose={() => setSelectedImageIdx(null)}
            onNext={() =>
              setSelectedImageIdx((selectedImageIdx + 1) % GALLERY_ITEMS.length)
            }
            onPrev={() =>
              setSelectedImageIdx(
                (selectedImageIdx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
              )
            }
          />
        )}
      </div>
    </section>
  );
}