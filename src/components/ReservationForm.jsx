import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Users, MessageSquare } from 'lucide-react';

const ReservationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    occasion: 'None',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.name || !formData.phone || !formData.date || !formData.time) {
      alert("Please fill in all required fields.");
      return;
    }

    const text = `Hello Mwaki Experience, I would like to make a reservation:
*Name:* ${formData.name}
*Phone:* ${formData.phone}
*Date:* ${formData.date}
*Time:* ${formData.time}
*Guests:* ${formData.guests}
*Occasion:* ${formData.occasion}
${formData.message ? `*Message:* ${formData.message}` : ''}`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/919893293793?text=${encodedText}`, '_blank');
  };

  return (
    <section id="reservation" className="py-24 bg-charcoal relative">
      <div className="absolute inset-0 bg-amber-900/5 z-0 pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-sm font-sans tracking-[0.3em] uppercase text-amber-500 mb-4">Book a Table</h2>
          <h3 className="text-4xl md:text-5xl font-serif">Secure Your Experience</h3>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-panel p-8 md:p-12"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Name */}
              <div className="space-y-2">
                <label className="text-sm text-gray-400 font-medium tracking-wide">Name *</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-charcoal-light/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                  placeholder="John Doe"
                />
              </div>
              
              {/* Phone */}
              <div className="space-y-2">
                <label className="text-sm text-gray-400 font-medium tracking-wide">Phone *</label>
                <input 
                  type="tel" 
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-charcoal-light/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                  placeholder="+91 98765 43210"
                />
              </div>

              {/* Date */}
              <div className="space-y-2">
                <label className="text-sm text-gray-400 font-medium tracking-wide flex items-center gap-2">
                  <Calendar size={16} className="text-amber-500" /> Date *
                </label>
                <input 
                  type="date" 
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full bg-charcoal-light/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
                />
              </div>

              {/* Time */}
              <div className="space-y-2">
                <label className="text-sm text-gray-400 font-medium tracking-wide flex items-center gap-2">
                  <Clock size={16} className="text-amber-500" /> Time *
                </label>
                <input 
                  type="time" 
                  name="time"
                  required
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full bg-charcoal-light/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
                />
              </div>

              {/* Guests */}
              <div className="space-y-2">
                <label className="text-sm text-gray-400 font-medium tracking-wide flex items-center gap-2">
                  <Users size={16} className="text-amber-500" /> Number of Guests
                </label>
                <select 
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full bg-charcoal-light/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                >
                  {[1,2,3,4,5,6,7,8,9,10, '10+'].map(num => (
                    <option key={num} value={num} className="bg-charcoal text-white">{num} People</option>
                  ))}
                </select>
              </div>

              {/* Occasion */}
              <div className="space-y-2">
                <label className="text-sm text-gray-400 font-medium tracking-wide">Occasion</label>
                <select 
                  name="occasion"
                  value={formData.occasion}
                  onChange={handleChange}
                  className="w-full bg-charcoal-light/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors"
                >
                  <option value="None" className="bg-charcoal">None</option>
                  <option value="Birthday" className="bg-charcoal">Birthday</option>
                  <option value="Anniversary" className="bg-charcoal">Anniversary</option>
                  <option value="Date" className="bg-charcoal">Date Night</option>
                  <option value="Business" className="bg-charcoal">Business Meeting</option>
                </select>
              </div>
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label className="text-sm text-gray-400 font-medium tracking-wide flex items-center gap-2">
                <MessageSquare size={16} className="text-amber-500" /> Special Requests
              </label>
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={3}
                className="w-full bg-charcoal-light/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 transition-colors resize-none"
                placeholder="Any allergies or special requests?"
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full bg-amber-600 hover:bg-amber-500 text-white font-medium tracking-wider py-4 rounded-lg transition-colors shadow-lg shadow-amber-900/50 mt-4"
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
