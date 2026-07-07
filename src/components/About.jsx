import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-charcoal relative">
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal-light/50 to-charcoal z-0 pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-sm font-sans tracking-[0.3em] uppercase text-amber-500 mb-6">The Experience</h2>
          
          <h3 className="text-4xl md:text-5xl font-serif leading-relaxed mb-8">
            Where crafted cocktails meet <br className="hidden md:block" />
            <span className="text-gradient font-style-italic">global culinary artistry</span>
          </h3>
          
          <p className="text-lg text-gray-400 font-light leading-loose">
            Step into a world of refined elegance and pulsating energy. At Mwaki, we curate extraordinary days and unforgettable nights. Our masterful mixologists and visionary chefs have designed a menu that transcends borders, bringing you an unparalleled dining and nightlife experience in the heart of Bhopal.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
