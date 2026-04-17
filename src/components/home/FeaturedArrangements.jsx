import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../shared/SectionHeading';
import { motion } from 'framer-motion';

const arrangements = [
  {
    name: 'The Blush Garden',
    price: 65,
    image: 'https://media.base44.com/images/public/69e258a44928ccb51ce237d2/77df6902e_generated_316ad8d1.png',
    tag: 'Bestseller',
  },
  {
    name: 'Sunset Romance',
    price: 85,
    image: 'https://media.base44.com/images/public/69e258a44928ccb51ce237d2/76dacd2b6_generated_ace28d8a.png',
    tag: 'New',
  },
  {
    name: 'Eternal Grace',
    price: 55,
    image: 'https://media.base44.com/images/public/69e258a44928ccb51ce237d2/3519a2d3d_generated_69f44829.png',
    tag: null,
  },
];

export default function FeaturedArrangements() {
  return (
    <section className="py-20 md:py-28 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Featured"
          title="Our Most-Loved Arrangements"
          subtitle="Hand-selected favorites that our customers keep coming back for."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {arrangements.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group"
            >
              <div className="relative aspect-square rounded-xl overflow-hidden mb-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {item.tag && (
                  <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-body font-medium px-3 py-1 rounded-full">
                    {item.tag}
                  </span>
                )}
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground">{item.name}</h3>
              <p className="font-body text-muted-foreground">From ${item.price}</p>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/shop">
            <Button variant="outline" size="lg" className="font-body px-8">
              View All Arrangements <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}