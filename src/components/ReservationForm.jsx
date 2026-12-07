import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Calendar, Clock, Users, MessageSquare } from 'lucide-react';

const ReservationForm = () => {
  const reducedMotion = Boolean(useReducedMotion());
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    occasion: 'None',
    message: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim() || !formData.date || !formData.time) {
      setError('Please fill in your name, phone number, date, and preferred time.');
      return;
    }

    const text = `Hello Mwaki Experience, I would like to make a reservation:
*Name:* ${formData.name.trim()}
*Phone:* ${formData.phone.trim()}
*Date:* ${formData.date}
*Time:* ${formData.time}
*Guests:* ${formData.guests}
*Occasion:* ${formData.occasion}
${formData.message.trim() ? `*Message:* ${formData.message.trim()}` : ''}`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/919893293793?text=${encodedText}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="reservation"
      className="py-16 sm:py-24 bg-charcoal relative pb-[max(4rem,env(safe-area-inset-bottom))]"
    >
      <div className="absolute inset-0 bg-amber-900/5 z-0 pointer-events-none" />

      <div className="max-w-4xl mx-auto safe-px sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-sm font-sans tracking-[0.3em] uppercase text-amber-500 mb-4">Book a Table</h2>
          <h3 className="text-[clamp(2rem,4.5vw,3rem)] font-serif">Secure Your Experience</h3>
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel p-5 sm:p-8 md:p-12"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-5 sm:space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
              {/* Name */}
              <div className="space-y-2">
                <label htmlFor="res-name" className="block text-sm text-gray-300 font-medium tracking-wide">
                  Name *
                </label>
                <input
                  id="res-name"
                  type="text"
                  name="name"
                  inputMode="text"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full min-h-[48px] text-base bg-charcoal-light/60 border border-white/15 rounded-lg px-4 py-3 text-white placeholder:text-gray-400 focus:outline-none focus:border-amber-500 transition-colors"
                  placeholder="Aarav Sharma"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label htmlFor="res-phone" className="block text-sm text-gray-300 font-medium tracking-wide">
                  Phone *
                </label>
                <input
                  id="res-phone"
                  type="tel"
                  name="phone"
                  inputMode="tel"
                  autoComplete="tel"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full min-h-[48px] text-base bg-charcoal-light/60 border border-white/15 rounded-lg px-4 py-3 text-white placeholder:text-gray-400 focus:outline-none focus:border-amber-500 transition-colors"
                  placeholder="+91 98765 43210"
                />
              </div>

              {/* Date */}
              <div className="space-y-2">
                <label
                  htmlFor="res-date"
                  className="text-sm text-gray-300 font-medium tracking-wide flex items-center gap-2"
                >
                  <Calendar size={16} className="text-amber-400" aria-hidden="true" />
                  <span>Date *</span>
                </label>
                <input
                  id="res-date"
                  type="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full min-h-[48px] text-base bg-charcoal-light/60 border border-white/15 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
                />
              </div>

              {/* Time */}
              <div className="space-y-2">
                <label
                  htmlFor="res-time"
                  className="text-sm text-gray-300 font-medium tracking-wide flex items-center gap-2"
                >
                  <Clock size={16} className="text-amber-400" aria-hidden="true" />
                  <span>Time *</span>
                </label>
                <input
                  id="res-time"
                  type="time"
                  name="time"
                  required
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full min-h-[48px] text-base bg-charcoal-light/60 border border-white/15 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
                />
              </div>

              {/* Guests */}
              <div className="space-y-2">
                <label
                  htmlFor="res-guests"
                  className="text-sm text-gray-300 font-medium tracking-wide flex items-center gap-2"
                >
                  <Users size={16} className="text-amber-400" aria-hidden="true" />
                  <span>Number of Guests</span>
                </label>
                <select
                  id="res-guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full min-h-[48px] text-base bg-charcoal-light/60 border border-white/15 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, '10+'].map((num) => (
                    <option key={num} value={num} className="bg-charcoal text-white">
                      {num} {num === 1 ? 'Person' : 'People'}
                    </option>
                  ))}
                </select>
              </div>

              {/* Occasion */}
              <div className="space-y-2">
                <label htmlFor="res-occasion" className="block text-sm text-gray-300 font-medium tracking-wide">
                  Occasion
                </label>
                <select
                  id="res-occasion"
                  name="occasion"
                  value={formData.occasion}
                  onChange={handleChange}
                  className="w-full min-h-[48px] text-base bg-charcoal-light/60 border border-white/15 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                >
                  <option value="None" className="bg-charcoal">
                    None
                  </option>
                  <option value="Birthday" className="bg-charcoal">
                    Birthday
                  </option>
                  <option value="Anniversary" className="bg-charcoal">
                    Anniversary
                  </option>
                  <option value="Date" className="bg-charcoal">
                    Date Night
                  </option>
                  <option value="Business" className="bg-charcoal">
                    Business Meeting
                  </option>
                </select>
              </div>
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label
                htmlFor="res-message"
                className="text-sm text-gray-300 font-medium tracking-wide flex items-center gap-2"
              >
                <MessageSquare size={16} className="text-amber-400" aria-hidden="true" />
                <span>Special Requests</span>
              </label>
              <textarea
                id="res-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={3}
                className="w-full text-base bg-charcoal-light/60 border border-white/15 rounded-lg px-4 py-3 text-white placeholder:text-gray-400 focus:outline-none focus:border-amber-500 transition-colors resize-none"
                placeholder="Any allergies or special requests?"
              />
            </div>

            {error && (
              <p role="alert" className="text-sm text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-lg px-4 py-2.5">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full min-h-[48px] bg-amber-600 hover:bg-amber-500 text-white font-medium tracking-wider py-3.5 px-6 rounded-lg transition-colors shadow-lg shadow-amber-900/50 mt-2 cursor-pointer"
            >
              Request Reservation via WhatsApp
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default ReservationForm;
