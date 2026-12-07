'use client';

import { useEffect, useState } from 'react';

// Footer is a server component, and reading the current date there is not allowed
// while prerendering. This tiny client component shows the live year instead.
// The initial value is used for the prerendered HTML; update it once a year if you like.
const FALLBACK_YEAR = 2026;

export default function CurrentYear() {
  const [year, setYear] = useState(FALLBACK_YEAR);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <>{year}</>;
}
