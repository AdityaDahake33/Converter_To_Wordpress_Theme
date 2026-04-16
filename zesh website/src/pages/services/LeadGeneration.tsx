import { ServicePageTemplate, ServicePageData } from '../components/ServicePageTemplate';

const data: ServicePageData = {
  slug: 'lead-generation',
  eyebrow: 'Lead Generation',
  title: 'Fill your pipeline.',
  titleAccent: 'Predictably.',
  subtitle: 'We architect full-funnel lead generation systems that consistently deliver qualified, high-intent prospects to your sales team — not just traffic.',
  heroDescription: 'Leads are the lifeblood of every growing business. We build demand infrastructure — from landing pages and lead magnets to paid campaigns and nurture sequences — that creates a predictable, scalable flow of qualified buyers.',
  whatWeDeliver: [
    'Funnel architecture from awareness through to booked meeting',
    'High-converting landing page design and copy',
    'Lead magnet creation — guides, calculators, audits, assessments',
    'Email nurture sequence design and automation setup',
    'Paid media campaigns (Google, LinkedIn, Meta) optimized for CPL',
    'CRM integration and lead scoring configuration',
    'Weekly pipeline reporting with CPL, conversion rate, and revenue attribution',
  ],
  process: [
    { step: '01', title: 'Funnel Design', desc: 'Map the buyer journey from first touch to closed deal. Identify friction points and opportunities for systematic qualification.' },
    { step: '02', title: 'Assets & Landing Pages', desc: 'Build the conversion infrastructure — landing pages, lead magnets, and CTA copy engineered for maximum opt-in rate.' },
    { step: '03', title: 'Traffic & Campaigns', desc: 'Drive targeted traffic through paid channels optimized for cost-per-lead, not impressions or clicks.' },
    { step: '04', title: 'Nurture & Qualify', desc: 'Automated email sequences and retargeting campaigns that educate prospects and push them to a sales conversation.' },
  ],
  metrics: [
    { num: '3.5×', label: 'Avg. lead volume increase in 90 days' },
    { num: '42%', label: 'Avg. reduction in cost per lead' },
    { num: '85+', label: 'Lead gen funnels built' },
    { num: '90%', label: 'Clients see qualified leads in 30 days' },
  ],
  whyZesh: [
    { title: 'Qualification Focus', desc: 'We optimize for qualified pipeline, not vanity metrics. Every lead we generate is scored against your ICP before it hits your CRM.' },
    { title: 'Full-Funnel Ownership', desc: 'We manage the entire funnel — from ad creative to landing page to nurture email — ensuring no drop-off point is left unoptimized.' },
    { title: 'Paid + Organic Integration', desc: 'We combine SEO content, social proof, and paid campaigns into a unified system that feeds each other.' },
  ],
  ctaTitle: 'Build a pipeline that doesn\'t dry up.',
};

export function LeadGeneration() {
  return <ServicePageTemplate data={data} />;
}
