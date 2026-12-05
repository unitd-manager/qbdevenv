'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
} from 'lucide-react';
import styles from './page.module.css';

const assets = '/assets/gitex-global-2026/';
const meetingUrl = 'https://meetings.hubspot.com/enterprisedemo/solution-consultation';
const eventStart = Date.UTC(2026, 11, 7, 20, 0, 0);
const eventEnd = Date.UTC(2026, 11, 11, 20, 0, 0);

const reasonIcons = {
  play: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M10 8.5l6 3.5-6 3.5z" />
    </>
  ),
  document: (
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6M9 17h4" />
    </>
  ),
  people: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle cx="17" cy="9" r="2.4" />
      <path d="M17 14.2c2.3.4 4 2.3 4 4.8" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5l-2 5-5 2 2-5z" />
    </>
  ),
};

const reasons = [
  {
    icon: 'play',
    title: 'See qubi in action',
    description: 'Watch AI agents, bots, systems and people orchestrated in one governed workspace.',
  },
  {
    icon: 'document',
    title: 'Bring a document challenge',
    description: 'See how DoqumentAI extracts, classifies and validates data from complex documents.',
  },
  {
    icon: 'people',
    title: 'Talk to our team',
    description: 'Book a one-to-one conversation about your AI priorities and where to start.',
  },
  {
    icon: 'compass',
    title: 'Map your AI roadmap',
    description: 'Learn how enterprises move from pilots to production with governance and measurable ROI.',
  },
];

const capabilities = [
  ['01', 'AI STRATEGY & TRANSFORMATION', 'Roadmaps, use-case prioritization and operating models that move AI from pilot to production.'],
  ['02', 'AGENTIC AI & ORCHESTRATION', 'Agents that understand the work, make decisions and execute across your systems, with humans in control where judgment matters.'],
  ['03', 'GENERATIVE AI SOLUTIONS', 'Generative AI applied to real business workflows, built with partners such as Anthropic and Microsoft.'],
  ['04', 'INTELLIGENT DOCUMENT PROCESSING', 'Extract, classify and validate data from invoices, contracts, receipts, forms and more.'],
  ['05', 'RPA & INTELLIGENT AUTOMATION', 'Automation planned, built, run and fixed for you, as a managed service that scales up or down with demand.'],
  ['06', 'INDUSTRY WORKFLOWS', 'Claims processing, financial operations, customer operations, supply chain & logistics and shared services.'],
];

const partners = [
  {
    name: 'Claude Certified Services Partner',
    logos: [
      { src: 'anthropic.png', alt: 'Anthropic', width: 900, intrinsicHeight: 102, displayHeight: 20 },
      { src: 'claude.png', alt: 'Claude', width: 745, intrinsicHeight: 160, displayHeight: 30 },
    ],
    stackedLogos: true,
    description: 'Putting Claude to work inside real enterprise workflows, securely and with measurable ROI.',
    badges: ['Claude Certified Services Partner'],
  },
  {
    name: 'UiPath',
    logos: [{ src: 'uipath.png', alt: 'UiPath', width: 320, intrinsicHeight: 114, displayHeight: 46 }],
    description: 'Agentic automation and RPA delivered at enterprise scale.',
    badges: ['Diamond Partner', 'Fast Track Agentic AI Partner'],
  },
  {
    name: 'Microsoft',
    logos: [{ src: 'microsoft.png', alt: 'Microsoft', width: 745, intrinsicHeight: 160, displayHeight: 34 }],
    description: 'AI and automation solutions that fit the Microsoft estate you already run.',
    badges: ['Services Partner'],
  },
  {
    name: 'AWS Marketplace',
    logos: [{ src: 'aws.png', alt: 'AWS', width: 335, intrinsicHeight: 200, displayHeight: 58 }],
    description: 'Purpose-built agentic AI solutions for finance, order management, logistics, procurement and supply chain, ready to procure through AWS Marketplace.',
    badges: ['Available on AWS Marketplace'],
    href: 'https://aws.amazon.com/marketplace/seller-profile?id=seller-u2aegzuu6ijgq',
    link: 'Visit qBotica on AWS Marketplace',
  },
  {
    name: 'Atolio',
    logos: [{ src: 'atolio.png', alt: 'Atolio', width: 900, intrinsicHeight: 187, displayHeight: 40 }],
    description: 'Atolio’s permission-aware, self-hosted AI search is built into qBotica’s agentic automation, giving AI agents secure, instant access to enterprise knowledge in regulated industries.',
    badges: ['Strategic Partner'],
    href: 'https://www.qbotica.com/atolio-partnership',
    link: 'Read the announcement',
  },
];

