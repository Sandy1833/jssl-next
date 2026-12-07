/* eslint-disable @next/next/no-img-element */
import Reveal from '@/components/ui/Reveal';
import { team } from '@/data/about';
import './Team.css';

export default function Team() {
  return (
    <section className="ab-team">
      <div className="wrap">
        <Reveal as="h2" className="ab-h2">
          Our Team
        </Reveal>
        <Reveal as="p" className="ab-team-sub">
          Experience across every part of the business.
        </Reveal>

        <div className="ab-team-grid">
          {team.map((m, i) => (
            <Reveal as="article" className="ab-mem" key={m.name} delay={i * 0.1}>
              <div className="ph">
                <img src={m.image} alt={m.name.replace(/,$/, '')} />
              </div>
              <div className="tx">
                <small>{m.role}</small>
                <h4>{m.name}</h4>
                <p>{m.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
