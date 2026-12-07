import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const About = () => {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <section id="about" className="py-16 sm:py-24 bg-charcoal relative">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal-light/50 to-charcoal z-0 pointer-events-none" />

      <div className="max-w-4xl mx-auto safe-px sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-sm font-sans tracking-[0.3em] uppercase text-amber-500 mb-5">The Experience</h2>

          <h3 className="text-[clamp(1.875rem,4.5vw,3rem)] font-serif leading-snug mb-6">
            Where crafted cocktails meet <br className="hidden md:block" />
            <span className="text-gradient italic">global culinary artistry</span>
          </h3>

          <p className="text-base sm:text-lg text-gray-300 font-light leading-relaxed sm:leading-loose">
            Step into a world of refined elegance and pulsating energy. At Mwaki, we curate extraordinary days and unforgettable nights. Our masterful mixologists and visionary chefs have designed a menu that transcends borders, bringing you an unparalleled dining and nightlife experience in the heart of Bhopal.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
