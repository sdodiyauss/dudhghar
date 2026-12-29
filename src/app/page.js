import HeroSection from '@/components/home/HeroSection';
import TrustIndicators from '@/components/home/TrustIndicators';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import HowItWorks from '@/components/home/HowItWorks';
import SubscriptionBanner from '@/components/home/SubscriptionBanner';
import DairyShowcase from '@/components/home/DairyShowcase';
import TestimonialSlider from '@/components/home/TestimonialSlider';
import FAQAccordion from '@/components/home/FAQAccordion';
import NewsletterSection from '@/components/home/NewsletterSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustIndicators />
      <FeaturedProducts />
      <WhyChooseUs />
      <HowItWorks />
      <SubscriptionBanner />
      <DairyShowcase />
      <TestimonialSlider />
      <FAQAccordion />
      <NewsletterSection />
    </>
  );
}
