import { IndustryPageTemplate, IndustryPageData } from '../components/IndustryPageTemplate';

const data: IndustryPageData = {
  slug: 'healthcare',
  eyebrow: 'Healthcare',
  title: 'Trust-led growth',
  titleAccent: 'for healthcare brands.',
  heroDescription: 'Healthcare marketing demands precision, compliance, and empathy. We build campaigns that generate patient trust, drive appointment bookings, and grow digital health platforms within regulatory boundaries.',
  challenges: [
    { title: 'Compliance Constraints', desc: 'HIPAA in the US and equivalent regulations globally restrict what can be tracked, retargeted, and claimed. Marketing must be built for compliance from day one.' },
    { title: 'Trust as Currency', desc: 'Patients and healthcare buyers do extensive research before making decisions. Authority content, reviews, and credentials are non-negotiable trust signals.' },
    { title: 'Patient Privacy', desc: 'Standard digital advertising tools — Meta Pixel, GA4 — require careful configuration in healthcare contexts to avoid privacy violations that expose brands to liability.' },
  ],
  solutions: [
    { num: '01', title: 'Compliance-Ready Campaigns', desc: 'All paid campaigns, landing pages, and tracking setups configured to meet healthcare advertising regulations — including compliant analytics and consent management.' },
    { num: '02', title: 'Trust Content & SEO', desc: 'Medically accurate, E-E-A-T-optimized content written with clinical contributors — targeting high-intent health queries that convert browsers into booked appointments.' },
    { num: '03', title: 'Reputation Management', desc: 'Systematic Google and Healthgrades review acquisition, provider profile optimization, and sentiment monitoring across all significant health review platforms.' },
    { num: '04', title: 'Patient Acquisition Funnels', desc: 'Condition-specific landing pages, appointment booking optimization, and CRM integration — designed to convert search traffic into booked consultations.' },
  ],
  metrics: [
    { num: '2.4×', label: 'Avg. increase in appointment bookings' },
    { num: '100%', label: 'Compliance record across all campaigns' },
    { num: '40+', label: 'Healthcare brands and clinics grown' },
    { num: '56%', label: 'Avg. reduction in patient acquisition cost' },
  ],
  ctaTitle: 'Grow your healthcare brand with confidence.',
};

export function Healthcare() {
  return <IndustryPageTemplate data={data} />;
}
