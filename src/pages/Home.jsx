import Hero from '../components/Hero';
import HomeAbout from '../components/HomeAbout';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials'; 
import FeaturedProjects from '../components/FeaturedProjects';
import CTA from '../components/CTA';
export default function Home() {
  return (
    <div>
      <Hero />
      <HomeAbout />
      <Services />
      <FeaturedProjects />
      <Testimonials />
      <CTA />
    </div>
  );
}