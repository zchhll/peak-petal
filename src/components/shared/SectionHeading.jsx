import React from 'react';

export default function SectionHeading({ label, title, subtitle, center = true, light = false }) {
  return (
    <div className={`mb-10 md:mb-14 ${center ? 'text-center' : ''}`}>
      {label && (
        <span className={`font-body text-xs uppercase tracking-[0.2em] font-medium ${
          light ? 'text-primary-foreground/60' : 'text-primary'
        } mb-3 block`}>
          {label}
        </span>
      )}
      <h2 className={`font-heading text-3xl md:text-4xl lg:text-5xl font-semibold ${
        light ? 'text-primary-foreground' : 'text-foreground'
      } mb-4`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`font-body text-base md:text-lg max-w-2xl leading-relaxed ${
          center ? 'mx-auto' : ''
        } ${light ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}