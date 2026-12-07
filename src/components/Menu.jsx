import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuItems';

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const reducedMotion = Boolean(useReducedMotion());

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="menu" className="py-16 sm:py-24 bg-charcoal-light">
      <div className="max-w-7xl mx-auto safe-px sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-sm font-sans tracking-[0.3em] uppercase text-amber-500 mb-4">Signature</h2>
          <h3 className="text-[clamp(2rem,4.5vw,3rem)] font-serif">Curated Masterpieces</h3>
        </div>

        {/* Horizontally scrollable category tabs on small screens */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex flex-nowrap sm:flex-wrap sm:justify-center gap-2.5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2 mb-10 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {MENU_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`snap-start flex-shrink-0 min-h-[44px] px-5 py-2.5 rounded-full text-sm font-medium tracking-wider transition-colors cursor-pointer ${
                  active
                    ? 'bg-amber-600 text-white border border-amber-400 shadow-lg shadow-amber-900/40'
                    : 'bg-white/5 text-gray-300 border border-white/10 hover:text-white hover:border-amber-500/40'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredItems.map((item, index) => (
            <motion.article
              key={item.title}
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.3) }}
              tabIndex={0}
              className="glass-panel p-5 sm:p-6 group hover:bg-white/10 focus-within:bg-white/10 transition-colors duration-300 relative overflow-hidden flex flex-col"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl group-hover:bg-amber-500/20 transition-all duration-500 transform translate-x-1/2 -translate-y-1/2 pointer-events-none" />

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl mb-5 border border-white/10">
                <img
                  src={item.image}
                  alt={item.title}
                  width={800}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover hover-zoom-target"
                />
              </div>

              <div className="flex justify-between items-start gap-3 mb-3 relative z-10">
                <h4 className="text-xl font-serif font-medium text-white group-hover:text-amber-400 transition-colors break-words">
                  {item.title}
                </h4>
                <span className="text-amber-400 font-medium flex-shrink-0">{item.price}</span>
              </div>
              <p className="text-gray-300 text-base leading-relaxed relative z-10">{item.desc}</p>
            </motion.article>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#reservation"
            className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center border border-amber-500/60 text-amber-400 hover:bg-amber-600/15 px-8 py-3 rounded-lg text-sm tracking-wider uppercase transition-colors"
          >
            View Full Menu &amp; Reserve
          </a>
        </div>
      </div>
    </section>
  );
};

export default Menu;
