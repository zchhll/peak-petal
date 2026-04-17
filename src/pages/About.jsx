import React from "react";
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, MapPin, Heart, Leaf } from 'lucide-react';
import SectionHeading from '../components/shared/SectionHeading';
import CTABanner from '../components/shared/CTABanner';
import { motion } from 'framer-motion';

const values = [
  {
    icon: Heart,
    title: 'Made With Love',
    description: 'Every arrangement is handcrafted by our team with the same care and passion as the first bouquet we ever made.',
  },
  {
    icon: Leaf,
    title: 'Locally Sourced',
    description: 'We partner with local Utah growers whenever possible, bringing you the freshest seasonal blooms.',
  },
  {
    icon: MapPin,
    title: 'Community First',
    description: "We're proud to be part of the Orem community, supporting local events and spreading joy one arrangement at a time.",
  },
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[50vh] md:min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://media.base44.com/images/public/69e258a44928ccb51ce237d2/d2ffda86d_generated_b8c0c50d.png"
            alt="Peak & Petal flower shop exterior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/20 to-transparent" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center py-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-heading text-4xl md:text-5xl font-semibold text-background mb-4">
              Our Story
            </h1>
            <p className="font-body text-base md:text-lg text-background/80 max-w-xl mx-auto leading-relaxed">
              A little flower shop with big dreams — and even bigger bouquets.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                <img
                  src="https://media.base44.com/images/public/69e258a44928ccb51ce237d2/1a3b8f579_generated_c098a156.png"
                  alt="Our founder arranging flowers"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="font-body text-xs uppercase tracking-[0.2em] font-medium text-primary mb-3 block">
                About Us
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-6">
                Where Passion Meets Petals
              </h2>
              <div className="space-y-4 font-body text-muted-foreground leading-relaxed">
                <p>
                  Peak & Petal Floral Co. was born from a simple love of flowers and a dream of creating
                  something beautiful for the people of Utah County. What started as a small project in our
                  founder's kitchen has grown into Orem's go-to boutique florist.
                </p>
                <p>
                  We believe flowers have the power to transform a moment — whether it's a bride's first
                  look at her bouquet, a surprise delivery that makes someone's day, or an elegant centerpiece
                  that brings a room together.
                </p>
                <p>
                  Every arrangement that leaves our shop is made by hand with fresh, seasonal blooms and a
                  whole lot of heart. We're not just a flower shop — we're your neighbors, your creative
                  partners, and your biggest cheerleaders on life's most important occasions.
                </p>
              </div>
              <Link to="/contact">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-body px-6 mt-6">
                  Get in Touch <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="What We Believe"
            title="Built on Love, Trust, and Beautiful Blooms"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, index) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <v.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{v.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title="Let's Create Something Beautiful Together"
        subtitle="Whether you're planning a wedding, need a weekly flower delivery, or just want to brighten someone's day — we're here for you."
      />
    </>
  );
}