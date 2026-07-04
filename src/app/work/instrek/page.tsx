'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Cpu, Sparkles } from 'lucide-react';

export default function InstrekCaseStudy() {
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
            src="/work-samples/instrek/tech-future.jpg"
            alt="Instrek Banner"
            fill
            className="object-cover opacity-50 scale-105 select-none"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/70 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="font-poppins text-xs font-bold uppercase tracking-widest text-[#C4A265] bg-[#C4A265]/10 px-4 py-1.5 rounded-full border border-[#C4A265]/20">
              Corporate Branding &amp; LinkedIn Campaign
            </span>
            <h1 className="font-playfair text-5xl md:text-7xl font-bold text-white mt-6 mb-4 tracking-tight">
              INSTREK
            </h1>
            <p className="font-cormorant italic text-2xl md:text-3xl text-[#C4A265] drop-shadow-sm">
              Technology Education Platform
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
              Project Overview
            </h2>
            <p className="font-poppins text-sm md:text-base leading-relaxed text-[#2D2D2D]/80">
              Instrek is a forward-thinking technology education platform empowering the next generation of software developers and tech innovators. The brand needed bold, futuristic social media creatives that would stand out on professional networks like LinkedIn and build brand authority.
            </p>
            <p className="font-poppins text-sm md:text-base leading-relaxed text-[#2D2D2D]/80">
              We developed a visual narrative centered around &quot;Tech of the Future&quot;. Using a sleek dark theme, neon graphic accents, and high-impact educational copywriting, we designed social creatives that successfully drove engagement and student sign-ups.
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
                <span className="text-[#2D2D2D] font-medium text-sm mt-1 block">Creative Direction &amp; Lead Designer</span>
              </div>
              <div>
                <span className="text-[#8B7355] font-semibold uppercase tracking-wider block">Duration</span>
                <span className="text-[#2D2D2D] font-medium text-sm mt-1 block">3 Weeks</span>
              </div>
              <div>
                <span className="text-[#8B7355] font-semibold uppercase tracking-wider block">Channels</span>
                <span className="text-[#2D2D2D] font-medium text-sm mt-1 block">LinkedIn, Instagram</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Creatives Showcase */}
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">
              Social Media Showcase
            </h2>
            <p className="font-poppins text-xs md:text-sm text-[#2D2D2D]/70">
              The hero creative design highlighting technology education, artificial intelligence, and corporate tech trends.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-white p-6 rounded-3xl border border-[#E8DFD0]/60 shadow-lg">
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden shadow-inner">
              <Image
                src="/work-samples/instrek/tech-future.jpg"
                alt="Instrek Tech Creative"
                fill
                className="object-cover"
              />
            </div>
            <div className="mt-6 text-center md:text-left">
              <h4 className="font-playfair text-xl font-bold text-[#1A1A1A] mb-2">
                Tech of the Future Campaign Creative
              </h4>
              <p className="font-poppins text-sm text-[#2D2D2D]/70">
                A visually impactful layout that successfully drove a 300% increase in LinkedIn engagement by combining complex technical graphs with high-contrast luxury styling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Campaign Strategy */}
      <section className="py-20 bg-[#2D2D2D] text-[#FDFBF7] px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="font-poppins text-[10px] font-bold uppercase tracking-widest text-[#C4A265]">
                Corporate Growth
              </span>
              <h2 className="font-playfair text-3xl md:text-4xl font-bold text-white">
                Campaign Outcomes
              </h2>
              <p className="font-poppins text-sm leading-relaxed text-[#FDFBF7]/80">
                By restructuring Instrek&rsquo;s content pillars to focus on tech-forward educational listicles and student success narratives, we established the platform as a trusted authority on corporate technical learning.
              </p>
              <div className="space-y-3 font-poppins text-xs md:text-sm">
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-[#C4A265]" />
                  <span>300% growth in organic LinkedIn profile views over 90 days.</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-[#C4A265]" />
                  <span>Interactive coding challenges driving high click-through rates.</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-[#C4A265]" />
                  <span>Establishing authority positioning for technical webinars.</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-3">
                <Cpu size={24} className="text-[#C4A265]" />
                <h4 className="font-playfair text-lg font-bold">Tech-Forward</h4>
                <p className="font-poppins text-xs text-[#FDFBF7]/70">Clean grid lines and tech graphics establishing credibility.</p>
              </div>

              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl space-y-3">
                <Sparkles size={24} className="text-[#C4A265]" />
                <h4 className="font-playfair text-lg font-bold">High Authority</h4>
                <p className="font-poppins text-xs text-[#FDFBF7]/70">Professional corporate copywriting driving student leads.</p>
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