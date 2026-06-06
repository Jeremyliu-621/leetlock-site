import { LockIcon } from './icons';

type BrowserMockupProps = {
  src: string;
  alt: string;
  /** Domain shown in the address bar — the site being gated. */
  domain?: string;
  className?: string;
};

/** A restrained browser window framing the hero product shot. */
export function BrowserMockup({
  src,
  alt,
  domain = 'youtube.com',
  className = '',
}: BrowserMockupProps) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-border bg-bg-elevated shadow-shot ${className}`}
    >
      {/* Chrome */}
      <div className="flex items-center gap-4 border-b border-border bg-surface px-4 py-3">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="flex items-center gap-2 rounded-md border border-border bg-bg px-3 py-1.5">
            <LockIcon size={12} className="shrink-0 text-faint" />
            <span className="font-mono text-[11px] text-muted">
              {domain}
            </span>
            <span className="font-mono text-[11px] text-faint">
              · gated by leetlock
            </span>
          </div>
        </div>
        <div className="hidden w-12 sm:block" aria-hidden="true" />
      </div>

      {/* Screenshot */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="block w-full" />
    </div>
  );
}
