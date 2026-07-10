'use client';

import dynamic from 'next/dynamic';

// Loaded client-side only — prevents hydration mismatch caused by
// browser extensions (e.g. form fillers) injecting attributes into
// form elements after SSR but before React hydration.
const Contact = dynamic(() => import('./Contact'), { ssr: false });

export default function ContactClient() {
  return <Contact />;
}
