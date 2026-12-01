'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  AlertTriangle,
  ArrowRight,
  BarChart,
  Bot,
  Clock,
  FileText,
  Package,
  Receipt,
  Route,
} from 'lucide-react';
import styles from './aws-landing.module.css';

const marketplaceUrl =
  'https://aws.amazon.com/marketplace/seller-profile?id=seller-u2aegzuu6ijgq';
const contactUrl = 'https://meetings.hubspot.com/maheshv';
const groups = [
  'All solutions',
  'Order management',
  'Finance & accounting',
  'Logistics',
  'Procurement',
  'Supply chain',
];

const solutions = [
  {
    name: 'Intelligent Invoice Exception Resolution',
    category: groups[2],
    tag: 'Finance & AP',
    icon: Receipt,
    description:
      'Three-way matches invoices, purchase orders, and receipts, flags duplicates and price or quantity variances, and resolves exceptions within approved limits.',
    url: 'https://aws.amazon.com/marketplace/pp/prodview-zzaz2omnpcz6y',
    benefits: ['Match invoices, POs and receipts', 'Identify duplicates and discrepancies', 'Resolve exceptions within approved limits'],
  },
  {
    name: 'Intelligent Deductions Recovery',
    category: groups[2],
    tag: 'Finance & AP',
    icon: Receipt,
    description:
      'Gathers PODs, bills of lading, and contract terms to judge retailer deductions and chargebacks, then prepares and files disputes with your team’s approval.',
    url: 'https://aws.amazon.com/marketplace/pp/prodview-iyul5c533e54e',
    benefits: ['Gather supporting proof and contract terms', 'Evaluate retailer deductions', 'Prepare disputes for team approval'],
  },
  {
    name: 'Intelligent Order Intake',
    category: groups[1],
    tag: 'Order management',
    icon: FileText,
    description:
      'Extracts order details from emails, PDFs, scans, and EDI files, catches changes and cancellations, and creates ERP-ready orders.',
    url: 'https://aws.amazon.com/marketplace/pp/prodview-4wbipgiracfno',
    benefits: ['Capture orders from multiple channels', 'Identify changes and cancellations', 'Create ERP-ready orders'],
  },
  {
    name: 'Intelligent Dynamic Routing',
    category: groups[3],
    tag: 'Logistics',
    icon: Route,
    description:
      'Builds loads and optimizes routes from predicted order volumes and stop times, re-planning as orders, traffic, and capacity change.',
    url: 'https://aws.amazon.com/marketplace/pp/prodview-wuijpqya36a7w',
    benefits: ['Build loads from predicted demand', 'Optimize routes and stop times', 'Adapt to changing traffic and capacity'],
  },
  {
    name: 'Intelligent Shipment Exception Management',
    category: groups[3],
    tag: 'Logistics',
    icon: AlertTriangle,
    description:
      'Predicts late shipments, rebooks or re-routes at-risk deliveries, updates orders, and notifies customers before they have to ask.',
    url: 'https://aws.amazon.com/marketplace/pp/prodview-74wjtoccrmq5i',
    benefits: ['Identify at-risk shipments', 'Rebook or reroute deliveries', 'Notify customers proactively'],
  },
  {
    name: 'Intelligent Spot Sourcing',
    category: groups[4],
    tag: 'Procurement',
    icon: Bot,
    description:
      'Predicts spot rates, selects carriers, and tenders freight across carrier and load-board portals within your procurement rules and approval limits.',
    url: 'https://aws.amazon.com/marketplace/pp/prodview-p4cy52n2zioy4',
    benefits: ['Predict spot rates', 'Select and tender to carriers', 'Operate within approval limits'],
  },
  {
    name: 'Intelligent Inventory Rebalancing',
    category: groups[5],
    tag: 'Supply chain planning',
    icon: Package,
    description:
      'Recommends stock placement, spots excess inventory, and proposes transfers between locations, working with your ERP and warehouse systems.',
    url: 'https://aws.amazon.com/marketplace/pp/prodview-bwrtcbhzr7rb2',
    benefits: ['Identify excess inventory', 'Recommend stock placement', 'Propose transfers across locations'],
  },
  {
    name: 'Intelligent S&OP Preparation',
    category: groups[5],
    tag: 'Supply chain planning',
    icon: BarChart,
    description:
      'Unifies ERP, CRM, and finance data, finds planning gaps, writes meeting pre-reads, and tracks S&OP decisions through to closure.',
    url: 'https://aws.amazon.com/marketplace/pp/prodview-6o5mivvxqdwyu',
    benefits: ['Unify planning data', 'Identify gaps and prepare meeting materials', 'Track planning decisions'],
  },
  {
    name: 'Intelligent Disruption Response',
    category: groups[5],
    tag: 'Supply chain risk',
    icon: AlertTriangle,
    description:
      'Monitors news, weather, supplier, and port signals and maps each risk to affected sites, lanes, and suppliers so planners can act early.',
    url: 'https://aws.amazon.com/marketplace/pp/prodview-b7cvwyuhhemk4',
    benefits: ['Monitor emerging risk signals', 'Identify affected sites and lanes', 'Support early planner intervention'],
  },
  {
    name: 'Automated Document Processing',
    tag: 'Professional services',
    icon: FileText,
    description:
      'AI, machine learning, OCR, and RPA working together to capture, classify, and process documents across your organization.',
    url: 'https://aws.amazon.com/marketplace/pp/prodview-2cjrpwlouwrro',
  },
  {
    name: 'Intelligent Shipment Resolution',
    tag: 'Managed services',
    icon: Clock,
    description:
      'qBotica runs agentic automation for your supply chain and logistics operations as an ongoing managed service.',
    url: 'https://aws.amazon.com/marketplace/pp/prodview-753ctzpzl5imo',
  },
];

