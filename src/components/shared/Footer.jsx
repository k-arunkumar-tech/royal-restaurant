import React from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaFacebook, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer id="footer" className="bg-maroon text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Col 1 */}
        <div className="flex flex-col gap-6">
          <h2 className="font-serif text-3xl font-bold">Royal</h2>
          <p className="text-white/70 font-sans text-sm leading-relaxed">
            Traditional Excellence since 1994. Bringing the authentic flavors of heritage India to your plate with love and tradition.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
              <FaInstagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
              <FaFacebook size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
              <FaWhatsapp size={18} />
            </a>
          </div>
        </div>

        {/* Col 2 */}
        <div>
          <h4 className="font-serif text-xl font-bold mb-6">Explore</h4>
          <ul className="flex flex-col gap-3 font-sans text-sm text-white/70">
            <li><Link to="/menu" className="hover:text-white transition-colors">Our Menu</Link></li>
            <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
            <li><Link to="/events" className="hover:text-white transition-colors">Private Events</Link></li>
            <li><Link to="/gift-cards" className="hover:text-white transition-colors">Gift Cards</Link></li>
          </ul>
        </div>

        {/* Col 3 */}
        <div>
          <h4 className="font-serif text-xl font-bold mb-6">Support</h4>
          <ul className="flex flex-col gap-3 font-sans text-sm text-white/70">
            <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">Careers</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Feedback</Link></li>
          </ul>
        </div>

        {/* Col 4 */}
        <div>
          <h4 className="font-serif text-xl font-bold mb-6">Visit Us</h4>
          <p className="font-sans text-sm text-white/70 leading-relaxed">
            123 Heritage Lane, Palace Grounds,<br />
            Chennai, Tamil Nadu 600001
          </p>
          <div className="mt-6 flex flex-col gap-2 font-sans text-sm text-white/70">
            <p>Phone: +91 44 2852 1234</p>
            <p>Email: concierge@royal-tamil.com</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-white/40 text-xs font-sans text-center md:text-left">
          © 2024 Royal Restaurant. Traditional Excellence. All rights reserved.
        </p>
        <div className="flex gap-6 text-white/40 text-xs font-sans">
          <Link to="#" className="hover:text-white">Sitemap</Link>
          <Link to="#" className="hover:text-white">Security</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
