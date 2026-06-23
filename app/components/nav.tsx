'use client';

import { useEffect, useState } from 'react';

const GITHUB_URL = 'https://github.com/Jeremyliu-621/leet';

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-bg/85 px-6 backdrop-blur-md transition-colors ${
        scrolled ? 'border-b border-line' : 'border-b border-transparent'
      }`}
    >
      <a
        href="#main"
        className="skip-link sketch-soft inline-flex h-9 items-center bg-ink px-4 text-[14px] font-semibold text-bg"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-12 max-w-page items-center justify-between">
        <a href="/#top" className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/brand/leetmeow.png"
            alt=""
            width={26}
            height={26}
            className="h-[26px] w-[26px]"
          />
          <span className="text-[17px] font-bold leading-none tracking-tight text-ink">
            LeetMeow
          </span>
        </a>

        <div className="flex items-center gap-5">
          <a
            href="/blog"
            className="hidden text-[15px] text-muted transition-colors hover:text-ink sm:inline"
          >
            Blog
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden text-[15px] text-muted transition-colors hover:text-ink sm:inline"
          >
            GitHub
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="sketch-soft inline-flex h-8 items-center bg-ink px-4 text-[14px] font-semibold text-bg transition-transform hover:-translate-y-px"
          >
            Get LeetMeow
          </a>
        </div>
      </div>
    </header>
  );
}
