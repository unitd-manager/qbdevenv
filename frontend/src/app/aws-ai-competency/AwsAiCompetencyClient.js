'use client';

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react';

const IMG = '/assets/images/aws-ai-competency';
const BOOK_URL = 'https://app.apollo.io/#/meet/1zq-kmx-inc/qBotica-connect';
const MARKETPLACE_URL = 'https://aws.amazon.com/marketplace/seller-profile?id=seller-u2aegzuu6ijgq';
const SPOT_SOURCING_URL = 'https://aws.amazon.com/marketplace/pp/prodview-p4cy52n2zioy4';
const PARTNER_PROFILE_URL = 'https://aws.amazon.com/partners/find/partnerdetails/?id=0018a00001lR3zjAAC';
const AWS_BLOG_URL =
  'https://aws.amazon.com/blogs/apn/say-hello-to-156-new-aws-competency-and-msp-partners-added-in-november/';

// HubSpot form: set both in .env to connect the lead form
const HUBSPOT_PORTAL_ID = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID || '';
const HUBSPOT_FORM_ID = process.env.NEXT_PUBLIC_HUBSPOT_AWS_FORM_ID || '';

// Badge names follow the official AWS designations
const BADGES = [
  {
    img: `${IMG}/badge-ai-competency.svg`,
    alt: 'AWS AI Competency Partner, Generative AI Applications',
    title: 'AWS AI Competency',
    text: 'Generative AI Applications category. AWS reviewed how we build generative AI applications on AWS and the customer deployments behind them.',
  },
  {
    img: `${IMG}/badge-select-tier.svg`,
    alt: 'AWS Select Tier Services Partner',
    title: 'AWS Select Tier Services Partner',
    text: 'Our tier in the AWS Partner Network services path, held by partners with AWS-certified people and proven customer work.',
  },
  {
    img: `${IMG}/badge-qualified-software.svg`,
    alt: 'AWS Qualified Software',
    title: 'AWS Qualified Software',
    text: 'qBotica software has passed the AWS Foundational Technical Review, which checks it against AWS Well-Architected best practices.',
  },
];

// What we deliver on AWS (use cases)
const DELIVER = [
  {
    title: 'Intelligent document processing',
    text: 'Read, classify and validate forms, invoices and records at volume. People review only the exceptions.',
  },
  {
    title: 'Agentic workflows',
    text: 'AI agents that follow your business rules, act across your systems and hand off to people when judgment is needed.',
  },
  {
    title: 'Logistics and procurement',
    text: 'Spot-rate prediction, carrier selection and freight tendering within your procurement rules.',
    link: { label: 'Intelligent Spot Sourcing on AWS Marketplace', url: SPOT_SOURCING_URL },
  },
  {
    title: 'Finance operations',
    text: 'Invoice processing, pricing and reconciliation at scale, with a clear audit trail for every decision.',
  },
  {
    title: 'Banking and regulated processes',
    text: 'High-volume back-office work processed faster and with fewer errors, under the controls regulators expect.',
  },
  {
    title: 'Public sector services',
    text: 'Document-heavy citizen services that move faster without adding staff.',
  },
];

// What the AWS validation means for a buyer
const VALUE = [
  {
    title: 'Validated expertise',
    text: 'AWS has reviewed our technical approach and our customer deployments, so you start with a partner AWS has already vetted.',
  },
  {
    title: 'Faster time to production',
    text: 'Proven delivery patterns on AWS take you from pilot to a solution in production, not a proof of concept that stalls.',
  },
  {
    title: 'Buy through AWS',
    text: 'Procure through AWS Marketplace on the AWS account and billing you already use.',
  },
  {
    title: 'Security on AWS',
    text: 'Solutions run in your AWS environment, using AWS services and the security controls you already manage.',
  },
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
    url: 'https://www.qbotica.com/case-studies/how-a-government-organization-started-document-processing-4x-faster-with-qbotica',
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
    text: 'Verify our competency, tier and case studies on AWS',
    url: PARTNER_PROFILE_URL,
    track: 'partner_profile',
  },
  {
    title: 'AWS AI Competency Partners',
    text: 'The AWS program behind the validation',
    url: 'https://aws.amazon.com/ai/generative-ai/partners/',
    track: 'program_card',
  },
];

