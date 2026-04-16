import { ServicePageTemplate, ServicePageData } from '../components/ServicePageTemplate';

const data: ServicePageData = {
  slug: 'seo',
  eyebrow: 'SEO',
  title: 'Rank higher.',
  titleAccent: 'Convert more.',
  subtitle: 'We engineer search visibility systems that compound over time — from technical foundations to authority content that pulls high-intent traffic at every stage of the funnel.',
  heroDescription: 'Search engine optimization isn\'t just about rankings. It\'s about being the most relevant result at the most profitable moment in your buyer\'s journey. We build that system for you.',
  whatWeDeliver: [
    'Full technical SEO audit — crawlability, Core Web Vitals, schema, indexation',
    'Keyword architecture and content gap analysis mapped to buyer intent',
    'On-page optimization across all revenue-critical pages',
    'Backlink acquisition strategy with authoritative outreach campaigns',
    'Monthly reporting with rank tracking, traffic attribution, and ROI metrics',
    'E-E-A-T strategy to build topical authority in your category',
    'Competitor intelligence and SERP feature optimization',
  ],
  process: [
    { step: '01', title: 'Technical Audit', desc: 'We conduct a 200-point site audit covering crawl health, page speed, Core Web Vitals, structured data, and duplicate content issues.' },
    { step: '02', title: 'Keyword Architecture', desc: 'Map the full keyword landscape to your funnel — from high-volume awareness terms to high-intent transactional queries.' },
    { step: '03', title: 'Content & On-Page', desc: 'Optimize existing pages and build new content pillars that establish topical authority and capture featured snippets.' },
    { step: '04', title: 'Authority Building', desc: 'Systematic backlink acquisition from high-DR publications relevant to your industry and audience.' },
  ],
  metrics: [
    { num: '3.2×', label: 'Avg. traffic increase in 6 months' },
    { num: '67%', label: 'Clients rank page 1 within 90 days' },
    { num: '120+', label: 'SEO campaigns executed' },
    { num: '91%', label: 'Client retention on SEO retainers' },
  ],
  whyZesh: [
    { title: 'No Keyword Stuffing', desc: 'We build content strategies around topical authority and user intent — not outdated tactics that get penalized by Google updates.' },
    { title: 'ROI Attribution', desc: 'Every ranking we chase is tied back to a revenue outcome. We don\'t celebrate traffic that doesn\'t convert.' },
    { title: 'Full-Stack Execution', desc: 'From technical dev fixes to editorial content — we handle the entire SEO stack so you don\'t need 5 separate vendors.' },
  ],
  ctaTitle: 'Ready to dominate search?',
};

export function SEO() {
  return <ServicePageTemplate data={data} />;
}
