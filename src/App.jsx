import React, { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import MomentsAtMwaki from './components/MomentsAtMwaki';
import Gallery from './components/Gallery';
import Events from './components/Events';
import ReservationForm from './components/ReservationForm';
import Footer from './components/Footer';
import FeedbackPage from './components/FeedbackPage';

const normalizePath = (pathname) => pathname.replace(/\/+$/, '') || '/';

function App() {
  const [pathname, setPathname] = useState(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((target) => {
    const [rawPath, hash] = target.split('#');
    const nextPath = normalizePath(rawPath || '/');
    window.history.pushState({}, '', target);
    setPathname(nextPath);

    if (hash) {
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const isFeedbackRoute = pathname === '/feedback';

  return (
    <div className="min-h-screen bg-charcoal text-white selection:bg-amber-500/30">
      <Navbar isFeedbackRoute={isFeedbackRoute} onNavigate={navigate} />
      <main>
        {isFeedbackRoute ? (
          <FeedbackPage onNavigate={navigate} />
        ) : (
          <>
            <Hero />
            <About />
            <Menu />
            <MomentsAtMwaki />
            <Gallery />
            <Events />
            <ReservationForm />
          </>
        )}
      </main>
      <Footer isFeedbackRoute={isFeedbackRoute} onNavigate={navigate} />
    </div>
  );
}

export default App;
