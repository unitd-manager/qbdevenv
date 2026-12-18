import AwsAiCompetencyClient from './AwsAiCompetencyClient';
import './aws-ai-competency.css';

// Render per request: the site's CSP middleware adds a fresh nonce to every response,
// and Next.js can only put that nonce on its <script> tags when the page is rendered dynamically.
// A prerendered (static) page has no nonce, so the browser blocks its JS.
export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'AWS AI Competency | qBotica',
  description:
    'qBotica has achieved the AWS AI Competency in Generative AI Applications. AWS credentials, architecture, customer stories and AWS Marketplace listings.',
  alternates: { canonical: 'https://www.qbotica.com/aws-ai-competency' },
  openGraph: {
    title: 'qBotica Achieves AWS AI Competency: Generative AI Applications',
    description:
      'AWS has named qBotica an AI Competency Partner in Generative AI Applications. See our AWS credentials, architecture, customer proof and Marketplace listings.',
    url: 'https://www.qbotica.com/aws-ai-competency',
    images: [{ url: '/assets/images/aws-ai-competency/hero.webp', width: 2000, height: 1333 }],
    type: 'website',
  },
};

export default function AwsAiCompetencyPage() {
  return <AwsAiCompetencyClient />;
}
