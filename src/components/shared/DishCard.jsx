import React from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

const DishCard = ({ dish }) => {
  return (
    <motion.div
      whileHover={{ y: -8, boxShadow: "0 12px 40px rgba(0,0,0,0.12)" }}
      className="bg-white rounded-xl shadow-md overflow-hidden group cursor-pointer"
    >
      <div className="aspect-square w-full overflow-hidden">
        <img 
          src={dish.image} 
          alt={dish.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
        />
      </div>
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-serif font-bold text-lg text-charcoal">{dish.name}</h3>
          <span className="text-primary font-bold">₹{dish.price}</span>
        </div>
        <p className="text-sm text-muted line-clamp-2 mb-4">
          {dish.description}
        </p>
        <div className="flex justify-end">
          <button className="text-muted hover:text-primary transition-colors">
            <Heart size={20} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default DishCard;
