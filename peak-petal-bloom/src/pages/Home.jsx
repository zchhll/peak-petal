import React from 'react';
import HeroSection from '../components/home/HeroSection';
import ServicesPreview from '../components/home/ServicesPreview';
import WeddingHighlight from '../components/home/WeddingHighlight';
import FeaturedArrangements from '../components/home/FeaturedArrangements';
import TestimonialSection from '../components/home/TestimonialSection';
import CTABanner from '../components/shared/CTABanner';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesPreview />
      <WeddingHighlight />
      <FeaturedArrangements />
      <TestimonialSection />
      <CTABanner />
    </>
  );
}