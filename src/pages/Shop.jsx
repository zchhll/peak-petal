import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import SectionHeading from '../components/shared/SectionHeading';
import CTABanner from '../components/shared/CTABanner';
import { motion } from 'framer-motion';
import { ArrowRight, Truck } from 'lucide-react';

const products = [
  { name: 'The Blush Garden', price: 65, category: 'bouquet', image: 'https://media.base44.com/images/public/69e258a44928ccb51ce237d2/77df6902e_generated_316ad8d1.png', bestseller: true, description: 'Soft pink roses, ranunculus, and eucalyptus in a hand-tied bouquet.' },
  { name: 'Sunset Romance', price: 85, category: 'bouquet', image: 'https://media.base44.com/images/public/69e258a44928ccb51ce237d2/76dacd2b6_generated_ace28d8a.png', bestseller: true, description: 'Coral, peach, and cream blooms wrapped in natural kraft paper.' },
  { name: 'Eternal Grace', price: 55, category: 'sympathy', image: 'https://media.base44.com/images/public/69e258a44928ccb51ce237d2/3519a2d3d_generated_69f44829.png', bestseller: false, description: 'Peaceful white lilies and ivory roses in an elegant basket arrangement.' },
  { name: 'Weekly Bloom Box', price: 99, category: 'subscription', image: 'https://media.base44.com/images/public/69e258a44928ccb51ce237d2/e32d27e9f_generated_917643f6.png', bestseller: false, description: 'Fresh seasonal flowers delivered to your door every week. Subscription starts at $99/month.' },
  { name: 'Corporate Elegance', price: 150, category: 'arrangement', image: 'https://media.base44.com/images/public/69e258a44928ccb51ce237d2/cf61eca69_generated_8bc05cc0.png', bestseller: false, description: 'Sophisticated orchids and tropical greens for office and lobby displays.' },
  { name: "Valentine's Special", price: 75, category: 'bouquet', image: 'https://media.base44.com/images/public/69e258a44928ccb51ce237d2/0f26111db_generated_6eba0dee.png', bestseller: true, description: 'Classic red and pink roses with baby\'s breath — the ultimate romantic gift.' },
];

const categories = ['all', 'bouquet', 'arrangement', 'sympathy', 'subscription'];

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section className="bg-muted py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-body text-xs uppercase tracking-[0.2em] font-medium text-primary mb-3 block">Shop</span>
          <h1 className="font-heading text-4xl md:text-5xl font-semibold text-foreground mb-4">
            Order Beautiful Flowers
          </h1>
          <p className="font-body text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-6 leading-relaxed">
            Browse our curated collection. Same-day delivery available for orders placed before 2pm.
          </p>
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary font-body text-sm px-4 py-2 rounded-full">
            <Truck className="w-4 h-4" />
            Free delivery on orders over $75
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-body text-sm px-4 py-2 rounded-full border transition-all ${
                  activeCategory === cat
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-card text-muted-foreground border-border hover:border-primary/30'
                }`}
              >
                {cat === 'all' ? 'All' : cat.charAt(0).toUpperCase() + cat.slice(1) + 's'}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filtered.map((product, index) => (
              <motion.div
                key={product.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-card rounded-xl border border-border/50 overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.bestseller && (
                    <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground font-body text-xs">
                      Bestseller
                    </Badge>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-lg font-semibold text-foreground mb-1">{product.name}</h3>
                  <p className="font-body text-sm text-muted-foreground mb-3 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-xl font-semibold text-primary">
                      {product.category === 'subscription' ? `$${product.price}/mo` : `$${product.price}`}
                    </span>
                    <Link to="/contact">
                      <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground font-body text-sm">
                        Order Now
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Custom Order Banner */}
          <div className="mt-16 bg-muted rounded-xl p-8 md:p-12 text-center border border-border/50">
            <h3 className="font-heading text-2xl md:text-3xl font-semibold text-foreground mb-3">
              Need Something Custom?
            </h3>
            <p className="font-body text-muted-foreground max-w-lg mx-auto mb-6">
              We love creating one-of-a-kind arrangements. Tell us what you have in mind and we'll make it happen.
            </p>
            <Link to="/contact">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-body px-8">
                Request Custom Order <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <CTABanner
        title="Planning a Wedding or Event?"
        subtitle="Our wedding packages start at $1,500 with a free consultation. Let's bring your vision to life."
        primaryLabel="Plan Your Wedding"
        primaryLink="/weddings#inquiry"
        secondaryLabel="View Services"
        secondaryLink="/services"
      />
    </>
  );
}