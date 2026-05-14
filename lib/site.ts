const resolvedSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.URL ||
  process.env.DEPLOY_PRIME_URL ||
  'https://summitcommercialpartners.co.uk';

export const siteConfig = {
  companyName: 'Summit Commercial Partners',
  legalName: 'Summit Commercial Partners',
  tagline:
    'Finance brokerage for businesses, property investors, and growing companies seeking loans and funding from financial institutions.',
  url: resolvedSiteUrl.replace(/\/$/, ''),
  email: 'hello@@scp-finance.it.com',
  phone: '+44 (20) 7123 4567',
  phones: ['+44 (20) 7123 4567', '+44 (20) 7123 4568'],
  addressLines: ['Summit House,', '300 Main Street,', 'London, United Kingdom'],
  socials: {
    instagramHandle: '@summitcommercialpartners',
    instagramUrl: 'https://www.instagram.com/summitcommercialpartners',
    facebookName: 'Summit Commercial Partners',
    facebookUrl: 'https://www.facebook.com/summitcommercialpartners'
  }
};

export const divisionLabels: Record<string, string> = {
  'business-loans': 'Business Loans',
  'asset-finance': 'Asset Finance',
  'property-finance': 'Property Finance',
  refinancing: 'Refinancing',
  'invoice-finance': 'Invoice Finance',
  'specialist-funding': 'Specialist Funding'
};
