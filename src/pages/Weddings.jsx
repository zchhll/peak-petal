import React, { useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SectionHeading from '../components/shared/SectionHeading';
import WeddingGallery from '../components/weddings/WeddingGallery';
import WeddingPackages from '../components/weddings/WeddingPackages';
import LeadForm from '../components/shared/LeadForm';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function Weddings() {
  const formRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    if (location.hash === '#inquiry' && formRef.current) {
      setTimeout(() => {
        formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    }
  }, [location]);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[60vh] md:min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://media.base44.com/images/public/69e258a44928ccb51ce237d2/f5047e28f_generated_80cfbab7.png"
            alt="Beautiful wedding ceremony floral arch"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/30 to-foreground/10" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center py-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Heart className="w-8 h-8 text-secondary mx-auto mb-4" />
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-semibold text-background mb-4">
              Wedding & Event Florals
            </h1>
            <p className="font-body text-base md:text-lg text-background/80 max-w-xl mx-auto mb-8 leading-relaxed">
              From the bridal bouquet to the last centerpiece, we design unforgettable floral moments for your most important day.
            </p>
            <button
              onClick={scrollToForm}
              className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90 font-body text-base px-8 py-3 rounded-md transition-colors"
            >
              Start Planning <Heart className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Packages"
            title="Wedding Floral Packages"
            subtitle="Every package is fully customizable. Start with a base and build your dream design."
          />
          <WeddingPackages onScrollToForm={scrollToForm} />
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            label="Our Work"
            title="A Glimpse of Our Wedding Designs"
            subtitle="Each wedding is unique — browse some of our favorite designs from past seasons."
          />
          <WeddingGallery />
        </div>
      </section>

      {/* Process */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="How It Works"
            title="From Inquiry to 'I Do'"
            subtitle="Our simple process makes wedding floral planning a joy, not a stress."
          />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Inquire', desc: 'Fill out our form and tell us about your vision.' },
              { step: '02', title: 'Consult', desc: 'We meet (in person or virtually) to discuss every detail.' },
              { step: '03', title: 'Design', desc: 'We create a custom proposal with mood boards and pricing.' },
              { step: '04', title: 'Celebrate', desc: 'We deliver, setup, and make your day absolutely stunning.' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <span className="font-heading text-3xl font-semibold text-primary/20">{item.step}</span>
                <h3 className="font-heading text-lg font-semibold text-foreground mt-2 mb-1">{item.title}</h3>
                <p className="font-body text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section ref={formRef} id="inquiry" className="py-16 md:py-24 bg-muted">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <SectionHeading
            label="Let's Talk"
            title="Request Your Wedding Consultation"
            subtitle="Tell us about your dream day and we'll reach out within 24 hours to schedule a free consultation."
          />
          <div className="bg-card rounded-xl p-6 md:p-8 border border-border/50 shadow-sm">
            <LeadForm sourcePage="weddings" defaultType="wedding" />
          </div>
        </div>
      </section>
    </>
  );
}