function ExternalLink({ href, children, className }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function AwsLandingClient() {
  const [activeGroup, setActiveGroup] = useState(groups[0]);
  const [selectedIndex, setSelectedIndex] = useState(2);
  const visibleSolutions = solutions.slice(0, 9)
    .map((solution, index) => ({ solution, index }))
    .filter(({ solution }) => activeGroup === groups[0] || solution.category === activeGroup);
  const selectedVisible = visibleSolutions.some(({ index }) => index === selectedIndex);
  const currentIndex = selectedVisible ? selectedIndex : visibleSolutions[0].index;
  const selected = solutions[currentIndex];
  const SelectedIcon = selected.icon;

  function chooseGroup(group) {
    setActiveGroup(group);
    if (group !== groups[0]) {
      setSelectedIndex(solutions.findIndex((solution) => solution.category === group));
    }
  }

  return (
    <div className={styles.page}>
      <main>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.container}>
            <div className={styles.heroCopy}>
              <span className={styles.heroEyebrow}>qBotica on AWS Marketplace</span>
              <h1 id="hero-title">Intelligent automation.<br />Across your enterprise.</h1>
              <p>
                Explore purpose-built agentic AI solutions for finance, order management, logistics,
                procurement and supply chain — available through AWS Marketplace.
              </p>
              <div className={styles.actions}>
                <a className={styles.heroPrimary} href="#solutions">Explore our solutions <ArrowRight size={17} /></a>
                <ExternalLink className={styles.heroSecondary} href={marketplaceUrl}>
                  Visit AWS Marketplace <ArrowRight size={17} />
                </ExternalLink>
              </div>
            </div>
            <div className={styles.portfolio}>
              <div className={styles.portfolioTop}>
                <div>
                  <span className={styles.portfolioKicker}>THE QBOTICA PORTFOLIO</span>
                  <strong>9 intelligent solutions</strong>
                </div>
                <Image className={styles.partnerStamp} src="/assets/images/aws-1-1.webp" alt="AWS Partner" width={120} height={80} />
              </div>
              <div className={styles.portfolioFunctions}>
                {groups.slice(1).map((group) => (
                  <a key={group} href="#solutions">{group}<ArrowRight size={13} /></a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section} id="solutions" aria-labelledby="solutions-title">
          <div className={styles.container}>
            <div className={styles.eyebrow}>THE SOLUTION PORTFOLIO</div>
            <h2 id="solutions-title">Find the right AI solution.</h2>
            <div className={styles.tabs} role="group" aria-label="Filter solutions by business function">
              {groups.map((group) => (
                <button key={group} type="button" aria-pressed={activeGroup === group} onClick={() => chooseGroup(group)}>
                  {group}
                </button>
              ))}
            </div>
            <div className={styles.explorer}>
              <div className={styles.solutionList} aria-label="Solutions">
                {visibleSolutions.map(({ solution, index }) => {
                  const Icon = solution.icon;
                  return (
                    <button key={solution.name} type="button" aria-pressed={currentIndex === index} onClick={() => setSelectedIndex(index)}>
                      <Icon className={styles.listIcon} aria-hidden="true" size={21} />
                      <span>{solution.name}</span>
                      <span className={styles.chevron} aria-hidden="true">›</span>
                    </button>
                  );
                })}
              </div>
              <article className={styles.detail} aria-live="polite">
                <div className={styles.detailIcon}><SelectedIcon aria-hidden="true" size={29} /></div>
                <div className={styles.eyebrow}>{selected.tag}</div>
                <h3>{selected.name}</h3>
                <p>{selected.description}</p>
                <strong>Key capabilities</strong>
                <ul>{selected.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}</ul>
                <div className={styles.detailActions}>
                  <ExternalLink className={styles.marketplaceButton} href={selected.url}>
                    View on AWS Marketplace <ArrowRight size={16} />
                  </ExternalLink>
                  <a className={styles.expertLink} href={contactUrl}>Talk to an expert</a>
                </div>
              </article>
            </div>
            <p className={styles.marketplaceNote}>
              <ExternalLink href={marketplaceUrl}>Explore the complete qBotica AWS Marketplace portfolio <ArrowRight size={14} /></ExternalLink>
            </p>
          </div>
        </section>

        <section className={styles.servicesSection} id="services" aria-labelledby="services-title">
          <div className={styles.container}>
            <div className={styles.eyebrow}>SERVICES &amp; IMPLEMENTATION</div>
            <h2 id="services-title">Extend your automation capabilities.</h2>
            <p>Explore additional qBotica professional and managed services available through AWS Marketplace.</p>
            <div className={styles.serviceGrid}>
              {solutions.slice(9).map((solution) => (
                <article className={styles.serviceCard} key={solution.name}>
                  <div className={styles.eyebrow}>{solution.tag}</div>
                  <h3>{solution.name}</h3>
                  <p>{solution.description}</p>
                  <ExternalLink href={solution.url}>View on AWS Marketplace <ArrowRight size={15} /></ExternalLink>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.contactSection} aria-labelledby="contact-title">
          <div className={styles.container}>
            <div>
              <h2 id="contact-title">Let&apos;s find the right solution for your business.</h2>
              <p>Tell us which workflow you want to improve. We can help identify the right solution and procurement approach.</p>
            </div>
            <a className={styles.contactButton} href={contactUrl}>Talk to a solution expert <ArrowRight size={16} /></a>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <span>© 2026 qBotica Inc.</span>
          <span>AWS and the AWS logo are trademarks of Amazon.com, Inc. or its affiliates.</span>
        </div>
      </footer>
    </div>
  );
}
