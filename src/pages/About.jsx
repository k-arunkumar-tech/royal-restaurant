import React from 'react';
import { motion } from 'motion/react';
import { Utensils, Eye } from 'lucide-react';
import SectionHeading from '../components/shared/SectionHeading';
import Section, { AnimatedDiv as Div } from '../components/shared/AnimatedSection';

const About = () => {
  const stats = [
    { value: "500+", label: "Daily Guests" },
    { value: "80+", label: "Menu Items" },
    { value: "5★", label: "Star Rating" },
    { value: "6+", label: "Years of Excellence" }
  ];

  const chefs = [
    {
      name: "Chef Rajesh Kumar",
      role: "EXECUTIVE CHEF",
      image: "https://images.unsplash.com/photo-1583394202161-002f1a6f874f?auto=format&fit=crop&q=80&w=800",
      quote: "Flavor is the memory of the soul."
    },
    {
      name: "Chef Priya Mani",
      role: "SOUS CHEF",
      image: "https://images.unsplash.com/photo-1595273670150-db0c3c39243f?auto=format&fit=crop&q=80&w=800",
      quote: "Precision meets tradition."
    },
    {
      name: "Chef Arjun Dev",
      role: "PASTRY ARCHITECT",
      image: "https://images.unsplash.com/photo-1625631980741-6997b69f8d55?auto=format&fit=crop&q=80&w=800",
      quote: "Ending every meal with grace."
    }
  ];

  return (
    <div className="pt-16 pb-24">
      {/* Heritage Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <Div x={-40}>
            <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase mb-4 block">Our Heritage</span>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-charcoal mb-8 leading-tight">
              Serving authentic flavors since 2018 with love and tradition
            </h1>
            <p className="text-muted text-lg leading-relaxed mb-6">
              Rooted in the rich culinary traditions of Tamil Nadu, Royal Restaurant was founded on a simple promise: to treat every guest like royalty while serving the soul-stirring recipes of our ancestors.
            </p>
            <div className="flex items-center gap-4 py-4">
              <span className="h-[2px] w-12 bg-gold" />
              <span className="font-serif italic text-primary text-xl">A Culinary Odyssey</span>
            </div>
          </Div>
          <Div x={40} className="relative">
            <div className="relative z-10 p-2 border-2 border-gold rounded-2xl overflow-hidden aspect-[4/3] lg:aspect-auto h-[400px]">
              <img 
                src="https://images.unsplash.com/photo-1550966842-30cae77a0b97?auto=format&fit=crop&q=80&w=1200" 
                alt="Restaurant Interior" 
                className="w-full h-full object-cover rounded-xl" 
              />
            </div>
            <div className="absolute -top-6 -right-6 w-3/4 h-3/4 bg-linen -z-0 rounded-2xl" />
          </Div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-linen py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            {stats.map((stat, index) => (
              <Div key={index} delay={index * 0.1}>
                <h3 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-2">{stat.value}</h3>
                <p className="text-xs uppercase tracking-[0.2em] font-bold text-muted">{stat.label}</p>
              </Div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Div className="bg-white p-10 md:p-14 rounded-3xl border border-gray-100 shadow-sm flex flex-col gap-6 group hover:shadow-xl transition-all duration-500">
            <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
              <Utensils size={32} />
            </div>
            <h3 className="font-serif text-3xl font-bold text-charcoal">Our Mission</h3>
            <p className="text-muted leading-relaxed">
              To preserve and promote the authentic culinary heritage of Tamil Nadu by sourcing local, sustainable ingredients and preparing every dish with meticulous respect for traditional techniques, ensuring each meal is an act of hospitality and love.
            </p>
          </Div>
          <Div delay={0.2} className="bg-white p-10 md:p-14 rounded-3xl border border-gray-100 shadow-sm flex flex-col gap-6 group hover:shadow-xl transition-all duration-500">
            <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:scale-110 transition-transform">
              <Eye size={32} />
            </div>
            <h3 className="font-serif text-3xl font-bold text-charcoal">Our Vision</h3>
            <p className="text-muted leading-relaxed">
              To be recognized globally as the gold standard for Indian fine dining, where tradition meets contemporary luxury, creating timeless memories for every guest who walks through our doors.
            </p>
          </Div>
        </div>
      </section>

      {/* Culinary Masters */}
      <section className="py-24 bg-linen overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-16 px-4">
            <h2 className="font-serif text-5xl font-bold text-charcoal mb-4">The Culinary Masters</h2>
            <p className="text-muted max-w-2xl mx-auto">
              Our kitchen is led by a team of dedicated artisans who bring decades of experience and passion to every plate.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {chefs.map((chef, index) => (
              <motion.div
                key={chef.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-3xl mb-8 relative">
                  <img src={chef.image} alt={chef.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="text-center px-4">
                  <h4 className="font-serif text-2xl font-bold text-primary mb-1">{chef.name}</h4>
                  <p className="text-[10px] tracking-[0.3em] font-bold text-muted uppercase mb-4">{chef.role}</p>
                  <p className="font-serif italic text-muted text-sm">"{chef.quote}"</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
