'use client';

import Link from 'next/link';
import { useState } from 'react';
import { siteConfig } from '@/lib/site';
import { BrandMark } from './BrandMark';
import { Icon } from './Icons';
import { RequestQuoteButton } from './RequestQuoteButton';

const navLinks = [
  { href: '#top', label: 'Home' },
  { href: '#solutions', label: 'Solutions' },
  { href: '#process', label: 'Process' },
  { href: '#audience', label: 'Who We Help' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' }
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate/10 bg-white/95 backdrop-blur">
      <div className="border-b border-slate/10 bg-[#f7f8fb]">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 text-xs text-slate sm:px-6 lg:px-8">
          <p className="uppercase tracking-[0.16em] text-slate">
            Commercial finance broker helping source the right funding fit
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a href={`tel:${siteConfig.phone.replace(/[^\d+]/g, '')}`} className="transition hover:text-ink">
              Call us
            </a>
            <a href={`mailto:${siteConfig.email}`} className="transition hover:text-ink">
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="Go to home page">
          <BrandMark size="sm" tone="dark" variant="full" />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-slate transition hover:bg-[#f5f7fb] hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <RequestQuoteButton
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0c2850]"
            label="Get Funding Help"
          />
        </div>

        <button
          type="button"
          className="rounded-md border border-slate/30 p-2 text-slate md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
        >
          <Icon name={isOpen ? 'close' : 'menu'} className="h-5 w-5" />
        </button>
      </div>

      {isOpen ? (
        <div id="mobile-menu" className="border-t border-slate/15 bg-white md:hidden">
          <nav className="space-y-1 px-4 py-4" aria-label="Mobile Primary">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block rounded-full px-4 py-2 text-sm font-medium text-slate hover:bg-mist hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
            <RequestQuoteButton
              className="mt-3 w-full rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white"
              label="Get Funding Help"
            />
          </nav>
        </div>
      ) : null}
    </header>
  );
}
