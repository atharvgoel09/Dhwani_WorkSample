'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import { VIDEO_PORTFOLIO } from '@/lib/constants';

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
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function VideoCard({ item }: { item: typeof VIDEO_PORTFOLIO[0] }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      setPlaying(false);
      // Reset volume configuration on mouse exit
      videoRef.current.muted = true;
      setIsMuted(true);
    }
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
      setPlaying(false);
    } else {
      videoRef.current
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid toggling play state of video
    if (videoRef.current) {
      const newMuteState = !isMuted;
      videoRef.current.muted = newMuteState;
      setIsMuted(newMuteState);
    }
  };

  return (
    <motion.div variants={cardVariants} className="h-full">
      <GlassCard className="h-full flex flex-col p-4 overflow-hidden rounded-2xl group hover:shadow-lg border border-white/20 transition-all duration-300">
        {/* Video Player Container */}
        <div
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onClick={togglePlay}
          className="relative aspect-[9/16] max-w-[280px] mx-auto w-full bg-[#1A1A1A] rounded-xl overflow-hidden cursor-pointer shadow-md"
        >
          <video
            ref={videoRef}
            src={item.src}
            loop
            muted={isMuted}
            playsInline
            className="w-full h-full object-cover"
          />

          {/* Dark overlay on pause */}
          <div
            className={`absolute inset-0 bg-black/30 transition-opacity duration-300 pointer-events-none ${
              playing ? 'opacity-0' : 'opacity-100'
            }`}
          />

          {/* Category Badge */}
          <span className="absolute top-4 left-4 z-10 font-poppins text-[9px] font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-sm text-white/90 border border-white/10 select-none">
            {item.category}
          </span>

          {/* Mute/Unmute Control Toggle */}
          <button
            onClick={toggleMute}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 backdrop-blur-sm text-white border border-white/10 hover:bg-[#C4A265] transition-colors duration-200 shadow-md"
            title={isMuted ? 'Play sound' : 'Mute sound'}
          >
            {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>

          {/* Play/Pause Button Overlay */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              animate={{ scale: playing ? 0.8 : 1, opacity: playing ? 0 : 1 }}
              transition={{ duration: 0.3 }}
              className="p-4 rounded-full bg-white/90 backdrop-blur-sm shadow-md text-[#2D2D2D]"
            >
              {playing ? <Pause size={20} fill="#2D2D2D" /> : <Play size={20} fill="#2D2D2D" />}
            </motion.div>
          </div>
        </div>

        {/* Info Area */}
        <div className="mt-5 text-center flex-grow flex flex-col justify-end">
          <h4 className="font-playfair text-lg font-bold text-[#1A1A1A] mb-1">
            {item.title}
          </h4>
          <p className="font-poppins text-[10px] uppercase tracking-widest text-[#8B7355]/80 font-medium">
            {item.role || 'Creative Direction & Editing'}
          </p>
        </div>
      </GlassCard>
    </motion.div>
  );
}

export default function VideoPortfolio() {
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const headingInView = useInView(headingRef, { once: true, margin: '-80px' });
  const gridInView = useInView(gridRef, { once: true, margin: '-60px' });

  return (
    <section
      id="videos"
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
            Video Portfolio
          </p>
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A]">
            Motion &amp; Storytelling
          </h2>
          <div className="w-16 h-[2px] bg-[#C4A265] mx-auto mt-6"></div>
          <p className="font-cormorant italic text-lg md:text-xl text-[#8B7355] mt-4">
            Hover to play, click to toggle.
          </p>
        </motion.div>

        {/* Videos Grid */}
        <motion.div
          ref={gridRef}
          initial="hidden"
          animate={gridInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 justify-center"
        >
          {VIDEO_PORTFOLIO.map((item) => (
            <VideoCard key={item.id} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}