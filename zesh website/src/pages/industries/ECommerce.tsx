import { IndustryPageTemplate, IndustryPageData } from '../components/IndustryPageTemplate';

const data: IndustryPageData = {
  slug: 'ecommerce',
  eyebrow: 'E-Commerce',
  title: 'More traffic.',
  titleAccent: 'Higher revenue.',
  heroDescription: 'E-commerce success is a multi-channel challenge. We build the paid, organic, email, and marketplace infrastructure that drives consistent revenue across every platform your customers shop on.',
  challenges: [
    { title: 'Platform Complexity', desc: 'Shopify, Amazon, Flipkart, and emerging social commerce platforms each require distinct strategies and optimizations. Fragmented execution kills margin.' },
    { title: 'Seasonal Volatility', desc: 'Revenue spikes during sales periods and collapses in off-peak months. Without a year-round demand strategy, cash flow becomes unpredictable.' },
    { title: 'Review & Trust Gap', desc: 'Shoppers rely heavily on ratings and social proof. Brands without systematic review generation and UGC pipelines lose to competitors with inferior products.' },
  ],
  solutions: [
    { num: '01', title: 'Omnichannel Paid Campaigns', desc: 'Unified paid strategy across Google Shopping, Meta Dynamic Ads, and TikTok Shop — with cross-platform attribution modelling and budget optimization.' },
    { num: '02', title: 'SEO & Marketplace Optimization', desc: 'Organic search for your storefront combined with Amazon/marketplace listing optimization — titles, A+ content, keywords, and review strategy.' },
    { num: '03', title: 'Email & Abandonment Recovery', desc: 'Cart abandonment, browse abandonment, and post-purchase flows that recover lost revenue and build repeat purchase frequency.' },
    { num: '04', title: 'Seasonal Campaign Architecture', desc: 'Pre-built campaign playbooks for peak sales events — Black Friday, Diwali, End of Season — ensuring you maximize every demand spike.' },
  ],
  metrics: [
    { num: '3.2×', label: 'Avg. overall revenue increase in 12 months' },
    { num: '61%', label: 'Avg. cart recovery rate improvement' },
    { num: '80+', label: 'E-commerce stores scaled' },
    { num: '2.8×', label: 'Avg. organic traffic growth' },
  ],
  ctaTitle: 'Build an e-commerce machine that runs year-round.',
};

export function ECommerce() {
  return <IndustryPageTemplate data={data} />;
}
