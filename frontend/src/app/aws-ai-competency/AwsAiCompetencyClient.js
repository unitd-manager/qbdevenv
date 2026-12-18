'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react';

const IMG = '/assets/images/aws-ai-competency';
const BOOK_URL = 'https://app.apollo.io/#/meet/1zq-kmx-inc/qBotica-connect';
const MARKETPLACE_URL = 'https://aws.amazon.com/marketplace/seller-profile?id=seller-u2aegzuu6ijgq';
const AWS_BLOG_URL =
  'https://aws.amazon.com/blogs/apn/say-hello-to-156-new-aws-competency-and-msp-partners-added-in-november/';

// News section is hidden for now (only two items, both repeated elsewhere on the page).
// Set to true and add items to NEWS when more AWS announcements arrive.
const SHOW_NEWS = false;
// Add new items at the TOP
const NEWS = [
  {
    type: 'Competency',
    date: 'Nov 2026',
    title: 'qBotica achieves the AWS AI Competency',
    text: 'Listed by AWS under Generative AI Applications, North America.',
    url: AWS_BLOG_URL,
    label: 'Read the AWS post',
  },
  {
    type: 'Marketplace',
    date: 'AWS Marketplace',
    title: 'Intelligent Spot Sourcing is listed',
    text: 'Agentic AI for carrier selection, spot rate prediction and freight tendering.',
    url: 'https://aws.amazon.com/marketplace/pp/prodview-p4cy52n2zioy4',
    label: 'View the listing',
  },
];

// HubSpot form: set both in .env to connect the lead form
const HUBSPOT_PORTAL_ID = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID || '';
const HUBSPOT_FORM_ID = process.env.NEXT_PUBLIC_HUBSPOT_AWS_FORM_ID || '';

const BADGES = [
  {
    img: `${IMG}/badge-ai-competency.svg`,
    alt: 'AWS Partner: AI Software Competency',
    title: 'AI Software Competency',
    text: 'Validated by AWS for Generative AI Applications in North America, announced in AWS’s November 2026 Competency list.',
  },
  {
    img: `${IMG}/badge-select-tier.svg`,
    alt: 'AWS Partner: Select Tier Services',
    title: 'Select Tier Services',
    text: 'qBotica’s tier in the AWS Partner Network services path.',
  },
  {
    img: `${IMG}/badge-qualified-software.svg`,
    alt: 'AWS Qualified Software',
    title: 'Qualified Software',
    text: 'qBotica software that has been through AWS’s qualification review.',
  },
];

const MARQUEE = [
  'AWS AI Competency: Generative AI Applications',
  'AWS Partner: Select Tier Services',
  'AWS Qualified Software',
  'Built on Amazon Bedrock',
  'Listed on AWS Marketplace',
];

const ARCH = [
  {
    title: 'Edge and security',
    items: [
      ['Amazon CloudFront', 'Delivers content to users from AWS edge locations with low latency.'],
      ['AWS WAF', 'Filters web traffic to block common attacks before they reach the application.'],
      ['Elastic Load Balancing', 'Spreads incoming traffic across healthy servers.'],
    ],
  },
  {
    title: 'APIs and compute',
    items: [
      ['Amazon API Gateway', 'Publishes and manages the APIs that apps and other systems call.'],
      ['AWS Lambda', 'Runs code on demand, with no servers to manage.'],
      ['AWS Elastic Beanstalk', 'Deploys and scales web applications.'],
      ['Amazon EC2', 'Provides resizable virtual servers.'],
    ],
  },
  {
    title: 'Orchestration',
    items: [['Amazon SQS', 'Queues work between components so spikes in volume are absorbed, not lost.']],
  },
  {
    title: 'Generative AI',
    ai: true,
    items: [
      [
        'Amazon Bedrock',
        'Gives access to foundation models through one managed API, the core of generative AI applications on AWS.',
      ],
    ],
  },
  {
    title: 'Data',
    items: [
      ['Amazon S3', 'Stores documents, images and files.'],
      ['Amazon RDS (Multi-AZ)', 'Managed relational database, replicated across Availability Zones.'],
      ['Amazon ElastiCache for Redis', 'In-memory cache for fast reads.'],
    ],
  },
];

