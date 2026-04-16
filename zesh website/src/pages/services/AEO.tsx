import { ServicePageTemplate, ServicePageData } from '../components/ServicePageTemplate';

const data: ServicePageData = {
  slug: 'aeo',
  eyebrow: 'AEO',
  title: 'Own the answer.',
  titleAccent: 'Win the click.',
  subtitle: 'Answer Engine Optimization positions your brand as the definitive source in AI-generated summaries, featured snippets, and voice search results — capturing demand before the scroll.',
  heroDescription: 'Search is evolving. Tools like Perplexity, ChatGPT, and Google SGE increasingly answer questions directly — and the brands that get cited inside those answers win the traffic. AEO is how you get there.',
  whatWeDeliver: [
    'Answer box and featured snippet optimization across priority queries',
    'FAQ schema and structured data implementation site-wide',
    'People Also Ask (PAA) content strategy and ownership',
    'Conversational content rewrite aligned to how AI engines parse intent',
    'Topical authority mapping to ensure brand citation in AI-generated answers',
    'Voice search optimization across Google Assistant and Alexa queries',
    'Monthly AEO tracking with visibility reports across answer surfaces',
  ],
  process: [
    { step: '01', title: 'Query Mapping', desc: 'Identify all high-volume questions in your category that currently have AI-generated or featured-snippet answers.' },
    { step: '02', title: 'Content Reformat', desc: 'Restructure existing content as direct, concise answers using the formats AI engines prefer — definitions, lists, and tables.' },
    { step: '03', title: 'Schema Markup', desc: 'Implement FAQ, HowTo, and Q&A structured data to signal answer relevance to search algorithms and AI crawlers.' },
    { step: '04', title: 'Track & Iterate', desc: 'Monitor answer ownership across engines, track PAA appearances, and continuously optimize for new question clusters.' },
  ],
  metrics: [
    { num: '4.1×', label: 'Featured snippet capture rate improvement' },
    { num: '58%', label: 'Increase in zero-click brand visibility' },
    { num: '85+', label: 'AEO campaigns since 2023' },
    { num: '72%', label: 'Answer ownership rate on target queries' },
  ],
  whyZesh: [
    { title: 'AI-Native Strategy', desc: 'We track how ChatGPT, Gemini, and Perplexity select sources — and optimize your content to match those selection criteria.' },
    { title: 'Structured Data Mastery', desc: 'We implement every relevant schema type that signals content authority to both traditional and generative search engines.' },
    { title: 'Content + Code', desc: 'Unlike pure content agencies, we handle schema, CMS configuration, and technical implementation — end to end.' },
  ],
  ctaTitle: 'Get your brand cited in AI answers.',
};

export function AEO() {
  return <ServicePageTemplate data={data} />;
}
