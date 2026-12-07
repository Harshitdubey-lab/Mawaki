import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { loadApprovedMemories, saveFeedback } from '../data/memories';
import SummaryStrip from './moments/SummaryStrip';
import MarqueeRow from './moments/MarqueeRow';
import MemoryModal from './moments/MemoryModal';
import ShareMomentForm from './moments/ShareMomentForm';

const MomentsAtMwaki = () => {
  const reducedMotion = Boolean(useReducedMotion());
  const [memories, setMemories] = useState(() => loadApprovedMemories());
  const [activeSelection, setActiveSelection] = useState(null);
  const [highlightedId, setHighlightedId] = useState(null);
  const [newEntryId, setNewEntryId] = useState(null);
  const [row1ResetSignal, setRow1ResetSignal] = useState(0);

  useEffect(() => {
    if (!highlightedId) return undefined;
    const timer = window.setTimeout(() => setHighlightedId(null), 3200);
    return () => window.clearTimeout(timer);
  }, [highlightedId]);

  const stats = useMemo(() => {
    if (!memories.length) {
      return { averageRating: 0, memoryCount: 0, topDish: 'The Smoked Old Fashioned', topDishCount: 0 };
    }

    let ratingSum = 0;
    const dishCounts = {};
    let topDish = memories[0].dish;
    let topDishCount = 0;

    for (const item of memories) {
      ratingSum += item.rating;
      const nextCount = (dishCounts[item.dish] || 0) + 1;
      dishCounts[item.dish] = nextCount;
      if (nextCount > topDishCount) {
        topDishCount = nextCount;
        topDish = item.dish;
      }
    }

    return {
      averageRating: ratingSum / memories.length,
      memoryCount: memories.length,
      topDish,
      topDishCount,
    };
  }, [memories]);

  const { rowOneItems, rowTwoItems } = useMemo(() => {
    const first = [];
    const second = [];
    memories.forEach((item, index) => {
      if (index % 2 === 0) first.push(item);
      else second.push(item);
    });
    return { rowOneItems: first, rowTwoItems: second };
  }, [memories]);

  const handleAddMemory = useCallback((payload) => {
    const entry = saveFeedback(payload);
    setMemories((prev) => [entry, ...prev]);
    setNewEntryId(entry.id);
    setHighlightedId(entry.id);
    setRow1ResetSignal((prev) => prev + 1);
  }, []);

  const handleSelectCard = useCallback((item, layoutId) => {
    setActiveSelection({ item, layoutId });
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveSelection(null);
  }, []);

  return (
    <section id="atmosphere" className="py-16 sm:py-24 bg-charcoal relative overflow-hidden">
      <div className="max-w-7xl mx-auto safe-px sm:px-6 lg:px-8 relative z-10 text-center mb-10 sm:mb-12">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-sm font-sans tracking-[0.3em] uppercase text-amber-500 mb-4">Guest Stories</h2>
          <h3 className="text-[clamp(2rem,4.5vw,3rem)] font-serif mb-4">Moments at Mwaki</h3>
          <p className="text-gray-300 font-light max-w-2xl mx-auto text-base sm:text-lg">
            Signature pours, late-night conversations, and memorable plates from evenings around our lounge.
          </p>
        </motion.div>
      </div>

      {/* Top summary strip */}
      <SummaryStrip
        averageRating={stats.averageRating}
        memoryCount={stats.memoryCount}
        topDish={stats.topDish}
        topDishCount={stats.topDishCount}
        reducedMotion={reducedMotion}
      />

      {/* Centered max-width marquee container for ultrawide displays */}
      <div className="max-w-[1920px] mx-auto">
        <LayoutGroup>
          <div className="relative space-y-4 sm:space-y-5">
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-16 lg:w-24 bg-gradient-to-r from-charcoal to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-16 lg:w-24 bg-gradient-to-l from-charcoal to-transparent z-10"
            />

            <MarqueeRow
              items={rowOneItems}
              direction="left"
              speed={36}
              reducedMotion={reducedMotion}
              highlightedId={highlightedId}
              newEntryId={newEntryId}
              resetSignal={row1ResetSignal}
              onSelectCard={handleSelectCard}
            />

            <MarqueeRow
              items={rowTwoItems}
              direction="right"
              speed={32}
              reducedMotion={reducedMotion}
              highlightedId={highlightedId}
              newEntryId={newEntryId}
              resetSignal={0}
              onSelectCard={handleSelectCard}
            />
          </div>

          <MemoryModal selection={activeSelection} onClose={handleCloseModal} />
        </LayoutGroup>
      </div>

      {/* Share your moment feedback form */}
      <ShareMomentForm onAddMemory={handleAddMemory} />
    </section>
  );
};

export default MomentsAtMwaki;
