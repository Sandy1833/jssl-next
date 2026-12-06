/* eslint-disable @next/next/no-img-element */
import { Fragment } from 'react';
import Link from 'next/link';
import { Facebook, Instagram, LinkedIn, XIcon } from '@/components/ui/Icons';
import CurrentYear from '@/components/ui/CurrentYear';
import { SITE, footerColumns, legalLinks } from '@/data/site';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap fgrid">
        <div className="fbrand">
          <Link href="/" className="logo" aria-label="JSSL">
            <img src={SITE.logo} alt="" />
          </Link>
          <strong>{SITE.name}</strong>
          <address>
            {SITE.address.map((line, i) => (
              <Fragment key={line}>
                {line}
                {i < SITE.address.length - 1 && <br />}
              </Fragment>
            ))}
          </address>
          <p>
            CONTACT: {SITE.phone} &nbsp;|&nbsp; EMAIL: {SITE.email}
          </p>
        </div>

        <nav className="fcols" aria-label="Footer">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <b>{col.title}</b>
              {col.links.map((l) => (
                <Link key={l.label} href={l.href}>
                  {l.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      </div>

      <div className="wrap fbot">
        <p>
          © <CurrentYear /> · {SITE.name} ALL RIGHTS RESERVED.{' '}
          {legalLinks.map((l, i) => (
            <Fragment key={l.label}>
              <Link href={l.href}>{l.label}</Link>
              {i < legalLinks.length - 1 && ' | '}
            </Fragment>
          ))}
          <br />
          SITE CREATED BY CONCEPT
        </p>
        <div className="soc">
          <a href="#" aria-label="Facebook">
            <Facebook />
          </a>
          <a href="#" aria-label="Instagram">
            <Instagram />
          </a>
          <a href="#" aria-label="LinkedIn">
            <LinkedIn />
          </a>
          <a href="#" aria-label="X">
            <XIcon />
          </a>
        </div>
      </div>
      <div className="redline" />
    </footer>
  );
}
