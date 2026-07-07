import React from 'react';
import { motion } from 'framer-motion';

const Events = () => {
  const events = [
    {
      day: "Friday",
      title: "Neon Nights",
      desc: "Immerse yourself in pulsating beats with our resident DJ. Curated techno and deep house.",
      time: "9:00 PM - Close"
    },
    {
      day: "Saturday",
      title: "Mwaki Exclusive",
      desc: "Premium nightlife experience. Dress to impress. Global chart-toppers and signature bottles.",
      time: "10:00 PM - Close"
    },
    {
      day: "Sunday",
      title: "Sundowner Sessions",
      desc: "A relaxed evening with live acoustic music, perfect for winding down the weekend.",
      time: "5:00 PM - 9:00 PM"
    }
  ];

  return (
    <section id="events" className="py-24 bg-charcoal-light relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-sans tracking-[0.3em] uppercase text-amber-500 mb-4">The Nights</h2>
          <h3 className="text-4xl md:text-5xl font-serif">Extraordinary Evenings</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-charcoal border border-white/5 rounded-xl p-8 hover:border-amber-500/30 transition-colors duration-300"
            >
              <span className="text-amber-500 text-sm font-medium tracking-wider uppercase mb-2 block">{event.day}</span>
              <h4 className="text-2xl font-serif text-white mb-4">{event.title}</h4>
              <p className="text-gray-400 font-light mb-6 min-h-[80px]">{event.desc}</p>
              <div className="flex items-center text-sm text-gray-500">
                <svg className="w-4 h-4 mr-2 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {event.time}
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a href="#reservation" className="inline-flex items-center justify-center px-8 py-4 bg-white/5 hover:bg-white/10 text-white rounded-lg font-medium tracking-wider transition-colors border border-white/10">
            Plan Your Evening
          </a>
        </div>
      </div>
    </section>
  );
};

export default Events;
