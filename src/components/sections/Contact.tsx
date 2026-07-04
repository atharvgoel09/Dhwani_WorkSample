'use client';

import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, Phone, Linkedin, MessageSquare, Download, Calendar, Send } from 'lucide-react';
import { CONTACT_INFO } from '@/lib/constants';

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
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: '-80px' });

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isSent, setIsSent] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subjectLine = formState.subject || 'Portfolio Inquiry';
    const bodyContent = `Hello Dhwani,\n\nMy name is ${formState.name} (${formState.email}).\n\n${formState.message}\n\nBest regards,\n${formState.name}`;
    
    // Direct Gmail Web App compose composer link opens Gmail directly and bypasses Outlook
    const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_INFO.email}&su=${encodeURIComponent(
      subjectLine
    )}&body=${encodeURIComponent(bodyContent)}`;
    
    window.open(gmailComposeUrl, '_blank', 'noopener,noreferrer');
    
    setIsSent(true);
    setFormState({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
    
    setTimeout(() => {
      setIsSent(false);
    }, 6000);
  };

  return (
    <section
      id="contact"
      className="relative py-24 md:py-32 px-6 overflow-hidden bg-[#2D2D2D] text-[#FDFBF7]"
    >
      <div className="max-w-7xl mx-auto">
        <div
          ref={containerRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          {/* Column 1 - Text & Info (takes 5/12 columns) */}
          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="lg:col-span-5 space-y-8"
          >
            <motion.div variants={itemVariants} className="space-y-4">
              <p className="font-poppins text-sm uppercase tracking-[0.25em] text-[#C4A265] font-semibold">
                Get In Touch
              </p>
              <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Let&rsquo;s Build Something Beautiful Together.
              </h2>
              <p className="font-cormorant italic text-xl md:text-2xl text-[#C4A265] mt-4">
                Ready to elevate your brand? Let&rsquo;s talk.
              </p>
            </motion.div>

            {/* Info Links */}
            <motion.div variants={itemVariants} className="space-y-4 pt-4">
              {/* Email */}
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_INFO.email}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 text-[#FDFBF7]/70 hover:text-[#C4A265] transition-colors duration-300 font-poppins text-sm"
              >
                <span className="p-3 bg-white/5 rounded-full border border-white/10 group-hover:border-[#C4A265]/40 transition-colors duration-300">
                  <Mail size={18} />
                </span>
                {CONTACT_INFO.email}
              </a>

              {/* Phone */}
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className="group flex items-center gap-4 text-[#FDFBF7]/70 hover:text-[#C4A265] transition-colors duration-300 font-poppins text-sm"
              >
                <span className="p-3 bg-white/5 rounded-full border border-white/10 group-hover:border-[#C4A265]/40 transition-colors duration-300">
                  <Phone size={18} />
                </span>
                {CONTACT_INFO.phone}
              </a>

              {/* LinkedIn */}
              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 text-[#FDFBF7]/70 hover:text-[#C4A265] transition-colors duration-300 font-poppins text-sm"
              >
                <span className="p-3 bg-white/5 rounded-full border border-white/10 group-hover:border-[#C4A265]/40 transition-colors duration-300">
                  <Linkedin size={18} />
                </span>
                LinkedIn Profile
              </a>

              {/* WhatsApp */}
              <a
                href={CONTACT_INFO.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 text-[#FDFBF7]/70 hover:text-[#C4A265] transition-colors duration-300 font-poppins text-sm"
              >
                <span className="p-3 bg-white/5 rounded-full border border-white/10 group-hover:border-[#C4A265]/40 transition-colors duration-300">
                  <MessageSquare size={18} />
                </span>
                Chat on WhatsApp
              </a>
            </motion.div>

            {/* Quick Action Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-6">
              <a
                href="/dhwani-resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full border border-[#C4A265] hover:bg-[#C4A265]/10 px-6 py-3 font-poppins text-xs font-semibold uppercase tracking-wider text-[#C4A265] transition-colors cursor-pointer"
              >
                <Download size={14} />
                Download Resume
              </a>

              <a
                href={`https://wa.me/919818680988?text=${encodeURIComponent(
                  "Hi Dhwani, I would love to book a discovery call with you to discuss branding/social media marketing opportunities!"
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#C4A265] hover:bg-[#C4A265]/90 px-6 py-3 font-poppins text-xs font-semibold uppercase tracking-wider text-white shadow-md transition-colors cursor-pointer"
              >
                <Calendar size={14} />
                Book Discovery Call
              </a>
            </motion.div>
          </motion.div>

          {/* Column 2 - Form (takes 7/12 columns) */}
          <motion.div
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={sectionFade}
            className="lg:col-span-7 bg-white/5 backdrop-blur-md p-8 md:p-10 rounded-2xl border border-white/10 shadow-xl"
          >
            {isSent && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6 p-4 bg-[#C4A265]/10 border border-[#C4A265]/30 text-[#C4A265] text-xs font-semibold rounded-xl text-center font-poppins uppercase tracking-wider"
              >
                Message Drafted! Opening Gmail Compose Compose tab...
              </motion.div>
            )}
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="font-poppins text-[10px] uppercase tracking-widest text-[#FDFBF7]/60 font-semibold">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formState.name}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 font-poppins text-sm focus:outline-none focus:border-[#C4A265] transition-colors duration-200"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-poppins text-[10px] uppercase tracking-widest text-[#FDFBF7]/60 font-semibold">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 font-poppins text-sm focus:outline-none focus:border-[#C4A265] transition-colors duration-200"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="font-poppins text-[10px] uppercase tracking-widest text-[#FDFBF7]/60 font-semibold">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formState.subject}
                  onChange={handleInputChange}
                  className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 font-poppins text-sm focus:outline-none focus:border-[#C4A265] transition-colors duration-200"
                  placeholder="How can I help you?"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-poppins text-[10px] uppercase tracking-widest text-[#FDFBF7]/60 font-semibold">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={handleInputChange}
                  className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 font-poppins text-sm focus:outline-none focus:border-[#C4A265] transition-colors duration-200 resize-none"
                  placeholder="Tell me about your project, goals, or schedule..."
                />
              </div>

              {/* Submit */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full flex items-center justify-center gap-2 rounded-xl px-6 py-4 font-poppins text-xs font-semibold uppercase tracking-wider text-white shadow-lg cursor-pointer"
                style={{
                  background: 'linear-gradient(135deg, #C4A265 0%, #8B7355 100%)',
                }}
              >
                <Send size={14} />
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}