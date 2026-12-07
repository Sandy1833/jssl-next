import Link from 'next/link';
import Reveal from '@/components/ui/Reveal';
import { ArrowRight } from '@/components/ui/Icons';
import './Rdso.css';

export default function Rdso() {
  return (
    <section className="ab-rdso" style={{ '--bg': "url('/images/about/rdso.jpg')" }}>
      <div className="wrap">
        <Reveal as="h2" className="ab-h2">
          Vendor
          <br />
          Approval RDSO
        </Reveal>
        <Reveal>
          <Link href="#" className="pill">
            KNOW MORE{' '}
            <i>
              <ArrowRight />
            </i>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