const solutions = [
  { title: 'Agentic AI Frameworks' },
  { title: 'RPA Development' },
  { title: 'Solution Architecture' },
  {
    title: 'Intelligent Document Processing',
    detail: 'Machine Learning & NLP · Intelligent OCR Integration',
  },
  { title: 'CoE Setup' },
  { title: 'AI Implementation + Integration' },
];

function Logo({ file, alt, width = 180, height = 60, className = '', style, unoptimized = false }) {
  return (
    <Image
      className={className}
      src={`${assets}${file}`}
      alt={alt}
      width={width}
      height={height}
      style={style}
      unoptimized={unoptimized}
    />
  );
}

function Countdown({ now }) {
  const isLive = now !== null && now >= eventStart && now < eventEnd;
  const isAfter = now !== null && now >= eventEnd;
  const remaining = Math.max(0, eventStart - (now ?? eventStart));
  const values = [
    ['DAYS', Math.floor(remaining / 86400000)],
    ['HOURS', Math.floor((remaining % 86400000) / 3600000)],
    ['MINUTES', Math.floor((remaining % 3600000) / 60000)],
    ['SECONDS', Math.floor((remaining % 60000) / 1000)],
  ];

  if (isLive) {
    return <p className={styles.liveMessage}>We’re live at GITEX. Come and say hello.</p>;
  }

  if (isAfter) {
    return <p className={styles.liveMessage}>Thank you for visiting. Let’s stay in touch.</p>;
  }

  return (
    <div className={styles.countdown}>
      <span className={styles.countdownTitle}>EXPO OPENS IN</span>
      <div className={styles.countdownItems}>
        {values.map(([label, value]) => (
          <div className={styles.countdownItem} key={label}>
            <strong>{now === null ? '--' : String(value).padStart(2, '0')}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SectionHeading({ id, eyebrow, title, description, light = false }) {
  return (
    <div className={`${styles.sectionHeading} ${light ? styles.sectionHeadingLight : ''}`}>
      <div className={styles.eyebrow}>{eyebrow}</div>
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function PartnerCard({ partner, secondary = false }) {
  return (
    <article className={`${styles.partnerCard} ${secondary ? styles.partnerCardSecondary : ''}`}>
      <div className={`${styles.partnerLogoPanel} ${partner.stackedLogos ? styles.partnerLogoPanelStacked : ''}`}>
        <div className={styles.partnerLogoRow}>
          {partner.logos.map((logo) => (
            <Logo
              key={logo.src}
              file={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.intrinsicHeight}
              className={styles.partnerLogo}
              style={{ width: 'auto', height: logo.displayHeight, maxWidth: '100%' }}
              unoptimized
            />
          ))}
        </div>
      </div>
      {partner.badges.map((badge, index) => (
        <div
          className={`${styles.partnerBadge} ${index > 0 ? styles.partnerBadgeAdditional : ''}`}
          key={badge}
        >
          {badge}
        </div>
      ))}
      <p>{partner.description}</p>
      {partner.href && (
        <a href={partner.href} target="_blank" rel="noopener noreferrer">
          {partner.link} →
        </a>
      )}
    </article>
  );
}

export default function GitexGlobalClient() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    const updateTime = () => setNow(Date.now());
    updateTime();
    const timer = window.setInterval(updateTime, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className={styles.page}>
      <main>
        <section className={styles.hero} aria-labelledby="gitex-title">
          <div className={styles.heroPhoto} aria-hidden="true">
            <Image
              src={`${assets}gitex-hero.jpg`}
              alt=""
              fill
              priority
              sizes="(max-width: 820px) 100vw, 86vw"
            />
            <div className={styles.heroPhotoOverlay} />
          </div>
          <div className={`${styles.container} ${styles.heroContent}`}>
            <div className={styles.heroCopy}>
              <div className={styles.heroKicker}>
                <span />
                GITEX GLOBAL 2026 · DUBAI
              </div>
              <h1 id="gitex-title">
                Meet us at{' '}
                <span className={styles.heroAccent}>Stand H37-C10,</span>
                {' '}India Pavilion
              </h1>
              <div className={styles.eventDetails}>
                <div className={styles.eventDate}><CalendarDays size={24} />8–11 December 2026</div>
                <div className={styles.eventVenue}>Dubai Exhibition Centre, Expo City Dubai</div>
              </div>
              <p className={styles.heroDescription}>
                Come and see how an AI-first approach turns enterprise AI pilots into governed, measurable outcomes.
                <br />
                Meet our team and see qubi and DoqumentAI in action.
              </p>
              <div className={styles.heroActions}>
                <a className={styles.primaryButton} href={meetingUrl} target="_blank" rel="noopener noreferrer">
                  Book a meeting at our booth <ArrowRight size={17} />
                </a>
                <a className={styles.secondaryButton} href="#about">Explore what we do</a>
              </div>
              <Countdown now={now} />
            </div>
          </div>
        </section>

        <div className={styles.ticker} role="img" aria-label="GITEX Global 2026, 8 to 11 December, India Pavilion, Stand H37-C10, Expo City Dubai">
          <div className={styles.tickerTrack}>
            {Array.from({ length: 4 }, (_, index) => (
              <div className={styles.tickerSet} key={index} aria-hidden={index > 0}>
                <span>GITEX GLOBAL 2026</span><i />
                <span>8–11 DEC 2026</span><i />
                <span>INDIA PAVILION · STAND H37-C10</span><i />
                <span>EXPO CITY DUBAI</span><i />
              </div>
            ))}
          </div>
        </div>

        <section className={styles.expectSection} aria-labelledby="expect-title">
          <div className={styles.container}>
            <SectionHeading id="expect-title" eyebrow="WHAT TO EXPECT" title="Four good reasons to stop by the booth." />
            <div className={styles.reasonGrid}>
              {reasons.map(({ icon, title, description }) => (
                <article className={styles.reasonCard} key={title}>
                  <span className={styles.reasonIcon}>
                    <svg viewBox="0 0 24 24" aria-hidden="true">{reasonIcons[icon]}</svg>
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.aboutSection} id="about" aria-labelledby="about-title">
          <div className={styles.container}>
            <div className={styles.aboutTop}>
              <div className={styles.aboutCopy}>
                <div className={styles.eyebrow}>ABOUT QBOTICA</div>
                <h2 id="about-title">An AI-first organization. From assistance to execution.</h2>
                <p>
                  qBotica is an AI-first company driving end-to-end enterprise transformation through
                  intelligent automation and agentic AI. We help organizations move from task automation
                  to AI-driven operations that scale.
                </p>
                <p>
                  Our flagship product, <strong>qubi</strong>, is a centralized, platform-agnostic Agentic
                  Orchestration Platform that coordinates AI agents, automations, people and systems
                  across any technology stack.
                </p>
                <p className={styles.offerTitle}>What we offer:</p>
                <ul className={styles.offerList}>
                  <li>AI and agentic automation consulting</li>
                  <li>Intelligent automation and RPA</li>
                  <li>Enterprise AI transformation</li>
                  <li>Managed services</li>
                </ul>
              </div>
              <div className={styles.aboutRight}>
                <aside className={styles.trustCard}>
                  <div className={`${styles.eyebrow} ${styles.trustEyebrow}`}>TRUSTED ACROSS INDUSTRIES</div>
                  <div className={styles.industryList}>
                    {['Financial Services', 'Communications', 'Media', 'Manufacturing', 'Transportation'].map((industry) => (
                      <span key={industry}>{industry}</span>
                    ))}
                  </div>
                  <div className={styles.stats}>
                    <div><strong>10x</strong><span>EFFICIENCY</span></div>
                    <div><strong>500+</strong><span>WORKFLOWS</span></div>
                    <div><strong>99.9%</strong><span>ACCURACY</span></div>
                  </div>
                </aside>
                <article className={styles.customerStory}>
                  <div className={styles.storyCopy}>
                    <div className={styles.storyEyebrow}>CUSTOMER STORY · TRANSPORTATION &amp; SUPPLY CHAIN</div>
                    <h3>Polaris Transportation: 500+ quotation documents processed every day with DoqumentAI</h3>
                    <p>From hundreds of messy vendor emails a day to automated quotations, live in three weeks and without adding headcount.</p>
                    <div className={styles.storyStats}>
                      <div><strong>500+</strong><span>QUOTES A DAY</span></div>
                      <div><strong>3 hrs</strong><span>RECLAIMED DAILY</span></div>
                      <div><strong>&gt;90%</strong><span>NOISE REMOVED</span></div>
                    </div>
                    <a href="https://www.qbotica.com/customer-success-stories/polaris-transportation-processing-500-quatation-documents-per-day-with-doqumentai" target="_blank" rel="noopener noreferrer">
                      Read the case study <ArrowUpRight size={16} />
                    </a>
                  </div>
                </article>
              </div>
            </div>

            <div className={styles.solutionBlock}>
              <div className={styles.solutionCopy}>
                <div className={styles.solutionTitle}>
                  <span className={styles.solutionMark} />
                  <h3>qBotica solution</h3>
                </div>
                <p>qBotica blends <strong>Agentic AI</strong> and <strong>Intelligent Automation</strong> to help enterprises achieve measurable impact.</p>
                <ul className={styles.solutionList}>
                  {solutions.map(({ title, detail }) => (
                    <li key={title}>
                      {title}
                      {detail && <span>{detail}</span>}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.wheelFrame}>
                <div className={styles.wheelScale} role="group" aria-label="qBotica solution wheel">
                  <svg className={styles.wheelSvg} viewBox="0 0 540 540" width="540" height="540" aria-hidden="true">
                    <path d="M 183.5 61.2 A 226 226 0 0 1 356.5 61.2 L 305.2 185.0 A 92 92 0 0 0 234.8 185.0 Z" fill="#E4E1DC" />
                    <path d="M 356.5 61.2 A 226 226 0 0 1 478.8 183.5 L 355.0 234.8 A 92 92 0 0 0 305.2 185.0 Z" fill="#252122" />
                    <path d="M 478.8 183.5 A 226 226 0 0 1 478.8 356.5 L 355.0 305.2 A 92 92 0 0 0 355.0 234.8 Z" fill="#252122" />
                    <path d="M 478.8 356.5 A 226 226 0 0 1 356.5 478.8 L 305.2 355.0 A 92 92 0 0 0 355.0 305.2 Z" fill="#F47B20" />
                    <path d="M 356.5 478.8 A 226 226 0 0 1 183.5 478.8 L 234.8 355.0 A 92 92 0 0 0 305.2 355.0 Z" fill="#252122" />
                    <path d="M 183.5 478.8 A 226 226 0 0 1 61.2 356.5 L 185.0 305.2 A 92 92 0 0 0 234.8 355.0 Z" fill="#252122" />
                    <path d="M 61.2 356.5 A 226 226 0 0 1 61.2 183.5 L 185.0 234.8 A 92 92 0 0 0 185.0 305.2 Z" fill="#F47B20" />
                    <path d="M 61.2 183.5 A 226 226 0 0 1 183.5 61.2 L 234.8 185.0 A 92 92 0 0 0 185.0 234.8 Z" fill="#252122" />
                    <circle cx="270" cy="270" r="76" fill="#FBFAF7" stroke="#D8D2C6" strokeWidth="1.5" />
                    <circle cx="270" cy="220" r="4.5" fill="#252122" />
                    <circle cx="305.4" cy="234.6" r="4.5" fill="#252122" />
                    <circle cx="320" cy="270" r="4.5" fill="#F47B20" />
                    <circle cx="305.4" cy="305.4" r="4.5" fill="#252122" />
                    <circle cx="270" cy="320" r="4.5" fill="#252122" />
                    <circle cx="234.6" cy="305.4" r="4.5" fill="#252122" />
                    <circle cx="220" cy="270" r="4.5" fill="#F47B20" />
                    <circle cx="234.6" cy="234.6" r="4.5" fill="#252122" />
                    <circle cx="270" cy="270" r="10" fill="#F47B20" />
                  </svg>
                  <Logo file="qbotica-logo.png" alt="qBotica" width={1000} height={269} className={styles.wheelLogo} />

                  <div className={`${styles.wheelLabel} ${styles.wheelGovernance}`}>Governance &amp; Compliance Dashboard</div>
                  <div className={`${styles.wheelLabel} ${styles.wheelStore}`}>Enterprise Bot Store</div>
                  <div className={`${styles.wheelLabel} ${styles.wheelRpa}`}>Robotic Process Automation</div>
                  <div className={`${styles.wheelLabel} ${styles.wheelDocuments}`}>
                    <span><strong>DoqumentAI</strong><br />Document Processing</span>
                  </div>
                  <div className={`${styles.wheelLabel} ${styles.wheelAgentic}`}>Agentic AI Frameworks</div>
                  <div className={`${styles.wheelLabel} ${styles.wheelNlp}`}>AI / NLP / LLM Services</div>
                  <div className={`${styles.wheelLabel} ${styles.wheelMining}`}>Process Mining, Discovery</div>

                  <div className={`${styles.wheelBadge} ${styles.wheelSettings}`} aria-hidden="true">
                    <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.2" /><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" /></svg>
                  </div>
                  <div className={`${styles.wheelBadge} ${styles.wheelGauge}`} aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M4 16a8 8 0 1 1 16 0" /><path d="M12 16l4-5" /><circle cx="12" cy="16" r="1" /></svg>
                  </div>
                  <div className={`${styles.wheelBadge} ${styles.wheelShop}`} aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M4 9l1.5-5h13L20 9" /><path d="M4 9v10h16V9" /><path d="M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0" /><path d="M10 19v-5h4v5" /></svg>
                  </div>
                  <div className={`${styles.wheelBadge} ${styles.wheelChip}`} aria-hidden="true">
                    <svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2" /><rect x="9.5" y="9.5" width="5" height="5" /><path d="M9 2.5v3M15 2.5v3M9 18.5v3M15 18.5v3M2.5 9h3M2.5 15h3M18.5 9h3M18.5 15h3" /></svg>
                  </div>
                  <div className={`${styles.wheelBadge} ${styles.wheelDocument}`} aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></svg>
                  </div>
                  <div className={`${styles.wheelBadge} ${styles.wheelBot}`} aria-hidden="true">
                    <svg viewBox="0 0 24 24"><rect x="5" y="8" width="14" height="11" rx="3" /><path d="M12 4v4M9 13h.01M15 13h.01" /></svg>
                  </div>
                  <div className={`${styles.wheelBadge} ${styles.wheelSparkle}`} aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="M18.5 16.5v4M16.5 18.5h4" /></svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.partnersSection} id="partners" aria-labelledby="partners-title">
          <div className={styles.container}>
            <SectionHeading
              id="partners-title"
              eyebrow="PARTNERSHIPS"
              title="Built with the enterprise ecosystem."
              description="Certified and recognized by the platforms enterprises already trust, so what we build fits your environment."
              light
            />
            <div className={styles.partnerGrid}>
              {partners.slice(0, 3).map((partner) => (
                <PartnerCard partner={partner} key={partner.name} />
              ))}
            </div>
            <div className={styles.partnerGridBottom}>
              {partners.slice(3).map((partner) => (
                <PartnerCard partner={partner} secondary key={partner.name} />
              ))}
            </div>
          </div>
        </section>

        <section className={styles.capabilitiesSection} id="capabilities" aria-labelledby="capabilities-title">
          <div className={styles.container}>
            <SectionHeading
              id="capabilities-title"
              eyebrow="CAPABILITIES"
              title="AI-led transformation, end to end."
              description="Not just RPA. Not just agents. qBotica covers the full journey of enterprise AI, from strategy to operations."
            />
            <div className={styles.capabilityGrid}>
              {capabilities.map(([number, title, description]) => (
                <article className={styles.capabilityCard} key={number}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.platformsSection} id="platforms" aria-labelledby="platforms-title">
          <div className={styles.container}>
            <SectionHeading id="platforms-title" eyebrow="OUR PLATFORMS" title="Two platforms. One AI-first approach." light />
            <div className={styles.platformGrid}>
              <article className={`${styles.platformCard} ${styles.qubiCard}`}>
                <div className={styles.platformIntro}>
                  <Logo file="qubi.png" alt="qubi" width={700} height={383} />
                  <div className={styles.platformEyebrow}>AGENTIC ORCHESTRATION PLATFORM</div>
                  <h3>Orchestrate AI agents, bots, systems &amp; <em>people.</em></h3>
                  <p>A unified platform for designing, deploying and managing intelligent workflows, moving work from request to resolution without the usual handoffs and bottlenecks.</p>
                </div>
                <div className={styles.dashboard}>
                  <div className={styles.dashboardTop}>
                    <span /><span /><span />
                    <span>qubi orchestration workspace · illustrative</span>
                  </div>
                  <div className={styles.dashboardBody}>
                    <div className={styles.dashboardSidebar}>
                      <strong>qubi</strong>
                      <span className={styles.dashboardActive}>Orchestrations</span>
                      <span>Agents</span>
                      <span>Workflows</span>
                      <span>Integrations</span>
                      <span>Analytics</span>
                      <span>Governance</span>
                    </div>
                    <div className={styles.dashboardMain}>
                      <div className={styles.dashboardTitle}>
                        <div>
                          <strong>Customer onboarding</strong>
                          <span>End-to-end intelligent workflow</span>
                        </div>
                        <span className={styles.running}><i />Running</span>
                      </div>
                      <div className={styles.workflow}>
                        {[
                          { title: 'Request received', detail: 'Capture context and intent' },
                          { title: 'AI agent', detail: 'Reason across knowledge', highlighted: true },
                          { title: 'Human review', detail: 'Approve high-impact step' },
                          { title: 'System action', detail: 'Create records and tasks' },
                          { title: 'Complete', detail: 'Notify and report outcome' },
                        ].map(({ title, detail, highlighted }, index, steps) => (
                          <span className={styles.workflowItem} key={title}>
                            <span className={`${styles.workflowStep}${highlighted ? ` ${styles.workflowStepHighlighted}` : ''}`}>
                              <strong>{title}</strong>
                              <small>{detail}</small>
                            </span>
                            {index < steps.length - 1 && <span className={styles.workflowArrow}>→</span>}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <ul className={styles.platformBenefits}>
                  <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>AI that knows when to act and when to ask, with approvals, role-based permissions and a full audit trail.</li>
                  <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>500+ enterprise app connectors, 200+ APIs and 20+ AI services and LLMs.</li>
                  <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>10+ products under one login, delivered fully managed as a service.</li>
                  <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>Up to 85% less processing time and 10x throughput in enterprise deployments.</li>
                </ul>
                <a className={styles.platformLink} href="https://myqubi.com" target="_blank" rel="noopener noreferrer">
                  Explore qubi →
                </a>
              </article>

              <article className={`${styles.platformCard} ${styles.doqumentCard}`}>
                <div className={styles.platformIntro}>
                  <Logo file="doqumentai.png" alt="DoqumentAI" width={551} height={88} />
                  <div className={styles.platformEyebrow}>INTELLIGENT DOCUMENT PROCESSING</div>
                  <h3>Documents in. <span>Decisions out.</span></h3>
                  <p>AI-driven extraction, classification and validation for structured, semi-structured and unstructured documents. It integrates with your existing systems and keeps learning from every document processed.</p>
                </div>
                <div className={styles.documentPreview}>
                  <div className={styles.documentHeader}>Illustrative extraction view</div>
                  <div className={styles.extractionFields}>
                    {[
                      ['Document type', 'Classified'],
                      ['Vendor name', 'Validated'],
                      ['Line items', 'Validated'],
                      ['Total amount', 'Validated'],
                    ].map(([field, status]) => (
                        <div key={field}><span>{field}</span><strong>{status}</strong></div>
                      ))}
                  </div>
                </div>
                <div className={styles.doqumentNote}>Leader · Everest Group IDP PEAK Matrix® 2022</div>
                <div className={styles.doqumentLinkWrap}>
                  <a className={styles.doqumentLink} href="https://www.qbotica.com/doqumentai" target="_blank" rel="noopener noreferrer">
                    Learn about DoqumentAI →
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className={styles.meetingSection} id="book" aria-labelledby="meeting-title">
          <div className={styles.container}>
            <div className={styles.meetingCard}>
              <div className={styles.meetingCopy}>
                <div className={styles.meetingEyebrow}>BOOK A MEETING</div>
                <h2 id="meeting-title">Let’s meet at <em>GITEX.</em></h2>
                <p>Pick a time that suits you and we’ll have the right people at the booth. Prefer to chat first? Visit qbotica.com and talk to an expert.</p>
                <div className={styles.meetingActions}>
                  <a className={styles.meetingPrimary} href={meetingUrl} target="_blank" rel="noopener noreferrer">
                    <CalendarDays size={19} />Schedule a meeting
                  </a>
                  <a className={styles.meetingSecondary} href="https://www.qbotica.com" target="_blank" rel="noopener noreferrer">
                    Visit qbotica.com
                  </a>
                </div>
              </div>
              <div className={styles.meetingDetails}>
                <div><span>WHERE</span><strong>India Pavilion, Stand H37-C10</strong></div>
                <div><span>WHEN</span><strong>8–11 December 2026</strong></div>
                <div><span>VENUE</span><strong>Dubai Exhibition Centre, Expo City Dubai</strong></div>
              </div>
            </div>
          </div>
        </section>
      </main>

    </div>
  );
}
