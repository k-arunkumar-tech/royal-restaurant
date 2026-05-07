import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Send, Instagram, Facebook, Twitter } from 'lucide-react';
import { AnimatedDiv as Div } from '../components/shared/AnimatedSection';

const Contact = () => {
  const contactInfo = [
    { 
      label: "VISIT US", 
      value: "123 Heritage Lane, Temple District, Madurai, Tamil Nadu 625001", 
      icon: <MapPin /> 
    },
    { 
      label: "CALL US", 
      value: "+91 452 234 5678 / +91 98765 43210", 
      icon: <Phone /> 
    },
    { 
      label: "EMAIL US", 
      value: "concierge@royal-tamil.com / events@royal-tamil.com", 
      icon: <Mail /> 
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Banner */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1920')" }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl text-white font-bold mb-4"
          >
            Connect with Royal
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/80 text-lg md:text-xl font-sans italic"
          >
            Traditional Tamil hospitality awaits. Whether you're planning a grand feast or seeking a quiet evening of heritage dining, we are here to assist.
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-12">
          {/* Left - Reach Out Card */}
          <Div x={-20} className="bg-white rounded-3xl border border-gray-100 p-8 md:p-12 shadow-sm h-full">
            <h2 className="font-serif text-4xl font-bold text-charcoal mb-12">Reach Out</h2>
            
            <div className="space-y-10">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex gap-6 group">
                  <div className="w-14 h-14 shrink-0 rounded-2xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="text-[10px] tracking-[0.3em] font-bold text-muted uppercase mb-2">{info.label}</h4>
                    <p className="text-charcoal leading-relaxed font-medium">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-20 pt-10 border-t border-gray-100">
              <h4 className="text-[10px] tracking-[0.3em] font-bold text-muted uppercase mb-8">Follow Our Journey</h4>
              <div className="flex gap-4">
                {[<Instagram />, <Facebook />, <Twitter />].map((icon, i) => (
                  <button key={i} className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-charcoal hover:border-primary hover:text-primary transition-all">
                    {icon}
                  </button>
                ))}
              </div>
            </div>
          </Div>

          {/* Right - Form + Map */}
          <div className="space-y-12">
            {/* Form Card */}
            <Div x={20} className="bg-white rounded-3xl border border-gray-100 p-8 md:p-12 shadow-sm">
              <h2 className="font-serif text-3xl font-bold text-charcoal mb-10">Send a Message</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-muted">Your Name</label>
                    <input 
                      type="text" 
                      placeholder="Arun Kumar"
                      className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-sans"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-muted">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="+91 00000 00000"
                      className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-sans"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted">Your Message</label>
                  <textarea 
                    rows="6" 
                    placeholder="Tell us about your inquiry or reservation details..."
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-sans resize-none"
                  />
                </div>
                <button className="inline-flex items-center gap-3 bg-primary text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 group">
                  Send Message
                  <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </Div>

            {/* Map Placeholder */}
            <Div x={20} delay={0.2} className="relative rounded-3xl overflow-hidden shadow-sm h-80 group">
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <MapPin size={48} className="text-gray-400 animate-bounce" />
                <p className="absolute text-gray-500 font-sans font-medium mt-16 italic">Map visualization placeholder...</p>
              </div>
              <div className="absolute bottom-6 left-6 bg-white p-6 rounded-2xl shadow-2xl border border-gray-100 max-w-xs transition-transform group-hover:scale-105 duration-500">
                <h3 className="font-serif text-xl font-bold text-charcoal mb-2">Our Location</h3>
                <p className="text-xs text-muted mb-4">Near Meenakshi Amman Temple, the heart of Madurai's heritage.</p>
                <button className="text-[10px] tracking-[0.2em] font-bold text-primary hover:text-primary-dark transition-colors uppercase flex items-center gap-2">
                  Get Directions <span className="text-lg">→</span>
                </button>
              </div>
            </Div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
