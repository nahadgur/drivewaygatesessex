// app/page.tsx
import type { Metadata } from 'next';
import { siteConfig } from '@/data/site';
import HomePageClient from './HomePageClient';

const HOME_TITLE = 'Driveway Gates Essex | Electric, Wooden and Automatic Gates';
const HOME_DESCRIPTION =
  'Electric, wooden and automatic driveway gates in Essex, plus the gate height limits, Essex Highways crossing rules and Epping Forest Article 4 streets.';

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}/` },
  openGraph: {
    type: 'website',
    url: `${siteConfig.url}/`,
    siteName: siteConfig.name,
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    locale: 'en_GB',
  },
  twitter: {
    card: 'summary_large_image',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
};

export default function Page() {
  return <HomePageClient />;
}
