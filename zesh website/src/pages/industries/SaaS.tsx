import { IndustryPageTemplate, IndustryPageData } from '../components/IndustryPageTemplate';

const data: IndustryPageData = {
  slug: 'saas',
  eyebrow: 'SaaS',
  title: 'Growth-led.',
  titleAccent: 'Retention-first.',
  heroDescription: 'SaaS growth is a compounding game. We build the SEO foundations, content engines, and PLG funnels that drive compounding organic growth — and reduce the churn that erodes it.',
  challenges: [
    { title: 'Feature-Led Messaging', desc: 'Most SaaS companies talk about features, not outcomes. Prospects buy the result, not the roadmap. Messaging clarity is the first conversion bottleneck to fix.' },
    { title: 'Churn vs. Growth', desc: 'You can\'t outgrow churn forever. Marketing must attract the right ICP from the start — poor-fit users churn fast and distort your product metrics.' },
    { title: 'SEO as a Moat', desc: 'SaaS companies with strong organic search presence have dramatically lower CACs and more predictable pipeline. Most treat SEO as an afterthought.' },
  ],
  solutions: [
    { num: '01', title: 'Outcome-Led Messaging', desc: 'Rewrite your positioning, landing pages, and onboarding copy around the tangible business outcomes users achieve — not the features that enable them.' },
    { num: '02', title: 'SEO & Content Engine', desc: 'Build a content flywheel targeting high-intent queries at every stage of the buyer journey: awareness, comparison, and evaluation — including vs. competitor pages.' },
    { num: '03', title: 'PLG Activation Funnels', desc: 'Design the in-app activation sequence, onboarding emails, and trial conversion campaigns that turn free users into paying customers efficiently.' },
    { num: '04', title: 'ICP-Targeted Paid Campaigns', desc: 'LinkedIn, Google, and retargeting campaigns laser-focused on your ideal customer profile — filtered by company size, role, and intent signals.' },
  ],
  metrics: [
    { num: '3.4×', label: 'Avg. organic traffic increase in 6 months' },
    { num: '41%', label: 'Avg. trial-to-paid conversion improvement' },
    { num: '55+', label: 'SaaS companies scaled' },
    { num: '−33%', label: 'Avg. blended CAC reduction' },
  ],
  ctaTitle: 'Build the growth engine your SaaS deserves.',
};

export function SaaS() {
  return <IndustryPageTemplate data={data} />;
}
