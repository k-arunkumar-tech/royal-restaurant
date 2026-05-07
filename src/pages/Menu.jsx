import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ChevronDown, ShoppingCart } from 'lucide-react';
import { menuData } from '../data/menuData';
import MenuCard from '../components/shared/MenuCard';
import SectionHeading from '../components/shared/SectionHeading';
import AnimatedSection, { AnimatedDiv } from '../components/shared/AnimatedSection';

const Menu = () => {
  const [activeTab, setActiveTab] = useState('Veg');
  const [searchQuery, setSearchQuery] = useState('');

  const tabs = ['Veg', 'Non-Veg', 'Biryanis', 'Tandoor', 'Desserts', 'Beverages'];

  const filteredItems = useMemo(() => {
    let items = [];
    if (activeTab === 'Veg') items = menuData.veg;
    else if (activeTab === 'Non-Veg') items = menuData.nonVeg;
    else if (activeTab === 'Biryanis') items = menuData.biryanis;
    else items = [...menuData.veg, ...menuData.nonVeg].slice(0, 6); // Mock for others

    if (searchQuery) {
      return items.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return items;
  }, [activeTab, searchQuery]);

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
          <div className="max-w-2xl">
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-charcoal mb-4">Our Culinary Heritage</h1>
            <p className="text-muted text-lg">
              Discover the authentic flavors of Tamil Nadu, prepared with traditional spices and modern elegance.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" size={18} />
              <input 
                type="text"
                placeholder="Search for delicacies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-sans"
              />
            </div>
            <button className="flex items-center justify-between gap-4 px-6 py-3 rounded-full border border-gray-200 text-charcoal hover:border-primary transition-all font-sans group">
              <span>Filter by Price</span>
              <ChevronDown size={18} className="group-hover:translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap gap-3 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-3 rounded-full font-sans text-sm font-semibold transition-all ${
                activeTab === tab 
                  ? 'bg-primary text-white shadow-lg shadow-primary/25' 
                  : 'bg-white border border-gray-200 text-charcoal hover:border-primary'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab + searchQuery}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredItems.length > 0 ? (
              filteredItems.map((item, index) => (
                <MenuCard key={item.id} item={item} />
              ))
            ) : (
              <div className="col-span-full py-20 text-center">
                <p className="text-muted text-lg font-serif">No items found matching your criteria.</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Menu;
