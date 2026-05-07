import React from 'react';
import { motion } from 'motion/react';

const SectionHeading = ({ children, centered = true, underlineText = "" }) => {
  const parts = underlineText ? children.split(underlineText) : [children];

  return (
    <div className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}>
      <h2 className="font-serif text-3xl md:text-5xl font-bold text-charcoal inline-block relative tracking-tight">
        {underlineText ? (
          <>
            {parts[0]}
            <span className="inline-block border-b-2 border-gold pb-1 px-1">
              {underlineText}
            </span>
            {parts[1]}
          </>
        ) : (
          children
        )}
      </h2>
    </div>
  );
};

export default SectionHeading;
