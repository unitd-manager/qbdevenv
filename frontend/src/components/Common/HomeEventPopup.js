'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CalendarDays, MapPin, X } from 'lucide-react';
import styles from './HomeEventPopup.module.css';

const SEEN_KEY = 'qbotica-home-event-popup-seen-v4';

export default function HomeEventPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SEEN_KEY)) return undefined;
    } catch (error) {
      console.error('Unable to read home event popup session state:', error);
    }

    const timer = window.setTimeout(() => setIsOpen(true), 1400);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    closeButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        dismissPopup();
        return;
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  function dismissPopup() {
    setIsOpen(false);
    try {
      window.sessionStorage.setItem(SEEN_KEY, 'true');
    } catch (error) {
      console.error('Unable to save home event popup session state:', error);
    }
  }

  if (!isOpen) return null;

  return (
    <div
      className={styles.overlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) dismissPopup();
      }}
    >
      <div className={styles.popupStack}>
        <section
          id="home-event-dialog"
          className={`${styles.dialog} ${styles.awsDialog}`}
          role="dialog"
          aria-modal="false"
          aria-labelledby="home-event-title"
          aria-describedby="home-event-description"
        >
          <div className={styles.content}>
            <button
              ref={closeButtonRef}
              className={styles.closeButton}
              type="button"
              onClick={dismissPopup}
              aria-label="Close event popups"
            >
              <X size={17} />
            </button>

            <div className={styles.eyebrow}>
              <span className={styles.eventIcon}><CalendarDays size={15} aria-hidden="true" /></span>
              <span>AWS RE:INVENT</span>
            </div>
            <h2 id="home-event-title">Explore Qbotica on AWS Marketplace</h2>
            <p id="home-event-description" className={styles.description}>
              Discover our AI-powered automation solutions.
            </p>

            <Link className={styles.cta} href="/aws-landing">
              Explore AWS Marketplace <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section
          id="home-gitex-dialog"
          className={styles.dialog}
          role="dialog"
          aria-modal="false"
          aria-labelledby="home-gitex-title"
          aria-describedby="home-gitex-description"
        >
          <div className={styles.content}>
            <button
              className={styles.closeButton}
              type="button"
              onClick={dismissPopup}
              aria-label="Close event popups"
            >
              <X size={19} />
            </button>

            <div className={styles.eyebrow}>
              <span className={styles.eventIcon}><CalendarDays size={16} aria-hidden="true" /></span>
              <span>GITEX GLOBAL 2026</span>
            </div>
            <h2 id="home-gitex-title">Meet qBotica at GITEX</h2>
            <p id="home-gitex-description" className={styles.description}>
              Visit us December 8-11 at Expo City Dubai.
            </p>

            <div className={styles.locationMeta}>
              <MapPin size={16} aria-hidden="true" />
              <span>India Pavilion | Stand H37-C10</span>
            </div>

            <Link className={styles.cta} href="/gitex-global">
              Explore GITEX <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
