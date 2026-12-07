import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight } from 'lucide-react';

const GALLERY_ITEMS = [
  {
    src: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    alt: 'Smoked amber signature cocktail served at Mwaki bar',
    caption: 'Crafted Cocktails',
  },
  {
    src: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    alt: 'Warm ambient dining room interior at Mwaki Experience',
    caption: 'Warm Lounge Interior',
  },
  {
    src: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    alt: 'Illuminated cocktail bar counter and spirits shelf',
    caption: 'The Bar',
  },
  {
    src: 'https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    alt: 'Plated global cuisine dish from the Mwaki kitchen',
    caption: 'Culinary Artistry',
  },
  {
    src: 'https://images.unsplash.com/photo-1574096079513-d8259312b785?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    alt: 'Mixologist pouring a bespoke cocktail at the bar',
    caption: 'Tableside Pour',
  },
  {
    src: 'https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    alt: 'Evening lounge atmosphere and nightlife vibe at Mwaki',
    caption: 'Evening Vibe',
  },
];

const Gallery = () => {
  const reducedMotion = Boolean(useReducedMotion());
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealedIndex, setRevealedIndex] = useState(null);

  const scrollToSlide = (nextIndex) => {
    const clamped = Math.max(0, Math.min(GALLERY_ITEMS.length - 1, nextIndex));
    setActiveIndex(clamped);
    const track = carouselRef.current;
    if (!track) return;
    const slide = track.children[clamped];
    if (slide) {
      slide.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', inline: 'start', block: 'nearest' });
    }
  };

  const handleCarouselKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToSlide(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToSlide(activeIndex - 1);
    }
  };

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-charcoal">
      <div className="max-w-7xl mx-auto safe-px sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <h2 className="text-sm font-sans tracking-[0.3em] uppercase text-amber-500 mb-4">Visuals</h2>
          <h3 className="text-[clamp(2rem,4.5vw,3rem)] font-serif mb-4">Inside Mwaki</h3>
          <p className="text-gray-300 font-light max-w-2xl mx-auto text-base sm:text-lg">
            A glimpse into the extraordinary moments that define our experience. Follow us on Instagram for more.
          </p>
        </div>

        {/* Mobile Swipeable Carousel with Snap Points & Keyboard Arrow Support */}
        <div
          className="md:hidden"
          role="region"
          aria-roledescription="carousel"
          aria-label="Mwaki photo gallery"
          onKeyDown={handleCarouselKeyDown}
        >
          <div
            ref={carouselRef}
            tabIndex={0}
            aria-label="Swipe or use arrow keys to browse gallery photos"
            className="flex overflow-x-auto snap-x snap-mandatory gap-4 no-scrollbar pb-2"
          >
            {GALLERY_ITEMS.map((item, index) => {
              const isRevealed = revealedIndex === index;
              return (
                <div
                  key={item.caption}
                  className="snap-start flex-shrink-0 w-[85vw] max-w-[360px] relative overflow-hidden rounded-xl border border-white/10"
                >
                  <button
                    type="button"
                    onClick={() => setRevealedIndex(isRevealed ? null : index)}
                    className="w-full text-left block relative focus:outline-none cursor-pointer"
                    aria-expanded={isRevealed}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={item.src}
                        alt={item.alt}
                        width={800}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="text-sm font-serif text-white">{item.caption}</span>
                      <span className="text-xs text-amber-300">
                        {index + 1} / {GALLERY_ITEMS.length}
                      </span>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Mobile Carousel Prev / Next Controls (>= 44x44px) */}
          <div className="flex items-center justify-center gap-4 mt-4">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous gallery photo"
              className="min-w-[44px] min-h-[44px] rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex items-center gap-2" aria-hidden="true">
              {GALLERY_ITEMS.map((item, idx) => (
                <span
                  key={item.caption}
                  className={`h-2.5 rounded-full transition-all ${
                    activeIndex === idx ? 'w-6 bg-amber-500' : 'w-2.5 bg-white/30'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex === GALLERY_ITEMS.length - 1}
              aria-label="Next gallery photo"
              className="min-w-[44px] min-h-[44px] rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white disabled:opacity-40 cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Tablet & Desktop Responsive Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {GALLERY_ITEMS.map((item, index) => {
            const isRevealed = revealedIndex === index;
            return (
              <motion.div
                key={item.caption}
                initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.3) }}
                className="relative group overflow-hidden rounded-xl border border-white/10"
              >
                <button
                  type="button"
                  onClick={() => setRevealedIndex(isRevealed ? null : index)}
                  className="w-full block text-left relative cursor-pointer"
                  aria-expanded={isRevealed}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.alt}
                      width={800}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-center hover-zoom-target"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:via-black/10 transition-colors duration-500" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="text-base font-serif text-white">{item.caption}</span>
                    <span
                      className={`w-11 h-11 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center border border-white/25 transition-opacity duration-300 ${
                        isRevealed
                          ? 'opacity-100'
                          : 'opacity-85 group-hover:opacity-100 group-focus-within:opacity-100'
                      }`}
                    >
                      <Camera size={18} className="text-amber-400" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-10 sm:mt-12">
          <a
            href="https://www.instagram.com/mwaki.experience/"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2 px-4 text-white hover:text-amber-400 transition-colors uppercase tracking-widest text-sm font-medium"
          >
            <Camera size={18} className="text-amber-400" aria-hidden="true" />
            <span>Follow @mwaki.experience</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
