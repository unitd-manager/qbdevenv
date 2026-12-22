import AboutNewClient from './AboutNewClient';
import './about-new.css';

// Render per request: the site's CSP middleware adds a fresh nonce to every response,
// and Next.js can only put that nonce on its <script> tags when the page is rendered dynamically.
// A prerendered (static) page has no nonce, so the browser blocks its JS and the
// location hover, local times, tabs and timeline stop working.
export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'About qBotica | Built for Innovation. Driven by People.',
  description:
    'Discover the leadership, values, culture and community that shape qBotica — a UiPath Diamond Partner enabling organizations to become automation and future ready.',
};

export default function AboutNewPage() {
  return <AboutNewClient />;
}
