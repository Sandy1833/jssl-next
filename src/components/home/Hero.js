import Reveal from '@/components/ui/Reveal';
import Lines from '@/components/ui/Lines';
import { heroStats } from '@/data/home';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" style={{ '--bg': "url('/images/skyline.jpg')" }}>
      <div className="wrap hero-copy">
        <Reveal as="h1" delay={0.1}>
          Built for what comes next.
        </Reveal>
        <Reveal as="p" delay={0.25}>
          From ambitious buildings to complex industrial facilities,
          <br />
          discover what we bring to life.
        </Reveal>
      </div>

      <div className="hero-stats">
        <div className="wrap stats3">
          {heroStats.map((s, i) => (
            <Reveal key={s.value} delay={0.4 + i * 0.12}>
              <b>{s.value}</b>
              <span>
                <Lines text={s.label} />
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
