import Hero from '@/components/home/Hero';
import SearchBar from '@/components/home/SearchBar';
import VideoSection from '@/components/home/VideoSection';
import Categories from '@/components/home/Categories';
import FeaturedListings from '@/components/home/FeaturedListings';
import PopularParts from '@/components/home/PopularParts';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import HowItWorks from '@/components/home/HowItWorks';
import FooterBanner from '@/components/home/Footer-Banner';
import { HomeScrollRail, ScrollSection } from '@/components/motion/ScrollExperience';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HomeScrollRail />

      <div id="hero">
        <Hero />
      </div>

      <SearchBar />

      <ScrollSection id="horsepower">
        <VideoSection />
      </ScrollSection>

      <ScrollSection id="categories">
        <Categories />
      </ScrollSection>

      <ScrollSection id="featured">
        <FeaturedListings />
      </ScrollSection>

      <ScrollSection id="parts">
        <PopularParts />
      </ScrollSection>

      <ScrollSection id="why">
        <WhyChooseUs />
      </ScrollSection>

      <ScrollSection id="how">
        <HowItWorks />
      </ScrollSection>

      <div id="cta">
        <FooterBanner />
      </div>
    </div>
  );
}
