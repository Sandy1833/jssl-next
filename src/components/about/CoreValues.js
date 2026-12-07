/* eslint-disable @next/next/no-img-element */
import Reveal from '@/components/ui/Reveal';
import Lines from '@/components/ui/Lines';
import { coreValues } from '@/data/about';
import './CoreValues.css';

export default function CoreValues() {
  return (
    <section className="ab-core">
      <div className="wrap">
        <Reveal as="h2" className="ab-h2">
          Core Values
        </Reveal>
        <Reveal className="ab-vals" delay={0.15}>
          {coreValues.map((v) => (
            <div className="ab-val" key={v.label}>
              <img src={v.icon} alt="" />
              <span>
                <Lines text={v.label} />
              </span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
