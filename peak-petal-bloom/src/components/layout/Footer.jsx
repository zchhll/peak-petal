import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';
import { toast } from 'sonner';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    await base44.entities.NewsletterSubscriber.create({ email, source: 'footer' });
    setEmail('');
    setLoading(false);
    toast.success('Thank you! You\'re now on our list for exclusive deals.');
  };

  return (
    <footer className="bg-foreground text-background/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-2xl font-semibold text-background mb-4">
              Peak & Petal
            </h3>
            <p className="font-body text-sm text-background/60 leading-relaxed mb-6">
              Utah County's boutique florist, crafting beautiful arrangements 
              for life's most meaningful moments.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-background/50 hover:text-background transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-background/50 hover:text-background transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-medium text-background mb-4">Quick Links</h4>
            <div className="space-y-2.5 font-body text-sm">
              <Link to="/services" className="block text-background/60 hover:text-background transition-colors">Our Services</Link>
              <Link to="/weddings" className="block text-background/60 hover:text-background transition-colors">Weddings & Events</Link>
              <Link to="/shop" className="block text-background/60 hover:text-background transition-colors">Shop Flowers</Link>
              <Link to="/about" className="block text-background/60 hover:text-background transition-colors">About Us</Link>
              <Link to="/contact" className="block text-background/60 hover:text-background transition-colors">Contact</Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-medium text-background mb-4">Visit Us</h4>
            <div className="space-y-3 font-body text-sm text-background/60">
              <a href="https://maps.google.com/?q=842+State+Street+Orem+UT+84097" target="_blank" rel="noopener noreferrer" className="flex items-start gap-2.5 hover:text-background transition-colors">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>842 State Street<br />Orem, UT 84097</span>
              </a>
              <a href="tel:8015550187" className="flex items-center gap-2.5 hover:text-background transition-colors">
                <Phone className="w-4 h-4 shrink-0" />
                <span>(801) 555-0187</span>
              </a>
              <a href="mailto:hello@peakandpetal.com" className="flex items-center gap-2.5 hover:text-background transition-colors">
                <Mail className="w-4 h-4 shrink-0" />
                <span>hello@peakandpetal.com</span>
              </a>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 mt-0.5 shrink-0" />
                <span>Mon–Sat 9am–6pm<br />Sun 11am–4pm</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-heading text-lg font-medium text-background mb-4">Stay in Bloom</h4>
            <p className="font-body text-sm text-background/60 mb-4">
              Get seasonal specials, arrangement ideas, and exclusive offers.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-background/10 border-background/20 text-background placeholder:text-background/40 font-body text-sm"
              />
              <Button
                type="submit"
                disabled={loading}
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-body text-sm px-4 shrink-0"
              >
                {loading ? '...' : 'Join'}
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 text-center">
          <p className="font-body text-xs text-background/40">
            © {new Date().getFullYear()} Peak & Petal Floral Co. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}