const CASES = [
  {
    tag: 'Government',
    name: 'CA DMV',
    to: 4,
    suf: 'x',
    text: 'faster document processing',
    url: 'https://www.qbotica.com/customer-success-stories/how-a-government-organization-started-document-processing-4x-faster-with-qbotica',
  },
  {
    tag: 'Technology',
    name: 'CDW',
    to: 1,
    suf: 'M',
    text: 'invoices processed a year',
    url: 'https://www.qbotica.com/customer-success-stories/how-qbotica-helped-a-fortune-500-technology-products-company-to-process-1million-invoices-each-year',
  },
  {
    tag: 'Financial services',
    name: 'Deluxe',
    to: 800,
    suf: '+',
    text: 'hours saved on a single pricing use case',
    url: 'https://www.qbotica.com/customer-success-stories/how-qbotica-took-the-pain-out-of-pricing-using-genai-and-automation-for-a-large-financial-services-company',
  },
  {
    tag: 'Banking',
    name: 'MUFG',
    to: 75,
    suf: '%',
    text: 'faster processing, with 90% fewer errors',
    url: 'https://www.qbotica.com/customer-success-stories/how-qbotica-helped-a-global-top-10-bank-reduce-processing-time-by-75-and-errors-by-90',
  },
];

const AWS_LINKS = [
  {
    title: 'AWS Marketplace seller profile',
    text: 'Every qBotica listing in one place',
    url: MARKETPLACE_URL,
    track: 'marketplace_seller',
  },
  {
    title: 'qBotica AWS Partner profile',
    text: 'Competencies, tier and case studies',
    url: 'https://aws.amazon.com/partners/find/partnerdetails/?id=0018a00001lR3zjAAC',
    track: 'partner_profile',
  },
  {
    title: 'AWS Generative AI Partners',
    text: 'The program behind the competency',
    url: 'https://aws.amazon.com/ai/generative-ai/partners/',
    track: 'program_card',
  },
];

const RESOURCES = [
  { tag: 'Blog', title: 'The executive guide to agentic AI', url: 'https://www.qbotica.com/blog/agentic-ai-for-enterprise' },
  { tag: 'Blog', title: 'Agentic AI vs generative AI: choosing an approach', url: 'https://www.qbotica.com/blog/agentic-ai-vs-gen-ai-strategy' },
  {
    tag: 'Blog',
    title: 'Agentic AI vs traditional AI',
    url: 'https://www.qbotica.com/blog/agentic-ai-vs-traditional-ai-evolution-from-reactive-to-enterprise-ai',
  },
  { tag: 'Library', title: 'qBotica white papers', url: 'https://www.qbotica.com/resources/white-papers' },
];

const track = (name, params = {}) => {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') window.gtag('event', name, params);
};

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

// External link that opens in a new tab and reports a click event
function Ext({ href, trackId, className, children, ...rest }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer" onClick={() => track('aws_page_click', { element: trackId })} {...rest}>
      {children}
    </a>
  );
}

function FlipCard({ badge }) {
  const [on, setOn] = useState(false);
  const toggle = () => setOn((v) => !v);
  return (
    <div
      className={`flip rv${on ? ' on' : ''}`}
      tabIndex={0}
      role="button"
      aria-pressed={on}
      aria-label={`${badge.alt}: ${badge.text}`}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      }}
    >
      <div className="in">
        <div className="face front">
          <img src={badge.img} alt={badge.alt} width="190" height="190" loading="lazy" />
          <small>{badge.title}</small>
        </div>
        <div className="face back">
          <img src={`${IMG}/aws-logo-white.svg`} alt="" height="28" loading="lazy" />
          <h3>{badge.title}</h3>
          <p>{badge.text}</p>
        </div>
      </div>
    </div>
  );
}

function CaseCard({ c }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  return (
    <Ext href={c.url} trackId={`case_${c.name.replace(/\s+/g, '_')}`} className="card case rv" onPointerMove={onMove}>
      <span className="tag">{c.tag}</span>
      <h3>{c.name}</h3>
      <div className="num" data-to={c.to} data-suf={c.suf}>
        {c.to}
        {c.suf}
      </div>
      <p>{c.text}</p>
      <span className="more">
        Read the story <Arrow />
      </span>
    </Ext>
  );
}

