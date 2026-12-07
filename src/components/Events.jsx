import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';

const EVENTS = [
  {
    day: 'Friday',
    title: 'Neon Nights',
    desc: 'Immerse yourself in pulsating beats with our resident DJ. Curated techno and deep house.',
    time: '9:00 PM - Close',
  },
  {
    day: 'Saturday',
    title: 'Mwaki Exclusive',
    desc: 'Premium nightlife experience. Dress to impress. Global chart-toppers and signature bottles.',
    time: '10:00 PM - Close',
  },
  {
    day: 'Sunday',
    title: 'Sundowner Sessions',
    desc: 'A relaxed evening with live acoustic music, perfect for winding down the weekend.',
    time: '5:00 PM - 9:00 PM',
  },
];

const Events = () => {
  const reducedMotion = Boolean(useReducedMotion());
  const carouselRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToSlide = (nextIndex) => {
    const clamped = Math.max(0, Math.min(EVENTS.length - 1, nextIndex));
    setActiveIndex(clamped);
    const track = carouselRef.current;
    if (!track) return;
    const slide = track.children[clamped];
    if (slide) {
      slide.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', inline: 'start', block: 'nearest' });
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToSlide(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToSlide(activeIndex - 1);
    }
  };

  return (
    <section id="events" className="py-16 sm:py-24 bg-charcoal-light relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto safe-px sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-sm font-sans tracking-[0.3em] uppercase text-amber-500 mb-4">The Nights</h2>
          <h3 className="text-[clamp(2rem,4.5vw,3rem)] font-serif">Extraordinary Evenings</h3>
        </div>

        {/* Mobile Swipeable Carousel with Snap Points & Keyboard Arrow Support */}
        <div
          className="md:hidden"
          role="region"
          aria-roledescription="carousel"
          aria-label="Weekly lounge events"
          onKeyDown={handleKeyDown}
        >
          <div
            ref={carouselRef}
            tabIndex={0}
            aria-label="Swipe or use arrow keys to browse weekly events"
            className="flex overflow-x-auto snap-x snap-mandatory gap-4 no-scrollbar pb-2"
          >
            {EVENTS.map((event) => (
              <article
                key={event.title}
                className="snap-start flex-shrink-0 w-[85vw] max-w-[350px] bg-charcoal border border-white/10 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-amber-400 text-sm font-medium tracking-wider uppercase mb-2 block">
                    {event.day}
                  </span>
                  <h4 className="text-2xl font-serif text-white mb-3">{event.title}</h4>
                  <p className="text-gray-300 text-base font-light mb-6 leading-relaxed">{event.desc}</p>
                </div>
                <div className="flex items-center text-sm text-gray-300">
                  <Clock size={16} className="mr-2 text-amber-400 flex-shrink-0" aria-hidden="true" />
                  <span>{event.time}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4 mt-4">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous event"
              className="min-w-[44px] min-h-[44px] rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex items-center gap-2" aria-hidden="true">
              {EVENTS.map((event, idx) => (
                <span
                  key={event.title}
                  className={`h-2.5 rounded-full transition-all ${
                    activeIndex === idx ? 'w-6 bg-amber-500' : 'w-2.5 bg-white/30'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex === EVENTS.length - 1}
              aria-label="Next event"
              className="min-w-[44px] min-h-[44px] rounded-full bg-white/5 border border-white/15 flex items-center justify-center text-white disabled:opacity-40 cursor-pointer"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Tablet (2-col) & Desktop (3-col) Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {EVENTS.map((event, index) => (
            <motion.article
              key={event.title}
              initial={reducedMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-charcoal border border-white/10 rounded-xl p-7 lg:p-8 hover:border-amber-500/40 transition-colors duration-300 flex flex-col justify-between"
            >
              <div>
                <span className="text-amber-400 text-sm font-medium tracking-wider uppercase mb-2 block">
                  {event.day}
                </span>
                <h4 className="text-2xl font-serif text-white mb-4">{event.title}</h4>
                <p className="text-gray-300 text-base font-light mb-6 leading-relaxed">{event.desc}</p>
              </div>
              <div className="flex items-center text-sm text-gray-300">
                <Clock size={16} className="mr-2 text-amber-400 flex-shrink-0" aria-hidden="true" />
                <span>{event.time}</span>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="text-center mt-10 sm:mt-12">
          <a
            href="#reservation"
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 py-3 bg-white/5 hover:bg-white/10 text-white rounded-lg font-medium tracking-wider transition-colors border border-white/15"
          >
            Plan Your Evening
          </a>
        </div>
      </div>
    </section>
  );
};

export default Events;
