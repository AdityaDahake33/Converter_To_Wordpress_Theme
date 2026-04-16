import { ServicePageTemplate, ServicePageData } from '../components/ServicePageTemplate';

const data: ServicePageData = {
  slug: 'local-seo',
  eyebrow: 'Local SEO',
  title: 'Win your',
  titleAccent: 'local market.',
  subtitle: 'We build hyper-local digital visibility that puts your business in front of customers actively searching in your area — from Google Maps to location-based queries.',
  heroDescription: 'Whether you operate one location or fifty, local SEO is the most efficient way to dominate the customers closest to you. We build the infrastructure that makes you the default choice in your city.',
  whatWeDeliver: [
    'Google Business Profile full optimization and management',
    'Local keyword research and geo-targeted content strategy',
    'NAP (Name, Address, Phone) citation building across 70+ directories',
    'Review generation and reputation management systems',
    'Local schema markup (LocalBusiness, GeoCoordinates, OpeningHours)',
    'Competitor map-pack analysis and gap strategy',
    'Multi-location SEO orchestration with location-specific landing pages',
  ],
  process: [
    { step: '01', title: 'GBP Audit', desc: 'Inspect and fully optimize your Google Business Profile — categories, attributes, Q&A, photos, and service areas.' },
    { step: '02', title: 'Citation Build', desc: 'Build consistent NAP presence across Yelp, YellowPages, Bing Places, and 70+ relevant directories.' },
    { step: '03', title: 'Content & Pages', desc: 'Build geo-targeted landing pages and locally relevant blog content to capture city- and neighbourhood-level searches.' },
    { step: '04', title: 'Reviews & Reputation', desc: 'Implement a systematic review acquisition process and respond to all reviews to boost local trust signals.' },
  ],
  metrics: [
    { num: '2.8×', label: 'Map-pack visibility improvement' },
    { num: '45%', label: 'Avg. increase in direction requests' },
    { num: '90+', label: 'Local businesses ranked #1' },
    { num: '4.8★', label: 'Average Google review score for clients' },
  ],
  whyZesh: [
    { title: 'Maps-First Approach', desc: 'We treat Google Maps as a separate search engine with its own ranking signals — proximity, relevance, and prominence.' },
    { title: 'Review Velocity', desc: 'We build ethical, scalable systems that generate a steady flow of genuine 5-star reviews without risking policy violations.' },
    { title: 'Hyper-Local Content', desc: 'Neighborhood-level content and geo-tagged media that rank for the specific areas your customers are searching from.' },
  ],
  ctaTitle: 'Become the top choice in your city.',
};

export function LocalSEO() {
  return <ServicePageTemplate data={data} />;
}
