import React from 'react';
import { motion } from 'motion/react';
import { Star, ShoppingCart } from 'lucide-react';

const MenuCard = ({ item }) => {
  const isVeg = item.type === 'veg';

  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: "0 10px 30px rgba(0,0,0,0.08)" }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-gray-100 relative group"
    >
      {/* Veg/Non-Veg Badge */}
      <div className="absolute top-4 right-4 z-10 bg-white p-1 rounded shadow-sm flex items-center justify-center">
        <div className={`w-[14px] h-[14px] border border-gray-300 flex items-center justify-center`}>
          <div className={`w-2 h-2 rounded-full ${isVeg ? 'bg-secondary' : 'bg-primary'}`}></div>
        </div>
      </div>

      <div className="h-52 w-full overflow-hidden">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
        />
      </div>

      <div className="p-5">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-serif font-bold text-xl text-charcoal">{item.name}</h3>
          <span className="text-primary font-bold text-lg">₹{item.price}</span>
        </div>
        <p className="text-sm text-muted line-clamp-2 mb-4 h-10">
          {item.description}
        </p>
        
        <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} className="text-gray-200" />
            ))}
          </div>
          <button className="flex items-center gap-2 text-[10px] tracking-widest font-bold text-primary group-hover:text-primary-dark transition-colors uppercase">
            <span>Add to Cart</span>
            <ShoppingCart size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default MenuCard;
