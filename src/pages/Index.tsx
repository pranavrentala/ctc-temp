import { Layout } from '@/components/layout/Layout';
import { HeroSection } from '@/components/home/HeroSection';
import { NewsSection } from '@/components/home/NewsSection';
import { GallerySection } from '@/components/home/GallerySection';
import { EventsSection } from '@/components/home/EventsSection';

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <NewsSection />
      <GallerySection />
      <EventsSection />
    </Layout>
  );
};

export default Index;
