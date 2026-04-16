import { ServicePageTemplate, ServicePageData } from '../components/ServicePageTemplate';

const data: ServicePageData = {
  slug: 'strategy-consulting',
  eyebrow: 'Strategy & Consulting',
  title: 'Think sharper.',
  titleAccent: 'Execute faster.',
  subtitle: 'Strategic marketing consulting that aligns your entire go-to-market — from positioning and message architecture to channel prioritization and team structure.',
  heroDescription: 'Most companies don\'t have a marketing problem — they have a clarity problem. We bring an outside-in perspective to your GTM strategy, identify what\'s working, eliminate what\'s not, and build a plan that scales.',
  whatWeDeliver: [
    'Full marketing audit — channels, messaging, positioning, and competitive landscape',
    'ICP definition and buyer persona development with pain point mapping',
    'Go-to-market strategy document with phased execution roadmap',
    'Channel prioritization framework based on your market and budget',
    'Messaging architecture — headline system, value props, and proof points',
    'Marketing team structure recommendations and hiring roadmap',
    'Board-ready marketing dashboards and OKR frameworks',
  ],
  process: [
    { step: '01', title: 'Diagnostic', desc: 'Two-week immersion in your business — reviewing analytics, interviewing customers, auditing all marketing assets and channels.' },
    { step: '02', title: 'Strategy Document', desc: 'Deliver a 40-page GTM strategy document covering positioning, messaging, channel mix, and a 12-month execution roadmap.' },
    { step: '03', title: 'Prioritization', desc: 'Work with your leadership to prioritize quick wins, strategic initiatives, and resource allocation across the plan.' },
    { step: '04', title: 'Embed & Support', desc: 'Ongoing advisory support — weekly calls, Slack access, and quarterly strategy reviews to keep the plan on track.' },
  ],
  metrics: [
    { num: '94%', label: 'Of clients implement full strategy doc' },
    { num: '2.1×', label: 'Avg. revenue impact in 12 months' },
    { num: '60+', label: 'GTM strategies delivered' },
    { num: '4.9★', label: 'Consulting satisfaction score' },
  ],
  whyZesh: [
    { title: 'Operators, Not Theorists', desc: 'Our consultants have personally built and scaled brands. Every recommendation comes from lived experience, not textbook frameworks.' },
    { title: 'Execution-Linked', desc: 'Strategy without execution is just paper. We stay involved in implementation, ensuring the plan gets done — not just presented.' },
    { title: 'Cross-Functional', desc: 'We work across marketing, product, and sales to ensure the strategy is adopted organization-wide and not siloed in one team.' },
  ],
  ctaTitle: 'Get the clarity your growth needs.',
};

export function StrategyConsulting() {
  return <ServicePageTemplate data={data} />;
}
