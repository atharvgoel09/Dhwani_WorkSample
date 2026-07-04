'use client';

import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight, FileText } from 'lucide-react';

export interface LightboxImage {
  src: string;
  alt: string;
  title?: string;
  category?: string;
  pdfUrl?: string;
}

interface LightboxProps {
  images: LightboxImage[];
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3, ease: 'easeOut' as const } },
  exit: { opacity: 0, transition: { duration: 0.25, ease: 'easeIn' as const } },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.25, ease: 'easeIn' as const },
  },
};

export default function Lightbox({
  images,
  currentIndex,
  onClose,
  onNext,
  onPrev,
}: LightboxProps) {
  const currentImage = images[currentIndex];

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      switch (e.key) {
        case 'Escape':
          onClose();
          break;
        case 'ArrowLeft':
          onPrev();
          break;
        case 'ArrowRight':
          onNext();
          break;
      }
    },
    [onClose, onNext, onPrev]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [handleKeyDown]);

  if (!currentImage) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="lightbox-overlay"
        variants={overlayVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md"
        onClick={onClose}
      >
        {/* Close Button */}
        <motion.button
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="absolute top-6 right-6 z-50 p-2.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-colors duration-200"
          aria-label="Close lightbox"
        >
          <X size={22} />
        </motion.button>

        {/* Counter */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="absolute top-7 left-1/2 -translate-x-1/2 z-50 font-poppins text-xs font-semibold text-white/70 tracking-widest"
        >
          {currentIndex + 1} / {images.length}
        </motion.div>

        {/* Left Nav */}
        {images.length > 1 && (
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="absolute left-4 md:left-8 z-50 p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-colors duration-200"
            aria-label="Previous image"
          >
            <ChevronLeft size={22} />
          </motion.button>
        )}

        {/* Right Nav */}
        {images.length > 1 && (
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="absolute right-4 md:right-8 z-50 p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-colors duration-200"
            aria-label="Next image"
          >
            <ChevronRight size={22} />
          </motion.button>
        )}

        {/* Image Display */}
        <motion.div
          key={currentIndex}
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="relative max-w-[90vw] max-h-[80vh] flex flex-col items-center"
          onClick={(e) => e.stopPropagation()}
        >
          <Image
            src={currentImage.src}
            alt={currentImage.alt}
            width={1200}
            height={800}
            className="max-h-[75vh] w-auto h-auto object-contain rounded-lg shadow-2xl"
            priority
          />

          {/* Caption Info */}
          {(currentImage.title || currentImage.category) && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="mt-5 text-center bg-black/40 backdrop-blur-sm rounded-xl px-5 py-3 border border-white/10"
            >
              {currentImage.title && (
                <p className="font-playfair text-base text-white font-semibold tracking-wide">
                  {currentImage.title}
                </p>
              )}
              {currentImage.category && (
                <p className="font-poppins text-[10px] uppercase tracking-widest text-white/50 mt-1 font-medium">
                  {currentImage.category}
                </p>
              )}
              {currentImage.pdfUrl && (
                <div className="mt-3">
                  <a
                    href={currentImage.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#C4A265] hover:bg-[#C4A265]/90 px-4 py-2 font-poppins text-[10px] font-semibold uppercase tracking-wider text-white shadow-md transition-all duration-300 pointer-events-auto"
                  >
                    <FileText size={12} />
                    View Full PDF Report
                  </a>
                </div>
              )}
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}