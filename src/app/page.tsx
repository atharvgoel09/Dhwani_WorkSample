'use client';

import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import FeaturedWork from '@/components/sections/FeaturedWork';
import Gallery from '@/components/sections/Gallery';
import VideoPortfolio from '@/components/sections/VideoPortfolio';
import CreativeProcess from '@/components/sections/CreativeProcess';
import Skills from '@/components/sections/Skills';
import Tools from '@/components/sections/Tools';
import Results from '@/components/sections/Results';
import Testimonials from '@/components/sections/Testimonials';
import Achievements from '@/components/sections/Achievements';
import Contact from '@/components/sections/Contact';

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* 1. Hero Landing Banner */}
      <Hero />

      {/* 2. About & Storytelling Section */}
      <About />

      {/* 3. Featured Selected Projects Showcase */}
      <FeaturedWork />

      {/* 4. Creative Media Gallery */}
      <Gallery />

      {/* 5. Video & Motion Portfolio reels */}
      <VideoPortfolio />

      {/* 6. Creative execution process timeline */}
      <CreativeProcess />

      {/* 7. Skills & Expertise Grid */}
      <Skills />

      {/* 8. Toolkit floating visualization */}
      <Tools />

      {/* 9. Marketing impact numbers */}
      <Results />

      {/* 10. Testimonials & Client Feedback */}
      <Testimonials />

      {/* 11. Honors & Certification badges */}
      <Achievements />

      {/* 12. Contact Let's Talk Section */}
      <Contact />
    </main>
  );
}