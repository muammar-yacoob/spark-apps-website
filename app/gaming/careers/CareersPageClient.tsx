'use client';

import { Rocket } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Toaster } from 'sonner';
import { BgParticles } from '@/app/_components/bg-anims/BgParticles';
import { BgShootingStars } from '@/app/_components/bg-anims/BgShootingStars';
import { TOAST_CONFIG } from '@/lib/config/toast';
import { openVacancies, type Vacancy, whyJoin } from '@/lib/data/team';
import { ApplyModal } from '../_components/ApplyModal';
import { GamingFooter } from '../_components/GamingFooter';
import { GamingNav } from '../_components/GamingNav';
import styles from '../gaming.module.css';

/**
 * Open positions, generated from the roster rather than hand-written.
 *
 * The old careers.html listed the Environment Artist role a second time, in
 * prose, next to the same role in team.json, and its Apply button was a
 * mailto: while the team card opened a form. One source, one apply route.
 */
export function CareersPageClient() {
  const [applying, setApplying] = useState<Vacancy | null>(null);
  const vacancies = openVacancies();

  return (
    <div className={`${styles.section} min-h-screen bg-gray-950 text-gray-100 flex flex-col`}>
      <Toaster {...TOAST_CONFIG} />
      <BgParticles />
      <BgShootingStars />
      <GamingNav current="careers" />

      <main className="flex-1 relative z-[1]">
        <section className="max-w-3xl mx-auto px-6 pt-14 pb-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-white to-[#9bf1ff] bg-clip-text text-transparent animate-fade-in-up">
            Join Our Team
          </h1>
          <p className="mt-4 text-base text-gray-400 animate-fade-in animation-delay-200">
            Help us create amazing gaming experiences.
          </p>
        </section>

        <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-8">
          <h2 className="mb-5 font-semibold text-[12px] text-[#9bf1ff] uppercase tracking-[0.14em]">
            Open positions
          </h2>

          {vacancies.length === 0 ? (
            <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-8 text-center">
              <p className="text-sm text-gray-400">
                Nothing open at the moment. Check back, or{' '}
                <Link href="/contact" className="text-[#9bf1ff] hover:underline">
                  send us a note
                </Link>{' '}
                anyway.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {vacancies.map((vacancy) => (
                <article key={vacancy.id} className={styles.jobListing}>
                  <div className="flex items-start gap-4">
                    <Image
                      src={vacancy.avatar}
                      alt=""
                      width={120}
                      height={120}
                      className="hidden sm:block w-16 h-16 rounded-full object-cover border-2 border-[#9bf1ff]/50"
                    />
                    <div className="min-w-0">
                      <h3 className={styles.jobTitle}>{vacancy.role}</h3>
                      <p className="mt-1 text-[13px] text-gray-400">{vacancy.vacancy.type}</p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm text-gray-300 leading-relaxed">
                    {vacancy.vacancy.summary}
                  </p>

                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div>
                      <h4 className="mb-2 text-sm font-semibold text-[#9bf1ff]">Requirements</h4>
                      <ul className={`${styles.bulletList} text-sm`}>
                        {vacancy.vacancy.requirements.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="mb-2 text-sm font-semibold text-[#9bf1ff]">Nice to have</h4>
                      <ul className={`${styles.bulletList} text-sm`}>
                        {vacancy.vacancy.niceToHave.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      className={styles.applyButton}
                      onClick={() => setApplying(vacancy)}
                    >
                      <Rocket className="w-4 h-4" />
                      Apply Now
                    </button>
                    <Link href="/gaming/team" className={styles.linkPill}>
                      Meet the team
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-14">
          <div className="rounded-2xl border border-[#9bf1ff]/20 bg-[#9bf1ff]/[0.05] p-7">
            <h2 className="mb-3 text-lg font-semibold text-white">Why join Spark Games?</h2>
            <ul className={`${styles.checkList} text-sm`}>
              {whyJoin.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
          </div>
        </section>

        <GamingFooter />
      </main>

      <ApplyModal vacancy={applying} onClose={() => setApplying(null)} />
    </div>
  );
}