// AWS news and updates: add new items at the TOP so the page stays current
const NEWS = [
  {
    date: 'November 2026',
    title: 'AWS names qBotica an AI Competency Partner in Generative AI Applications',
    text: 'qBotica was included in the AWS November 2026 list of new AWS Competency Partners, under the AWS AI Competency for North America.',
    url: AWS_BLOG_URL,
    label: 'Read the AWS blog post',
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

// Flips on hover only (client request): no click/tap toggle
function FlipCard({ badge }) {
  return (
    <div className="flip rv" aria-label={`${badge.alt}: ${badge.text}`}>
      <div className="in">
        <div className="face front">
          <img src={badge.img} alt={badge.alt} width="190" height="190" loading="lazy" />
          <small>{badge.title}</small>
        </div>
        <div className="face back" aria-hidden="true">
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

// Hero visual: an AWS-aligned architecture graphic with Amazon Bedrock at the centre (no photo)
function HeroDiagram() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="hv-grid" />
      <div className="hv-row hv-in">
        <span className="hv-node">Documents</span>
        <span className="hv-node">Email</span>
        <span className="hv-node">ERP and CRM data</span>
      </div>
      <div className="hv-pipe" />
      <div className="hv-core">
        <img src={`${IMG}/aws-logo-white.svg`} alt="" height="22" />
        <b>Amazon Bedrock</b>
        <small>Foundation models and AI agents</small>
        <div className="hv-chips">
          <span>Extract</span>
          <span>Reason</span>
          <span>Act</span>
        </div>
      </div>
      <div className="hv-pipe" />
      <div className="hv-row hv-out">
        <span className="hv-node out">Decisions in your systems</span>
        <span className="hv-node out">People review exceptions</span>
      </div>
      <p className="hv-foot">Runs in your AWS environment</p>
    </div>
  );
}

export default function AwsAiCompetencyClient() {
  const rootRef = useRef(null);
  const progressRef = useRef(null);
  const [service, setService] = useState(ARCH[3].items[0]);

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
  }, []);

  return (
    <div className="qb-aws" ref={rootRef}>
      <div className="progress" ref={progressRef} aria-hidden="true" />

      {/* 1. HERO */}
      <div className="hero" id="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <div className="lockup">
              <img src={`${IMG}/qbotica-logo-white.svg`} alt="qBotica" height="26" />
              <span>×</span>
              <img className="aw" src={`${IMG}/aws-logo-white.svg`} alt="AWS" height="30" />
            </div>
            <h1>
              Production-ready generative and agentic AI, <span className="gr">built on AWS</span>
            </h1>
            <p className="proof-line">AWS AI Competency Partner, Generative AI Applications. Validated by AWS.</p>
            <p className="hero-sub">
              We design, build and run AI applications on Amazon Bedrock that process documents, make decisions and act across your systems,
              and you can buy them through AWS Marketplace.
            </p>
            <div className="hero-badges">
              {BADGES.map((b) => (
                <a key={b.title} className="hb" href="#validation" onClick={() => track('aws_page_click', { element: 'hero_badge' })}>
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
          <HeroDiagram />
        </div>
      </div>

      {/* 2. WHAT WE DELIVER ON AWS */}
      <section className="s" id="deliver">
        <div className="wrap">
          <div className="head">
            <h2>What we deliver on AWS</h2>
            <p className="lead">
              Generative and agentic AI applications that take work off your teams, built on Amazon Bedrock and running in production.
            </p>
          </div>
          <div className="grid g3">
            {DELIVER.map((d) => (
              <article key={d.title} className="card deliver rv">
                <h3>{d.title}</h3>
                <p>{d.text}</p>
                {d.link ? (
                  <Ext href={d.link.url} trackId="deliver_link" className="more">
                    {d.link.label} <Arrow />
                  </Ext>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CUSTOMER RESULTS */}
      <section className="s" id="customers">
        <div className="wrap">
          <div className="head">
            <h2>Customer results</h2>
            <p className="lead">What our customers measured after going live.</p>
          </div>
          <div className="grid g4">
            {CASES.map((c) => (
              <CaseCard key={c.name} c={c} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY THE AWS VALIDATION MATTERS TO YOU */}
      <section className="s" id="validation">
        <div className="wrap">
          <div className="head">
            <h2>Why the AWS validation matters to you</h2>
            <p className="lead">
              An AWS Competency is not a badge a company gives itself. AWS grants it after reviewing a partner’s technical work and customer
              deployments. Hover over a badge to see what it means.
            </p>
          </div>
          <div className="grid g3">
            {BADGES.map((b) => (
              <FlipCard key={b.title} badge={b} />
            ))}
          </div>
          <div className="value-grid">
            {VALUE.map((v, i) => (
              <div key={v.title} className="value rv">
                <span className="value-n">{i + 1}</span>
                <div>
                  <b>{v.title}</b>
                  <span>{v.text}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW WE BUILD ON AWS */}
      <section className="s" id="architecture">
        <div className="wrap">
          <div className="head">
            <h2>How we build on AWS</h2>
            <p className="lead">
              Our customer solutions run on these AWS services, with Amazon Bedrock at the core. Pick a service to see what it does.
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

      {/* 6. BUY THROUGH AWS */}
      <section className="s" id="buy">
        <div className="wrap">
          <div className="head">
            <h2>Buy and verify through AWS</h2>
            <p className="lead">
              Purchase qBotica solutions through AWS Marketplace on your existing AWS account, and check our credentials directly with AWS.
            </p>
          </div>
          <div className="two">
            <div className="mp rv">
              <div className="mp-head">
                <img src={`${IMG}/aws-logo-white.svg`} alt="AWS" height="26" />
                <span>Marketplace listing</span>
              </div>
              <h3 className="mp-title">Intelligent Spot Sourcing</h3>
              <p className="mp-text">
                Agentic AI that predicts spot rates, selects carriers and tenders freight within your procurement rules. Built in your AWS account
                using Amazon SageMaker AI, Amazon Bedrock and Amazon Bedrock AgentCore, selected during solution design.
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
                <Ext href={SPOT_SOURCING_URL} trackId="marketplace_spot" className="btn btn-p">
                  View the listing <Arrow />
                </Ext>
              </div>
            </div>
            <div className="rv">
              <ol className="buy-steps">
                <li>
                  <b>Find the listing</b>
                  <span>Open our AWS Marketplace seller profile and choose a solution.</span>
                </li>
                <li>
                  <b>Buy on your AWS account</b>
                  <span>The purchase is billed through the AWS account you already use.</span>
                </li>
                <li>
                  <b>Verify with AWS</b>
                  <span>Our competency, tier and case studies are listed on our AWS Partner profile.</span>
                </li>
              </ol>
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
        </div>
      </section>

      {/* AWS NEWS AND UPDATES: small, evergreen block for AWS announcements */}
      <section className="s" id="news">
        <div className="wrap">
          <div className="head">
            <h2>AWS news and updates</h2>
          </div>
          <div className="news-list">
            {NEWS.map((n) => (
              <Ext key={n.title} href={n.url} trackId="news" className="news-item rv">
                <img src={`${IMG}/badge-ai-competency.svg`} alt="" width="64" height="64" loading="lazy" />
                <div>
                  <span className="when">{n.date}</span>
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

      {/* 7. RESOURCES */}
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

      {/* 8. CTA AND FORM */}
      <section className="s dark" id="contact">
        <div className="wrap two">
          <div className="rv">
            <h2>Bring us one process you want to fix</h2>
            <p className="lead">We will show you where generative or agentic AI on AWS fits, what it would take to get it into production, and where it does not fit.</p>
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
