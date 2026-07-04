'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Flame, Award } from 'lucide-react';


export default function VineraaCaseStudy() {
  return (
    <main className="min-h-screen bg-[#FDFBF7] text-[#2D2D2D]">
      
      {/* Back Button absolute */}
      <div className="absolute top-8 left-6 md:left-16 z-40">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 bg-[#FDFBF7]/80 backdrop-blur-md px-5 py-3 rounded-full border border-[#E8DFD0] shadow-sm hover:shadow-md hover:border-[#C4A265]/50 transition-all duration-300 font-poppins text-xs font-semibold uppercase tracking-wider text-[#8B7355] group"
        >
          <ArrowLeft size={16} className="transform transition-transform duration-300 group-hover:-translate-x-1" />
          Back to Work
        </Link>
      </div>

      {/* Cinematic Hero */}
      <section className="relative h-[80vh] w-full flex items-end justify-start overflow-hidden bg-[#2D2D2D]">
        <div className="absolute inset-0">
          <Image
            src="/work-samples/vineraa/brand-intro.jpg"
            alt="Vineraa Banner"
            fill
            className="object-cover opacity-60 scale-105 select-none"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2D2D2D] via-[#2D2D2D]/70 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="font-poppins text-xs font-bold uppercase tracking-widest text-[#C4A265] bg-[#C4A265]/10 px-4 py-1.5 rounded-full border border-[#C4A265]/20">
              Luxury Brand Identity &amp; Strategy
            </span>
            <h1 className="font-playfair text-5xl md:text-7xl font-bold text-white mt-6 mb-4 tracking-tight">
              VINERAA
            </h1>
            <p className="font-cormorant italic text-2xl md:text-3xl text-[#C4A265]">
              Handcrafted Aromatherapy Soy Wax Candles
            </p>
          </motion.div>
        </div>
      </section>

      {/* Overview Block */}
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Text */}
          <div className="lg:col-span-8 space-y-6">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-[#1A1A1A]">
              The Brand Story
            </h2>
            <p className="font-poppins text-sm md:text-base leading-relaxed text-[#2D2D2D]/80">
              Vineraa is a premium handcrafted soy wax candle brand that embodies warmth, elegance, and sustainability. Every candle is made with love, designed to transform spaces into sanctuaries of calm and beauty. The brand needed a visual identity that matched its commitment to quality and artisanal craftsmanship.
            </p>
            <p className="font-poppins text-sm md:text-base leading-relaxed text-[#2D2D2D]/80">
              The goal was to build a cohesive social media system and luxury aesthetics. This involved selecting earthy tones, choosing editorial serif typography, and crafting custom social assets that invite user engagement.
            </p>
          </div>

          {/* Right Metrics Box */}
          <div className="lg:col-span-4 bg-[#F5F0E8] p-8 rounded-2xl border border-[#E8DFD0] space-y-6">
            <h3 className="font-playfair text-xl font-bold text-[#1A1A1A] border-b border-[#E8DFD0] pb-4">
              Project Details
            </h3>
            <div className="space-y-4 font-poppins text-xs">
              <div>
                <span className="text-[#8B7355] font-semibold uppercase tracking-wider block">Role</span>
                <span className="text-[#2D2D2D] font-medium text-sm mt-1 block">Brand Designer &amp; Creative Marketer</span>
              </div>
              <div>
                <span className="text-[#8B7355] font-semibold uppercase tracking-wider block">Duration</span>
                <span className="text-[#2D2D2D] font-medium text-sm mt-1 block">4 Weeks</span>
              </div>
              <div>
                <span className="text-[#8B7355] font-semibold uppercase tracking-wider block">Channels</span>
                <span className="text-[#2D2D2D] font-medium text-sm mt-1 block">Instagram, Pinterest</span>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Work Showcase mockups */}
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">
              Social Media Creatives
            </h2>
            <p className="font-poppins text-xs md:text-sm text-[#2D2D2D]/70">
              A layout showcase of Instagram posts highlighting soy wax educational carousel content and visual mood boards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">
            {/* Creative 1 */}
            <div className="flex flex-col bg-white p-6 rounded-3xl border border-[#E8DFD0]/60 shadow-md">
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-inner flex-grow">
                <Image
                  src="/work-samples/vineraa/soy-wax-post.jpg"
                  alt="Soy Wax post"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="mt-6">
                <h4 className="font-playfair text-lg font-bold text-[#1A1A1A] mb-1">
                  Educational Post Creative
                </h4>
                <p className="font-poppins text-xs text-[#2D2D2D]/70">
                  Explaining soy wax benefits with beautiful typography overlays to drive community shares.
                </p>
              </div>
            </div>

            {/* Creative 2 */}
            <div className="flex flex-col bg-white p-6 rounded-3xl border border-[#E8DFD0]/60 shadow-md">
              <div className="relative aspect-square rounded-2xl overflow-hidden shadow-inner flex-grow">
                <Image
                  src="/work-samples/vineraa/brand-intro.jpg"
                  alt="Brand Intro post"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="mt-6">
                <h4 className="font-playfair text-lg font-bold text-[#1A1A1A] mb-1">
                  Product Mood Creative
                </h4>
                <p className="font-poppins text-xs text-[#2D2D2D]/70">
                  Visual lifestyle staging emphasizing soy wax sustainability and premium brand messaging.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campaign Details & Strategy */}
      <section className="py-20 bg-[#2D2D2D] text-[#FDFBF7] px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="font-poppins text-[10px] font-bold uppercase tracking-widest text-[#C4A265]">
                Campaign Pillars
              </span>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-white">
                Brand Strategy &amp; Growth
              </h2>
              <p className="font-poppins text-sm leading-relaxed text-[#FDFBF7]/80">
                To stand out in the crowded aromatherapy market, we centered Vineraa&rsquo;s strategy around three core narrative pillars: Product Craftsmanship, Sustainable Sourcing, and Sensory Well-being.
              </p>
              <div className="space-y-3 font-poppins text-xs md:text-sm">
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-[#C4A265] flex-shrink-0" />
                  <span>Interactive storytelling stories driving 40% conversation replies.</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-[#C4A265] flex-shrink-0" />
                  <span>Carousel education content yielding organic save counts.</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-[#C4A265] flex-shrink-0" />
                  <span>Curated warm aesthetics driving luxury conversions.</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-3">
                <Flame size={24} className="text-[#C4A265]" />
                <h4 className="font-playfair text-lg font-bold">100% Soy Wax</h4>
                <p className="font-poppins text-xs text-[#FDFBF7]/70">Pure natural soy wax highlighting hand-poured quality.</p>
              </div>

              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-3">
                <Award size={24} className="text-[#C4A265]" />
                <h4 className="font-playfair text-lg font-bold">Premium Feel</h4>
                <p className="font-poppins text-xs text-[#FDFBF7]/70">Minimalist gold branding elevating brand perception.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Back button bottom */}
      <section className="py-16 text-center">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 rounded-full border border-[#C4A265] px-8 py-3.5 font-poppins text-xs font-semibold uppercase tracking-wider text-[#C4A265] hover:bg-[#C4A265]/10 transition-colors"
        >
          <ArrowLeft size={14} />
          Back to Main Portfolio
        </Link>
      </section>

    </main>
  );
}