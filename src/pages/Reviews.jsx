import React from 'react';
import { motion } from 'motion/react';
import { FaStar } from 'react-icons/fa';
import { ThumbsUp, PenLine, ChevronRight } from 'lucide-react';
import { reviewsData } from '../data/reviewsData';
import { AnimatedDiv as Div } from '../components/shared/AnimatedSection';

const Reviews = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="mb-16">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-charcoal mb-4">Guest Experiences</h1>
          <p className="text-muted text-lg max-w-2xl">
            Sharing the stories of tradition, taste, and hospitality from our cherished patrons.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[350px_1fr] gap-12 items-start">
          {/* Sidebar */}
          <Div x={-20} className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
            <div className="text-center mb-8">
              <h2 className="font-serif text-7xl font-bold text-charcoal mb-2">4.8</h2>
              <div className="flex justify-center gap-1 text-gold mb-2">
                {[...Array(5)].map((_, i) => <FaStar key={i} size={20} />)}
              </div>
              <p className="text-[10px] tracking-[0.3em] font-bold text-muted uppercase">Average Rating</p>
            </div>

            <div className="space-y-4 mb-10">
              {[
                { star: 5, per: 85 },
                { star: 4, per: 10 },
                { star: 3, per: 3 },
                { star: 2, per: 1 },
                { star: 1, per: 1 }
              ].map((row) => (
                <div key={row.star} className="flex items-center gap-4 text-xs font-bold text-muted">
                  <span className="w-10"> {row.star} Star</span>
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${row.per}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className="h-full bg-gold"
                    />
                  </div>
                  <span className="w-10 text-right">{row.per}%</span>
                </div>
              ))}
            </div>

            <button className="w-full flex items-center justify-center gap-3 py-4 border-2 border-charcoal rounded-full font-bold text-charcoal hover:bg-charcoal hover:text-white transition-all group">
              <PenLine size={20} className="group-hover:-translate-y-0.5 transition-transform" />
              Write a Review
            </button>
          </Div>

          {/* Feed */}
          <div className="space-y-6">
            {reviewsData.map((review, index) => (
              <Div key={review.id} delay={index * 0.1} className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xl">
                      {review.initials}
                    </div>
                    <div>
                      <h4 className="font-bold text-charcoal text-lg">{review.name}</h4>
                      <p className="text-sm text-muted">{review.date}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 text-gold">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} className={i < review.stars ? "text-gold" : "text-gray-200"} />
                    ))}
                  </div>
                </div>
                
                <p className="text-muted leading-relaxed text-lg mb-8 font-sans">
                  "{review.text}"
                </p>

                <div className="flex justify-between items-center border-t border-gray-50 pt-6">
                  <button className="flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-dark transition-colors">
                    <ThumbsUp size={16} />
                    Helpful ({review.helpful})
                  </button>
                  <button className="text-sm font-medium text-muted hover:text-charcoal">Report</button>
                </div>
              </Div>
            ))}

            {/* Pagination */}
            <div className="pt-10 flex justify-center gap-3">
              <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-muted hover:border-primary hover:text-primary transition-all font-bold">1</button>
              <button className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center font-bold shadow-lg shadow-primary/30">2</button>
              <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-muted hover:border-primary hover:text-primary transition-all font-bold">3</button>
              <span className="w-10 h-10 flex items-center justify-center text-muted">...</span>
              <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-muted hover:border-primary hover:text-primary transition-all font-bold group">
                <ChevronRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
