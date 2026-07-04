'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS } from '@/lib/constants';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();



  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      setMobileOpen(false);
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    },
    []
  );

  // Hide Navbar on case study pages to prevent collision with the back button
  if (pathname?.startsWith('/work/')) {
    return null;
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#FDFBF7]/80 backdrop-blur-xl shadow-[0_1px_0_0_rgba(196,162,101,0.15)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* Logo */}
            <Link
              href="/"
              onClick={(e) => {
                if (pathname === '/') {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="relative z-50"
            >
              <span
                className="text-2xl md:text-3xl font-bold tracking-[0.3em] bg-gradient-to-r from-[#C4A265] via-[#D4C5A9] to-[#C4A265] bg-clip-text text-transparent font-playfair"
              >
                DHWANI
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-10">
              {NAV_LINKS.map((link) => {
                const isExternal = pathname !== '/';
                return (
                  <Link
                    key={link.label}
                    href={isExternal ? `/${link.href}` : link.href}
                    onClick={(e) => {
                      if (!isExternal) {
                        handleNavClick(e as any, link.href);
                      }
                    }}
                    className="group relative text-xs tracking-[0.15em] uppercase text-[#2D2D2D]/70 hover:text-[#2D2D2D] transition-colors duration-300 font-poppins font-medium"
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gradient-to-r from-[#C4A265] to-[#D4C5A9] transition-all duration-300 group-hover:w-full" />
                  </Link>
                );
              })}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden relative z-50 p-2 text-[#2D2D2D]"
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {mobileOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={24} className="text-[#FDFBF7]" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={24} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Full-Screen Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            {/* Background */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#1A1A1A]/95 backdrop-blur-2xl"
            />

            {/* Nav Links */}
            <div className="relative z-10 flex flex-col items-center justify-center h-full gap-8">
              {NAV_LINKS.map((link, i) => {
                const isExternal = pathname !== '/';
                return (
                  <Link
                    key={link.label}
                    href={isExternal ? `/${link.href}` : link.href}
                    onClick={(e) => {
                      if (!isExternal) {
                        handleNavClick(e as any, link.href);
                      } else {
                        setMobileOpen(false);
                      }
                    }}
                    className="text-2xl tracking-[0.2em] uppercase text-[#FDFBF7]/80 hover:text-[#C4A265] transition-colors duration-300 font-playfair block"
                  >
                    {link.label}
                  </Link>
                );
              })}

              {/* Decorative line */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                exit={{ scaleX: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C4A265] to-transparent mt-4"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}