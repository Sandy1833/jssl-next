import AboutHero from '@/components/about/AboutHero';
import AboutIntro from '@/components/about/AboutIntro';
import MissionVision from '@/components/about/MissionVision';
import CoreValues from '@/components/about/CoreValues';
import ValueProposition from '@/components/about/ValueProposition';
import Team from '@/components/about/Team';
import Awards from '@/components/about/Awards';
import Csr from '@/components/about/Csr';
import Ehs from '@/components/about/Ehs';
import Rdso from '@/components/about/Rdso';
import Gallery from '@/components/about/Gallery';

export const metadata = {
  title: 'About Us | JSSL - JSW Severfield Structures Limited',
};

export default function AboutUsPage() {
  return (
    <>
      <AboutHero />
      <AboutIntro />
      <MissionVision />
      <CoreValues />
      <ValueProposition />
      <Team />
      <Awards />
      <Csr />
      <Ehs />
      <Rdso />
      <Gallery />
    </>
  );
}
