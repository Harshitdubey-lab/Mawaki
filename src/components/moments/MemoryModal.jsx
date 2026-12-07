import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Star, X } from 'lucide-react';
import { getDishByTitle } from '../../data/menuItems';

const MemoryModal = ({ selection, onClose }) => {
  useEffect(() => {
    if (!selection) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selection, onClose]);

  const dishDetails = selection ? getDishByTitle(selection.item.dish) : null;

  return (
    <AnimatePresence>
      {selection && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="memory-modal-title"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            layoutId={selection.layoutId}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel bg-charcoal-light/95 border border-amber-500/35 rounded-2xl max-w-lg w-full max-h-[90svh] overflow-y-auto shadow-2xl shadow-amber-950/50 relative"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close moment details"
              className="absolute top-3 right-3 z-10 min-w-[44px] min-h-[44px] rounded-full bg-black/70 hover:bg-amber-600 text-white flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <div className="aspect-[16/10] w-full overflow-hidden relative">
              <img
                src={selection.item.image}
                alt={`${selection.item.dish} — ${selection.item.guestName}'s moment at Mwaki`}
                width={800}
                height={500}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-light via-charcoal-light/20 to-transparent" />
              <span className="absolute bottom-3 left-5 text-xs uppercase tracking-widest text-[#D4AF37] bg-black/75 border border-[#D4AF37]/40 px-3 py-1 rounded-full">
                {selection.item.visitType}
              </span>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h4 id="memory-modal-title" className="text-2xl font-serif text-white">
                    {selection.item.dish}
                  </h4>
                  {dishDetails && <p className="text-sm text-gray-300 mt-1">{dishDetails.desc}</p>}
                </div>
                {dishDetails && (
                  <span className="text-amber-400 font-medium text-base flex-shrink-0">
                    {dishDetails.price}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1" aria-label={`Rated ${selection.item.rating} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={
                      i < selection.item.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-500'
                    }
                  />
                ))}
              </div>

              <blockquote className="font-serif italic text-lg text-gray-100 leading-relaxed border-l-2 border-[#D4AF37]/60 pl-4">
                &ldquo;{selection.item.memory}&rdquo;
              </blockquote>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-sm text-gray-300">
                <span>
                  Shared by <strong className="text-amber-400 font-medium">{selection.item.guestName}</strong>
                </span>
                <span className="text-xs text-gray-300">Mwaki Experience, Bhopal</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MemoryModal;
