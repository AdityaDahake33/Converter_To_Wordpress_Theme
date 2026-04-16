import { IndustryPageTemplate, IndustryPageData } from '../components/IndustryPageTemplate';

const data: IndustryPageData = {
  slug: 'b2b',
  eyebrow: 'B2B',
  title: 'Marketing for',
  titleAccent: 'complex sales cycles.',
  heroDescription: 'B2B marketing demands patience, precision, and authority. We build systems that nurture long buying cycles, engage multiple decision-makers, and position your brand as the obvious choice.',
  challenges: [
    { title: 'Long Sales Cycles', desc: 'Enterprise deals take months. Marketing must nurture prospects consistently across every stage — awareness, consideration, and decision.' },
    { title: 'Multiple Stakeholders', desc: 'Buying committees have 6-10 members. You need content and messaging that resonates with the CFO, CTO, and end-user simultaneously.' },
    { title: 'Trust & Authority', desc: 'B2B buyers do extensive research. Your digital presence — from LinkedIn to G2 reviews to thought leadership — determines shortlist eligibility.' },
  ],
  solutions: [
    { num: '01', title: 'Account-Based Marketing (ABM)', desc: 'Identify and target your top 50 ICP accounts with personalized campaigns across LinkedIn, display, and email — treating each account as a market of one.' },
    { num: '02', title: 'Authority Content System', desc: 'Long-form whitepapers, case studies, ROI calculators, and webinar series that establish genuine thought leadership and attract inbound interest from qualified buyers.' },
    { num: '03', title: 'Multi-Touch Nurture Sequences', desc: 'CRM-integrated email sequences that deliver the right message to the right stakeholder at each stage of the buying cycle — automatically.' },
    { num: '04', title: 'Sales Enablement Assets', desc: 'Pitch decks, one-pagers, battlecards, and objection-handling guides that empower your sales team to close deals at every stage.' },
  ],
  metrics: [
    { num: '3.1×', label: 'Avg. pipeline increase in 6 months' },
    { num: '38%', label: 'Avg. reduction in sales cycle length' },
    { num: '75+', label: 'B2B companies grown' },
    { num: '92%', label: 'Client retention rate in B2B' },
  ],
  ctaTitle: 'Build a pipeline that enterprise buyers trust.',
};

export function B2B() {
  return <IndustryPageTemplate data={data} />;
}
