import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#about', label: 'About', isAccent: false },
  { href: '#operations', label: 'Journey', isAccent: false },
  { href: '#experience', label: 'Experience', isAccent: false },
  { href: '#projects', label: 'Projects', isAccent: false },
  { href: '#capabilities', label: 'Capabilities', isAccent: false },
  { href: '#contact', label: 'Contact', isAccent: true },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-150 ease-state-change ${
        scrolled || mobileOpen
          ? 'border-dark-outline-variant bg-dark-surface/95'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-gutter-lg">
        <a
          href="#hero"
          className="group flex shrink-0 items-center gap-3 whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-dark-outline bg-dark-surface-container font-headline text-title-lg text-dark-on-surface-bright transition-colors group-hover:border-dark-primary">
            YK
          </span>
          <span className="font-label text-label-lg uppercase tracking-wider text-dark-on-surface-bright">
            Yashwant Kumar
          </span>
        </a>

        <div className="hidden items-center gap-2 rounded-full border border-dark-outline-variant bg-dark-surface-container-low px-3.5 py-1 xl:flex whitespace-nowrap shrink-0">
          <span className="h-1.5 w-1.5 rounded-full bg-dark-primary" aria-hidden="true" />
          <span className="font-label text-label-sm uppercase text-dark-on-surface-variant">
            Incoming Technology Consulting Intern · EY
          </span>
        </div>

        <nav aria-label="Primary navigation" className="hidden items-center gap-5 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`shrink-0 whitespace-nowrap font-label text-label-sm uppercase transition-colors hover:text-dark-on-surface-bright focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dark-primary ${
                link.isAccent ? 'text-dark-primary' : 'text-dark-on-surface-variant'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-dark-outline bg-dark-surface-container-low text-dark-on-surface-bright transition-colors hover:border-dark-primary md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-dark-outline-variant bg-dark-surface px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`flex min-h-[44px] items-center rounded-sm px-3 font-label text-label-sm uppercase transition-colors hover:bg-dark-surface-container-low ${
                  link.isAccent ? 'text-dark-primary' : 'text-dark-on-surface-variant'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
