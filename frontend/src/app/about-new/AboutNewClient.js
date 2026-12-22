'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const WP_UPLOADS = `${(process.env.NEXT_PUBLIC_WP_URL || 'https://qbadevadmin.unitdtechnologies.com').trim().replace(/\/+$/, '')}/wp-content/uploads`;

// Hero background: a real team photo shown in a navy colour scale (replaces the fast montage video).
// To use a different team photo, drop it in /public/assets/images/ and change this path.
const HERO_PHOTO = '/assets/images/aws-ai-competency/hero.webp';

// Photos: existing About page photos, cut out and placed on a shared gray background. LinkedIn links come from the existing About page.
// tier 1 = founder, 2 = executive team, 3 = leadership team.
const leaders = [
  { name: 'Mahesh Vinayagam', title: 'CEO and Founder', tier: 1, photo: '/assets/images/leaders/mahesh-vinayagam.webp', linkedin: 'https://www.linkedin.com/in/maheshvinayagam/' },
  { name: 'Bejoe Mathew', title: 'Chief Strategy Officer', tier: 2, photo: '/assets/images/leaders/bejoe-mathew.webp', linkedin: 'https://www.linkedin.com/in/bejoe-mathew-41450a14b' },
  { name: 'Dominic Bartola', title: 'Chief Marketing Officer', tier: 2, photo: '/assets/images/leaders/dominic-bartola.webp', linkedin: 'https://www.linkedin.com/in/dominicbartola' },
  { name: 'Sathyanarayanan', title: 'Chief Growth Officer', tier: 2, photo: '/assets/images/leaders/sathyanarayanan.webp', linkedin: 'https://www.linkedin.com/in/sethusathya' },
  { name: 'Manu Paul', title: 'Chief Financial Officer', tier: 2, photo: '/assets/images/leaders/manu-paul.webp', linkedin: 'https://www.linkedin.com/in/manu-paul-0730a91' },
  { name: 'Vidyasagar C', title: 'AVP, Operations', tier: 3, photo: '/assets/images/leaders/vidyasagar-c.webp', linkedin: 'https://www.linkedin.com/in/vidyasagarc' },
  { name: 'Russel Alfeche', title: 'Technology Lead, RPA and AI', tier: 3, photo: '/assets/images/leaders/russel-alfeche.webp', linkedin: 'https://www.linkedin.com/in/russel-alfeche' },
  { name: 'Tricia D’souza', title: 'Global HR Manager', tier: 3, photo: '/assets/images/leaders/tricia-dsouza.webp', linkedin: 'https://www.linkedin.com/in/tricia-dsouza' },
  { name: 'Selva', title: 'SVP of Healthcare', tier: 3, photo: '/assets/images/leaders/selva.webp', linkedin: '' },
];
const leaderTiers = [1, 2, 3].map((tier) => leaders.filter((l) => l.tier === tier));

const VALUES = [
  { name: 'Innovative', text: 'We challenge convention and find imaginative approaches to automation.' },
  { name: 'Bold', text: 'We embrace new ideas, explore opportunities and act with courage.' },
  { name: 'Smart', text: 'We combine experience, intelligence and efficiency to work with purpose.' },
  { name: 'Kind', text: 'We value empathy, understanding and inclusive relationships.' },
];

const locations = [
  { country: 'usa', img: `${WP_UPLOADS}/2025/09/nils-huenerfuerst-RcDEbNQsjHU-unsplash-1.webp`, label: 'United States', city: 'Phoenix', region: 'Arizona, USA', tz: 'America/Phoenix' },
  { country: 'india', img: `${WP_UPLOADS}/2025/09/ahamed-sameel-8T7urQLgX6g-unsplash-1.webp`, label: 'India', city: 'Chennai', region: 'Tamil Nadu, India', tz: 'Asia/Kolkata' },
  { country: 'canada', img: `${WP_UPLOADS}/2025/09/quebec-city-skyline-river-with-blue-sky-cloud-2.webp`, label: 'Canada', city: 'New Brunswick', region: 'Canada', tz: 'America/Moncton' },
];

// Draft copy kept until qBotica confirms the milestones
const CHAPTERS = [
  { label: 'Where it started', text: 'Founding story to be added: the year, the place and the idea qBotica was built on.' },
  { label: 'How we grew', text: 'Key milestones to be added: new teams, offices, partnerships and customer wins.' },
  {
    label: 'Where we are today',
    text: 'An Intelligent Automation as a Service provider and UiPath Diamond Partner, building an automation ecosystem for our customers.',
  },
];

