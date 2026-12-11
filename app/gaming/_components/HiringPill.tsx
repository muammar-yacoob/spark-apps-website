'use client';

import { X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import styles from '../gaming.module.css';

const DISMISS_KEY = 'spark-gaming-hiring-dismissed';

/**
 * The floating "We're Hiring!" pill, rebuilt so it actually appears.
 *
 * The old site had the markup for this and nothing that ever unhid it or
 * filled in the role names, and its close handler was never defined, so the
 * banner shipped dead for the whole life of the site. Here it renders only
 * when a vacancy is open, names the roles, links to the careers page, and
 * stays dismissed for the rest of the browser's session.
 */
export function HiringPill({ roles }: { roles: string[] }) {
  /* Starts hidden and appears after mount, so the server HTML and the first
     client render agree whether or not it was dismissed. */
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (roles.length === 0) return;
    try {
      if (sessionStorage.getItem(DISMISS_KEY)) return;
    } catch {
      // Private mode or blocked site data: show it, same as a first visit.
    }
    setShow(true);
  }, [roles.length]);

  if (!show) return null;

  function dismiss() {
    setShow(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      // Nothing to do; it is hidden for this page view either way.
    }
  }

  return (
    <div className="fixed top-20 right-4 z-30 sm:right-6">
      <div className={styles.hiringPill}>
        <span className={styles.hiringDot} aria-hidden="true" />
        <Link href="/gaming/careers" className="min-w-0 leading-tight">
          <span className="block text-[0.85em]">We&rsquo;re Hiring!</span>
          <span className="block truncate text-[0.75em] opacity-80">{roles.join(', ')}</span>
        </Link>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss"
          className="ml-auto flex-shrink-0 rounded p-1 transition-colors hover:bg-black/10"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
