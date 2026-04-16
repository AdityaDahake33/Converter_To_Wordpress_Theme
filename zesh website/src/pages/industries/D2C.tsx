import { IndustryPageTemplate, IndustryPageData } from '../components/IndustryPageTemplate';

const data: IndustryPageData = {
  slug: 'd2c',
  eyebrow: 'D2C',
  title: 'Sell direct.',
  titleAccent: 'Scale faster.',
  heroDescription: 'Direct-to-consumer brands live and die by their margins and acquisition costs. We build the brand identity, paid funnels, and retention systems that let you own the customer relationship and compound growth.',
  challenges: [
    { title: 'Rising Acquisition Costs', desc: 'Meta and Google CPMs keep climbing. D2C brands need more efficient creative and smarter audience architecture to maintain profitable ROAS.' },
    { title: 'Brand Differentiation', desc: 'Crowded categories mean your product alone isn\'t enough. The brand — story, aesthetic, purpose — is the moat that builds a price-insensitive audience.' },
    { title: 'Retention Over Acquisition', desc: 'Acquiring a new customer costs 5-7× more than retaining one. Most D2C brands underinvest in post-purchase LTV maximization.' },
  ],
  solutions: [
    { num: '01', title: 'Brand World Creation', desc: 'Build a distinctive D2C brand universe — visual identity, tone of voice, origin story, and content aesthetic that consumers want to share and return to.' },
    { num: '02', title: 'Paid Social & Search', desc: 'High-frequency creative testing across Meta and TikTok with performance-optimized copy, UGC integration, and audience architecture for efficient CAC.' },
    { num: '03', title: 'Email & SMS Retention', desc: 'Post-purchase flows, win-back campaigns, VIP sequences, and subscription programmes that maximize lifetime value from every customer acquired.' },
    { num: '04', title: 'Conversion Rate Optimization', desc: 'Storefront audits, A/B test roadmaps, and UX improvements that increase the percentage of visitors who buy — reducing reliance on paid spend.' },
  ],
  metrics: [
    { num: '2.9×', label: 'Avg. ROAS improvement in 90 days' },
    { num: '52%', label: 'Avg. increase in customer LTV' },
    { num: '65+', label: 'D2C brands scaled' },
    { num: '−28%', label: 'Avg. reduction in CAC' },
  ],
  ctaTitle: 'Build a D2C brand that keeps customers coming back.',
};

export function D2C() {
  return <IndustryPageTemplate data={data} />;
}
