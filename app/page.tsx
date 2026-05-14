import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/Badge';
import { BrandMark } from '@/components/BrandMark';
import { ContactForm } from '@/components/ContactForm';
import { FAQAccordion } from '@/components/FAQAccordion';
import { Reveal } from '@/components/Reveal';
import { faqs } from '@/data/faqs';
import { testimonials } from '@/data/testimonials';
import { companyProfile } from '@/data/company';
import { siteConfig } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Finance & Loan Brokerage',
  description:
    'Summit Commercial Partners helps business owners, property investors, and growing companies source finance and loan solutions from trusted financial institutions.',
  openGraph: {
    title: 'Summit Commercial Partners | Finance & Loan Brokerage',
    description:
      'Broker-led finance sourcing for business loans, asset finance, property finance, refinancing, and working capital.',
    images: ['/assets/og-home.svg']
  }
};

const trustPoints = [
  'Relationship-led support from enquiry to offer',
  'Funding routes sourced from relevant financial institutions',
  'Commercial, property, and working-capital finance guidance',
  'Clear packaging support to improve lender readiness'
];

const financeSolutions = [
  {
    title: 'Business Loans',
    summary:
      'Secured and unsecured facilities for growth, cashflow, inventory, expansion, and operational headroom.'
  },
  {
    title: 'Asset Finance',
    summary:
      'Funding for equipment, machinery, vehicles, and technology without draining core working capital.'
  },
  {
    title: 'Property Finance',
    summary:
      'Bridging, development, and commercial property finance for purchases, refinances, and project execution.'
  },
  {
    title: 'Refinancing',
    summary:
      'Review and restructure existing borrowing to improve repayments, release pressure, or create room for growth.'
  },
  {
    title: 'Invoice Finance',
    summary:
      'Unlock capital tied up in invoices and strengthen day-to-day trading cash flow with faster access to funds.'
  },
  {
    title: 'Medical Funding',
    summary:
      'Medical funding for your personal and business sectors, and in a competitive market, we can help you find the right fit for your needs.'
  }
];

const processSteps = [
  {
    title: 'Initial Review',
    detail:
      'We start with your business position, funding requirement, your past financial review, timing, and what is suitable for the stage of your buisiness.'
  },
  {
    title: 'Funding Strategy',
    detail:
      'We identify the routes most aligned to your business stage, whether that means commercial loans, property finance, or specialist facilities and the best institutions to engage.'
  },
  {
    title: 'Application Processing',
    detail:
      'We help shape the information lenders get and want to see so your application is better structured. This will ensure that it is easier to get the loan.'
  },
  {
    title: 'Loan Offer Support',
    detail:
      'When offers arrive, we help you compare terms, rate and other conditions that is fit so you can make a more confident finance decision.'
  }
];

const audienceGroups = [
  'Small and medium-sized businesses',
  'Property investors and developers',
  'Retail, hospitality, and service-led operators',
  'Professional firms and growing companies',
  'Contractors with project-based funding needs',
  'Founders reviewing existing debt structures'
];

const credibilityStats = [
  { value: 'Broker', label: 'model focused on sourcing the right fit, not selling one product' },
  { value: 'Tailored', label: 'solutions shaped around commercial reality and lender appetite' },
  { value: 'Clear', label: 'guidance from first conversation through lender response' },
  { value: 'Practical', label: 'support designed to reduce friction in the application process' }
];

const lenderTypes = [
  'Mainstream banks',
  'Specialist commercial lenders',
  'Asset finance providers',
  'Property finance funders',
  'Angel and venture capital funders',
  'Investment bankers'
];

const showcaseImages = [
  {
    src: '/assets/showcase-finance-advisory.jpg',
    alt: 'Professional commercial workspace representing business growth',
    eyebrow: 'Business',
    title: 'Funding for growing businesses',
    summary: 'Structured commercial finance conversations for trading businesses and service firms.'
  },
  {
    src: '/assets/project-telecom-mast-1.jpg',
    alt: 'Finance consultation in a modern office setting',
    eyebrow: 'Advisory',
    title: 'Relationship-led support',
    summary: 'A more human brokerage experience from first conversation through lender response.'
  },
  {
    src: '/assets/showcase-finance-consultation.jpg',
    alt: 'Premium property development representing property finance opportunities',
    eyebrow: 'Finance',
    title: 'Business development finance',
    summary: 'Support for investment purchases, bridging facilities, and development-led borrowing.'
  }
];

