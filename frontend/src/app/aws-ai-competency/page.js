import AwsAiCompetencyClient from './AwsAiCompetencyClient';
import './aws-ai-competency.css';

// Render per request: the site's CSP middleware adds a fresh nonce to every response,
// and Next.js can only put that nonce on its <script> tags when the page is rendered dynamically.
// A prerendered (static) page has no nonce, so the browser blocks its JS.
export const dynamic = 'force-dynamic';

const SITE = 'https://www.qbotica.com';
const URL_PATH = '/aws-ai-competency';
const TITLE = 'Generative and Agentic AI on AWS | AWS AI Competency Partner | qBotica';
const DESCRIPTION =
  'Production-ready generative and agentic AI, built on AWS. qBotica is an AWS AI Competency Partner in Generative AI Applications: validated expertise, faster time to production and purchasing through AWS Marketplace.';
const OG_IMAGE = '/assets/images/aws-ai-competency/og-image.png';

export const metadata = {
  // Absolute base so og:image and twitter:image never fall back to localhost
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE}${URL_PATH}` },
  openGraph: {
    title: 'Production-ready generative and agentic AI, built on AWS',
    description: 'qBotica is an AWS AI Competency Partner in Generative AI Applications. Validated by AWS, available through AWS Marketplace.',
    url: `${SITE}${URL_PATH}`,
    siteName: 'qBotica',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'qBotica: production-ready generative and agentic AI, built on AWS' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Production-ready generative and agentic AI, built on AWS',
    description: 'qBotica is an AWS AI Competency Partner in Generative AI Applications. Validated by AWS, available through AWS Marketplace.',
    images: [OG_IMAGE],
  },
};

// Structured data: Organization uses the current agentic AI positioning
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE}/#organization`,
      name: 'qBotica',
      url: SITE,
      logo: 'https://admin.qbotica.com/wp-content/uploads/2025/06/logo-front.webp',
      description:
        'qBotica builds production-ready generative and agentic AI applications that automate business processes, and is an AWS AI Competency Partner in Generative AI Applications.',
    },
    {
      '@type': 'WebPage',
      '@id': `${SITE}${URL_PATH}#webpage`,
      url: `${SITE}${URL_PATH}`,
      name: TITLE,
      description: DESCRIPTION,
      publisher: { '@id': `${SITE}/#organization` },
      about: { '@id': `${SITE}/#organization` },
    },
  ],
};

export default function AwsAiCompetencyPage() {
  return (
    <>
      {/* JSON-LD is data, not executed script, so the CSP nonce does not apply */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AwsAiCompetencyClient />
    </>
  );
}
