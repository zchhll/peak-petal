import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SectionHeading from '../components/shared/SectionHeading';
import LeadForm from '../components/shared/LeadForm';
import { motion } from 'framer-motion';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Our Shop',
    details: '842 State Street\nOrem, UT 84097',
    action: { label: 'Get Directions', href: 'https://maps.google.com/?q=842+State+Street+Orem+UT+84097' },
  },
  {
    icon: Phone,
    title: 'Call or Text Us',
    details: '(801) 555-0187',
    action: { label: 'Call Now', href: 'tel:8015550187' },
  },
  {
    icon: Mail,
    title: 'Email',
    details: 'hello@peakandpetal.com',
    action: { label: 'Send Email', href: 'mailto:hello@peakandpetal.com' },
  },
  {
    icon: Clock,
    title: 'Hours',
    details: 'Mon–Sat: 9am–6pm\nSun: 11am–4pm',
    action: null,
  },
];

export default function Contact() {
  return (
    <>
      {/* Hero */}
      <section className="bg-muted py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="font-body text-xs uppercase tracking-[0.2em] font-medium text-primary mb-3 block">Contact</span>
          <h1 className="font-heading text-4xl md:text-5xl font-semibold text-foreground mb-4">
            Let's Talk Flowers
          </h1>
          <p className="font-body text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Have a question, want to place an order, or ready to plan your event? We're just a call, text, or form away.
          </p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
            {/* Info */}
            <div className="lg:col-span-2 space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <info.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-foreground mb-1">{info.title}</h3>
                    <p className="font-body text-sm text-muted-foreground whitespace-pre-line">{info.details}</p>
                    {info.action && (
                      <a
                        href={info.action.href}
                        target={info.action.href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="font-body text-sm text-primary font-medium mt-1 inline-block hover:underline"
                      >
                        {info.action.label} →
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Text Us CTA */}
              <div className="bg-secondary rounded-xl p-6 mt-4">
                <div className="flex items-center gap-3 mb-3">
                  <MessageCircle className="w-5 h-5 text-secondary-foreground" />
                  <h3 className="font-heading text-base font-semibold text-secondary-foreground">Prefer to Text?</h3>
                </div>
                <p className="font-body text-sm text-secondary-foreground/80 mb-4">
                  We know you're busy. Send us a text with what you need and we'll respond quickly!
                </p>
                <a href="sms:8015550187">
                  <Button className="bg-secondary-foreground text-secondary hover:bg-secondary-foreground/90 font-body text-sm">
                    Text (801) 555-0187
                  </Button>
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-card rounded-xl p-6 md:p-8 border border-border/50 shadow-sm">
                <h2 className="font-heading text-xl font-semibold text-foreground mb-1">Send Us a Message</h2>
                <p className="font-body text-sm text-muted-foreground mb-6">We'll get back to you within 24 hours.</p>
                <LeadForm sourcePage="contact" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-[350px] md:h-[450px] bg-muted">
        <iframe
          title="Peak & Petal Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3045.8!2d-111.6946!3d40.2969!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDE3JzQ4LjgiTiAxMTHCsDQxJzQwLjgiVw!5e0!3m2!1sen!2sus!4v1"
          className="w-full h-full border-0"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}