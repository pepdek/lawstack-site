export const stages = [
  {
    slug: '3l-bar-prep',
    number: 1,
    title: '3L and bar prep',
    short: 'Can you afford to open? Loans, runway, job vs. firm',
    href: '/stages/3l-bar-prep/',
  },
  {
    slug: 'launch',
    number: 2,
    title: 'Launch',
    short: 'Get the door open. Entity, accounts, insurance, 90 days',
    href: '/stages/launch/',
  },
  {
    slug: 'run',
    number: 3,
    title: 'Run',
    short: 'Keep it open. Billing, intake, files, software, AI',
    href: '/stages/run/',
  },
  {
    slug: 'grow-clients',
    number: 4,
    title: 'Grow clients',
    short: 'Make the phone ring. Website, ads, reviews, referrals',
    href: '/stages/grow-clients/',
  },
  {
    slug: 'scale-to-1m',
    number: 5,
    title: 'Scale to $1M',
    short: 'Build something bigger than your calendar. Pricing, hiring, pay',
    href: '/stages/scale-to-1m/',
  },
] as const;

export const stackCategories = [
  {
    slug: 'practice-management',
    title: 'Practice management software',
    href: '/stacks/practice-management/',
    summary: 'Matters, time, bills, and trust money in one place.',
  },
  {
    slug: 'billing-payments',
    title: 'Billing and payments',
    href: '/stacks/billing-payments/',
    summary: 'Make it easy to pay you, and keep client money where it belongs.',
  },
  {
    slug: 'intake-reception',
    title: 'Intake, phones and receptionists',
    href: '/stacks/intake-reception/',
    summary: 'Someone has to pick up when you are in court.',
  },
  {
    slug: 'ai-tools',
    title: 'AI and agent tools',
    href: '/stacks/ai-tools/',
    summary: 'First drafts for the back office, with the ethics checks up front.',
  },
  {
    slug: 'marketing',
    title: 'Websites, SEO and ads',
    href: '/stacks/marketing/',
    summary: 'A site that says what you do, a local listing, and ads when you are ready.',
  },
  {
    slug: 'formation-insurance',
    title: 'Formation, registered agent, insurance',
    href: '/stacks/formation-insurance/',
    summary: 'The paperwork and coverage that come before your first client.',
  },
] as const;

export const practices = [
  {
    slug: 'solo-personal-injury',
    title: 'Solo personal injury',
    href: '/stacks/by-practice/solo-personal-injury/',
  },
  {
    slug: 'family-law',
    title: 'Family law',
    href: '/stacks/by-practice/family-law/',
  },
  {
    slug: 'estate-planning',
    title: 'Estate planning',
    href: '/stacks/by-practice/estate-planning/',
  },
  {
    slug: 'criminal-defense',
    title: 'Criminal defense',
    href: '/stacks/by-practice/criminal-defense/',
  },
  {
    slug: 'immigration',
    title: 'Immigration',
    href: '/stacks/by-practice/immigration/',
  },
] as const;

export const guides = [
  { slug: 'best-practice-management-software-solo-lawyers', title: 'Best Practice Management Software for Solo Lawyers (2027)', cornerstone: true },
  { slug: 'best-practice-management-software-small-law-firms', title: 'Best Practice Management Software for Small Law Firms (2–5 Attorneys)', cornerstone: true },
  { slug: 'solo-law-firm-tech-stack', title: 'The Solo Law Firm Tech Stack: Every Tool You Need and What It Costs per Month', cornerstone: true },
  { slug: 'clio-vs-mycase-vs-practicepanther', title: 'Clio vs. MyCase vs. PracticePanther for Solo Lawyers', cornerstone: true },
  { slug: 'best-legal-billing-payment-software', title: 'Best Legal Billing and Payment Software for Small Firms', cornerstone: false },
  { slug: 'best-client-intake-software', title: 'Best Client Intake Software for Law Firms', cornerstone: false },
  { slug: 'best-virtual-receptionist-solo-lawyers', title: 'Best Virtual Receptionist and Answering Service for Solo Lawyers', cornerstone: false },
  { slug: 'how-to-open-a-law-firm-90-day-checklist', title: 'How to Open a Law Firm: The 90-Day Checklist', cornerstone: true },
  { slug: 'how-to-set-up-iolta-trust-account', title: 'How to Set Up an IOLTA Trust Account (and Why the Rules Depend on Your State)', cornerstone: true },
  { slug: 'llc-vs-pllc-new-law-firm', title: 'LLC vs. PLLC for a New Law Firm: What to Ask Before You File', cornerstone: false },
  { slug: 'malpractice-insurance-new-solo-lawyers', title: 'Malpractice Insurance for New Solo Lawyers: What to Compare', cornerstone: false },
  { slug: 'best-ai-tools-solo-lawyers', title: 'Best AI Tools for Solo Lawyers (and the Ethics Rules to Check First)', cornerstone: true },
  { slug: 'ai-prompt-library-law-firm-operations', title: 'AI Prompt Library for Law Firm Operations', cornerstone: false },
  { slug: 'law-firm-website-checklist-new-solos', title: 'Law Firm Website Checklist for New Solos', cornerstone: false },
  { slug: 'google-ads-for-lawyers', title: 'Google Ads for Lawyers: A Starter Budget and Keyword Plan for New Firms', cornerstone: false },
  { slug: 'flat-fee-vs-hourly-billing', title: 'Flat Fee vs. Hourly Billing: A Pricing Calculator for Small Firms', cornerstone: false },
  { slug: 'best-crm-law-firm-intake', title: 'Best CRM for Law Firm Intake and Follow-Up', cornerstone: false },
  { slug: 'start-solo-practice-after-the-bar', title: 'How to Start a Solo Practice Right After the Bar', cornerstone: true },
  { slug: '1m-solo-law-firm', title: 'The $1M Solo Law Firm: Numbers, Pricing and Hiring Plan', cornerstone: false },
  { slug: 'best-registered-agent-services-new-law-firm', title: 'Best Registered Agent Services for a New Law Firm', cornerstone: false },
] as const;

export const mainNav = [
  { href: '/stages/3l-bar-prep/', label: 'Stages' },
  { href: '/stacks/', label: 'Stacks' },
  { href: '/guides/', label: 'Guides' },
  { href: '/store/', label: 'Store' },
  { href: '/agent/', label: 'For your agent' },
  { href: '/#pricing', label: 'Pricing' },
] as const;
