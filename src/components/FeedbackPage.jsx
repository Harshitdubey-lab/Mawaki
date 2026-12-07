import React, { useCallback } from 'react';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { saveFeedback } from '../data/memories';
import ShareMomentForm from './moments/ShareMomentForm';

const FeedbackPage = ({ onNavigate }) => {
  const handleAddMemory = useCallback((payload) => {
    saveFeedback(payload);
  }, []);

  return (
    <section
      aria-labelledby="feedback-page-heading"
      className="min-h-[100svh] bg-charcoal pt-[max(5.5rem,calc(env(safe-area-inset-top)+4.5rem))] pb-[max(3rem,env(safe-area-inset-bottom))] relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[min(90vw,500px)] aspect-square rounded-full bg-amber-500/10 blur-3xl"
      />

      <div className="max-w-xl mx-auto safe-px sm:px-6 relative z-10">
        <div className="mb-6">
          <a
            href="/"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('/');
              }
            }}
            className="min-h-[44px] inline-flex items-center gap-2 text-sm text-amber-400 hover:text-amber-300 transition-colors"
          >
            <ArrowLeft size={18} aria-hidden="true" />
            <span>Back to Mwaki Experience</span>
          </a>
        </div>

        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 border border-amber-500/25 px-3.5 py-1.5 text-xs uppercase tracking-[0.25em] text-amber-400 mb-4">
            <Sparkles size={14} aria-hidden="true" />
            <span>Table QR Guestbook</span>
          </div>
          <h1
            id="feedback-page-heading"
            className="text-[clamp(2rem,6vw,3rem)] font-serif leading-tight text-white mb-3"
          >
            Moments at <span className="text-gradient">Mwaki</span>
          </h1>
          <p className="text-base text-gray-300 font-light">
            Tell us about your favourite pour or dish tonight—one quick note from your table in Bhopal.
          </p>
        </div>

        <ShareMomentForm
          compact
          onAddMemory={handleAddMemory}
          onSuccessAction={() => onNavigate?.('/#atmosphere')}
        />
      </div>
    </section>
  );
};

export default FeedbackPage;
