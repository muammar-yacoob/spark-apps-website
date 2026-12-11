import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BgParticles } from '@/app/_components/bg-anims/BgParticles';
import { BgShootingStars } from '@/app/_components/bg-anims/BgShootingStars';
import { gameCategories } from '@/lib/data/games';
import { openVacancies } from '@/lib/data/team';
import { GameCard } from './_components/GameCard';
import { GamingFooter } from './_components/GamingFooter';
import { GamingNav } from './_components/GamingNav';
import { HiringPill } from './_components/HiringPill';
import styles from './gaming.module.css';

export const metadata: Metadata = {
  title: 'Games & Game Dev Tools',
  description:
    'Seasonal games and productivity tools for game developers and 3D artists: Unity editor extensions, Blender batch tooling and open-source frameworks from Spark Games.',
  keywords: [
    'game development',
    'unity tools',
    'unity assets',
    'blender tools',
    'game developer tools',
    'unity editor extension',
  ],
  alternates: { canonical: '/gaming' },
  openGraph: {
    title: 'Spark Games - Games & Game Dev Tools',
    description: 'Seasonal games and productivity tools for game developers and 3D artists.',
    url: '/gaming',
  },
};

export default function GamingPage() {
  const vacancies = openVacancies();

  return (
    <div className={`${styles.section} min-h-screen bg-gray-950 text-gray-100 flex flex-col`}>
      <BgParticles />
      <BgShootingStars />
      <GamingNav current="catalogue" />
      <HiringPill roles={vacancies.map((v) => v.role)} />

      <main className="flex-1 relative z-[1]">
        {/* Hero */}
        <section className="max-w-3xl mx-auto px-6 py-12 sm:py-16 text-center">
          <Image
            src="/imgs/gaming/spark-games-logo.png"
            alt="Spark Games"
            width={220}
            height={220}
            priority
            className="mx-auto w-28 sm:w-36 h-auto animate-fade-in"
          />
          <h1 className="mt-5 text-3xl sm:text-5xl font-bold tracking-tight bg-gradient-to-r from-white to-[#9bf1ff] bg-clip-text text-transparent animate-fade-in-up">
            Spark Games
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gray-400 leading-relaxed animate-fade-in animation-delay-200">
            Seasonal games and productivity tools for game developers and 3D artists.
          </p>
        </section>

        {/* Catalogue */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-12 space-y-14">
          {gameCategories.map((category, categoryIndex) => (
            <section key={category.id} id={category.id}>
              <div className="mb-5">
                <div className="flex items-center gap-3">
                  <h2 className="font-semibold text-[12px] text-[#9bf1ff] uppercase tracking-[0.14em]">
                    {category.name}
                  </h2>
                  <span className="text-[11px] text-gray-600">{category.items.length}</span>
                  <div className="h-px flex-1 bg-gradient-to-r from-[#9bf1ff]/25 to-transparent" />
                </div>
                <p className="mt-2 text-[13px] text-gray-500">{category.description}</p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {category.items.map((product, i) => (
                  <GameCard
                    key={product.id}
                    product={product}
                    /* Only the artwork above the fold is worth preloading. */
                    priority={categoryIndex === 0 && i === 0}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Team / careers cross-link */}
        <section className="max-w-3xl mx-auto px-6 pb-14">
          <div className="rounded-2xl border border-[#9bf1ff]/20 bg-gradient-to-br from-[#9bf1ff]/[0.03] to-[#9bf1ff]/[0.08] p-8 text-center">
            <h2 className="text-xl font-semibold text-white">Meet the team</h2>
            <p className="mt-2 text-sm text-gray-400">
              A small crew with a questionable grasp of cartoon quotes
              {vacancies.length > 0 ? ', and room for one more.' : '.'}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <Link href="/gaming/team" className={styles.applyButton}>
                The Team
              </Link>
              {vacancies.length > 0 && (
                <Link href="/gaming/careers" className={styles.linkPill}>
                  {vacancies.length} open position{vacancies.length === 1 ? '' : 's'}
                </Link>
              )}
            </div>
          </div>
        </section>

        <GamingFooter />
      </main>
    </div>
  );
}
