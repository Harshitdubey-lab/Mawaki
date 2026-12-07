import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import { Sparkles, Star, MessageSquareHeart } from 'lucide-react';

const AnimatedNumber = ({ value, decimals = 0, reducedMotion }) => {
  const [display, setDisplay] = useState(reducedMotion ? value : 0);
  const prevValueRef = useRef(reducedMotion ? value : 0);

  useEffect(() => {
    if (reducedMotion) {
      prevValueRef.current = value;
      setDisplay(value);
      return;
    }

    const from = prevValueRef.current;
    prevValueRef.current = value;
    const controls = animate(from, value, {
      duration: 0.9,
      ease: 'easeOut',
      onUpdate: (latest) => setDisplay(latest),
    });

    return () => controls.stop();
  }, [value, reducedMotion]);

  return <span>{decimals > 0 ? display.toFixed(decimals) : Math.round(display)}</span>;
};

const SummaryStrip = ({ averageRating, memoryCount, topDish, topDishCount, reducedMotion }) => {
  const stripRef = useRef(null);
  const inView = useInView(stripRef, { once: true, margin: '-40px' });

  return (
    <div ref={stripRef} className="max-w-5xl mx-auto safe-px sm:px-6 lg:px-8 mb-10 sm:mb-12">
      <div className="glass-panel px-5 sm:px-6 py-4 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 items-center text-center sm:text-left border border-amber-500/20">
        {/* Average Rating */}
        <div className="flex items-center justify-center sm:justify-start gap-3">
          <div className="w-11 h-11 rounded-full bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 flex-shrink-0">
            <Star size={18} className="fill-amber-400 text-amber-400" aria-hidden="true" />
          </div>
          <div>
            <div className="text-xl font-serif font-semibold text-white">
              {inView ? (
                <AnimatedNumber value={averageRating} decimals={1} reducedMotion={reducedMotion} />
              ) : (
                '0.0'
              )}
              <span className="text-amber-400 text-sm ml-1">/ 5</span>
            </div>
            <div className="text-xs uppercase tracking-widest text-gray-300">Average Rating</div>
          </div>
        </div>

        {/* Memory Count */}
        <div className="flex items-center justify-center gap-3 sm:border-x sm:border-white/10 sm:px-4">
          <div className="w-11 h-11 rounded-full bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 flex-shrink-0">
            <MessageSquareHeart size={18} aria-hidden="true" />
          </div>
          <div>
            <div className="text-xl font-serif font-semibold text-white">
              {inView ? (
                <AnimatedNumber value={memoryCount} decimals={0} reducedMotion={reducedMotion} />
              ) : (
                '0'
              )}
            </div>
            <div className="text-xs uppercase tracking-widest text-gray-300">Guest Moments</div>
          </div>
        </div>

        {/* Most Mentioned Dish */}
        <div className="flex items-center justify-center sm:justify-end gap-3">
          <div className="w-11 h-11 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/35 flex items-center justify-center text-[#D4AF37] flex-shrink-0">
            <Sparkles size={18} aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-serif font-medium text-amber-300 break-words">
              Guests love: <span className="text-white">{topDish}</span>
            </div>
            <div className="text-xs uppercase tracking-widest text-gray-300">
              {inView ? (
                <AnimatedNumber value={topDishCount} decimals={0} reducedMotion={reducedMotion} />
              ) : (
                '0'
              )}{' '}
              mentions
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryStrip;
