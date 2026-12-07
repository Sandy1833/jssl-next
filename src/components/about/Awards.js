import Reveal from '@/components/ui/Reveal';
import Lines from '@/components/ui/Lines';
import { Download } from '@/components/ui/Icons';
import { awards } from '@/data/about';
import './Awards.css';

export default function Awards() {
  return (
    <section className="ab-awards">
      <div className="wrap">
        <Reveal as="h2" className="ab-h2">
          Awards
          <br />
          &amp; Recognition
        </Reveal>
        <Reveal as="p" className="ab-teal">
          Recognition across safety, people and projects.
        </Reveal>
        <Reveal as="p" className="ab-lead">
          JSSL has received awards and client commendations for safety, workplace excellence and project
          execution.
        </Reveal>

        <div className="aw-grid">
          {awards.map((a, i) => (
            <Reveal as="article" className="aw-card" key={a.num} delay={i * 0.12}>
              <b>{a.num}</b>
              <h4>
                <Lines text={a.title} />
              </h4>
              <small>Awards &amp; Recognition</small>
              <a href={a.href} className="dl" aria-label="Download">
                <Download />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
