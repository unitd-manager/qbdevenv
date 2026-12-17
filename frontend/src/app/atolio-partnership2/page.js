import { notFound } from 'next/navigation';
import AtolioPartnershipClient from '@/components/AtolioPartnershipClient';

export const revalidate = 60;

const WP_API = (process.env.WP_API_URL || 'https://qbadevadmin.unitdtechnologies.com/wp-json')
  .trim()
  .replace(/\/+$/, '');

async function getData() {
  try {
    const res = await fetch(`${WP_API}/wp/v2/pages/12000?acf_format=standard`, {
      next: { revalidate: 60 },
      // Stop a slow or unreachable WordPress from hanging or failing the whole build
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error(`[atolio-partnership2] WP API responded ${res.status}`);
      return null;
    }
    return await res.json();
  } catch (err) {
    console.error('[atolio-partnership2] WP fetch failed:', err?.cause?.code || err.message);
    return null;
  }
}

export default async function Page() {
  const data = await getData();
  // No data: show 404 for now; ISR retries after 60s
  if (!data) notFound();
  return <AtolioPartnershipClient data={data} />;
}
