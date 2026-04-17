import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] md:min-h-[85vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://media.base44.com/images/public/69e258a44928ccb51ce237d2/795689ccc_generated_90613e59.png"
          alt="Beautiful boutique flower shop with lush floral arrangements"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl"
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-background/80 text-sm font-body">Trusted by 200+ brides in Utah</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-semibold text-background leading-tight mb-5">
            Flowers That Tell{' '}
            <span className="italic text-secondary">Your Story</span>
          </h1>

          <p className="font-body text-base md:text-lg text-background/80 mb-8 leading-relaxed max-w-md">
            Orem's premier boutique florist — crafting bespoke arrangements for weddings, events, and every moment that matters.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/weddings#inquiry">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-body text-base px-8 w-full sm:w-auto">
                Plan Your Wedding Florals
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link to="/shop">
              <Button size="lg" variant="outline" className="border-background/30 text-background hover:bg-background/10 font-body text-base px-8 w-full sm:w-auto">
                Order Flowers
              </Button>
            </Link>
          </div>

          <div className="mt-8 flex items-center gap-6 text-sm font-body text-background/60">
            <span>✓ Same-day delivery</span>
            <span>✓ Free consultation</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}