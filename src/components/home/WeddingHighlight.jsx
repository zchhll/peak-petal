import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  'Free initial consultation',
  'Custom color palette matching',
  'Ceremony & reception florals',
  'Bridal bouquets & boutonnieres',
  'Day-of setup & breakdown',
  'Packages starting at $1,500',
];

export default function WeddingHighlight() {
  return (
    <section className="py-20 md:py-28 bg-muted overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-2xl overflow-hidden">
              <img
                src="https://media.base44.com/images/public/69e258a44928ccb51ce237d2/6a70de427_generated_01dffa0a.png"
                alt="Bride holding a beautiful garden-style bouquet"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 md:bottom-8 md:-right-6 bg-card shadow-xl rounded-xl p-4 md:p-5 border border-border/50">
              <p className="font-heading text-2xl md:text-3xl font-semibold text-primary">200+</p>
              <p className="font-body text-xs text-muted-foreground">Utah weddings styled</p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="font-body text-xs uppercase tracking-[0.2em] font-medium text-primary mb-3 block">
              Wedding Florals
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Your Dream Wedding,{' '}
              <span className="italic">In Full Bloom</span>
            </h2>
            <p className="font-body text-muted-foreground leading-relaxed mb-8">
              From intimate elopements to grand celebrations, we design wedding florals
              that capture your unique love story. Every petal is placed with intention.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {features.map((f) => (
                <div key={f} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span className="font-body text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>

            <Link to="/weddings#inquiry">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-body px-8">
                Plan Your Wedding Florals
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}