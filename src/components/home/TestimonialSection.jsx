import React from 'react';
import { Star, Quote } from 'lucide-react';
import SectionHeading from '../shared/SectionHeading';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Bride — June 2025',
    text: 'Peak & Petal made my wedding absolutely magical. The bridal bouquet was beyond anything I imagined, and the centerpieces had every guest in awe. Worth every penny!',
    rating: 5,
  },
  {
    name: 'James & Co Events',
    role: 'Corporate Client',
    text: 'We use Peak & Petal for all our corporate events in Utah County. Their professionalism and creativity are unmatched. They always deliver on time and exceed expectations.',
    rating: 5,
  },
  {
    name: 'Rachel Kim',
    role: 'Local Customer',
    text: 'I order from them every month for my office. The subscription service is wonderful — always fresh, always beautiful. The team truly cares about every arrangement.',
    rating: 5,
  },
];

export default function TestimonialSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Kind Words"
          title="What Our Customers Say"
          subtitle="Don't just take our word for it — here's what our clients think."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card rounded-xl p-6 md:p-8 border border-border/50"
            >
              <Quote className="w-8 h-8 text-secondary mb-4" />
              <p className="font-body text-sm md:text-base text-foreground leading-relaxed mb-6">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="font-heading text-sm font-semibold text-primary">
                    {t.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-body text-sm font-medium text-foreground">{t.name}</p>
                  <p className="font-body text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
              <div className="flex gap-0.5 mt-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}