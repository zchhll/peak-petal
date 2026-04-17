import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Calendar, Building2, Truck, ArrowRight } from 'lucide-react';
import SectionHeading from '../shared/SectionHeading';
import { motion } from 'framer-motion';

const services = [
  {
    icon: Heart,
    title: 'Wedding Florals',
    description: 'Bridal bouquets, ceremony arches, centerpieces, and complete floral design for your dream day.',
    link: '/weddings',
    cta: 'Learn More',
  },
  {
    icon: Calendar,
    title: 'Event & Corporate',
    description: 'Stunning arrangements for galas, corporate events, launches, and every celebration in between.',
    link: '/weddings',
    cta: 'Get a Quote',
  },
  {
    icon: Building2,
    title: 'Custom Arrangements',
    description: 'Hand-crafted bouquets and arrangements for birthdays, anniversaries, or just because.',
    link: '/shop',
    cta: 'Shop Now',
  },
  {
    icon: Truck,
    title: 'Same-Day Delivery',
    description: 'Need flowers fast? We deliver throughout Utah County the same day — order by 2pm.',
    link: '/shop',
    cta: 'Order Today',
  },
];

export default function ServicesPreview() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="What We Do"
          title="Flowers for Every Occasion"
          subtitle="From intimate bouquets to grand event installations, we bring your floral vision to life."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to={service.link}
                className="group block p-6 rounded-xl bg-card border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300 h-full"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">{service.description}</p>
                <span className="font-body text-sm text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                  {service.cta} <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}