import Image from 'next/image';
import Link from 'next/link';

/**
 * The nav shared by the three /gaming pages. Keeps the Spark Games logo and
 * the cyan accent so the section reads as its own place, and always offers the
 * way back to the Apps catalogue, which is the site's actual front door.
 */
export function GamingNav({ current }: { current: 'catalogue' | 'team' | 'careers' }) {
  const linkClass = (page: typeof current) =>
    page === current ? 'text-[#9bf1ff]' : 'text-gray-400 hover:text-[#9bf1ff] transition-colors';

  return (
    <nav className="border-b border-white/[0.06] bg-gray-900/40 backdrop-blur-sm sticky top-0 z-20">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
        <Link href="/gaming" className="flex items-center gap-2.5 min-w-0">
          <Image
            src="/imgs/gaming/spark-games-logo.png"
            alt=""
            width={24}
            height={24}
            className="rounded"
          />
          <span className="text-sm font-semibold text-white leading-tight truncate">
            Spark Games
          </span>
        </Link>
        <div className="flex items-center gap-4 sm:gap-6 text-sm">
          <Link href="/gaming" className={linkClass('catalogue')}>
            Catalogue
          </Link>
          <Link href="/gaming/team" className={linkClass('team')}>
            Team
          </Link>
          <Link href="/gaming/careers" className={linkClass('careers')}>
            Careers
          </Link>
          <Link
            href="/"
            className="hidden sm:inline text-gray-400 hover:text-white transition-colors"
          >
            Apps
          </Link>
        </div>
      </div>
    </nav>
  );
}
