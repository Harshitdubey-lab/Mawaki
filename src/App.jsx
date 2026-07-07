import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Showcase3D from './components/Showcase3D';
import Gallery from './components/Gallery';
import Events from './components/Events';
import ReservationForm from './components/ReservationForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-charcoal text-white selection:bg-amber-500/30">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Showcase3D />
        <Gallery />
        <Events />
        <ReservationForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
