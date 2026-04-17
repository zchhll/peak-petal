import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '../components/shared/SectionHeading';
import CTABanner from '../components/shared/CTABanner';
import { motion } from 'framer-motion';

const services = [
  {
    title: 'Fresh Bouquets',
    price: 'Starting at $35',
    description: 'Hand-tied seasonal bouquets perfect for any occasion. Choose from our curated designs or let us create something unique for you.',
    image: 'https://media.base44.com/images/public/69e258a44928ccb51ce237d2/76dacd2b6_generated_ace28d8a.png',
    link: '/shop',
    cta: 'Shop Bouquets',
  },
  {
    title: 'Custom Arrangements',
    price: 'Starting at $55',
    description: 'Tell us your vision, and we\'ll bring it to life. Custom centerpieces, table arrangements, and one-of-a-kind designs for your home or gift.',
    image: 'https://media.base44.com/images/public/69e258a44928ccb51ce237d2/77df6902e_generated_316ad8d1.png',
    link: '/contact',
    cta: 'Request Custom',
  },
  {
    title: 'Wedding Florals & Bridal Packages',
    price: 'Starting at $1,500',
    description: 'Full-service wedding floral design — from bridal bouquets and boutonnieres to ceremony arches and reception centerpieces. Free consultation included.',
    image: 'https://media.base44.com/images/public/69e258a44928ccb51ce237d2/6a70de427_generated_01dffa0a.png',
    link: '/weddings',
    cta: 'Plan Your Wedding',
  },
  {
    title: 'Event & Corporate Décor',
    price: 'Custom Pricing',
    description: 'Elevate your corporate events, galas, and celebrations with stunning floral installations. We handle design, delivery, setup, and takedown.',
    image: 'https://media.base44.com/images/public/69e258a44928ccb51ce237d2/c18269768_generated_47db6e68.png',
    link: '/weddings',
    cta: 'Get a Quote',
  },
  {
    title: 'Sympathy Arrangements',
    price: 'Starting at $50',
    description: 'Thoughtful, elegant arrangements to honor loved ones. We can deliver directly to funeral homes and services across Utah County.',
    image: 'https://media.base44.com/images/public/69e258a44928ccb51ce237d2/3519a2d3d_generated_69f44829.png',
    link: '/contact',
    cta: 'Order Sympathy',
  },
  {
    title: 'Floral Subscriptions',
    price: 'From $99/month',
    description: 'Fresh flowers delivered to your door or office weekly or monthly. The gift that keeps on blooming — for yourself or someone special.',
    image: 'https://media.base44.com/images/public/69e258a44928ccb51ce237d2/e32d27e9f_generated_917643f6.png',
    link: '/contact',
    cta: 'Subscribe Now',
  },
];

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="bg-muted py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-body text-xs uppercase tracking-[0.2em] font-medium text-primary mb-3 block">Our Services</span>
          <h1 className="font-heading text-4xl md:text-5xl font-semibold text-foreground mb-4">
            Everything in Bloom
          </h1>
          <p className="font-body text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            From a simple "thinking of you" bouquet to a full wedding floral experience — we've got you covered.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16 md:space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
                  index % 2 === 1 ? 'lg:direction-rtl' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="aspect-[4/3] rounded-xl overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <h2 className="font-heading text-2xl md:text-3xl font-semibold text-foreground mb-2">
                    {service.title}
                  </h2>
                  <p className="font-body text-primary font-medium mb-4">{service.price}</p>
                  <p className="font-body text-muted-foreground leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <Link to={service.link}>
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-body px-6">
                      {service.cta} <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Same-Day Delivery Banner */}
      <section className="bg-secondary py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-semibold text-secondary-foreground mb-3">
            Same-Day Local Delivery
          </h2>
          <p className="font-body text-secondary-foreground/80 mb-6">
            Order by 2pm and we'll deliver throughout Utah County the same day. Perfect for last-minute gifts and surprises.
          </p>
          <Link to="/shop">
            <Button className="bg-secondary-foreground text-secondary hover:bg-secondary-foreground/90 font-body px-8">
              Order for Today <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>

      <CTABanner />
    </>
  );
}