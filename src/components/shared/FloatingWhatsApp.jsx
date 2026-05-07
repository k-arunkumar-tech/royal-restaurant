import React from 'react';
import { motion } from 'motion/react';
import { FaWhatsapp } from 'react-icons/fa';

const FloatingWhatsApp = () => {
  return (
    <motion.a
      href="https://wa.me/911234567890"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={{ scale: 1.1, boxShadow: "0 10px 25px rgba(42, 122, 59, 0.3)" }}
      whileTap={{ scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="fixed bottom-6 right-6 z-50 bg-secondary text-white w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center shadow-xl cursor-pointer"
      id="whatsapp-button"
    >
      <FaWhatsapp className="text-2xl md:text-3xl" />
    </motion.a>
  );
};

export default FloatingWhatsApp;
