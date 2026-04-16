import { ServicePageTemplate, ServicePageData } from '../components/ServicePageTemplate';

const data: ServicePageData = {
  slug: 'social-media',
  eyebrow: 'Social Media',
  title: 'Build audiences.',
  titleAccent: 'Drive demand.',
  subtitle: 'Strategic social media management that transforms your channels from broadcast tools into genuine demand-generation assets.',
  heroDescription: 'Social media is where brand perception is formed and product discovery happens. We build and execute social strategies that grow audiences, drive engagement, and convert followers into customers.',
  whatWeDeliver: [
    'Platform-specific content strategy for Instagram, LinkedIn, X, YouTube, and TikTok',
    'Monthly content calendar with branded creative and copy',
    'Community management and engagement protocols',
    'Influencer and creator partnership identification and management',
    'Paid social integration for retargeting and lookalike campaigns',
    'Social listening and competitor analysis reports',
    'Analytics dashboards with reach, engagement, conversion, and revenue attribution',
  ],
  process: [
    { step: '01', title: 'Audit & Strategy', desc: 'Full platform audit — audience analysis, content performance, competitor benchmarks — then a 90-day strategy document.' },
    { step: '02', title: 'Brand Voice', desc: 'Define the social tone of voice, visual language, and content pillars that reflect your positioning and attract your target audience.' },
    { step: '03', title: 'Production & Publish', desc: 'Monthly content batching — copy, design, short-form video — scheduled and published at peak engagement windows.' },
    { step: '04', title: 'Analyse & Amplify', desc: 'Weekly performance reviews with content pivots, A/B testing, and paid amplification of top-performing organic content.' },
  ],
  metrics: [
    { num: '4.2×', label: 'Avg. engagement rate increase' },
    { num: '60%', label: 'Avg. follower growth in 6 months' },
    { num: '110+', label: 'Social campaigns managed' },
    { num: '88%', label: 'Client retention on social retainers' },
  ],
  whyZesh: [
    { title: 'Narrative-Led', desc: 'We don\'t just post — we build ongoing brand narratives that keep audiences engaged and coming back for more.' },
    { title: 'Revenue-Linked', desc: 'We tie every social metric to business outcomes — leads generated, revenue influenced, and customers acquired.' },
    { title: 'Creator Network', desc: 'Access to our vetted network of creators and micro-influencers across lifestyle, B2B, tech, and consumer categories.' },
  ],
  ctaTitle: 'Turn your social into a growth engine.',
};

export function SocialMedia() {
  return <ServicePageTemplate data={data} />;
}