const localTime = (date, timeZone) => new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone }).format(date);

function LeaderCard({ leader }) {
  const body = (
    <>
      <span className="leader-photo">
        <img src={leader.photo} alt={leader.name} loading="lazy" width="480" height="480" />
      </span>
      <strong>{leader.name}</strong>
      <small>{leader.title}</small>
      {leader.linkedin ? (
        <span className="leader-li">
          <b>in</b> LinkedIn
        </span>
      ) : null}
    </>
  );
  return leader.linkedin ? (
    <a
      className="leader-card is-link"
      href={leader.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${leader.name}, ${leader.title}: LinkedIn profile (opens in a new tab)`}
    >
      {body}
    </a>
  ) : (
    <div className="leader-card">{body}</div>
  );
}

function OriginTimeline() {
  const [step, setStep] = useState(0);
  const tabRefs = useRef([]);
  const last = CHAPTERS.length - 1;

  const go = (i, focus = false) => {
    const next = Math.max(0, Math.min(i, last));
    setStep(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const onKeyDown = (e, i) => {
    let target;
    if (e.key === 'ArrowRight') target = (i + 1) % CHAPTERS.length;
    else if (e.key === 'ArrowLeft') target = (i - 1 + CHAPTERS.length) % CHAPTERS.length;
    else if (e.key === 'Home') target = 0;
    else if (e.key === 'End') target = last;
    else return;
    e.preventDefault();
    go(target, true);
  };

  return (
    <div className="origin-timeline">
      {/* step-N class drives the orange progress line (no inline styles: blocked by the site CSP) */}
      <div className={`timeline-track step-${step}`} role="tablist" aria-label="Company history">
        {CHAPTERS.map((c, i) => (
          <button
            key={c.label}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            id={`origin-tab-${i}`}
            role="tab"
            aria-selected={i === step}
            aria-controls={`origin-panel-${i}`}
            tabIndex={i === step ? 0 : -1}
            className={i < step ? 'done' : undefined}
            onClick={() => go(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            <span className="timeline-dot" aria-hidden="true" />
            <span className="timeline-label">{c.label}</span>
          </button>
        ))}
      </div>
      <div className="timeline-content">
        {CHAPTERS.map((c, i) => (
          <section
            key={c.label}
            className="timeline-panel"
            role="tabpanel"
            id={`origin-panel-${i}`}
            aria-labelledby={`origin-tab-${i}`}
            tabIndex={0}
            hidden={i !== step}
          >
            <div className="timeline-chapter">
              <h3>{c.label}</h3>
            </div>
            <p>{c.text}</p>
          </section>
        ))}
        <div className="timeline-controls">
          <button type="button" aria-label="Previous chapter" disabled={step === 0} onClick={() => go(step - 1)}>
            ← Previous
          </button>
          <button type="button" aria-label="Next chapter" disabled={step === last} onClick={() => go(step + 1)}>
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AboutNewClient() {
  const [tab, setTab] = useState('programs');
  const [country, setCountry] = useState('usa');
  const [now, setNow] = useState(null);

  // Local times for the location panes, refreshed every 30 seconds
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  const cls = (base, on) => (on ? `${base} active` : base);

  return (
    <div className="qb-about">
      {/* HERO */}
      <section className="hero">
        <img className="hero-photo" src={HERO_PHOTO} alt="" aria-hidden="true" fetchPriority="high" />
        <div className="container">
          <h1>
            Built for innovation
            <br />
            Driven by people
          </h1>
          <p>
            Behind every transformation is a team of people who believe in making work better. Discover the leadership, values, culture and
            community that shape qBotica.
          </p>
          <div className="hero-actions">
            <a className="btn primary" href="#story">
              Discover Our Story ↓
            </a>
            <a className="btn ghost" href="#impact">
              See Our Impact ↓
            </a>
            <a className="btn ghost" href="#origins">
              Discover Our Origins ↓
            </a>
          </div>
          <div className="hero-proof">
            <div className="proof">UiPath Diamond Partner</div>
            <div className="proof">Enterprise automation expertise</div>
            <div className="proof">U.S. + India collaboration</div>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="section scroll" id="story">
        <div className="container">
          <div className="head">
            <h2>Technology moves forward. People make it possible</h2>
          </div>
          <div className="story-grid">
            <article className="panel feature">
              <h3>Enabling organizations to become automation and future ready</h3>
              <p>Our people bring together intelligent automation, AI, practical delivery and the curiosity to rethink how work gets done.</p>
              <div className="tags">
                <span className="tag">Innovation</span>
                <span className="tag">Partnership</span>
                <span className="tag">Execution</span>
              </div>
            </article>
            <article className="panel">
              <h3>Certified. Trusted. Forward-looking</h3>
              <p>qBotica&apos;s UiPath Diamond Partner status reflects its advanced automation practice and technical expertise.</p>
              <p>See how our expertise translates into outcomes for customers.</p>
              <Link className="textlink" href="/customer-success-stories">
                Explore customer success stories ↗
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="section scroll" id="leadership">
        <div className="container">
          <div className="head">
            <h2>Meet the people leading qBotica</h2>
          </div>
          <div className="leader-tree">
            {leaderTiers.map((tier, i) => (
              <div className={`leader-tier tier-${i + 1}`} key={tier[0].name}>
                {tier.map((leader) => (
                  <LeaderCard leader={leader} key={leader.name} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES: one typography-led block */}
      <section className="section scroll" id="values">
        <div className="container">
          <div className="head">
            <h2>Four values, one shared mindset</h2>
          </div>
          <div className="mindset-panel">
            <div className="mindset-words">
              {VALUES.map((v) => (
                <article key={v.name}>
                  <h3>{v.name}</h3>
                  <p>{v.text}</p>
                </article>
              ))}
            </div>
            <div className="mindset-commitment">Together, we turn bold ideas into thoughtful solutions for people</div>
          </div>
        </div>
      </section>

      {/* CULTURE */}
      <section className="section scroll" id="people">
        <div className="container">
          <div className="head">
            <h2>Our culture is something we build together</h2>
          </div>
          <div className="culture-grid">
            <article className="culture">
              <div className="media-placeholder">APPROVED WELLNESS PHOTO</div>
              <div className="body">
                <h3>Well-being &amp; support</h3>
                <p>Internal wellness and learning sessions that support employees as people, not just professionals.</p>
              </div>
            </article>
            <article className="culture">
              <div className="media-placeholder">APPROVED TEAM PHOTO</div>
              <div className="body">
                <h3>Connection &amp; celebration</h3>
                <p>Team activities, cultural moments and opportunities to share personal talents and interests.</p>
              </div>
            </article>
            <article className="culture">
              <div className="media-placeholder">APPROVED MENTORSHIP PHOTO</div>
              <div className="body">
                <h3>Growth &amp; opportunity</h3>
                <p>Mentorship, professional development and a culture of learning and collaboration.</p>
              </div>
            </article>
          </div>
          <div className="panel careers-panel">
            <div>
              <h3>Join our winning team</h3>
              <p>Explore opportunities to grow with qBotica.</p>
            </div>
            <Link className="btn primary" href="/careers">
              Explore Careers ↗
            </Link>
          </div>
        </div>
      </section>

      {/* INCLUSION */}
      <section className="section scroll" id="inclusion">
        <div className="container">
          <div className="head">
            <h2>Different perspectives. Stronger together</h2>
          </div>
          <div aria-label="Inclusion topics" className="tabs" role="tablist">
            <button
              type="button"
              role="tab"
              className="tab"
              id="programs-tab"
              aria-controls="programs"
              aria-selected={tab === 'programs'}
              onClick={() => setTab('programs')}
            >
              Our programs
            </button>
            <button
              type="button"
              role="tab"
              className="tab"
              id="commitment-tab"
              aria-controls="commitment"
              aria-selected={tab === 'commitment'}
              onClick={() => setTab('commitment')}
            >
              Our commitment
            </button>
          </div>
          <div className="tab-panel" id="programs" role="tabpanel" aria-labelledby="programs-tab" hidden={tab !== 'programs'}>
            <div className="initiative-grid">
              <article className="initiative">
                <h3>Women&apos;s Reboot Program</h3>
                <p>Training, mentoring and networking opportunities to support women returning to careers in technology.</p>
              </article>
              <article className="initiative">
                <h3>Employee Resource Groups</h3>
                <p>Voluntary employee-led groups creating space for connection, shared experiences and support.</p>
              </article>
              <article className="initiative">
                <h3>Diverse hiring practices</h3>
                <p>Inclusive recruitment and pathways to experience through internships and apprenticeships.</p>
              </article>
              <article className="initiative">
                <h3>Inclusion training</h3>
                <p>Employee education and conversations designed to build an inclusive, respectful workplace.</p>
              </article>
            </div>
          </div>
          <div className="tab-panel" id="commitment" role="tabpanel" aria-labelledby="commitment-tab" hidden={tab !== 'commitment'}>
            <div className="panel">
              <h3>Inclusion is part of how we work</h3>
              <p>
                qBotica&apos;s existing page describes its commitment to welcoming people across backgrounds, supporting open dialogue, and
                engaging with communities through volunteering and leadership.
              </p>
              <p>This content should retain its original intent and be reviewed with HR before publication.</p>
            </div>
          </div>
          <div className="quote">
            “Diversity and inclusion are not just buzzwords at qBotica, they are the foundation of our success.”
            <small>— Mahesh Vinayagam, CEO of qBotica · Excerpt from existing About Us page</small>
          </div>
        </div>
      </section>

      {/* IMPACT */}
      <section className="section scroll" id="impact">
        <div className="container">
          <div className="head">
            <h2>Making an impact beyond technology</h2>
          </div>
          <div className="community-layout">
            <article className="community-card">
              <h3>Investing in the next generation</h3>
              <p>Mentorship, internships and hands-on learning opportunities connect emerging talent with experience in automation and AI.</p>
              <details className="accordion">
                <summary>How we support emerging talent</summary>
                <p>
                  qBotica&apos;s current About Us page describes guidance for students, young professionals and entrepreneurs, along with
                  internships that provide exposure to real projects.
                </p>
              </details>
            </article>
            <article className="community-card">
              <h3>Connecting opportunity with innovation</h3>
              <p>
                Our current page features YLAI and Arizona State University as examples of qBotica&apos;s commitment to education and
                entrepreneurial development.
              </p>
              <details className="accordion">
                <summary>Explore partnership details</summary>
                <p>
                  YLAI focuses on emerging entrepreneurs. qBotica&apos;s ASU relationship emphasizes mentorship, collaboration and practical
                  exposure to intelligent automation.
                </p>
              </details>
            </article>
          </div>
          <div className="panel stories-panel">
            <h3>Community stories worth sharing</h3>
            <p>
              As verified U.S. and India CSR activities become available, this area can feature three rotating stories with approved
              photographs, short captions and links to deeper coverage. This avoids turning About Us into an endless events archive.
            </p>
            <div className="tags">
              {['Volunteering', 'Mentorship', 'Education'].map((t) => (
                <span key={t} className="tag light">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LOCATIONS: hover, click or focus expands a pane and shows its live local time */}
      <section className="section scroll" id="locations">
        <div className="container">
          <div className="head">
            <h2>Connected across locations and teams</h2>
          </div>
          <div className="loc-stage">
            {locations.map((loc) => (
              <button
                key={loc.country}
                type="button"
                className={cls('loc-pane', country === loc.country)}
                aria-pressed={country === loc.country}
                onClick={() => setCountry(loc.country)}
                onMouseEnter={() => setCountry(loc.country)}
                onFocus={() => setCountry(loc.country)}
              >
                <img src={loc.img} alt="" loading="lazy" />
                <span className="loc-shade" />
                <span className="loc-top">
                  <span className="loc-pill">{loc.label}</span>
                  <span className="loc-time">
                    <b>{now ? localTime(now, loc.tz) : '--:--'}</b>
                    <small>Local time</small>
                  </span>
                </span>
                <span className="loc-bottom">
                  <span className="loc-city">{loc.city}</span>
                  <span className="loc-region">{loc.region}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ORIGINS: interactive timeline */}
      <section className="section scroll" id="origins">
        <div className="container">
          <div className="head">
            <h2>From vision to impact</h2>
          </div>
          <OriginTimeline />
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="footer-cta">
        <div className="container">
          <h2>
            See what our people
            <br />
            make possible
          </h2>
          <p>
            From company culture to real customer outcomes, discover how qBotica turns ambitious ideas into meaningful execution.
          </p>
          <div className="hero-actions">
            <Link className="btn primary" href="/customer-success-stories">
              Customer Stories ↗
            </Link>
            <Link className="btn ghost" href="/newsroom">
              Newsroom ↗
            </Link>
            <Link className="btn ghost" href="/careers">
              Careers ↗
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
