/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from 'react';
import { motion } from 'motion/react';

export default function App() {
  const contentSectionRef = useRef<HTMLDivElement>(null);

  const scrollToContent = () => {
    if (contentSectionRef.current) {
      contentSectionRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const images = [
    '/assets/aistudio/Untitled3931_20261225211458_d551aa2c.png',
    '/assets/aistudio/Untitled3931_20261225211501_a1636dfa.png',
    '/assets/aistudio/Untitled3931_20261225212247_5a0f6e58.png',
    '/assets/aistudio/Untitled3931_20261225213914_55e07a24.png',
    '/assets/aistudio/Untitled3931_20261225215258_7c6661c4.png',
    '/assets/aistudio/Untitled3931_20261225215959_97eb18b8.png',
  ];

  return (
    <div className="w-screen min-h-screen bg-[#182439] text-white font-sans overflow-x-hidden select-none">
      {/* ================= COVER PAGE ================= */}
      <section className="relative w-screen h-screen bg-[#182439] flex items-center justify-center overflow-hidden">
        <div className="relative h-full max-h-screen aspect-[1734/2855] flex items-center justify-center w-full">
          {/* Base background image */}
          <img
            src="/assets/aistudio/Untitled3874_20261211182814_6dd47294.png"
            alt=""
            className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none"
          />

          {/* First overlay PNG with appearance animation */}
          <motion.img
            src="/assets/aistudio/Untitled3874_20261211182816_72892ff2.png"
            alt=""
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none"
          />

          {/* Second overlay PNG with appearance animation */}
          <motion.img
            src="/assets/aistudio/Untitled3874_20261211182819_fdd36bc5.png"
            alt=""
            initial={{ opacity: 0, scale: 0.96, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none"
          />

          {/* Enter Button (Clean text, NO symbols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="absolute bottom-[16%] left-1/2 -translate-x-1/2 z-20"
          >
            <button
              onClick={scrollToContent}
              className="px-8 py-3 rounded-full bg-black/40 hover:bg-black/70 text-white font-serif tracking-[0.25em] text-sm md:text-base border border-white/30 hover:border-white/80 transition-all duration-300 shadow-2xl backdrop-blur-md cursor-pointer"
            >
              ENTER
            </button>
          </motion.div>
        </div>
      </section>

      {/* ================= CONTENT SECTIONS & VIDEO STACKED DOWNWARDS ================= */}
      <div ref={contentSectionRef} className="w-full flex flex-col bg-[#182439] items-center py-6 gap-6 md:gap-10">
        {images.map((imgSrc, index) => (
          <div key={index} className="w-full max-w-[1000px] flex items-center justify-center px-4">
            <img
              src={imgSrc}
              alt={`Page ${index + 1}`}
              className="w-full h-auto object-contain select-none shadow-2xl rounded-xl"
            />
          </div>
        ))}

        {/* Video Section (Autoplay, looped, muted, no controls, non-interactive) */}
        <div className="w-full max-w-[1000px] flex items-center justify-center px-4 pb-12">
          <video
            src="/assets/aistudio/lv_0_20261225220950_b438c165.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-auto object-contain select-none shadow-2xl rounded-xl pointer-events-none"
          />
        </div>
      </div>
    </div>
  );
}
