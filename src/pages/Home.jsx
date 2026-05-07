import React from 'react';
import { motion } from 'motion/react';
import { Salad, ParkingSquare, Wind, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';
import AnimatedSection, { AnimatedDiv } from '../components/shared/AnimatedSection';
import SectionHeading from '../components/shared/SectionHeading';
import DishCard from '../components/shared/DishCard';

const Home = () => {
  const featuredDishes = [
    {
      id: 1,
      name: "Hyderabadi Dum Biryani",
      price: 450,
      description: "Slow-cooked aromatic basmati rice with tender spices and marinated organic chicken.",
      image: "https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 2,
      name: "Heritage Curry Platter",
      price: 650,
      description: "A selection of three signature gravies served with handmade butter garlic naan.",
      image: "https://images.unsplash.com/photo-1517244683847-7456b63c5969?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 3,
      name: "Royal Ghee Roast",
      price: 280,
      description: "Paper-thin crispy dosa infused with pure cow ghee and served with coconut chutney.",
      image: "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&q=80&w=800"
    }
  ];

  const features = [
    { icon: <Salad />, label: "Veg/Non-Veg" },
    { icon: <ParkingSquare />, label: "Free Parking" },
    { icon: <Wind />, label: "AC Seating" },
    { icon: <Users />, label: "Family Friendly" }
  ];

  const reviews = [
    { name: "Aditya Sharma", review: "An absolute royal experience! The Biryani was spectacular and the service made us feel like honored guests in a private estate.", stars: 5, initial: "A" },
    { name: "Priya Krishnan", review: "The best South Indian flavors in the city. The Ghee Roast was perfectly crispy. Elegant ambiance and very family-friendly.", stars: 5, initial: "P" },
    { name: "Mark Thompson", review: "Perfect for business meetings or family dinners. The AC seating is very comfortable and the heritage decor is stunning.", stars: 5, initial: "M" }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1920')" }}
        />
        <div className="absolute inset-0 bg-black/55" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-6xl md:text-8xl lg:text-9xl text-white font-bold mb-4 tracking-tight"
          >
            Royal Restaurant
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-serif italic text-xl md:text-2xl text-white/80 mb-10"
          >
            Where Every Meal Feels Royal
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/reservation" className="bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-primary-dark transition-all transform hover:scale-105 shadow-xl">
              Reserve a Table
            </Link>
            <Link to="/menu" className="border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-charcoal transition-all transform hover:scale-105">
              View Menu
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Strip */}
      <section className="bg-white py-14 border-b border-gray-100 flex-none">
        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <AnimatedDiv 
                key={index}
                delay={index * 0.1}
                className="flex flex-col items-center text-center gap-2 group cursor-pointer"
              >
                <div className="text-primary text-3xl transition-transform group-hover:scale-110 duration-300">{feature.icon}</div>
                <span className="text-[10px] text-muted font-bold uppercase tracking-[0.2em]">{feature.label}</span>
              </AnimatedDiv>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Delights */}
      <AnimatedSection className="py-24 bg-cream overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <SectionHeading underlineText="Culinary">Featured Culinary Delights</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredDishes.map((dish, index) => (
              <AnimatedDiv key={dish.id} delay={index * 0.15}>
                <DishCard dish={dish} />
              </AnimatedDiv>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Our Story */}
      <section className="py-24 bg-linen">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimatedDiv x={-60} className="relative aspect-[4/5] md:aspect-square lg:aspect-auto h-[500px]">
            <img 
              src="https://images.unsplash.com/photo-1577219491135-ce39a730fb2c?auto=format&fit=crop&q=80&w=800" 
              alt="Chef cooking" 
              className="w-full h-full object-cover rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 md:w-48 md:h-48 border-[12px] border-cream rounded-2xl hidden md:block" />
          </AnimatedDiv>
          
          <AnimatedDiv x={60} className="flex flex-col gap-6">
            <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase">Our Story</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-charcoal leading-tight">
              A Legacy of Taste and Tradition
            </h2>
            <p className="text-muted leading-relaxed text-lg">
              Founded in the heart of Tamil Nadu, Royal Restaurant has been a beacon of authentic flavors for over three decades. We believe that dining is more than just a meal—it is a ceremony of culture and hospitality.
            </p>
            <p className="text-muted leading-relaxed">
              Our recipes are passed down through generations, utilizing only the freshest locally-sourced spices and organic ingredients to ensure every bite is a journey through India's rich culinary map.
            </p>
            <div className="flex flex-col gap-8 mt-4">
              <span className="font-serif italic text-primary text-2xl flex items-center gap-4">
                <span className="h-[1px] w-12 bg-primary" />
                A Culinary Odyssey
              </span>
              <div>
                <Link to="/about" className="inline-flex items-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-full font-bold transition-all group">
                  Know More
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </AnimatedDiv>
        </div>
      </section>

      {/* Testimonials */}
      <AnimatedSection className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <SectionHeading>Voices of Our Honored Guests</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((rev, index) => (
              <AnimatedDiv key={index} delay={index * 0.15} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col gap-6">
                <div className="flex gap-1 text-gold">
                  {[...Array(rev.stars)].map((_, i) => <FaStar key={i} />)}
                </div>
                <p className="font-sans italic text-muted text-lg leading-relaxed">
                  "{rev.review}"
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                    {rev.initial}
                  </div>
                  <div>
                    <h4 className="font-bold text-charcoal">{rev.name}</h4>
                    <span className="text-xs text-muted uppercase tracking-widest">Google Reviewer</span>
                  </div>
                </div>
              </AnimatedDiv>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* CTA Banner */}
      <section className="bg-primary py-16 md:py-20 container-fluid">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="text-center md:text-left">
            <h2 className="font-serif text-3xl md:text-5xl text-white font-bold mb-4">Ready for a Royal Experience?</h2>
            <p className="text-white/80 text-lg">Tables are filling up fast. Secure your spot now.</p>
          </div>
          <Link to="/reservation" className="bg-white text-primary px-10 py-4 rounded-full font-bold text-lg hover:bg-cream transition-all transform hover:scale-105 shadow-2xl">
            Book Your Table Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
