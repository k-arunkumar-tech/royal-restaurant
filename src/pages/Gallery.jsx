import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { galleryData } from '../data/galleryData';
import SectionHeading from '../components/shared/SectionHeading';
import AnimatedSection, { AnimatedDiv } from '../components/shared/AnimatedSection';

const Gallery = () => {
  const [filter, setFilter] = useState('ALL');
  const categories = ['ALL', 'FOOD', 'AMBIANCE', 'EVENTS'];

  const filteredImages = filter === 'ALL' 
    ? galleryData 
    : galleryData.filter(img => img.category === filter);

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-charcoal mb-4">The Royal Canvas</h1>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            A visual journey through our culinary heritage, the artistry of our chefs, and the soulful ambiance of our Tamil-inspired estate.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center flex-wrap gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-2 rounded-full font-sans text-xs tracking-widest font-bold border transition-all ${
                filter === cat 
                  ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20' 
                  : 'bg-white text-charcoal border-gray-200 hover:border-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
          >
            {filteredImages.map((img) => (
              <motion.div
                layout
                key={img.id}
                className="relative rounded-xl overflow-hidden group cursor-pointer"
              >
                <img 
                  src={img.image} 
                  alt={img.title} 
                  className="w-full object-cover rounded-xl transition-transform duration-700 group-hover:scale-110" 
                />
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="absolute inset-0 bg-black/40 flex items-end p-6 bg-gradient-to-t from-black/80 to-transparent"
                >
                  <p className="text-white font-serif text-xl font-medium">{img.title}</p>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Load More */}
        <div className="mt-20 text-center">
          <motion.button
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 px-10 py-4 border-2 border-charcoal rounded-full font-sans text-sm tracking-widest uppercase font-bold hover:bg-charcoal hover:text-white transition-all"
          >
            Load More Memories
            <ChevronDown size={20} />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
