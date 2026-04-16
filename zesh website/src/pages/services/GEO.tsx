import { ServicePageTemplate, ServicePageData } from '../components/ServicePageTemplate';

const data: ServicePageData = {
  slug: 'geo',
  eyebrow: 'GEO',
  title: 'Be found in',
  titleAccent: 'AI-generated search.',
  subtitle: 'Generative Engine Optimization ensures your brand is referenced, cited, and recommended inside ChatGPT, Gemini, Perplexity, and other LLM-powered search interfaces.',
  heroDescription: 'Millions of users now ask AI chatbots for brand recommendations, product comparisons, and expert advice. GEO is the discipline of ensuring your business appears in those conversations — not your competitors.',
  whatWeDeliver: [
    'Brand entity optimization across Wikipedia, Wikidata, and knowledge graphs',
    'Authoritative source building to ensure LLMs cite your content',
    'Long-form, citation-worthy content architecture for AI training corpora',
    'Brand mention monitoring across generative AI platforms',
    'Prompt injection analysis — understanding how users ask AI about your category',
    'Competitor citation gap analysis across key AI platforms',
    'Ongoing GEO health reports with recommendations',
  ],
  process: [
    { step: '01', title: 'Entity Audit', desc: 'Map how your brand currently appears in knowledge graphs, Wikipedia, and public AI training datasets.' },
    { step: '02', title: 'Citation Strategy', desc: 'Build the web of authoritative references (publications, directories, forums) that LLMs use to establish brand credibility.' },
    { step: '03', title: 'Content Engineering', desc: 'Create structured, citable, expert-level content that AI systems prefer to reference when answering user queries.' },
    { step: '04', title: 'Monitor & Optimize', desc: 'Track how AI models respond to prompts in your category and adjust content strategy accordingly.' },
  ],
  metrics: [
    { num: '68%', label: 'Clients cited in ChatGPT within 90 days' },
    { num: '3.7×', label: 'Brand mention rate improvement' },
    { num: '50+', label: 'GEO campaigns since 2024' },
    { num: '100%', label: 'LLM monitoring coverage' },
  ],
  whyZesh: [
    { title: 'Early Mover Advantage', desc: 'GEO is still nascent. Brands that build authority now will dominate AI-generated recommendations for years while competitors catch up.' },
    { title: 'Knowledge Graph Access', desc: 'We work directly with entity optimization on Wikidata and allied knowledge bases that LLMs heavily weight.' },
    { title: 'Research-Backed', desc: 'Our team stays ahead of published research on how ChatGPT, Gemini, and Perplexity select and rank brand citations.' },
  ],
  ctaTitle: 'Own your category in the AI era.',
};

export function GEO() {
  return <ServicePageTemplate data={data} />;
}
