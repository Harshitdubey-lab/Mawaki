import { motion } from 'framer-motion';
import { MapPin, MessageCircle } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center overflow-hidden bg-charcoal">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover opacity-60 mix-blend-screen"
        >
          <source src="/mwaki_bg.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-charcoal/80"></div>
      </div>



      {/* Foreground Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pointer-events-none">
        <div className="max-w-3xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold font-serif leading-tight mb-4 drop-shadow-2xl"
          >
            Mwaki <br />
            <span className="text-gradient">Experience</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-200 font-light mb-8 max-w-xl drop-shadow-lg"
          >
            An experience beyond dining. Crafted Cocktails, Global Cuisine, Extraordinary Days & Nights.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-wrap gap-4 pointer-events-auto"
          >
            <a 
              href="#reservation" 
              className="px-8 py-4 bg-amber-600 hover:bg-amber-500 text-white rounded-lg font-medium tracking-wider transition-colors shadow-lg shadow-amber-900/50"
            >
              Reserve Table
            </a>
            
            <a 
              href="https://wa.me/919893293793" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 bg-black/40 hover:bg-black/60 backdrop-blur-md text-white border border-white/20 rounded-lg font-medium flex items-center gap-2 transition-colors"
            >
              <MessageCircle size={20} />
              WhatsApp
            </a>
            
            <a 
              href="https://www.google.com/maps/search/Mwaki+Experience+Bhopal" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 bg-transparent hover:bg-white/10 text-gray-200 hover:text-white border border-gray-500 hover:border-gray-300 rounded-lg font-medium flex items-center gap-2 transition-colors backdrop-blur-sm"
            >
              <MapPin size={20} />
              Get Directions
            </a>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-20"
      >
        <span className="text-gray-300 text-xs tracking-widest uppercase mb-2 drop-shadow-md">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-amber-500 to-transparent"></div>
      </motion.div>
    </section>
  );
};

export default Hero;
