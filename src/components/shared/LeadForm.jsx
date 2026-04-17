import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { base44 } from '@/api/base44Client';
import { toast } from 'sonner';
import { Send, Loader2 } from 'lucide-react';

const budgetOptions = [
  { value: 'under_500', label: 'Under $500' },
  { value: '500_1000', label: '$500 – $1,000' },
  { value: '1000_2500', label: '$1,000 – $2,500' },
  { value: '2500_5000', label: '$2,500 – $5,000' },
  { value: '5000_plus', label: '$5,000+' },
];

const typeOptions = [
  { value: 'wedding', label: 'Wedding' },
  { value: 'event', label: 'Event / Party' },
  { value: 'corporate', label: 'Corporate / Business' },
  { value: 'general', label: 'General Inquiry' },
  { value: 'order', label: 'Custom Order' },
];

export default function LeadForm({ sourcePage = 'general', defaultType, compact = false }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    type: defaultType || '',
    event_date: '',
    budget: '',
    guest_count: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await base44.entities.Lead.create({
      ...formData,
      source_page: sourcePage,
    });
    setLoading(false);
    setSubmitted(true);
    toast.success('Thank you! We\'ll be in touch within 24 hours.');
  };

  if (submitted) {
    return (
      <div className="text-center py-12 px-6">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Send className="w-7 h-7 text-primary" />
        </div>
        <h3 className="font-heading text-2xl font-semibold text-foreground mb-2">
          We Got Your Message!
        </h3>
        <p className="font-body text-muted-foreground max-w-sm mx-auto">
          Our team will reach out within 24 hours. In the meantime, feel free to call us at{' '}
          <a href="tel:8015550187" className="text-primary font-medium">(801) 555-0187</a>.
        </p>
      </div>
    );
  }

  const showEventFields = ['wedding', 'event', 'corporate'].includes(formData.type);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="font-body text-sm">Full Name *</Label>
          <Input
            required
            value={formData.name}
            onChange={(e) => update('name', e.target.value)}
            placeholder="Your name"
            className="font-body"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="font-body text-sm">Email *</Label>
          <Input
            required
            type="email"
            value={formData.email}
            onChange={(e) => update('email', e.target.value)}
            placeholder="you@email.com"
            className="font-body"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label className="font-body text-sm">Phone</Label>
          <Input
            type="tel"
            value={formData.phone}
            onChange={(e) => update('phone', e.target.value)}
            placeholder="(801) 555-0187"
            className="font-body"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="font-body text-sm">Inquiry Type</Label>
          <Select value={formData.type} onValueChange={(v) => update('type', v)}>
            <SelectTrigger className="font-body">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              {typeOptions.map(opt => (
                <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {showEventFields && !compact && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <Label className="font-body text-sm">Event Date</Label>
            <Input
              type="date"
              value={formData.event_date}
              onChange={(e) => update('event_date', e.target.value)}
              className="font-body"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="font-body text-sm">Guest Count</Label>
            <Input
              value={formData.guest_count}
              onChange={(e) => update('guest_count', e.target.value)}
              placeholder="~150"
              className="font-body"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="font-body text-sm">Budget Range</Label>
            <Select value={formData.budget} onValueChange={(v) => update('budget', v)}>
              <SelectTrigger className="font-body">
                <SelectValue placeholder="Select budget" />
              </SelectTrigger>
              <SelectContent>
                {budgetOptions.map(opt => (
                  <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      )}

      <div className="space-y-1.5">
        <Label className="font-body text-sm">Message</Label>
        <Textarea
          value={formData.message}
          onChange={(e) => update('message', e.target.value)}
          placeholder="Tell us about your vision..."
          className="font-body min-h-[100px]"
        />
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-body text-base py-6"
      >
        {loading ? (
          <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending...</>
        ) : (
          <>Send Inquiry <Send className="w-4 h-4 ml-2" /></>
        )}
      </Button>
    </form>
  );
}