function LeadForm() {
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!HUBSPOT_PORTAL_ID || !HUBSPOT_FORM_ID) {
      setStatus('Preview only: the form is not connected yet, so nothing was sent.');
      return;
    }
    const q = new URLSearchParams(window.location.search);
    const fields = [...new FormData(form)].map(([name, value]) => ({ name, value: String(value).trim() }));
    ['utm_source', 'utm_medium', 'utm_campaign'].forEach((k) => q.get(k) && fields.push({ name: k, value: q.get(k) }));
    setSending(true);
    setStatus('Sending…');
    try {
      const r = await fetch(
        `https://api.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${HUBSPOT_FORM_ID}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ fields, context: { pageUri: window.location.href, pageName: document.title } }),
        }
      );
      if (!r.ok) throw new Error(`HubSpot ${r.status}`);
      form.reset();
      setStatus('Thank you. We will be in touch.');
      track('generate_lead', { form: 'aws_ai_competency' });
    } catch (err) {
      console.error('[aws-ai-competency] lead form failed:', err);
      setStatus('That did not send. Please use the Book a consultation button instead.');
    } finally {
      setSending(false);
    }
  };

  return (
    <form className="lead-form rv" onSubmit={onSubmit} noValidate={false}>
      <label>
        First name
        <input name="firstname" required maxLength={80} autoComplete="given-name" />
      </label>
      <label>
        Last name
        <input name="lastname" required maxLength={80} autoComplete="family-name" />
      </label>
      <label className="full">
        Work email
        <input type="email" name="email" required maxLength={160} autoComplete="email" />
      </label>
      <label className="full">
        Company
        <input name="company" required maxLength={120} autoComplete="organization" />
      </label>
      <label className="full">
        What would you like to automate?
        <textarea name="message" rows={3} maxLength={2000} />
      </label>
      <div className="full">
        <button className="btn btn-p" type="submit" disabled={sending}>
          Request a consultation <Arrow />
        </button>
      </div>
      <p className="full status" role="status">
        {status}
      </p>
    </form>
  );
}

export default function AwsAiCompetencyClient() {
  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const progressRef = useRef(null);
  const [service, setService] = useState(ARCH[3].items[0]);
  const [newsFilter, setNewsFilter] = useState('All');

  // Scroll reveal + count-up numbers + reading progress bar
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const count = (el) => {
      const to = Number(el.dataset.to);
      const suf = el.dataset.suf || '';
      if (reduce) {
        el.textContent = `${to}${suf}`;
        return;
      }
      const t0 = performance.now();
      const d = 1400;
      const step = (t) => {
        const p = Math.min((t - t0) / d, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${Math.round(to * eased)}${suf}`;
        if (p < 1) requestAnimationFrame(step);
      };
      el.textContent = `0${suf}`;
      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('in');
          e.target.querySelectorAll('[data-to]').forEach(count);
          io.unobserve(e.target);
        }),
      { threshold: 0.15 }
    );
    root.querySelectorAll('.rv').forEach((el) => io.observe(el));

    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      if (progressRef.current) progressRef.current.style.width = `${max > 0 ? (h.scrollTop / max) * 100 : 0}%`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [newsFilter]);

  const onHeroMove = (e) => {
    const hero = heroRef.current;
    if (!hero) return;
    const r = hero.getBoundingClientRect();
    hero.style.setProperty('--mx', `${e.clientX - r.left}px`);
    hero.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  const newsTypes = ['All', ...new Set(NEWS.map((n) => n.type))];
  const marqueeLoop = [0, 1, 2, 3];

  return (
    <div className="qb-aws" ref={rootRef}>
      <div className="progress" ref={progressRef} aria-hidden="true" />

      {/* HERO */}
      <div className="hero" id="hero" ref={heroRef} onPointerMove={onHeroMove}>
        <img
          className="hero-photo"
          src={`${IMG}/hero.webp`}
          alt="The qBotica team holding an AWS AI Competency banner beside the AWS stand"
          width="2000"
          height="1333"
          fetchPriority="high"
        />
        <div className="spot" />
        <div className="wrap">
          <div className="hero-copy">
            <div className="lockup">
              <img src={`${IMG}/qbotica-logo-white.svg`} alt="qBotica" height="26" />
              <span>×</span>
              <img className="aw" src={`${IMG}/aws-logo-white.svg`} alt="AWS" height="30" />
            </div>
            <h1>
              qBotica Achieves AWS AI Competency: <span className="gr">Generative AI Applications</span>
            </h1>
            <div className="hero-badges">
              {BADGES.map((b) => (
                <a key={b.title} className="hb" href="#credentials" onClick={() => track('aws_page_click', { element: 'hero_badge' })}>
                  <img src={b.img} alt={b.alt} width="100" height="100" />
                </a>
              ))}
            </div>
            <div className="ctas">
              <Ext href={BOOK_URL} trackId="hero_book" className="btn btn-p">
                Book a consultation <Arrow />
              </Ext>
              <Ext href={MARKETPLACE_URL} trackId="hero_marketplace" className="btn btn-g">
                qBotica at AWS Marketplace
              </Ext>
            </div>
          </div>
        </div>
        <div className="scroll-cue" aria-hidden="true" />
      </div>

      {/* MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="track">
          {marqueeLoop.map((i) => (
            <span className="group" key={i}>
              <span>
                <img src={`${IMG}/aws-logo-white.svg`} alt="" height="20" />
              </span>
              {MARQUEE.map((m) => (
                <span key={m}>
                  <i />
                  {m}
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ANNOUNCEMENT */}
      <section className="s" id="announcement">
        <div className="wrap two">
          <div className="ann rv">
            <div className="row">
              <img className="b" src={`${IMG}/badge-ai-competency.svg`} alt="AWS Partner: AI Software Competency" width="120" height="120" />
              <h2>AWS has named qBotica an AI Competency Partner</h2>
            </div>
            <p className="lead">
              AWS included qBotica in its November 2026 list of new Competency Partners, in the Generative AI Applications category for North America.
            </p>
            <p className="link-row">
              <Ext href={AWS_BLOG_URL} trackId="announcement_link" className="txt">
                Read the official AWS blog post <Arrow />
              </Ext>
            </p>
          </div>
          <div className="rv">
            <h2>An outside check, already done</h2>
            <p className="lead">
              An AWS Competency is not a badge a company gives itself. AWS grants it after reviewing a partner’s work in one specific area.
            </p>
            <ol className="steps">
              <li>
                <div>
                  <b>Technical review</b>
                  <span>AWS checks how the partner builds generative AI applications on AWS.</span>
                </div>
              </li>
              <li>
                <div>
                  <b>Customer proof</b>
                  <span>The partner shows working deployments for real customers.</span>
                </div>
              </li>
              <li>
                <div>
                  <b>A shorter list for you</b>
                  <span>You still judge fit, but you start from partners AWS has vetted.</span>
                </div>
              </li>
            </ol>
            <p className="link-row">
              <Ext href="https://aws.amazon.com/ai/generative-ai/partners/" trackId="program_link" className="txt">
                About the AWS AI Competency Partner program <Arrow />
              </Ext>
            </p>
          </div>
        </div>
      </section>

      {/* CREDENTIALS */}
      <section className="s" id="credentials">
        <div className="wrap">
          <div className="head">
            <h2>Three AWS validations, one partner</h2>
            <p className="lead">Hover over or tap a badge to see what it means.</p>
          </div>
          <div className="grid g3">
            {BADGES.map((b) => (
              <FlipCard key={b.title} badge={b} />
            ))}
          </div>
        </div>
      </section>

      {/* ARCHITECTURE */}
      <section className="s" id="architecture">
        <div className="wrap">
          <div className="head">
            <h2>Our solutions are powered by AWS</h2>
            <p className="lead">
              Our case studies run on these AWS services, with Amazon Bedrock at the core. Pick a service to see what it does.
            </p>
          </div>
          <div className="arch rv">
            <div className="arch-top">
              <img src={`${IMG}/aws-logo-white.svg`} alt="AWS" height="30" />
              <p>From the edge to the data layer</p>
            </div>
            <div className="cols">
              <div className="flow" />
              {ARCH.map((col) => (
                <div className={`col${col.ai ? ' ai' : ''}`} key={col.title}>
                  <h4>{col.title}</h4>
                  {col.items.map(([name, desc]) => (
                    <button
                      type="button"
                      className="chip"
                      key={name}
                      aria-pressed={service[0] === name}
                      onClick={() => {
                        setService([name, desc]);
                        track('aws_service_view', { service: name });
                      }}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              ))}
            </div>
            <div className="detail" aria-live="polite">
              <b>{service[0]}</b>
              <span>{service[1]}</span>
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOMERS */}
      <section className="s" id="customers">
        <div className="wrap">
          <div className="head">
            <h2>Generative AI Applications in customer work</h2>
            <p className="lead">The four case studies on qBotica’s AWS Partner profile.</p>
          </div>
          <div className="grid g4">
            {CASES.map((c) => (
              <CaseCard key={c.name} c={c} />
            ))}
          </div>
        </div>
      </section>

      {/* MARKETPLACE */}
      <section className="s" id="marketplace">
        <div className="wrap two">
          <div className="mp rv">
            <div className="mp-head">
              <img src={`${IMG}/aws-logo-white.svg`} alt="AWS" height="26" />
              <span>Marketplace listing</span>
            </div>
            <h2>Intelligent Spot Sourcing</h2>
            <p className="lead">
              Agentic AI that predicts spot rates, selects carriers and tenders freight within your procurement rules. Built in your AWS account using
              Amazon SageMaker AI, Amazon Bedrock and Amazon Bedrock AgentCore, selected during solution design.
            </p>
            <div className="kpis">
              <div>
                <b>Up to 30%</b>
                <span>lower freight costs, per the listing</span>
              </div>
              <div>
                <b>10–12 wks</b>
                <span>to the first solution in production</span>
              </div>
              <div>
                <b>Your account</b>
                <span>runs inside your AWS environment</span>
              </div>
            </div>
            <div className="ctas">
              <Ext href="https://aws.amazon.com/marketplace/pp/prodview-p4cy52n2zioy4" trackId="marketplace_spot" className="btn btn-p">
                View the listing <Arrow />
              </Ext>
            </div>
          </div>
          <div className="rv">
            <h2>Buy and verify through AWS</h2>
            <p className="lead">Procure through the AWS account you already use, and check our credentials at the source.</p>
            <div className="links">
              {AWS_LINKS.map((l) => (
                <Ext key={l.title} href={l.url} trackId={l.track}>
                  <div>
                    <b>{l.title}</b>
                    <small>{l.text}</small>
                  </div>
                  <img src={`${IMG}/aws-logo.svg`} alt="" height="22" loading="lazy" />
                </Ext>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NEWS (hidden until more announcements arrive) */}
      {SHOW_NEWS && (
        <section className="s" id="news">
          <div className="wrap">
            <div className="head">
              <h2>AWS news from qBotica</h2>
              <div className="filters" role="group" aria-label="Filter news">
                {newsTypes.map((t) => (
                  <button type="button" key={t} aria-pressed={newsFilter === t} onClick={() => setNewsFilter(t)}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="timeline">
              {NEWS.filter((n) => newsFilter === 'All' || n.type === newsFilter).map((n) => (
                <Ext key={n.title} href={n.url} trackId="news" className="rv">
                  <span className="when">
                    {n.type}
                    <br />
                    {n.date}
                  </span>
                  <div>
                    <h3>{n.title}</h3>
                    <p>{n.text}</p>
                  </div>
                  <span className="go">
                    {n.label} <Arrow />
                  </span>
                </Ext>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* RESOURCES */}
      <section className="s" id="resources">
        <div className="wrap">
          <div className="head">
            <h2>Reading on generative and agentic AI</h2>
          </div>
          <div className="grid g4">
            {RESOURCES.map((r) => (
              <Ext key={r.title} href={r.url} trackId="resource" className="card resource rv">
                <span className="tag">{r.tag}</span>
                <h3>{r.title}</h3>
                <span className="more">
                  Open <Arrow />
                </span>
              </Ext>
            ))}
          </div>
          <div className="section-cta">
            <Ext href={MARKETPLACE_URL} trackId="resources_marketplace" className="btn btn-p">
              Explore AWS Marketplace <Arrow />
            </Ext>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="s dark" id="contact">
        <div className="wrap two">
          <div className="rv">
            <h2>Bring us one process you want to fix</h2>
            <p className="lead">We will look at where generative or agentic AI on AWS fits, and where it does not.</p>
            <div className="ctas">
              <Ext href={BOOK_URL} trackId="contact_book" className="btn btn-p">
                Book a consultation <Arrow />
              </Ext>
            </div>
            <div className="trust">
              {BADGES.map((b) => (
                <img key={b.title} src={b.img} alt={b.alt} width="76" height="76" loading="lazy" />
              ))}
            </div>
          </div>
          <LeadForm />
        </div>
      </section>
    </div>
  );
}
