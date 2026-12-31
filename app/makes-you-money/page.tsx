import { ArrowLeft, ArrowUpRight, Quote } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { BgParticles } from '@/app/_components/bg-anims/BgParticles';
import { BgShootingStars } from '@/app/_components/bg-anims/BgShootingStars';
import { AppMark } from '@/app/_components/ui/AppMark';
import { SITE_NAME } from '@/lib/config/site';
import { PAGE_COPY, resolvedMoneyMethods } from '@/lib/data/money-methods';

/*
 * Server component on purpose. The only moving parts are the two background
 * animations, which are client components of their own, so nothing here needs
 * to ship as client JavaScript.
 *
 * COPY: not one sentence a visitor reads is written into this file. All of it
 * comes from PAGE_COPY and the seven rows in lib/data/money-methods.ts, so a
 * copy pass is a text edit in that one file.
 *
 * CHROME: promo bar and header both sit outside the scroll box, the page is
 * h-dvh with overflow-hidden and only <main> scrolls, so there is exactly one
 * scrollbar. Same arrangement as the landing page.
 */

export const metadata: Metadata = {
  title: "AI can build the app. It still can't make anyone pay you.",
  description:
    'Every AI money method stops at the point where the money is supposed to arrive. Seven small apps, one per gap.',
  alternates: { canonical: '/makes-you-money' },
};

export default function MakesYouMoneyPage() {
  const methods = resolvedMoneyMethods();

  return (
    <div className="h-dvh bg-gray-950 text-gray-100 flex flex-col overflow-hidden">
      <BgParticles />
      <BgShootingStars />

      {/* Promo bar, above the header and outside the scroll box. Renders
          nothing until there is a real source for its text; see PAGE_COPY. */}
      {PAGE_COPY.promoBar && (
        <div className="flex-shrink-0 border-b border-blue-400/20 bg-blue-500/10 px-6 py-2 text-center text-xs font-medium text-blue-200 z-20">
          {PAGE_COPY.promoBar}
        </div>
      )}

      {/* Header */}
      <nav className="border-b border-white/[0.06] bg-gray-900/40 backdrop-blur-sm z-10 flex-shrink-0">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              aria-label="Back to the catalogue"
              className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <Link href="/" className="flex items-center gap-2">
              <AppMark size={22} />
              <span className="text-sm font-semibold text-white">{SITE_NAME}</span>
            </Link>
          </div>
          <div className="flex items-center gap-4 sm:gap-6 text-sm text-gray-400">
            <Link href="/" className="hover:text-white transition-colors">
              Apps
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* The only scroll container on the page. */}
      <main className="flex-1 overflow-y-auto relative z-[1]">
        {/* Hero. No figure goes here, ever; the numbers block lives at the
            foot of the page and that placement is load-bearing. */}
        <section className="relative overflow-hidden">
          <div className="max-w-3xl mx-auto px-6 pt-14 pb-6 text-center">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent animate-fade-in-up">
              {PAGE_COPY.headline}
            </h1>
            <p className="mt-4 text-base text-gray-400 leading-relaxed max-w-xl mx-auto animate-fade-in animation-delay-200">
              {PAGE_COPY.standfirst}
            </p>
          </div>
        </section>

        {/* Pull quote, straight after the standfirst. */}
        <section className="max-w-3xl w-full mx-auto px-6 pb-8 animate-fade-in animation-delay-200">
          <figure className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 sm:p-8">
            <Quote aria-hidden className="h-5 w-5 text-blue-400/70" />
            <blockquote className="mt-3 text-base sm:text-lg text-gray-200 leading-relaxed">
              {PAGE_COPY.quote}
            </blockquote>
            <figcaption className="mt-3 text-xs text-gray-500">
              {PAGE_COPY.quoteAttribution}
            </figcaption>
          </figure>
          <p className="mt-5 text-sm text-gray-400 leading-relaxed">{PAGE_COPY.quoteFollowUp}</p>
        </section>

        {/* The seven. Hand-ordered in lib/data/money-methods.ts, not derived
            from the catalogue: the rest are cut on purpose. */}
        <section className="max-w-3xl w-full mx-auto px-6 pb-4 animate-fade-in animation-delay-400">
          <ul className="space-y-3">
            {methods.map(({ id, icon: Icon, advice, breaks, fix, tagline, app, href }) => (
              <li key={id}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 sm:p-6 hover:bg-white/[0.06] hover:border-white/[0.14] transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] border border-white/[0.08]">
                      <Icon aria-hidden className="h-4 w-4 text-blue-400" />
                    </span>

                    <div className="min-w-0 flex-1">
                      {/* The advice, quoted the way the videos give it. */}
                      <h2 className="text-base font-semibold text-white">&ldquo;{advice}&rdquo;</h2>

                      {/* What breaks. */}
                      <p className="mt-2 text-sm text-gray-400 leading-relaxed">{breaks}</p>

                      {/* The app, and the link to it. */}
                      <div className="mt-4 flex items-center gap-2.5">
                        <Image
                          src={app.icon}
                          alt=""
                          width={48}
                          height={48}
                          className="h-5 w-5 rounded"
                        />
                        <span className="text-sm font-semibold text-white">{app.name}</span>
                        <span className="text-xs text-gray-500">{tagline}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-gray-500 group-hover:text-blue-400 transition-colors" />
                      </div>
                      <p className="mt-1.5 text-sm text-gray-400 leading-relaxed">{fix}</p>
                    </div>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Numbers. Bottom of the page, above the one ask. */}
        <section className="max-w-3xl w-full mx-auto px-6 pt-8 pb-2">
          <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-white">{PAGE_COPY.numbersHeading}</h2>
            {PAGE_COPY.numbers.map((paragraph) => (
              <p
                key={paragraph.slice(0, 32)}
                className="mt-3 text-sm text-gray-400 leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        {/* One ask. */}
        <section className="max-w-3xl w-full mx-auto px-6 py-10 text-center">
          <p className="text-sm text-gray-400 leading-relaxed max-w-xl mx-auto">
            {PAGE_COPY.closing}
          </p>
          <Link
            href="/"
            className="mt-4 inline-flex items-center gap-2 px-5 py-2 bg-blue-500 text-white text-sm font-semibold rounded-lg hover:bg-blue-400 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(104,176,245,0.4)] btn-shimmer"
          >
            {PAGE_COPY.ctaLabel}
          </Link>
        </section>

        {/* Footer inside the scroll box, so the page keeps one scrollbar. */}
        <footer className="border-t border-gray-800 py-6">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
              <Link href="/" className="hover:text-gray-400 transition-colors">
                Home
              </Link>
              <span>·</span>
              <Link href="/about" className="hover:text-gray-400 transition-colors">
                About
              </Link>
              <span>·</span>
              <Link href="/privacy" className="hover:text-gray-400 transition-colors">
                Privacy
              </Link>
              <span>·</span>
              <Link href="/terms" className="hover:text-gray-400 transition-colors">
                Terms
              </Link>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
