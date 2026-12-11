import Link from 'next/link';

/** Footer shared by the three /gaming pages. */
export function GamingFooter() {
  return (
    <footer className="border-t border-gray-800 py-6">
      <div className="max-w-5xl mx-auto px-6 flex flex-wrap items-center justify-center gap-4 text-sm text-gray-500">
        <Link href="/" className="hover:text-gray-400 transition-colors">
          Spark Apps
        </Link>
        <span>·</span>
        <Link href="/gaming" className="hover:text-gray-400 transition-colors">
          Catalogue
        </Link>
        <span>·</span>
        <Link href="/gaming/team" className="hover:text-gray-400 transition-colors">
          Team
        </Link>
        <span>·</span>
        <Link href="/gaming/careers" className="hover:text-gray-400 transition-colors">
          Careers
        </Link>
        <span>·</span>
        <Link href="/contact" className="hover:text-gray-400 transition-colors">
          Contact
        </Link>
        <span>·</span>
        <a
          href="https://www.youtube.com/@spark-games-uk"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-gray-400 transition-colors"
        >
          YouTube
        </a>
      </div>
    </footer>
  );
}
