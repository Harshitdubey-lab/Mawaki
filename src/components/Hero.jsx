import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, MessageCircle } from 'lucide-react';

const HERO_POSTER_URL =
  'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80';

const Hero = () => {
  const reducedMotion = Boolean(useReducedMotion());
  const [preferStaticMedia, setPreferStaticMedia] = useState(false);

  useEffect(() => {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!conn) return undefined;

    const evaluateConnection = () => {
      const isSlow =
        Boolean(conn.saveData) ||
        conn.effectiveType === '2g' ||
        conn.effectiveType === 'slow-2g';
      setPreferStaticMedia(isSlow);
    };

    evaluateConnection();
    conn.addEventListener?.('change', evaluateConnection);
    return () => conn.removeEventListener?.('change', evaluateConnection);
  }, []);

  const showStaticBackdrop = reducedMotion || preferStaticMedia;

  return (
    <section className="relative min-h-[100svh] w-full flex items-center overflow-hidden bg-charcoal pt-24 pb-[max(5rem,env(safe-area-inset-bottom))] [@media(max-height:500px)]:pt-20 [@media(max-height:500px)]:pb-6">
      {/* Video or Static Reduced-Data / Reduced-Motion Background */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        {showStaticBackdrop ? (
          <img
            src={HERO_POSTER_URL}
            alt=""
            decoding="async"
            className="w-full h-full object-cover opacity-55"
          />
        ) : (
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={HERO_POSTER_URL}
            className="w-full h-full object-cover opacity-60 mix-blend-screen"
          >
            <source src="/mwaki_bg.mp4" type="video/mp4" />
          </video>
        )}
        {/* Dark overlay for text readability (>= 4.5:1 contrast) */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/85" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-20 max-w-7xl mx-auto safe-px sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="text-[clamp(2.5rem,8vw,6rem)] [@media(max-height:500px)]:text-[clamp(2rem,6vh,3rem)] font-bold font-serif leading-[1.08] mb-4 [@media(max-height:500px)]:mb-2 drop-shadow-2xl"
          >
            Mwaki <br />
            <span className="text-gradient">Experience</span>
          </motion.h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="text-base sm:text-xl md:text-2xl text-gray-200 font-light mb-8 [@media(max-height:500px)]:mb-4 max-w-xl drop-shadow-lg leading-relaxed"
          >
            An experience beyond dining. Crafted Cocktails, Global Cuisine, Extraordinary Days &amp; Nights.
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 w-full sm:w-auto"
          >
            <a
              href="#reservation"
              className="w-full sm:w-auto min-h-[48px] px-7 py-3 bg-amber-600 hover:bg-amber-500 text-white rounded-lg font-medium tracking-wider transition-colors shadow-lg shadow-amber-900/50 inline-flex items-center justify-center"
            >
              Reserve Table
            </a>

            <a
              href="https://wa.me/919893293793"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[48px] px-7 py-3 bg-black/50 hover:bg-black/70 backdrop-blur-md text-white border border-white/20 rounded-lg font-medium inline-flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle size={20} aria-hidden="true" />
              <span>WhatsApp</span>
            </a>

            <a
              href="https://www.google.com/maps/search/Mwaki+Experience+Bhopal"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[48px] px-7 py-3 bg-black/30 hover:bg-white/10 text-gray-100 hover:text-white border border-gray-400/60 hover:border-gray-200 rounded-lg font-medium inline-flex items-center justify-center gap-2 transition-colors backdrop-blur-sm"
            >
              <MapPin size={20} aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator (hidden on short landscape screens < 500px height) */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        aria-hidden="true"
        className="[@media(max-height:500px)]:hidden absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 flex flex-col items-center z-20 pointer-events-none"
      >
        <span className="text-gray-300 text-xs tracking-widest uppercase mb-2 drop-shadow-md">Scroll</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-amber-500 to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
