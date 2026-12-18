import AtolioPartnershipClient from '@/components/AtolioPartnershipClient';

async function getData() {
  const wpUrl = (process.env.NEXT_PUBLIC_WP_URL || process.env.WP_URL || 'https://admin.qbotica.com').trim().replace(/\/+$/, '');
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  try {
    const res = await fetch(
      `${wpUrl}/wp-json/wp/v2/pages/12000?acf_format=standard`,
      { next: { revalidate: 60 }, signal: controller.signal }
    );
    if (!res.ok) {
      console.warn(`Atolio partnership API returned ${res.status}`);
      return {};
    }
    return res.json();
  } catch (error) {
    console.warn('Atolio partnership API unavailable during build:', error?.message || error);
    return {};
  } finally {
    clearTimeout(timeoutId);
  }
}

export default async function Page() {
  const data = await getData();
  return <AtolioPartnershipClient data={data} />;
}