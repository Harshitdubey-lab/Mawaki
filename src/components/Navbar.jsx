import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { name: 'Experience', href: '#about' },
  { name: 'Menu', href: '#menu' },
  { name: 'Moments', href: '#atmosphere' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Events', href: '#events' },
];

const Navbar = ({ isFeedbackRoute = false, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const drawerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll, manage focus trap, and close on Escape while mobile drawer is open
  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (e.key !== 'Tab' || !drawerRef.current) return;
      const focusable = drawerRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen]);

  const handleLinkClick = (e, href) => {
    setIsMobileMenuOpen(false);
    if (isFeedbackRoute && onNavigate) {
      e.preventDefault();
      onNavigate(`/${href === '#' ? '' : href}`);
    }
  };

  return (
    <>
      <nav
        aria-label="Primary navigation"
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-charcoal/95 backdrop-blur-md shadow-lg shadow-black/50 pt-[max(0.65rem,env(safe-area-inset-top))] pb-3'
            : 'bg-gradient-to-b from-charcoal/80 to-transparent pt-[max(1rem,env(safe-area-inset-top))] pb-4'
        }`}
      >
        <div className="max-w-7xl mx-auto safe-px sm:px-6 lg:px-8">
          <div className="flex justify-between items-center gap-3">
            <div className="flex-shrink-0">
              <a
                href={isFeedbackRoute ? '/' : '#'}
                onClick={(e) => handleLinkClick(e, '#')}
                className="font-serif text-xl sm:text-2xl font-bold text-gradient tracking-wider min-h-[44px] inline-flex items-center px-1"
              >
                MWAKI
              </a>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={isFeedbackRoute ? `/${link.href}` : link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-sm uppercase tracking-widest text-gray-300 hover:text-amber-400 transition-colors min-h-[44px] inline-flex items-center px-1"
                >
                  {link.name}
                </a>
              ))}
              <a
                href={isFeedbackRoute ? '/#reservation' : '#reservation'}
                onClick={(e) => handleLinkClick(e, '#reservation')}
                className="bg-amber-600 hover:bg-amber-500 text-white px-6 min-h-[44px] inline-flex items-center rounded-lg text-sm font-medium tracking-wider transition-colors"
              >
                Reserve
              </a>
            </div>

            {/* Mobile Controls */}
            <div className="md:hidden flex items-center gap-2">
              <a
                href={isFeedbackRoute ? '/#reservation' : '#reservation'}
                onClick={(e) => handleLinkClick(e, '#reservation')}
                className="bg-amber-600 hover:bg-amber-500 text-white px-3.5 min-h-[44px] inline-flex items-center rounded-lg text-xs font-medium uppercase tracking-wider transition-colors"
              >
                Reserve
              </a>
              <button
                ref={menuButtonRef}
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                onClick={() => setIsMobileMenuOpen(true)}
                className="text-gray-200 hover:text-white min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 cursor-pointer"
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Full-Screen Mobile Drawer */}
      {isMobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 md:hidden bg-charcoal/95 backdrop-blur-xl flex flex-col overflow-y-auto pt-[max(1rem,env(safe-area-inset-top))] pb-[max(2rem,env(safe-area-inset-bottom))] safe-px"
        >
          <div className="flex items-center justify-between py-2 border-b border-white/10">
            <a
              href={isFeedbackRoute ? '/' : '#'}
              onClick={(e) => handleLinkClick(e, '#')}
              className="font-serif text-2xl font-bold text-gradient tracking-wider min-h-[44px] inline-flex items-center px-1"
            >
              MWAKI
            </a>
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close navigation menu"
              onClick={() => {
                setIsMobileMenuOpen(false);
                menuButtonRef.current?.focus();
              }}
              className="text-gray-200 hover:text-white min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/5 cursor-pointer"
            >
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 flex flex-col justify-center gap-2 py-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={isFeedbackRoute ? `/${link.href}` : link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="min-h-[48px] flex items-center px-4 py-3 text-lg uppercase tracking-widest text-gray-200 hover:text-amber-400 hover:bg-white/5 rounded-xl transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10">
            <a
              href={isFeedbackRoute ? '/#reservation' : '#reservation'}
              onClick={(e) => handleLinkClick(e, '#reservation')}
              className="w-full min-h-[48px] flex items-center justify-center bg-amber-600 hover:bg-amber-500 text-white px-6 py-3 rounded-xl text-base font-medium tracking-wider transition-colors"
            >
              Reserve Table
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
