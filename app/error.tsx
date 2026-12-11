'use client';

import { useRouter } from 'next/navigation';

/**
 * There is no account to go back to, so the way out is the catalogue. This
 * used to read the session to choose between "Go to dashboard" and "Sign in",
 * which cost a session fetch on every error render and pointed at two things
 * this site no longer has.
 */
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6">
      {/* biome-ignore lint/performance/noImgElement: mirrors global-error.tsx, which must not depend on next/image */}
      <img
        src="/imgs/500.png"
        alt="Server error"
        style={{ width: 220, height: 220, objectFit: 'contain' }}
      />

      <h1 className="text-2xl text-white font-semibold mt-6">Something went wrong</h1>
      <p className="text-gray-400 mt-2 text-center max-w-md">An unexpected error occurred.</p>
      {error.digest && <p className="text-xs text-gray-600 mt-2">Error ID: {error.digest}</p>}

      <div className="flex items-center gap-3 mt-8">
        <button
          type="button"
          onClick={() => router.push('/')}
          className="px-6 py-2.5 bg-white text-black font-medium rounded-lg text-sm hover:bg-gray-200 transition-colors"
        >
          Back to apps
        </button>
        <button
          type="button"
          onClick={reset}
          className="px-6 py-2.5 bg-gray-800 text-white font-medium rounded-lg border border-gray-700 text-sm hover:bg-gray-700 transition-colors"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
