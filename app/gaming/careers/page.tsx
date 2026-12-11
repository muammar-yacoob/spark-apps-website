import type { Metadata } from 'next';
import { CareersPageClient } from './CareersPageClient';

export const metadata: Metadata = {
  title: 'Careers at Spark Games',
  description:
    'Open positions at Spark Games. Remote game development roles for Unity developers, 3D artists and environment artists.',
  keywords: [
    'game development jobs',
    'unity developer jobs',
    '3d artist jobs',
    'remote game dev',
    'environment artist internship',
  ],
  alternates: { canonical: '/gaming/careers' },
  openGraph: {
    title: 'Careers at Spark Games',
    description: 'Help us create amazing gaming experiences. Remote roles, open now.',
    url: '/gaming/careers',
  },
};

export default function GamingCareersPage() {
  return <CareersPageClient />;
}
