import AwsAiCompetencyClient from './AwsAiCompetencyClient';
import './aws-ai-competency.css';

// Fully static page: no WordPress fetch at build time
export const revalidate = false;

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
