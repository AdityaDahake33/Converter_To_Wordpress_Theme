import { ServicePageTemplate, ServicePageData } from '../components/ServicePageTemplate';

const data: ServicePageData = {
  slug: 'web-development',
  eyebrow: 'Web Development',
  title: 'Websites that',
  titleAccent: 'convert, not just impress.',
  subtitle: 'We design and build high-performance marketing websites and digital storefronts that combine editorial aesthetics with engineering precision.',
  heroDescription: 'Your website is your highest-leverage sales asset. We build digital experiences that are fast, beautiful, and ruthlessly optimized for conversion — on every device, at every page speed benchmark.',
  whatWeDeliver: [
    'Custom website design in Figma with user journey mapping',
    'React / Next.js development with performance-first architecture',
    'CMS integration (Sanity, Contentful, WordPress headless)',
    'Landing page builds for specific campaigns, launches, and paid traffic',
    'Core Web Vitals optimization — LCP, FID, CLS to green scores',
    'Conversion rate optimization (CRO) including A/B testing frameworks',
    'SEO-ready markup, schema, and sitemap architecture from day one',
  ],
  process: [
    { step: '01', title: 'Discovery & Wireframe', desc: 'Understand business objectives, map user journeys, and produce wireframes before a single line of code is written.' },
    { step: '02', title: 'Design System', desc: 'Build a full component library in Figma — typography, colors, spacing, and interactive states — for consistent, scalable design.' },
    { step: '03', title: 'Development', desc: 'Engineer the front-end with performance, accessibility (WCAG 2.1), and SEO baked in from the foundation.' },
    { step: '04', title: 'Launch & Optimize', desc: 'Staged deployment with analytics, heatmaps, and session recording set up on day one for continuous optimization.' },
  ],
  metrics: [
    { num: '98+', label: '% avg. PageSpeed score on delivery' },
    { num: '2.3×', label: 'Avg. conversion rate improvement vs. old site' },
    { num: '80+', label: 'Websites built and launched' },
    { num: '<3s', label: 'Average page load time guarantee' },
  ],
  whyZesh: [
    { title: 'Performance by Default', desc: 'We don\'t retrofit performance. Every site is architected for sub-3s load times, perfect Lighthouse scores, and stable Core Web Vitals.' },
    { title: 'Design + Engineering', desc: 'No handover friction — our designers and engineers work as one team, ensuring pixel-perfect implementation every time.' },
    { title: 'Marketing-Ready', desc: 'Analytics, GTM, heatmaps, and A/B test infrastructure are included in every build so you can optimize from day one.' },
  ],
  ctaTitle: 'Build a website that works as hard as you do.',
};

export function WebDevelopment() {
  return <ServicePageTemplate data={data} />;
}
