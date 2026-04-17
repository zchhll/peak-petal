import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function CTABanner({
  title = "Ready to Bring Your Vision to Life?",
  subtitle = "Whether it's your wedding day, a corporate event, or a beautiful surprise for someone special — we'd love to help.",
  primaryLabel = "Request a Quote",
  primaryLink = "/weddings#inquiry",
  secondaryLabel = "Shop Flowers",
  secondaryLink = "/shop",
}) {
  return (
    <section className="bg-primary text-primary-foreground py-16 md:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="font-heading text-3xl md:text-4xl font-semibold mb-4">{title}</h2>
        <p className="font-body text-base md:text-lg opacity-80 mb-8 leading-relaxed">{subtitle}</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link to={primaryLink}>
            <Button size="lg" className="bg-background text-foreground hover:bg-background/90 font-body px-8 w-full sm:w-auto">
              {primaryLabel}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
          <Link to={secondaryLink}>
            <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-body px-8 w-full sm:w-auto">
              {secondaryLabel}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}