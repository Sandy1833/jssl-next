
import Hero from '@/components/home/Hero';
import Strengths from '@/components/home/Strengths';
import ExpertiseBanner from '@/components/home/ExpertiseBanner';
import Projects from '@/components/home/Projects';
import Impact from '@/components/home/Impact';
import Clients from '@/components/home/Clients';
import Testimonials from '@/components/home/Testimonials';
import CallToAction from '@/components/home/CallToAction';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Strengths />
      <ExpertiseBanner />
      <Projects />
      <Impact />
      <Clients />
      <Testimonials />
      <CallToAction />
    </>
  );
}