export default function HomePage() {
  return (
    <>
      <section id="top" className="hero-shell relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <Image
            src="/assets/hero-finance-meeting.jpg"
            alt="Finance advisor meeting with clients"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,18,37,0.88)_0%,rgba(5,18,37,0.76)_38%,rgba(5,18,37,0.52)_62%,rgba(5,18,37,0.68)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,24,57,0.28),rgba(3,24,57,0.58))]" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-14">
          <div className="max-w-3xl">
            <Reveal>
              <div className="mb-6 lg:hidden">
                <BrandMark size="md" tone="light" variant="full" />
              </div>
              <Badge>Business finance broker | Not a lender or investor</Badge>
              <h1 className="mt-6 max-w-4xl font-[var(--font-lora)] text-4xl leading-[1.02] tracking-tight text-white sm:text-5xl lg:max-w-3xl lg:text-[4.55rem]">
                Helping Businesses
                <span className="block text-gold">Secure Finance</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white sm:text-[1.15rem]">
                {companyProfile.overview}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="#contact"
                  className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navyDeep transition hover:bg-[#e0bf73]"
                >
                  Apply for funding
                </Link>
                <Link
                  href="#solutions"
                  className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/35 hover:bg-white/8"
                >
                  Explore finance solutions
                </Link>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {trustPoints.map((point) => (
                  <div
                    key={point}
                    className="rounded-2xl border border-white/14 bg-white/[0.08] px-5 py-4 text-sm font-medium leading-7 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur"
                  >
                    {point}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-b border-slate/10 bg-white">
        <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              Trusted Finance Approach
            </p>
            <h2 className="mt-3 font-[var(--font-lora)] text-3xl text-ink sm:text-4xl">
              Structured support, commercial thinking, and a calmer route to funding.
            </h2>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="text-sm leading-8 text-slate sm:text-base">
              We are brokers, not lenders. This means our focus is on sourcing the right fit from the widest possible range of finance providers, not selling one product. We help clients understand which routes may be most suitable, how those facilities are structured, and what information is needed to move from enquiry to lender review more effectively.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="brand-band border-b border-gold/20 py-10 text-white">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {credibilityStats.map((stat) => (
            <div key={stat.label} className="border-l border-white/10 pl-4 first:border-l-0 first:pl-0">
              <p className="text-2xl font-semibold text-gold sm:text-3xl">{stat.value}</p>
              <p className="mt-2 text-sm leading-6 text-slate-100">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              Our approach
            </p>
            <h2 className="mt-3 font-[var(--font-lora)] text-3xl text-ink sm:text-4xl">
              A practical way for you to access business finance.
            </h2>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {showcaseImages.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <article className="overflow-hidden rounded-[28px] border border-slate/10 bg-white shadow-[0_25px_50px_-35px_rgba(3,24,57,0.35)]">
                <div className="relative h-72">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                    {item.eyebrow}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate">{item.summary}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="solutions" className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                Finance Services
              </p>
              <h2 className="mt-3 font-[var(--font-lora)] text-3xl text-ink sm:text-4xl">
                A traditional approach to business finance, centred around your success.
              </h2>
              <p className="mt-4 text-sm leading-8 text-slate sm:text-base">
                We help clients understand which lending routes may be most suitable, how those
                facilities are structured, and what information is needed to move from enquiry to
                lender review more effectively.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="relative h-80 overflow-hidden rounded-[30px] border border-slate/10 shadow-[0_25px_50px_-35px_rgba(3,24,57,0.35)]">
              <Image
                src="/assets/services-business-meeting.jpg"
                alt="Executive commercial interior representing business finance support"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,24,57,0.08),rgba(3,24,57,0.56))]" />
            </div>
          </Reveal>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {financeSolutions.map((solution, index) => (
            <Reveal key={solution.title} delay={index * 0.05}>
              <article className="group h-full rounded-[26px] border border-slate/10 bg-white p-7 shadow-[0_25px_50px_-35px_rgba(3,24,57,0.35)] transition hover:-translate-y-1 hover:shadow-[0_35px_60px_-35px_rgba(3,24,57,0.4)]">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#f3ecdd] text-sm font-semibold text-accent">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <h3 className="mt-6 text-2xl font-semibold tracking-tight text-ink">
                  {solution.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-slate">{solution.summary}</p>
                <div className="mt-6 h-px w-full bg-[linear-gradient(90deg,rgba(212,177,90,0.45),rgba(212,177,90,0))]" />
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="process" className="border-y border-slate/10 bg-[#f7f8fb]">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                How We Work
              </p>
              <h2 className="mt-3 font-[var(--font-lora)] text-3xl text-ink sm:text-4xl">
                Dedicated finance brokers, focused on the right funding route for you.
              </h2>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-5 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.05}>
                <article className="rounded-[24px] border border-slate/10 bg-white p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                    Step {index + 1}
                  </p>
                  <h3 className="mt-4 text-xl font-semibold text-ink">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate">{step.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="audience" className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <div className="rounded-[30px] bg-[#071c3a] p-8 text-white shadow-[0_30px_80px_-50px_rgba(0,0,0,0.6)] sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">
                Our Lender Reach
              </p>
              <h2 className="mt-4 font-[var(--font-lora)] text-3xl sm:text-4xl">
                We help clients navigate the funding landscape with more confidence.
              </h2>
              <p className="mt-4 text-sm leading-8 text-slate-50 sm:text-base">
                No two funding journeys are identical for every businesses. We are a professional
                brokerage firm with an objective to assist our clients to get suitable loans based on their unique needs with relationship-led support instead
                of generic sales with financial institutions and investors.
              </p>
              <div className="brand-divider mt-7" />
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {lenderTypes.map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-50"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Reveal className="sm:col-span-2 lg:col-span-3" delay={0.02}>
              <div className="relative h-64 overflow-hidden rounded-[26px] border border-slate/10 shadow-[0_24px_45px_-35px_rgba(3,24,57,0.35)]">
                <Image
                  src="/assets/who-we-help-growth.png"
                  alt="Property-led project image supporting finance and development audiences"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,24,57,0.68),rgba(3,24,57,0.22))]" />
                <div className="absolute inset-x-6 bottom-6 max-w-xl text-white">
                  <p className="text-[14px] font-semibold uppercase tracking-[0.22em] text-gold">
                    Who We Help
                  </p>
                  <p className="mt-3 text-lg leading-8">
                    From trading businesses to investors and developers, the page now carries more
                    visual context for the audiences this brokerage serves.
                  </p>
                </div>
              </div>
            </Reveal>
            {audienceGroups.map((group, index) => (
              <Reveal key={group} delay={index * 0.04}>
                <article className="rounded-[24px] border border-slate/10 bg-white p-6 shadow-[0_24px_45px_-35px_rgba(3,24,57,0.35)]">
                  <p className="text-sm font-medium leading-7 text-ink">{group}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="border-y border-slate/10 bg-white">
        <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                Client Perspective
              </p>
              <h2 className="mt-3 font-[var(--font-lora)] text-3xl text-ink sm:text-4xl">
                Trust, delivery, and results still matter most.
              </h2>
              <p className="mt-4 text-sm leading-8 text-slate sm:text-base">
                This section has been styled to feel more established and consultative, echoing the
                confidence-building tone used by premium finance brokers.
              </p>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.id} delay={index * 0.06}>
                <article className="rounded-[26px] border border-slate/10 bg-[#fbfbfc] p-7 shadow-[0_24px_50px_-40px_rgba(3,24,57,0.4)]">
                  <p className="text-base leading-8 text-slate">"{testimonial.quote}"</p>
                  <div className="mt-6 border-t border-slate/10 pt-5">
                    <p className="text-sm font-semibold text-ink">{testimonial.name}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.14em] text-slate">
                      {testimonial.role} | {testimonial.company}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 font-[var(--font-lora)] text-3xl text-ink sm:text-4xl">
              Straight answers around sourcing finance through a broker.
            </h2>
          </div>
        </Reveal>
        <div className="mt-8">
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <section id="contact" className="border-t border-slate/10 bg-[#f7f8fb]">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:px-8 lg:py-20">
          <Reveal>
            <div className="rounded-[30px] bg-white p-8 shadow-[0_28px_70px_-45px_rgba(3,24,57,0.38)] sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                Let’s Talk
              </p>
              <h2 className="mt-4 font-[var(--font-lora)] text-3xl text-ink sm:text-4xl">
                We’re here. Speak to a friendly expert today.
              </h2>
              <p className="mt-4 text-sm leading-8 text-slate sm:text-base">
                Share your funding need and we will review the brief, the timeline, and the most
                suitable lender routes to explore next.
              </p>
              <div className="mt-8 space-y-4 text-sm text-slate">
                <div>
                  <p className="font-semibold text-ink">Call</p>
                  <a href={`tel:${siteConfig.phone}`} className="mt-1 inline-block text-accent hover:underline">
                    {siteConfig.phone}
                  </a>
                </div>
                <div>
                  <p className="font-semibold text-ink">Email</p>
                  <a href={`mailto:${siteConfig.email}`} className="mt-1 inline-block text-accent hover:underline">
                    {siteConfig.email}
                  </a>
                </div>
                <div>
                  <p className="font-semibold text-ink">Office</p>
                  <p className="mt-1 leading-7">{siteConfig.addressLines.join(' ')}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-[30px] border border-slate/10 bg-white p-3 shadow-[0_28px_70px_-45px_rgba(3,24,57,0.38)]">
              <div className="rounded-[24px] border border-[#d4b15a24] bg-[#fcfcfd] p-5 sm:p-7">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
