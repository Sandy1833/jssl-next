/* eslint-disable @next/next/no-img-element */
import Reveal from '@/components/ui/Reveal';
import { missionVision } from '@/data/about';
import './MissionVision.css';

export default function MissionVision() {
  return (
    <section
      className="ab-mv"
      style={{
        '--bg':
          "linear-gradient(180deg, rgba(10, 22, 71, 0.2) 0%, rgba(10, 22, 71, 0.95) 100%), url('/images/about/dart.jpg')",
      }}
    >
      <div className="wrap">
        <Reveal as="h2" className="ab-h2">
          Mission and Vision
        </Reveal>
        <Reveal as="p" className="ab-sub">
          STRUCTURES SHAPED BY PRECISION
        </Reveal>

        <div className="ab-mv-cards">
          {missionVision.map((m, i) => (
            <Reveal
              as="article"
              key={m.title}
              className={`ab-mv-card${m.red ? ' rvm' : ''}`}
              delay={i * 0.15}
            >
              <img src={m.icon} className="vm-icon" alt="" />
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
