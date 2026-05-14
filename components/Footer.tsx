import Link from 'next/link';
import { BrandMark } from '@/components/BrandMark';
import { siteConfig } from '@/lib/site';

const quickLinks = [
  { href: '#top', label: 'Home' },
  { href: '#solutions', label: 'Solutions' },
  { href: '#process', label: 'Process' },
  { href: '#audience', label: 'Who We Help' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' }
];

export function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-[#071a35] text-white">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr_1fr] lg:px-8">
        <section>
          <BrandMark size="md" tone="light" />
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-200">
            Relationship-led finance brokerage helping businesses and investors source loans and funding solutions from financial institutions.
          </p>
          <p className="mt-4 max-w-sm text-xs uppercase tracking-[0.16em] text-gold">
            Professional, human, and commercially focused support
          </p>
        </section>
        <section>
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">Quick Links</h3>
          <ul className="mt-4 space-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm text-slate-100 transition hover:text-gold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">Contact</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-100">
            {siteConfig.phones.map((phone) => (
              <li key={phone}>
                <a href={`tel:${phone.replace(/-/g, '')}`} className="transition hover:text-gold">
                  {phone}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${siteConfig.email}`} className="transition hover:text-gold">
                {siteConfig.email}
              </a>
            </li>
            <li>{siteConfig.addressLines.join(' ')}</li>
            <li>
              Instagram:{' '}
              <a
                href={siteConfig.socials.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-gold"
              >
                {siteConfig.socials.instagramHandle}
              </a>
            </li>
            <li>
              Facebook:{' '}
              <a
                href={siteConfig.socials.facebookUrl}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-gold"
              >
                {siteConfig.socials.facebookName}
              </a>
            </li>
            <li className="pt-2 text-slate-300">
              Broker model: We source finance options and do not lend directly.
            </li>
          </ul>
        </section>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-slate-300 sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Summit Commercial Partners. All rights reserved.</p>
          
        </div>
      </div>
    </footer>
  );
}
