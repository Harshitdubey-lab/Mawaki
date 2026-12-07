import React, { useEffect, useRef, useState } from 'react';
import { motion, useAnimationFrame, useMotionValue } from 'framer-motion';
import { Star } from 'lucide-react';

const REPEAT_COUNT = 3;

const MemoryCard = ({
  item,
  layoutId,
  isHighlighted,
  isNew,
  isDuplicate,
  onClick,
}) => {
  const CardWrapper = isNew && !isDuplicate ? motion.button : 'button';
  const springProps =
    isNew && !isDuplicate
      ? {
          initial: { opacity: 0, scale: 0.86, y: -12 },
          animate: { opacity: 1, scale: 1, y: 0 },
          transition: { type: 'spring', stiffness: 280, damping: 22 },
        }
      : {};

  return (
    <motion.div
      layoutId={isDuplicate ? undefined : layoutId}
      className="flex-shrink-0 w-[min(80vw,310px)] sm:w-[325px]"
      aria-hidden={isDuplicate || undefined}
    >
      <CardWrapper
        type="button"
        tabIndex={isDuplicate ? -1 : 0}
        onClick={onClick}
        {...springProps}
        className={`w-full min-h-[180px] text-left glass-panel p-4 rounded-2xl group transition-all duration-500 cursor-pointer relative overflow-hidden ${
          isHighlighted
            ? 'border-[#D4AF37] shadow-[0_0_32px_rgba(212,175,55,0.45)] bg-amber-500/10'
            : 'border-white/10 hover:border-amber-500/40 hover:bg-white/10 focus-visible:border-amber-400'
        }`}
      >
        <div className="flex items-start gap-3.5 mb-3">
          <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border border-white/10 transition-shadow duration-300 group-hover:shadow-[0_0_22px_rgba(245,158,11,0.4)]">
            <img
              src={item.image}
              alt={`${item.dish} — ${item.guestName}'s moment at Mwaki`}
              width={64}
              height={64}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="w-full h-full object-cover hover-zoom-target"
            />
          </div>

          <div className="min-w-0 flex-1">
            <h4 className="text-sm font-serif font-semibold text-white group-hover:text-amber-400 transition-colors break-words">
              {item.dish}
            </h4>
            <div className="flex items-center gap-1 mt-1" aria-label={`Rated ${item.rating} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={13}
                  className={i < item.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-500'}
                />
              ))}
            </div>
            <span className="inline-block mt-1.5 text-[11px] uppercase tracking-wider text-[#D4AF37] bg-[#D4AF37]/10 border border-[#D4AF37]/25 px-2 py-0.5 rounded-full">
              {item.visitType}
            </span>
          </div>
        </div>

        <p className="font-serif italic text-base text-gray-200 leading-relaxed line-clamp-2 min-h-[2.8rem]">
          &ldquo;{item.memory}&rdquo;
        </p>

        <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-xs text-gray-300">
          <span className="font-medium text-amber-300">{item.guestName}</span>
          <span className="text-xs text-gray-300 group-hover:text-amber-300 transition-colors">
            Tap to read
          </span>
        </div>
      </CardWrapper>
    </motion.div>
  );
};

const MarqueeRow = ({
  items,
  direction = 'left',
  speed = 38,
  reducedMotion,
  highlightedId,
  newEntryId,
  resetSignal,
  onSelectCard,
}) => {
  const trackRef = useRef(null);
  const x = useMotionValue(0);
  const [isPaused, setIsPaused] = useState(false);

  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    movedDistance: 0,
    lockedAxis: null,
  });

  useEffect(() => {
    if (resetSignal > 0 && !reducedMotion) {
      x.set(0);
    }
  }, [resetSignal, reducedMotion, x]);

  const wrapOffset = (val, chunkWidth) => {
    if (!chunkWidth) return val;
    let next = val;
    while (next <= -chunkWidth) next += chunkWidth;
    while (next > 0) next -= chunkWidth;
    return next;
  };

  useAnimationFrame((_, delta) => {
    if (reducedMotion || !trackRef.current) return;
    const chunkWidth = trackRef.current.scrollWidth / REPEAT_COUNT;
    if (!chunkWidth) return;

    const dt = Math.min(delta, 50) / 1000;
    const drag = dragRef.current;

    if (drag.active) return;

    let next = x.get();

    if (Math.abs(drag.velocity) > 8) {
      next += drag.velocity * dt;
      drag.velocity *= Math.pow(0.92, dt * 60);
      x.set(wrapOffset(next, chunkWidth));
      return;
    }

    drag.velocity = 0;

    if (!isPaused) {
      const dir = direction === 'left' ? -1 : 1;
      next += dir * speed * dt;
      x.set(wrapOffset(next, chunkWidth));
    }
  });

  const startDrag = (clientX, clientY) => {
    dragRef.current = {
      active: true,
      startX: clientX,
      startY: clientY,
      lastX: clientX,
      lastTime: performance.now(),
      velocity: 0,
      movedDistance: 0,
      lockedAxis: null,
    };
    setIsPaused(true);
  };

  const moveDrag = (clientX, clientY) => {
    const drag = dragRef.current;
    if (!drag.active || !trackRef.current) return;

    const dxTotal = clientX - drag.startX;
    const dyTotal = clientY - drag.startY;

    if (!drag.lockedAxis && (Math.abs(dxTotal) > 6 || Math.abs(dyTotal) > 6)) {
      drag.lockedAxis = Math.abs(dxTotal) >= Math.abs(dyTotal) ? 'x' : 'y';
    }

    if (drag.lockedAxis === 'y') return;

    const now = performance.now();
    const dx = clientX - drag.lastX;
    const elapsed = Math.max(now - drag.lastTime, 8) / 1000;

    drag.movedDistance += Math.abs(dx);
    drag.velocity = dx / elapsed;
    drag.lastX = clientX;
    drag.lastTime = now;

    const chunkWidth = trackRef.current.scrollWidth / REPEAT_COUNT;
    x.set(wrapOffset(x.get() + dx, chunkWidth));
  };

  const endDrag = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsPaused(false);
  };

  const handleCardClick = (item, layoutId) => {
    if (dragRef.current.movedDistance > 8) return;
    onSelectCard(item, layoutId);
  };

  if (reducedMotion) {
    return (
      <div className="overflow-x-auto pb-3 safe-px sm:px-6 lg:px-8 no-scrollbar">
        <div className="flex gap-4 sm:gap-5 snap-x snap-mandatory w-max">
          {items.map((item) => {
            const layoutId = `memory-${direction}-${item.id}-0`;
            return (
              <div key={item.id} className="snap-start">
                <MemoryCard
                  item={item}
                  layoutId={layoutId}
                  isHighlighted={item.id === highlightedId}
                  isNew={item.id === newEntryId}
                  isDuplicate={false}
                  onClick={() => onSelectCard(item, layoutId)}
                />
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative overflow-hidden select-none touch-pan-y py-2"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        endDrag();
        setIsPaused(false);
      }}
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsPaused(false);
        }
      }}
      onTouchStart={(e) => {
        if (e.touches[0]) startDrag(e.touches[0].clientX, e.touches[0].clientY);
      }}
      onTouchMove={(e) => {
        if (e.touches[0]) moveDrag(e.touches[0].clientX, e.touches[0].clientY);
      }}
      onTouchEnd={endDrag}
      onTouchCancel={endDrag}
      onPointerDown={(e) => {
        if (e.pointerType === 'mouse' && e.button === 0) {
          startDrag(e.clientX, e.clientY);
        }
      }}
      onPointerMove={(e) => {
        if (e.pointerType === 'mouse' && dragRef.current.active) {
          moveDrag(e.clientX, e.clientY);
        }
      }}
      onPointerUp={(e) => {
        if (e.pointerType === 'mouse') endDrag();
      }}
    >
      <motion.div ref={trackRef} style={{ x }} className="flex gap-4 sm:gap-5 w-max will-change-transform">
        {[0, 1, 2].map((copyIndex) =>
          items.map((item) => {
            const layoutId = `memory-${direction}-${item.id}-${copyIndex}`;
            return (
              <MemoryCard
                key={`${copyIndex}-${item.id}`}
                item={item}
                layoutId={layoutId}
                isHighlighted={item.id === highlightedId}
                isNew={item.id === newEntryId}
                isDuplicate={copyIndex !== 0}
                onClick={() => handleCardClick(item, layoutId)}
              />
            );
          })
        )}
      </motion.div>
    </div>
  );
};

export default MarqueeRow;
