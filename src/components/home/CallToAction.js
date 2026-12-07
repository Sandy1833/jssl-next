import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import { PillArrow } from '@/components/ui/Icons';
import './CallToAction.css';

export default function CallToAction() {
  return (
    <section className="cta" style={{ '--bg': "url('/images/planning.jpg')" }}>
      <div className="wrap">
        <Reveal as="h3">WHAT ARE YOU PLANNING TO BUILD?</Reveal>
        <Reveal as="p" delay={0.12}>
          Tell us about your project, its requirements and the challenges you need to solve.
          <br />
          Our team can help you explore the role structural steel could play in bringing it to life.
        </Reveal>
        <Reveal delay={0.24}>
          <Link href="/contact" className="pill">
            TALK TO OUR TEAM{' '}
            <i>
              <PillArrow />
            </i>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
