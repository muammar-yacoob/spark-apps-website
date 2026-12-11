import type { Metadata } from 'next';
import { TeamPageClient } from './TeamPageClient';

export const metadata: Metadata = {
  title: 'The Spark Games Team',
  description:
    'A diverse group of passionate creators, united by a love for gaming and questionable taste in TV shows. Meet the Spark Games team and see what roles are open.',
  alternates: { canonical: '/gaming/team' },
  openGraph: {
    title: 'Meet the Spark Games Team',
    description:
      'A diverse group of passionate creators, united by a love for gaming and questionable taste in TV shows.',
    url: '/gaming/team',
  },
};

export default function GamingTeamPage() {
  return <TeamPageClient />;
}
