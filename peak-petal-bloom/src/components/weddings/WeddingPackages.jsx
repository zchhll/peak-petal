import React from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const packages = [
  {
    name: 'Petite',
    price: '$1,500',
    description: 'Perfect for intimate ceremonies and elopements',
    features: [
      'Bridal bouquet',
      '1 bridesmaid bouquet',
      'Groom + 1 boutonniere',
      'Small ceremony arrangement',
      'Free consultation',
    ],
    popular: false,
  },
  {
    name: 'Garden',
    price: '$3,500',
    description: 'Our most popular package for mid-size weddings',
    features: [
      'Bridal bouquet',
      'Up to 4 bridesmaid bouquets',
      'Groomsmen boutonnieres',
      'Ceremony arch florals',
      '8 reception centerpieces',
      'Head table arrangement',
      'Setup & breakdown included',
      'Free consultation',
    ],
    popular: true,
  },
  {
    name: 'Grand',
    price: '$6,000+',
    description: 'Full floral experience for your dream wedding',
    features: [
      'Everything in Garden, plus:',
      'Unlimited centerpieces',
      'Aisle décor',
      'Cocktail hour florals',
      'Cake florals',
      'Welcome sign arrangement',
      'Custom installations',
      'On-site floral coordinator',
      'Priority booking',
    ],
    popular: false,
  },
];

export default function WeddingPackages({ onScrollToForm }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
      {packages.map((pkg, index) => (
        <motion.div
          key={pkg.name}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className={`relative rounded-xl border p-6 md:p-8 ${
            pkg.popular
              ? 'border-primary bg-primary/5 shadow-lg'
              : 'border-border bg-card'
          }`}
        >
          {pkg.popular && (
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-body font-medium px-4 py-1 rounded-full">
              Most Popular
            </span>
          )}

          <h3 className="font-heading text-xl font-semibold text-foreground mb-1">{pkg.name}</h3>
          <p className="font-heading text-3xl font-semibold text-primary mb-2">{pkg.price}</p>
          <p className="font-body text-sm text-muted-foreground mb-6">{pkg.description}</p>

          <div className="space-y-2.5 mb-8">
            {pkg.features.map((f) => (
              <div key={f} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span className="font-body text-sm text-foreground">{f}</span>
              </div>
            ))}
          </div>

          <Button
            onClick={onScrollToForm}
            className={`w-full font-body ${
              pkg.popular
                ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
                : 'bg-card text-foreground border border-border hover:bg-muted'
            }`}
          >
            Get Started <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>
      ))}
    </div>
  );
}