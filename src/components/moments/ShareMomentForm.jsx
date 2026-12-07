import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CheckCircle2, Sparkles, Star } from 'lucide-react';
import { MENU_ITEMS } from '../../data/menuItems';
import { VISIT_TYPES } from '../../data/memories';

const MAX_MEMORY_LENGTH = 140;

const ShareMomentForm = ({ onAddMemory, compact = false, onSuccessAction }) => {
  const reducedMotion = Boolean(useReducedMotion());
  const [guestName, setGuestName] = useState('');
  const [dish, setDish] = useState(MENU_ITEMS[0].title);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [visitType, setVisitType] = useState(VISIT_TYPES[0]);
  const [memory, setMemory] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    const trimmedName = guestName.trim();

    if (!trimmedName) {
      nextErrors.guestName = 'Please enter your first name.';
    } else if (!/^[A-Za-z\u00C0-\u024F'-]{2,24}$/.test(trimmedName)) {
      nextErrors.guestName = 'First name only (2–24 letters, no spaces).';
    }

    if (!dish) {
      nextErrors.dish = 'Please select a dish or cocktail.';
    }

    if (rating < 1 || rating > 5) {
      nextErrors.rating = 'Please choose a star rating.';
    }

    const trimmedMemory = memory.trim();
    if (!trimmedMemory) {
      nextErrors.memory = 'Share a short memory before posting.';
    } else if (trimmedMemory.length > MAX_MEMORY_LENGTH) {
      nextErrors.memory = `Keep your memory within ${MAX_MEMORY_LENGTH} characters.`;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onAddMemory({
      guestName: guestName.trim(),
      dish,
      rating,
      visitType,
      memory: memory.trim(),
    });

    setGuestName('');
    setDish(MENU_ITEMS[0].title);
    setRating(5);
    setVisitType(VISIT_TYPES[0]);
    setMemory('');
    setErrors({});
    setSubmitted(true);
  };

  const activeStars = hoverRating || rating;

  return (
    <div className={compact ? 'w-full' : 'max-w-3xl mx-auto safe-px sm:px-6 lg:px-8 mt-12 sm:mt-14'}>
      <div className="glass-panel p-5 sm:p-8 rounded-2xl border border-white/10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <div>
            <h4 className="text-2xl font-serif text-white flex items-center gap-2">
              <Sparkles size={20} className="text-amber-400 flex-shrink-0" aria-hidden="true" />
              <span>Share your moment</span>
            </h4>
            <p className="text-base text-gray-300 mt-1">
              Add a note about your favourite pour, dish, or evening at Mwaki.
            </p>
          </div>
          {submitted && (
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              role="status"
              className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 border border-[#D4AF37]/50 px-3.5 py-2 text-xs text-amber-200 self-start sm:self-auto"
            >
              <CheckCircle2 size={15} className="text-[#D4AF37] flex-shrink-0" aria-hidden="true" />
              <span>Thank you, your moment is on the wall</span>
            </motion.div>
          )}
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* First Name */}
            <div className="space-y-1.5">
              <label htmlFor="moment-name" className="block text-sm text-gray-200 font-medium">
                First name
              </label>
              <input
                id="moment-name"
                type="text"
                autoComplete="given-name"
                value={guestName}
                onChange={(e) => {
                  setGuestName(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="e.g. Aarav"
                maxLength={24}
                aria-invalid={Boolean(errors.guestName)}
                className="w-full min-h-[48px] text-base bg-charcoal-light/70 border border-white/15 rounded-lg px-4 py-2.5 text-white placeholder:text-gray-400 focus:outline-none focus:border-amber-500 transition-colors"
              />
              {errors.guestName && (
                <p role="alert" className="text-xs text-amber-300">
                  {errors.guestName}
                </p>
              )}
            </div>

            {/* Dish Select */}
            <div className="space-y-1.5">
              <label htmlFor="moment-dish" className="block text-sm text-gray-200 font-medium">
                Dish or cocktail
              </label>
              <select
                id="moment-dish"
                value={dish}
                onChange={(e) => setDish(e.target.value)}
                className="w-full min-h-[48px] text-base bg-charcoal-light/70 border border-white/15 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-amber-500 transition-colors"
              >
                {MENU_ITEMS.map((item) => (
                  <option key={item.title} value={item.title} className="bg-[#1e1e1e] text-white">
                    {item.title}
                  </option>
                ))}
              </select>
              {errors.dish && (
                <p role="alert" className="text-xs text-amber-300">
                  {errors.dish}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-start">
            {/* Clickable Star Rating (>= 44x44px buttons) */}
            <div className="space-y-1.5">
              <span id="moment-rating-label" className="block text-sm text-gray-200 font-medium">
                Rating
              </span>
              <div
                role="radiogroup"
                aria-labelledby="moment-rating-label"
                className="flex flex-wrap items-center gap-1.5 pt-1"
                onMouseLeave={() => setHoverRating(0)}
              >
                {[1, 2, 3, 4, 5].map((starValue) => (
                  <motion.button
                    key={starValue}
                    type="button"
                    role="radio"
                    aria-checked={rating === starValue}
                    aria-label={`${starValue} ${starValue === 1 ? 'star' : 'stars'}`}
                    whileHover={reducedMotion ? undefined : { scale: 1.15, rotate: -4 }}
                    whileTap={reducedMotion ? undefined : { scale: 0.92 }}
                    onMouseEnter={() => setHoverRating(starValue)}
                    onClick={() => setRating(starValue)}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border border-white/10 bg-white/5 hover:border-amber-500/40 cursor-pointer"
                  >
                    <Star
                      size={22}
                      className={
                        starValue <= activeStars
                          ? 'fill-amber-400 text-amber-400 transition-colors'
                          : 'text-gray-500 transition-colors'
                      }
                    />
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Visit Type Chips (>= 44px height) */}
            <div className="space-y-1.5">
              <span id="moment-visit-label" className="block text-sm text-gray-200 font-medium">
                Visit type
              </span>
              <div role="group" aria-labelledby="moment-visit-label" className="flex flex-wrap gap-2">
                {VISIT_TYPES.map((type) => {
                  const selected = visitType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setVisitType(type)}
                      className={`min-h-[44px] px-4 py-2 rounded-full text-sm font-medium transition-all cursor-pointer ${
                        selected
                          ? 'bg-amber-600 text-white border border-amber-400 shadow-sm shadow-amber-900/50'
                          : 'bg-white/5 text-gray-200 border border-white/15 hover:border-amber-500/40 hover:text-white'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Memory Textarea (16px text-base prevents iOS zoom) */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="moment-memory" className="block text-sm text-gray-200 font-medium">
                Your memory
              </label>
              <span
                className={`text-xs ${
                  memory.length >= MAX_MEMORY_LENGTH - 15 ? 'text-amber-300' : 'text-gray-300'
                }`}
              >
                {memory.length} / {MAX_MEMORY_LENGTH}
              </span>
            </div>
            <textarea
              id="moment-memory"
              rows={3}
              maxLength={MAX_MEMORY_LENGTH}
              value={memory}
              onChange={(e) => {
                setMemory(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="What stood out from your evening at Mwaki?"
              aria-invalid={Boolean(errors.memory)}
              className="w-full text-base bg-charcoal-light/70 border border-white/15 rounded-lg px-4 py-3 text-white placeholder:text-gray-400 focus:outline-none focus:border-amber-500 transition-colors resize-none"
            />
            {errors.memory && (
              <p role="alert" className="text-xs text-amber-300">
                {errors.memory}
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
            {submitted && onSuccessAction ? (
              <button
                type="button"
                onClick={onSuccessAction}
                className="w-full sm:w-auto min-h-[48px] px-6 py-3 bg-white/10 hover:bg-white/15 text-amber-300 rounded-lg text-sm font-medium tracking-wider uppercase border border-amber-500/30 transition-colors cursor-pointer"
              >
                View Wall on Home Page
              </button>
            ) : (
              <span />
            )}

            <button
              type="submit"
              className="w-full sm:w-auto min-h-[48px] px-7 py-3 bg-amber-600 hover:bg-amber-500 text-white rounded-lg text-sm font-medium tracking-wider uppercase transition-colors shadow-lg shadow-amber-900/40 cursor-pointer"
            >
              Post Moment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ShareMomentForm;
