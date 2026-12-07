import React, { useState } from 'react';
import { Camera, MapPin, Phone, Clock, Mail, MessageCircle } from 'lucide-react';

const Footer = ({ isFeedbackRoute = false, onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleAnchor = (e, href) => {
    if (isFeedbackRoute && onNavigate) {
      e.preventDefault();
      onNavigate(`/${href}`);
    }
  };

  const handleFeedbackRoute = (e) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate('/feedback');
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#0a0a0a] border-t border-white/10 pt-14 pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="max-w-7xl mx-auto safe-px sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-5">
            <a
              href={isFeedbackRoute ? '/' : '#'}
              onClick={(e) => handleAnchor(e, '')}
              className="font-serif text-3xl font-bold text-gradient tracking-wider inline-flex items-center min-h-[44px]"
            >
              MWAKI
            </a>
            <p className="text-gray-300 text-base leading-relaxed">
              An experience beyond dining. Discover crafted cocktails, global cuisine, and extraordinary days and nights in Bhopal.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.instagram.com/mwaki.experience/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Mwaki on Instagram"
                className="min-w-[44px] min-h-[44px] rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-amber-400 hover:bg-white/10 transition-all"
              >
                <Camera size={20} aria-hidden="true" />
              </a>
              <a
                href="https://wa.me/919893293793"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Mwaki on WhatsApp"
                className="min-w-[44px] min-h-[44px] rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-amber-400 hover:bg-white/10 transition-all"
              >
                <MessageCircle size={20} aria-hidden="true" />
              </a>
              <a
                href="tel:+919893293793"
                aria-label="Call Mwaki Bhopal"
                className="min-w-[44px] min-h-[44px] rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-amber-400 hover:bg-white/10 transition-all"
              >
                <Phone size={20} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-white font-serif text-xl">Contact Us</h4>
            <ul className="space-y-2 text-base text-gray-300">
              <li>
                <a
                  href="tel:+919893293793"
                  className="min-h-[44px] flex items-center gap-3 hover:text-amber-400 transition-colors"
                >
                  <Phone size={18} className="text-amber-400 flex-shrink-0" aria-hidden="true" />
                  <span>+91 98932 93793</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.google.com/maps/search/Mwaki+Experience+Bhopal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] flex items-center gap-3 hover:text-amber-400 transition-colors"
                >
                  <MapPin size={18} className="text-amber-400 flex-shrink-0" aria-hidden="true" />
                  <span>Mwaki Experience, Bhopal, MP</span>
                </a>
              </li>
              <li className="min-h-[44px] flex items-center gap-3">
                <Clock size={18} className="text-amber-400 flex-shrink-0" aria-hidden="true" />
                <span>Open Everyday • 1:00 PM - Closing</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-serif text-xl">Explore</h4>
            <ul className="space-y-1 text-base text-gray-300">
              <li>
                <a
                  href={isFeedbackRoute ? '/#about' : '#about'}
                  onClick={(e) => handleAnchor(e, '#about')}
                  className="min-h-[44px] inline-flex items-center hover:text-amber-400 transition-colors"
                >
                  The Experience
                </a>
              </li>
              <li>
                <a
                  href={isFeedbackRoute ? '/#menu' : '#menu'}
                  onClick={(e) => handleAnchor(e, '#menu')}
                  className="min-h-[44px] inline-flex items-center hover:text-amber-400 transition-colors"
                >
                  Signature Menu
                </a>
              </li>
              <li>
                <a
                  href={isFeedbackRoute ? '/#atmosphere' : '#atmosphere'}
                  onClick={(e) => handleAnchor(e, '#atmosphere')}
                  className="min-h-[44px] inline-flex items-center hover:text-amber-400 transition-colors"
                >
                  Moments at Mwaki
                </a>
              </li>
              <li>
                <a
                  href={isFeedbackRoute ? '/#gallery' : '#gallery'}
                  onClick={(e) => handleAnchor(e, '#gallery')}
                  className="min-h-[44px] inline-flex items-center hover:text-amber-400 transition-colors"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="/feedback"
                  onClick={handleFeedbackRoute}
                  className="min-h-[44px] inline-flex items-center text-amber-400 hover:text-amber-300 transition-colors"
                >
                  Share Table Feedback
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h4 className="text-white font-serif text-xl">Stay Updated</h4>
            <p className="text-base text-gray-300">
              Join our guestlist to receive updates on exclusive events and secret menus.
            </p>
            <form className="flex gap-2" onSubmit={handleSubscribe}>
              <label htmlFor="footer-email" className="sr-only">
                Email Address
              </label>
              <input
                id="footer-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (subscribed) setSubscribed(false);
                }}
                placeholder="Email Address"
                className="min-h-[48px] bg-white/5 border border-white/15 rounded-lg px-4 py-2 text-base text-white placeholder:text-gray-400 focus:outline-none focus:border-amber-500 w-full"
              />
              <button
                type="submit"
                aria-label="Join guestlist"
                className="min-w-[48px] min-h-[48px] bg-amber-600 hover:bg-amber-500 text-white px-4 rounded-lg transition-colors flex items-center justify-center flex-shrink-0 cursor-pointer"
              >
                <Mail size={18} aria-hidden="true" />
              </button>
            </form>
            {subscribed && (
              <p role="status" className="text-xs text-amber-300">
                You are on the Mwaki guestlist.
              </p>
            )}
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-300 text-center md:text-left">
            &copy; {new Date().getFullYear()} Mwaki Experience. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-300">
            <a
              href={isFeedbackRoute ? '/#about' : '#about'}
              onClick={(e) => handleAnchor(e, '#about')}
              className="min-h-[44px] inline-flex items-center hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href={isFeedbackRoute ? '/#reservation' : '#reservation'}
              onClick={(e) => handleAnchor(e, '#reservation')}
              className="min-h-[44px] inline-flex items-center hover:text-white transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
