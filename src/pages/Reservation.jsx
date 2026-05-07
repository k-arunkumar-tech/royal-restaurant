import React from 'react';
import { motion } from 'motion/react';
import { Clock, MapPin, Phone } from 'lucide-react';
import { AnimatedDiv as Div } from '../components/shared/AnimatedSection';

const Reservation = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-20 animate-fade-in">
          <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-4 block">Table Booking</span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-charcoal mb-4">Secure Your Royal Experience</h1>
          <div className="w-24 h-[2px] bg-gold mx-auto mb-8" />
          <p className="text-muted text-lg max-w-2xl mx-auto italic">
            Join us for an unforgettable journey through South India's culinary heritage. We recommend booking at least 24 hours in advance for weekend dinners.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8">
          {/* Booking Form */}
          <Div x={-20} className="bg-white rounded-3xl border border-gray-100 p-8 md:p-12 shadow-sm">
            <h2 className="font-serif text-3xl font-bold text-primary mb-10">Reservation Details</h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted">Name</label>
                  <input 
                    type="text" 
                    placeholder="Your Full Name" 
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-sans"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted">Phone</label>
                  <input 
                    type="tel" 
                    placeholder="+91 00000 00000" 
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-sans"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted">Email Address</label>
                <input 
                  type="email" 
                  placeholder="example@royal.com" 
                  className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-sans"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted">Date</label>
                  <input 
                    type="date" 
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-sans"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted">Time</label>
                  <select className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-sans">
                    <option>11:00 AM</option>
                    <option>12:30 PM</option>
                    <option>2:00 PM</option>
                    <option>7:00 PM</option>
                    <option>8:30 PM</option>
                    <option>10:00 PM</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted">Guests</label>
                  <select className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-sans">
                    <option>1 Person</option>
                    <option>2 Persons</option>
                    <option>4 Persons</option>
                    <option>6 Persons</option>
                    <option>8+ Persons</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted">Special Requests</label>
                <textarea 
                  rows="4" 
                  placeholder="Dietary restrictions, celebrations, or seating preferences..."
                  className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-sans resize-none"
                />
              </div>

              <motion.button 
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-primary text-white py-5 rounded-xl font-bold text-lg hover:bg-primary-dark transition-all shadow-xl shadow-primary/20"
              >
                Confirm My Table
              </motion.button>
            </form>
          </Div>

          {/* Info Side */}
          <div className="flex flex-col gap-6">
            <Div x={20} className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
              <div className="flex gap-4 mb-4">
                <Clock className="text-primary" />
                <h3 className="font-serif text-xl font-bold text-charcoal">Opening Hours</h3>
              </div>
              <p className="text-muted leading-relaxed font-sans mb-2">
                Monday - Sunday <br />
                <strong className="text-charcoal">11:00 AM - 11:00 PM</strong>
              </p>
              <p className="text-xs text-primary font-serif italic">* Lunch Service ends at 4:00 PM</p>
            </Div>

            <Div x={20} delay={0.1} className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
              <div className="flex gap-4 mb-4">
                <MapPin className="text-primary" />
                <h3 className="font-serif text-xl font-bold text-charcoal">Location</h3>
              </div>
              <p className="text-muted leading-relaxed font-sans">
                123 Heritage Way, Cultural District,<br />
                Chennai, Tamil Nadu 600001
              </p>
            </Div>

            <Div x={20} delay={0.2} className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
              <div className="flex gap-4 mb-4">
                <Phone className="text-primary" />
                <h3 className="font-serif text-xl font-bold text-charcoal">Phone</h3>
              </div>
              <p className="text-muted leading-relaxed font-sans">+91 44 2852 1234</p>
            </Div>

            <Div x={20} delay={0.3} className="relative rounded-3xl overflow-hidden aspect-[4/3] group cursor-pointer shadow-sm">
              <img src="https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=800" alt="Private Dining" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-black/50 p-8 flex flex-col justify-end">
                <h3 className="text-white font-serif text-2xl font-bold mb-1">Private Dining</h3>
                <p className="text-white/80 text-sm">Available for groups of 10 or more.</p>
              </div>
            </Div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reservation;
