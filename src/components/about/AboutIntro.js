'use client';

import Reveal from '@/components/ui/Reveal';
import Lines from '@/components/ui/Lines';
import useCountUp from '@/hooks/useCountUp';
import { aboutIntroText, aboutStats } from '@/data/about';
import './AboutIntro.css';

export default function AboutIntro() {
  const [statsRef, progress] = useCountUp({ duration: 1400, threshold: 0.5 });

  return (
    <section className="ab-intro" style={{ '--bg': "url('/images/about/steel-warehouse.jpg')" }}>
      <div className="wrap">
        <Reveal as="p">{aboutIntroText}</Reveal>

        <div ref={statsRef}>
          <Reveal className="ab-stats" delay={0.15}>
            {aboutStats.map((s) => (
              <div key={s.label}>
                <b>
                  {Math.round(s.to * progress)}
                  {s.suffix}
                </b>
                <span>
                  <Lines text={s.label} />
                </span>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
