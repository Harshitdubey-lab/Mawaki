import React from 'react';
import { Camera, MapPin, Phone, Clock, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <a href="#" className="font-serif text-3xl font-bold text-gradient tracking-wider block">
              MWAKI
            </a>
            <p className="text-gray-400 text-sm leading-relaxed">
              An experience beyond dining. Discover crafted cocktails, global cuisine, and extraordinary days and nights in Bhopal.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.instagram.com/mwaki.experience/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-amber-500 hover:bg-white/10 transition-all"
              >
                <Camera size={20} />
              </a>
              <a 
                href="https://wa.me/919893293793" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-amber-500 hover:bg-white/10 transition-all"
              >
                <Phone size={20} />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-white font-serif text-xl">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <Phone size={18} className="text-amber-500 mt-0.5 flex-shrink-0" />
                <span>+91 98932 93793<br/>(Call or WhatsApp)</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-amber-500 mt-0.5 flex-shrink-0" />
                <span>Mwaki Experience<br/>Bhopal, Madhya Pradesh</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={18} className="text-amber-500 mt-0.5 flex-shrink-0" />
                <span>Open Everyday<br/>1:00 PM - Closing</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-white font-serif text-xl">Explore</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#about" className="hover:text-amber-500 transition-colors">The Experience</a></li>
              <li><a href="#menu" className="hover:text-amber-500 transition-colors">Signature Menu</a></li>
              <li><a href="#gallery" className="hover:text-amber-500 transition-colors">Gallery</a></li>
              <li><a href="#events" className="hover:text-amber-500 transition-colors">Upcoming Events</a></li>
              <li><a href="#reservation" className="hover:text-amber-500 transition-colors">Reserve a Table</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h4 className="text-white font-serif text-xl">Stay Updated</h4>
            <p className="text-sm text-gray-400">Join our guestlist to receive updates on exclusive events and secret menus.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-amber-500 w-full"
              />
              <button type="submit" className="bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded-lg transition-colors">
                <Mail size={18} />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Mwaki Experience. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
