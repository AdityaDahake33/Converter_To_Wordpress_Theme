import { IndustryPageTemplate, IndustryPageData } from '../components/IndustryPageTemplate';

const data: IndustryPageData = {
  slug: 'b2c',
  eyebrow: 'B2C',
  title: 'Win consumers.',
  titleAccent: 'Build loyalty.',
  heroDescription: 'Consumer markets move fast and forgive slowly. We build brand systems and performance campaigns that create mass awareness, drive first purchases, and lock in repeat behaviour.',
  challenges: [
    { title: 'Attention Scarcity', desc: 'Consumers see 10,000+ brand messages a day. Breaking through requires creative that stops the scroll, not just more volume.' },
    { title: 'Short Decision Windows', desc: 'B2C purchases are often emotional and impulsive. Your brand must be present and compelling at the exact moment intent forms.' },
    { title: 'Loyalty Economics', desc: 'Customer acquisition costs rise every year. Without retention systems, brands are stuck on a hamster wheel of expensive new customer acquisition.' },
  ],
  solutions: [
    { num: '01', title: 'Brand Storytelling', desc: 'Craft a brand world — visual, verbal, and narrative — that consumers emotionally connect with and voluntarily share across their networks.' },
    { num: '02', title: 'Paid Performance Campaigns', desc: 'Meta, TikTok, Google, and YouTube campaigns engineered for ROAS — with creative testing frameworks that identify winning angles fast.' },
    { num: '03', title: 'Retention & Loyalty Systems', desc: 'Email, SMS, and loyalty program architecture that turns one-time buyers into high-LTV repeat customers who recommend your brand to others.' },
    { num: '04', title: 'Influencer & Creator Activations', desc: 'Strategic creator partnerships that introduce your brand to new audiences with authentic social proof and measurable sales lift.' },
  ],
  metrics: [
    { num: '2.7×', label: 'Avg. ROAS on paid campaigns' },
    { num: '48%', label: 'Avg. increase in repeat purchase rate' },
    { num: '90+', label: 'B2C brands activated' },
    { num: '4.8★', label: 'Creative quality score from clients' },
  ],
  ctaTitle: 'Build a consumer brand that people choose twice.',
};

export function B2C() {
  return <IndustryPageTemplate data={data} />;
}
