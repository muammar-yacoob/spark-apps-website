'use client';

import { Rocket } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { Toaster } from 'sonner';
import { BgParticles } from '@/app/_components/bg-anims/BgParticles';
import { BgShootingStars } from '@/app/_components/bg-anims/BgShootingStars';
import { TOAST_CONFIG } from '@/lib/config/toast';
import {
  isVacancy,
  openVacancies,
  rosterVacanciesFirst,
  type TeamMember,
  type Vacancy,
} from '@/lib/data/team';
import { ApplyModal } from '../_components/ApplyModal';
import { GamingFooter } from '../_components/GamingFooter';
import { GamingNav } from '../_components/GamingNav';
import { TeamMemberCard } from '../_components/TeamMemberCard';
import styles from '../gaming.module.css';

/**
 * The roster, vacancies first, with one shared apply modal for the whole grid
 * rather than one per card.
 */
export function TeamPageClient() {
  const [applying, setApplying] = useState<Vacancy | null>(null);
  const roster = rosterVacanciesFirst();
  const vacancies = openVacancies();

  function openApply(member: TeamMember) {
    if (isVacancy(member)) setApplying(member);
  }

  return (
    <div className={`${styles.section} min-h-screen bg-gray-950 text-gray-100 flex flex-col`}>
      <Toaster {...TOAST_CONFIG} />
      <BgParticles />
      <BgShootingStars />
      <GamingNav current="team" />

      <main className="flex-1 relative z-[1]">
        <section className="max-w-3xl mx-auto px-6 pt-14 pb-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-white to-[#9bf1ff] bg-clip-text text-transparent animate-fade-in-up">
            Our Amazing Team
          </h1>
          <p className="mt-4 text-base text-gray-400 leading-relaxed animate-fade-in animation-delay-200">
            We&rsquo;re a diverse group of passionate creators, united by our love for gaming and
            questionable taste in TV shows.
          </p>
          <p className="mt-2 text-[13px] text-gray-600">
            Hover a card to hear what they have to say.
          </p>
        </section>

        <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-12">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {roster.map((member) => (
              <TeamMemberCard key={member.id} member={member} onApply={openApply} />
            ))}
          </div>
        </section>

        <section className="max-w-3xl mx-auto px-6 pb-14">
          <div className="rounded-2xl border border-[#9bf1ff]/20 bg-gradient-to-br from-[#9bf1ff]/[0.03] to-[#9bf1ff]/[0.08] p-8 text-center">
            <h2 className="text-xl font-semibold text-white">Want to join our team?</h2>
            <p className="mt-2 text-sm text-gray-400">
              {vacancies.length > 0
                ? 'We’re always looking for talented people who can quote The Office and ship great games.'
                : 'Nothing is open right now, but say hello anyway — roles come up.'}
            </p>
            <div className="mt-5">
              {vacancies.length > 0 ? (
                <Link href="/gaming/careers" className={styles.applyButton}>
                  <Rocket className="w-4 h-4" />
                  View positions
                </Link>
              ) : (
                <Link href="/contact" className={styles.applyButton}>
                  Get in touch
                </Link>
              )}
            </div>
          </div>
        </section>

        <GamingFooter />
      </main>

      <ApplyModal vacancy={applying} onClose={() => setApplying(null)} />
    </div>
  );
}
