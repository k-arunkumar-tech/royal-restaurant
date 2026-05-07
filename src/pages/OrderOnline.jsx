import React from 'react';
import { motion } from 'motion/react';
import { 
  Utensils, 
  ShoppingBag, 
  Bike, 
  BadgeIndianRupee, 
  MapPin, 
  Clock, 
  Search, 
  Filter
} from 'lucide-react';
import { AnimatedDiv as Div } from '../components/shared/AnimatedSection';

const OrderOnline = () => {
  const options = [
    {
      title: "Dine-In",
      desc: "Reserve your table and enjoy the full royal experience.",
      icon: <Utensils className="text-primary w-8 h-8" />,
      link: "Book Table",
      color: "bg-primary/10"
    },
    {
      title: "Takeaway",
      desc: "Quick and convenient pickup from our main kitchen.",
      icon: <ShoppingBag className="text-gold w-8 h-8" />,
      link: "Self Pickup",
      color: "bg-gold/10"
    },
    {
      title: "Home Delivery",
      desc: "Traditional excellence delivered right to your doorstep.",
      icon: <Bike className="text-primary w-8 h-8" />,
      link: "Order Now",
      color: "bg-primary/10",
      featured: true
    }
  ];

  const categories = [
    { name: "Biryani", img: "https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&q=80&w=400" },
    { name: "Breakfast", img: "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&q=80&w=400" },
    { name: "Meals", img: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=400" },
    { name: "Desserts", img: "https://images.unsplash.com/photo-1589119908995-c6837fa14848?auto=format&fit=crop&q=80&w=400" }
  ];

  const dishes = [
    { name: "Royal Sambar Rice", price: 245, desc: "Slow-cooked short grain rice with heritage spice blend and clarified butter.", isVeg: true },
    { name: "Chettinad Pepper Chicken", price: 380, desc: "Spicy pan-seared chicken with hand-ground peppercorns and curry leaves.", isVeg: false }
  ];

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-16 px-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-charcoal mb-4">Savor the Tradition</h1>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Experience the royal flavors of Tamil Nadu from the comfort of your home. Select your preferred dining method below.
          </p>
        </div>

        {/* Dining Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 px-4 md:px-0">
          {options.map((opt, i) => (
            <Div key={i} delay={i * 0.1} className={`relative p-10 rounded-3xl border-2 flex flex-col items-center text-center gap-6 transition-all group cursor-pointer ${opt.featured ? 'border-primary shadow-xl shadow-primary/10' : 'border-gray-100 bg-white hover:border-gray-200 shadow-sm'}`}>
              {opt.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] tracking-widest font-bold px-4 py-1.5 rounded-full uppercase">Popular</span>
              )}
              <div className={`w-20 h-20 rounded-full ${opt.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                {opt.icon}
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold text-charcoal mb-3">{opt.title}</h3>
                <p className="text-muted text-sm leading-relaxed mb-6">{opt.desc}</p>
                <span className="text-primary font-bold text-sm tracking-wider uppercase flex items-center justify-center gap-2 group-hover:gap-4 transition-all">
                  {opt.link} <span className="text-xl">→</span>
                </span>
              </div>
            </Div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-12 mb-20">
          {/* Details Sidebar */}
          <Div x={-20} className="bg-linen p-8 rounded-3xl h-fit">
            <h3 className="font-serif text-2xl font-bold text-primary mb-10">Delivery Details</h3>
            <div className="space-y-8">
              {[
                { icon: <BadgeIndianRupee className="text-primary" />, label: "Minimum Order", value: "₹500 for free delivery" },
                { icon: <MapPin className="text-primary" />, label: "Delivery Radius", value: "Within 8km of Heritage Hall" },
                { icon: <Clock className="text-primary" />, label: "Estimated Time", value: "35-50 Minutes" }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="shrink-0">{item.icon}</div>
                  <div>
                    <h4 className="text-[10px] tracking-[0.2em] font-bold text-muted uppercase mb-1">{item.label}</h4>
                    <p className="text-charcoal font-medium">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </Div>

          {/* Quick Select Grid */}
          <Div x={20} className="space-y-12">
            <div>
              <div className="flex items-center gap-6 mb-8">
                <h3 className="font-serif text-3xl font-bold text-charcoal shrink-0">Quick Select</h3>
                <div className="h-[1px] w-full bg-gray-200" />
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {categories.map((cat, i) => (
                  <motion.div 
                    key={i} 
                    whileHover={{ scale: 1.05 }}
                    className="relative aspect-square rounded-2xl overflow-hidden cursor-pointer group shadow-sm"
                  >
                    <img src={cat.img} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-black/40 p-4 flex flex-col justify-end">
                      <span className="text-white font-bold text-sm tracking-wider group-hover:translate-x-1 transition-transform">{cat.name}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Featured Dishes List */}
            <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <h3 className="font-serif text-3xl font-bold text-charcoal">Featured Dishes</h3>
                <div className="flex gap-2">
                   <button className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-muted hover:text-primary transition-colors"><Filter size={18} /></button>
                   <button className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-muted hover:text-primary transition-colors"><Search size={18} /></button>
                </div>
              </div>

              <div className="space-y-6">
                {dishes.map((dish, i) => (
                  <div key={i} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 p-4 rounded-2xl hover:bg-cream transition-colors group">
                    <div className="flex gap-6 items-center">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 shadow-md">
                        <img src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=200" alt={dish.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <div className={`w-3 h-3 border border-gray-300 flex items-center justify-center`}>
                            <div className={`w-1.5 h-1.5 rounded-full ${dish.isVeg ? 'bg-secondary' : 'bg-primary'}`}></div>
                          </div>
                          <h4 className="font-bold text-charcoal text-lg group-hover:text-primary transition-colors">{dish.name}</h4>
                        </div>
                        <p className="text-sm text-muted line-clamp-1">{dish.desc}</p>
                        <div className="flex items-center gap-4 mt-2">
                           <span className="text-primary font-bold">₹{dish.price}</span>
                           <span className="text-[10px] text-muted flex items-center gap-1">★ 4.8 (120+)</span>
                        </div>
                      </div>
                    </div>
                    <button className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20 w-full sm:w-auto">
                      Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </Div>
        </div>
      </div>
    </div>
  );
};

export default OrderOnline;
