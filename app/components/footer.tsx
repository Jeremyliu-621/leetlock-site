const GITHUB_URL = 'https://github.com/Jeremyliu-621/leet';

export function Footer() {
  return (
    <footer className="mt-20 px-6 py-8">
      <div className="mx-auto flex max-w-page flex-col items-center gap-4 border-t border-line pt-6 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/leetmeow.png" alt="" className="h-6 w-6" />
          <span className="font-bold text-ink">LeetMeow</span>
          <span className="text-muted">· MIT © 2026</span>
        </div>
        <nav className="flex items-center gap-5 text-[15px] text-muted">
          <a href="/blog" className="transition-colors hover:text-ink">
            Blog
          </a>
          <a href="/privacy" className="transition-colors hover:text-ink">
            Privacy
          </a>
          <a href="/terms" className="transition-colors hover:text-ink">
            Terms
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-ink"
          >
            GitHub →
          </a>
        </nav>
      </div>
    </footer>
  );
}
