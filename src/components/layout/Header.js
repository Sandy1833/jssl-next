'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Caret } from '@/components/ui/Icons';
import { SITE, aboutMenu, mainNav } from '@/data/site';
import './Header.css';

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const subRef = useRef(null);

  const isActive = (href) => pathname === href || pathname.startsWith(href + '/');
  const aboutActive = pathname === '/about-us' || aboutMenu.some((l) => isActive(l.href));

  const closeAll = () => {
    setMenuOpen(false);
    setSubOpen(false);
  };

  // close dropdown on outside click / Escape
  useEffect(() => {
    const onClick = (e) => {
      if (subRef.current && !subRef.current.contains(e.target)) setSubOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setSubOpen(false);
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  // mobile / touch: tap opens the accordion; desktop: link goes to /about-us, hover opens the dropdown
  const onSubToggle = (e) => {
    const touchNav = window.innerWidth <= 1000 || window.matchMedia('(hover: none)').matches;
    if (touchNav) {
      e.preventDefault();
      setSubOpen((o) => !o);
    }
  };

  const toggleBurger = () => {
    if (!menuOpen) setSubOpen(false);
    setMenuOpen(!menuOpen);
  };

  return (
    <header className="site-header">
      <div className="wrap nav">
        <Link href="/" className="logo" aria-label="JSSL" onClick={closeAll}>
          <img src={SITE.logo} alt="" />
        </Link>

        <nav className={`menu${menuOpen ? ' open' : ''}`} id="menu" aria-label="Main">
          <div className={`has-sub${subOpen ? ' open' : ''}`} ref={subRef}>
            <Link
              href="/about-us"
              className={`sub-toggle${aboutActive ? ' active' : ''}`}
              aria-haspopup="true"
              aria-expanded={subOpen}
              onClick={onSubToggle}
            >
              ABOUT US <Caret />
            </Link>
            <ul className="submenu">
              {aboutMenu.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={isActive(l.href) ? 'active' : undefined} onClick={closeAll}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {mainNav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={isActive(l.href) ? 'active' : undefined}
              onClick={closeAll}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className={`burger${menuOpen ? ' open' : ''}`}
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={toggleBurger}
        >
          <i />
          <i />
          <i />
        </button>
      </div>
    </header>
  );
}
