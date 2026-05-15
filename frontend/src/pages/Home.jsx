import React from 'react';
import HeroSlider from '../components/home/HeroSlider';
import FeaturedProducts from '../components/home/FeaturedProducts';
import StatsCounter from '../components/home/StatsCounter';
import TestimonialsCarousel from '../components/home/TestimonialsCarousel';
import AuthorizedBadges from '../components/home/AuthorizedBadges';
import WelcomeSection from '../components/home/WelcomeSection';
import CTASection from '../components/home/CTASection';

import CategoryCards from '../components/home/CategoryCards';

const Home = () => {
  return (
    <div className="overflow-hidden">
      <HeroSlider />
      <WelcomeSection />
      <CategoryCards />
      <FeaturedProducts />
      <StatsCounter />
      <TestimonialsCarousel />
      <CTASection />
    </div>
  );
};

export default Home;
