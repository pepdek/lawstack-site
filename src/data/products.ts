import { pricing, type ProductId } from '../config/pricing';

export type CategoryId =
  | 'launch'
  | 'tech-stack'
  | 'clients-marketing'
  | 'operations-billing'
  | 'money';

export type Product = {
  id: ProductId;
  number: number;
  name: string;
  category: CategoryId;
  /** One line for cards, bundles, and search descriptions. */
  promise: string;
  /** Opening line on the product page. */
  hook: string;
  /** Why the buyer needs it. */
  story: string[];
  inside: string[];
  /** The first thing to do with the files. */
  start: string;
  /** Who should buy it, and who should not. */
  fit: string;
  formats: string;
  /** Buy button label. */
  cta: string;
  /** Real lines copied from the download, so buyers can see the work first. */
  preview: { file: string; heading: string; lines: string[] };
  price: number;
  relatedGuides: string[];
};

export const categories: {
  id: CategoryId;
  name: string;
  summary: string;
}[] = [
  {
    id: 'launch',
    name: 'Launch',
    summary: 'Make the decision, open the doors, and get the accounts set up in the right order.',
  },
  {
    id: 'tech-stack',
    name: 'Tech Stack',
    summary: 'Buy only the software you need, put AI on the first drafts, and be able to find every file.',
  },
  {
    id: 'clients-marketing',
    name: 'Clients & Marketing',
    summary: 'Get found, answer fast, and give good clients a reason to send the next one.',
  },
  {
    id: 'operations-billing',
    name: 'Operations & Billing',
    summary: 'Charge what the work costs you, collect it, and stop running the firm from memory.',
  },
  {
    id: 'money',
    name: 'Money',
    summary: 'Pay yourself, set the tax money aside, and keep books your CPA can read.',
  },
];

export const products: Product[] = [
  {
    id: '3l-to-solo-decision-kit',
    number: 1,
    name: '3L-to-Solo Decision Kit',
    category: 'launch',
    promise: "Decide whether to open your own firm now, later, or not at all, with your own numbers in front of you.",
    hook: "Find out if you can afford to open your own firm before you sign anything.",
    story: [
      "Everyone has an opinion about going solo out of law school. None of them pay your rent.",
      "This kit turns the argument into numbers: the cash you have, the loans you owe, and how many months you can last before the firm has to pay you. If the answer is yes, you open knowing what it costs. If the answer is not yet, you find out before the lease does.",
    ],
    inside: [
      "Decision worksheet: a go/no-go scorecard for opening now or taking a job for 12 to 24 months first",
      "12-month runway calculator: enter your cash, costs, and expected collections, and see the month you would run short",
      "Student-loan questions to take to your servicer, so the payment in your plan is the real one",
      "Bar-to-launch timeline, from exam day through your first 90 days of admitted practice",
    ],
    start: "Open the runway calculator and type over the example numbers with yours. Then fill in the worksheet, which takes 30 to 45 minutes.",
    fit: "For 3Ls, bar takers, and newly admitted lawyers who are still deciding. If you have already decided to open, go straight to the 90-Day Firm Launch Checklist.",
    formats: "Word, PDF, and Excel. Spreadsheets also open in Google Sheets.",
    cta: "Get the decision kit",
    preview: {
      file: "Decision Worksheet",
      heading: "Option A: Launch solo now",
      lines: [
        "Cash flow in months 1–6: Unpredictable; invoices and retainers lag behind living costs.",
        "Mentorship & competence: You must actively assemble mentors, CLEs, and co-counsel.",
        "Overhead risk: Keep fixed costs minimal (virtual/home office if permitted).",
      ],
    },
    price: pricing.products['3l-to-solo-decision-kit'],
    relatedGuides: ['start-solo-practice-after-the-bar', 'how-to-open-a-law-firm-90-day-checklist'],
  },
  {
    id: '90-day-firm-launch-checklist',
    number: 2,
    name: '90-Day Firm Launch Checklist',
    category: 'launch',
    promise: "Open your firm in 12 weeks, one week at a time, with the steps already in order.",
    hook: "Twelve weeks from now, your name can be on the door. Here is what to do on Monday.",
    story: [
      "Opening a firm is a pile of small jobs that depend on each other. The bank wants your EIN. The EIN wants an entity. The trust account wants your state's rules. Start in the wrong place and you spend a week waiting on a form you could have filed last month.",
      "This checklist puts 48 tasks in order across 12 weeks. Weeks 1 to 4 cover permission and structure. Weeks 5 to 8 cover money and trust. Weeks 9 to 12 cover systems and clients. Gate checks after the first two months stop you from moving on with something missing.",
    ],
    inside: [
      "Week-by-week checklist: entity, EIN, insurance, bank accounts, trust account, bar registration, software, website, and soft launch",
      "Month 1 and Month 2 gate checks",
      "Word and PDF versions to print or edit",
      "Notion import file, with a checkbox for all 48 tasks",
    ],
    start: "Do Week 1 this week: admission, practice scope, and runway. Plan on 3 to 5 hours a week.",
    fit: "For lawyers who have decided to open. If you still need to set up accounts, add the Entity, Bank & Trust Account Setup Workbook, or get both in the Launch Bundle.",
    formats: "Word, PDF, and a Notion import file.",
    cta: "Get the launch checklist",
    preview: {
      file: "90-Day Firm Launch Checklist",
      heading: "Week 1: Admission, Practice Scope & Runway (Days 1–7)",
      lines: [
        "Confirm active bar admission status, bar number, and any mandatory new-lawyer CLE or mentorship requirements.",
        "Finalize your 1–2 launch practice areas and write down what matters you will decline or refer out.",
        "Lock in your 12-month personal + firm cash runway and set a hard monthly overhead cap.",
        "Verify whether your state allows a home/virtual office address for bar registration and lawyer advertising.",
      ],
    },
    price: pricing.products['90-day-firm-launch-checklist'],
    relatedGuides: ['how-to-open-a-law-firm-90-day-checklist', 'llc-vs-pllc-new-law-firm'],
  },
  {
    id: 'entity-bank-trust-account-setup-workbook',
    number: 3,
    name: 'Entity, Bank & Trust Account Setup Workbook',
    category: 'launch',
    promise: "Set up your entity, bank, and trust accounts in order, then keep client money separate from yours.",
    hook: "The day a client hands you a retainer, you need to know which account it goes in.",
    story: [
      "Client money is the one part of the business where a bookkeeping mistake can become a bar problem. Most new solos meet the trust account for the first time while holding somebody else's check.",
      "This workbook gets the accounts open in eight ordered steps, then gives you the sheets to run them: what came in, whose it is, and whether three sets of numbers agree at the end of the month. Your state writes the rules. The workbook gives you the 12 questions to ask, and a place to write down the answers.",
    ],
    inside: [
      "Eight-step setup order: entity, EIN, operating account, and trust account",
      "Trust vs. operating tracker, with a decision matrix you fill in with your state's rule",
      "Three-way reconciliation sheet that compares the bank, your journal, and your client ledgers",
      "12 IOLTA questions to verify with your state bar before you open or fund the account",
    ],
    start: "Take the 12 questions to your state bar's trust-accounting handbook first. That takes 30 to 45 minutes. Then follow the setup order.",
    fit: "For any new firm that will hold client funds. It is a worksheet and a checklist. It does not certify your books or replace your state's rule.",
    formats: "Word, PDF, and Excel. Spreadsheets also open in Google Sheets.",
    cta: "Get the setup workbook",
    preview: {
      file: "State-Verification Checklist for IOLTA Rules",
      heading: "Questions 2 to 5 of 12",
      lines: [
        "Which banks are on the state's official list of IOLTA-approved financial institutions?",
        "What exact account title wording is required on checks, statements, and bank records?",
        "Which funds MUST go into Trust (e.g., retainers, cost advances, flat fees) and which go to Operating?",
        "How must mixed payments (earned + unearned in one check/card payment) be deposited and split?",
      ],
    },
    price: pricing.products['entity-bank-trust-account-setup-workbook'],
    relatedGuides: ['how-to-set-up-iolta-trust-account', 'llc-vs-pllc-new-law-firm'],
  },
  {
    id: 'solo-tech-stack-blueprint',
    number: 4,
    name: 'Solo Tech Stack Blueprint',
    category: 'tech-stack',
    promise: "Choose your firm's software in one afternoon and see the full monthly cost before you subscribe.",
    hook: "Know what your software will cost every month before the first free trial ends.",
    story: [
      "Every vendor shows you a starting price. The plan you need is usually the next one up, times the number of people, plus processing. You find that out on the second invoice.",
      "The Blueprint works the other way. Start with a budget: lean, standard, or growth. See which jobs need a tool now and which can wait. Then add up seats, subscriptions, and card fees in one sheet, and see what the total takes out of your monthly revenue.",
    ],
    inside: [
      "Stack maps for three budgets: lean for your first matters, standard for an active solo, growth for steady leads or staff",
      "Comparison sheets for practice management, payments, and reception, with scores you weight yourself",
      "Monthly cost calculator for seats, software, and payment processing",
      "Vendor prices checked December 29, 2026, with quote-only tools marked instead of guessed",
    ],
    start: "Pick your budget on the stack map, then put your seat count in the calculator. Set aside 60 to 90 minutes.",
    fit: "For solos and firms of up to 5 attorneys choosing or replacing software. If you want a quick number first, the stack cost estimator on this site is free.",
    formats: "Word, PDF, and Excel. Spreadsheets also open in Google Sheets.",
    cta: "Get the tech blueprint",
    preview: {
      file: "Solo Tech Stack Maps",
      heading: "Buy software by job, not by hype",
      lines: [
        "Practice Management (matters, contacts, conflicts, time, billing)",
        "Legal Payments (trust + operating separation; fees pulled from operating)",
        "Phone, Intake & Reception (speed-to-lead, missed-call coverage)",
        "Accounting & Bookkeeping (P&L, balance sheet, trust reconciliation support)",
      ],
    },
    price: pricing.products['solo-tech-stack-blueprint'],
    relatedGuides: ['solo-law-firm-tech-stack', 'best-practice-management-software-solo-lawyers'],
  },
  {
    id: 'ai-prompt-pack-for-solo-lawyers',
    number: 5,
    name: 'AI Prompt Pack for Solo Lawyers',
    category: 'tech-stack',
    promise: "65 ready-to-use AI prompts for intake, marketing, procedures, and admin, with the confidentiality checks built in.",
    hook: "Your first assistant can start today. You still sign everything.",
    story: [
      "You opened a firm to practice law. Then came the intake recaps, the bio, the engagement follow-ups, the job post, and the vacation coverage plan. AI is good at the first draft of all of that, if you ask it well and keep client facts out of it.",
      "These are 65 prompts written for the business side of a small firm. Copy one, fill in the blanks, and edit what comes back. Two companion documents cover what may go into a tool, how to vet it, and how to review the output before it leaves your office.",
    ],
    inside: [
      "65 prompts for intake, marketing, written procedures, admin, and research prep",
      "Confidentiality and review checklist: one gate before you adopt a tool, one before each prompt, and a review after",
      "Plain-English reference to ABA Formal Opinion 512, with links to check your own state's guidance",
      "The prompt library as plain text too, so you can copy and paste without fighting the formatting",
    ],
    start: "Read the confidentiality checklist, then try the prompt that turns a rough checklist into a written procedure. It needs no client facts at all.",
    fit: "For lawyers who want help with operations work. The prompts prepare drafts and research plans. They do not write filings, and they do not promise compliance with your state's rules.",
    formats: "Word, PDF, and plain-text Markdown.",
    cta: "Get the 65 prompts",
    preview: {
      file: "AI Prompt Library",
      heading: "Prompt #27: Checklist-to-SOP Converter",
      lines: [
        "Convert my messy operational notes below into a clean Standard Operating Procedure (SOP) with: Purpose, Owner, Trigger, Tools Used, Numbered Step-by-Step Procedure, Quality Check, and Exception Escalation. Keep steps concrete and unambiguous.",
        "[PASTE NOTES]",
        "Attorney review required: Walk through the SOP once on a live file to verify no steps are missing.",
      ],
    },
    price: pricing.products['ai-prompt-pack-for-solo-lawyers'],
    relatedGuides: ['best-ai-tools-solo-lawyers', 'ai-prompt-library-law-firm-operations'],
  },
  {
    id: 'firm-document-file-system-kit',
    number: 6,
    name: 'Firm Document & File System Kit',
    category: 'tech-stack',
    promise: "One folder structure and one naming rule, so you can find any file in the firm.",
    hook: "A client is on the phone asking for a letter. You should be able to find it before they finish the sentence.",
    story: [
      "Files get lost one harmless save at a time. A scan on the desktop, a draft in email, and something called Final_v2_REAL_FINAL.docx that is neither.",
      "Set the system up once, while you have ten matters instead of a hundred. Six top-level folders, a template you copy for every new client, and one date-first rule for naming everything. When you hire someone, you hand them the page and they file things the way you do.",
    ],
    inside: [
      "Folder structure for Google Drive, OneDrive, SharePoint, or your practice-management system",
      "File-naming standard with one formula for every document and scan",
      "10-point matter-opening checklist, about 10 minutes per new client",
      "Google Drive and Notion setup guide",
      "Notion matter hub template to import",
    ],
    start: "Build the six root folders. It takes about 20 minutes. Use the naming rule on the next file you save.",
    fit: "For firms still filing out of downloads and email. If your practice-management software already has a structure everyone follows, you can skip this one.",
    formats: "Word, PDF, and a Notion import file.",
    cta: "Get the file system",
    preview: {
      file: "Firm File-Naming Rules Standard",
      heading: "What a good file name looks like",
      lines: [
        "Engagement / Fee Agreement: 2026-01-15_2026-001_ENG_FeeAgreement_SIGNED.pdf",
        "Conflict Check Record: 2026-01-14_2026-001_CONF_ConflictCheck_CLEAR.pdf",
        "Invoice / Billing Statement: 2026-02-01_2026-001_INV_Invoice1004_SENT.pdf",
      ],
    },
    price: pricing.products['firm-document-file-system-kit'],
    relatedGuides: ['solo-law-firm-tech-stack'],
  },
  {
    id: 'intake-speed-to-lead-sop',
    number: 7,
    name: 'Intake & Speed-to-Lead SOP',
    category: 'clients-marketing',
    promise: "Answer every new lead in five minutes, ask the right questions, and follow up until you get a yes or a no.",
    hook: "The next person to call your firm is calling somebody else's right after.",
    story: [
      "A person who needs a lawyer rarely calls one and waits. If you are in court, at lunch, or meaning to get to it tonight, somebody else picks up.",
      "This is the front desk your firm does not have yet. It gives you a five-minute response routine for calls, voicemails, and web forms during business hours, a script that screens the lead without giving early legal advice, and the follow-up for people who go quiet. The tracker shows how fast you answer and how many leads hire you.",
    ],
    inside: [
      "10-minute intake script for you, an assistant, or a virtual receptionist",
      "5-minute response procedure for forms, voicemails, and missed calls",
      "Email and text follow-ups for leads you could not reach and consults who have not signed",
      "Client intake form that collects conflict-check names before the consult",
      "Lead tracker with response time, consult rate, hire rate, and hired fees by source",
    ],
    start: "Print the script and keep it by the phone. Then load the follow-up messages into your email, which takes about 20 minutes.",
    fit: "For any firm that gets calls or web forms. Buy this before you pay for ads. If nobody is contacting you yet, start with the New Firm Marketing Swipe File.",
    formats: "Word, PDF, and Excel. Spreadsheets also open in Google Sheets.",
    cta: "Get the intake kit",
    preview: {
      file: "Client Intake Call Script",
      heading: "Step 2: Conflict Check & Basic Qualification (0:45–3:00)",
      lines: [
        "\"May I have your full legal name and the best phone number and email to reach you?\"",
        "\"Who are the other people or businesses involved in this matter?\"",
        "\"Which county and state is this matter located in?\"",
        "\"Do you have any upcoming court dates, response deadlines, or signing dates in the next 30 days?\"",
      ],
    },
    price: pricing.products['intake-speed-to-lead-sop'],
    relatedGuides: ['best-client-intake-software', 'best-crm-law-firm-intake'],
  },
  {
    id: 'new-firm-marketing-swipe-file',
    number: 8,
    name: 'New Firm Marketing Swipe File',
    category: 'clients-marketing',
    promise: "Page outlines, keywords, and ad copy for a new firm's website, ready for you to make your own.",
    hook: "You can write a forty-page brief. Your homepage has been blank for three weeks.",
    story: [
      "Writing about yourself is harder than writing about the law, and lawyer advertising has rules that most marketing templates have never heard of.",
      "This file gives you something to edit. Outlines for the homepage and practice pages, a starter Google Ads campaign, and a checklist for the free listing that puts you on the map. Every piece is written without best-lawyer claims or promised results, and there is an advertising-rules check to run before you publish.",
    ],
    inside: [
      "Homepage and practice-page outlines, section by section",
      "Google Ads starters: campaign structure, keyword patterns, negative keywords, and ad copy",
      "Google Business Profile launch checklist",
      "Advertising-rules check to run against your state bar's rules before anything goes live",
    ],
    start: "Fill in the homepage outline first. Then set up your Google Business Profile, which is free.",
    fit: "For firms with no website, or with one that does not say what they do. Hold off on the ads section until someone reliably answers the phone.",
    formats: "Word and PDF.",
    cta: "Get the marketing copy",
    preview: {
      file: "Homepage & Practice-Page Outlines",
      heading: "Hero, above the fold",
      lines: [
        "Job of this block: State WHO you help, WHERE you practice, and WHAT to do next.",
        "H1: '[Practice Area] Attorney Serving [City/County, State]'",
        "Subhead: 'Clear guidance and practical representation for [target client] facing [core problem].'",
      ],
    },
    price: pricing.products['new-firm-marketing-swipe-file'],
    relatedGuides: ['law-firm-website-checklist-new-solos', 'google-ads-for-lawyers'],
  },
  {
    id: 'reviews-referrals-kit',
    number: 9,
    name: 'Reviews & Referrals Kit',
    category: 'clients-marketing',
    promise: "Ask for reviews without feeling awkward, and keep track of the people who send you work.",
    hook: "Your last happy client would leave a review. Nobody asked.",
    story: [
      "Asking feels like begging, so it gets put off until the client has moved on. Meanwhile the CPA who sent you two good matters never got a thank-you.",
      "This kit makes both a habit. Short review requests with no pressure and no incentives. Thank-you notes that keep client matters confidential. And a tracker that shows which referral partners send work that turns into fees, so you know who to take to lunch.",
    ],
    inside: [
      "Review request templates for after the matter ends",
      "Referral tracker with referrals sent, hire rate, and revenue by partner",
      "Thank-you notes for clients and referral partners",
      "Ethics note on testimonials, gifts, and referral payments, with what to check in your state",
    ],
    start: "Read the ethics note, then send one review request to a client whose matter closed well.",
    fit: "For firms that have closed a few matters. If you have not opened yet, save this for after your first clients.",
    formats: "Word, PDF, and Excel. Spreadsheets also open in Google Sheets.",
    cta: "Get the reviews kit",
    preview: {
      file: "Client Review Request Templates",
      heading: "Template 2: Short SMS Follow-Up",
      lines: [
        "Hi [FIRST NAME], thanks again for working with [FIRM NAME]! If you have a quick minute and feel comfortable sharing general feedback about working with us, here's our Google review link: [LINK].",
      ],
    },
    price: pricing.products['reviews-referrals-kit'],
    relatedGuides: ['law-firm-website-checklist-new-solos'],
  },
  {
    id: 'billing-collections-sop',
    number: 10,
    name: 'Billing & Collections SOP',
    category: 'operations-billing',
    promise: "Send invoices on schedule, follow up on the late ones, and always know who owes you.",
    hook: "You did the work. Now go get paid for it.",
    story: [
      "Late invoices teach clients that paying you can wait. Then it's day 45, you like the client, and you still haven't found the words for the email.",
      "Here are the words. The kit gives billing a day on the calendar and gives you a reminder sequence from the day the invoice goes out through day 60, polite at first and firm when it has to be. The tracker sorts what you're owed by how late it is, so the hard call goes to the right client first.",
    ],
    inside: [
      "Monthly billing calendar and collections procedure",
      "Invoice reminder sequence, Day 0 to Day 60, with email and phone scripts",
      "Payment-plan agreement starting point for you to review and adapt",
      "Receivables tracker that works out balance, days late, and aging for you",
    ],
    start: "Enter every open invoice in the tracker today. The oldest balance gets the first reminder.",
    fit: "For any firm that sends invoices. If the trouble is what you charge, get the Flat-Fee Pricing Calculator as well.",
    formats: "Word, PDF, and Excel. Spreadsheets also open in Google Sheets.",
    cta: "Get the billing kit",
    preview: {
      file: "Invoice Reminder Sequence",
      heading: "Touch 2: Day 7 past due",
      lines: [
        "Subject: Quick reminder: Invoice #[NUM] — [FIRM NAME]",
        "Hi [CLIENT FIRST NAME],",
        "Just a quick, friendly reminder that invoice #[NUM] for $[AMOUNT] was due on [DUE DATE] and may have slipped down your inbox.",
        "Here is the direct payment link for convenience: [PAYMENT LINK]. If you've already sent payment, please disregard this note.",
      ],
    },
    price: pricing.products['billing-collections-sop'],
    relatedGuides: ['best-legal-billing-payment-software', 'flat-fee-vs-hourly-billing'],
  },
  {
    id: 'flat-fee-pricing-calculator',
    number: 11,
    name: 'Flat-Fee Pricing Calculator',
    category: 'operations-billing',
    promise: "Set flat fees from your own time and costs, and see what happens when a matter runs long.",
    hook: "What did you really earn per hour on your last flat fee?",
    story: [
      "Most new solos set a flat fee by looking at another firm's website and going a little lower. That firm may have a paralegal, a template library, and a cheaper office. It may also be losing money.",
      "Put in your hours, your staff time, your overhead, and a buffer. The calculator gives you a fee. Then it runs the matter 35 percent over on hours and shows what you'd make. If that number stings, you found out here instead of in month four.",
    ],
    inside: [
      "Flat-fee calculator for time, staff, overhead, direct costs, and buffer, across every service you offer",
      "Overrun test: your effective hourly rate if the matter takes 35 percent more hours",
      "Hourly vs. flat comparison",
      "Fee menu template that spells out what is included, what is extra, and when payment is due",
    ],
    start: "Run the last flat-fee matter you finished, using the hours it really took. Then price the next one.",
    fit: "For firms that charge flat fees or want to. Your fee agreement still has to follow your state's rules.",
    formats: "Excel, Word, and PDF. The spreadsheet also opens in Google Sheets.",
    cta: "Get the fee calculator",
    preview: {
      file: "Flat-Fee Pricing Menu Template",
      heading: "Tier 1: Essential",
      lines: [
        "Best for: [Straightforward single-issue matter]",
        "Included: Initial strategy review",
        "Included: Core document drafting (1 round of revisions)",
        "Flat fee: $[X,XXX] + third-party filing fees",
      ],
    },
    price: pricing.products['flat-fee-pricing-calculator'],
    relatedGuides: ['flat-fee-vs-hourly-billing'],
  },
  {
    id: 'core-firm-sop-pack',
    number: 12,
    name: 'Core Firm SOP Pack',
    category: 'operations-billing',
    promise: "Five written procedures for the work that can't be done differently every time.",
    hook: "Right now, your firm's operations manual is you, trying to remember.",
    story: [
      "That works until you have the flu, two hearings, and a new matter on the same Tuesday. The step that gets skipped is never the harmless one.",
      "This pack writes down the five procedures that hold a small firm together, from the conflict check before you hear the story to the final letter when the file closes. Follow them yourself now. Hand them to your first hire later, and training starts with a document instead of your memory.",
    ],
    inside: [
      "Matter opening in 10 steps, including conflict check, signed letter, and deadlines",
      "Conflict-check workflow: how to search and log it. Your state's rules decide what counts as a conflict",
      "Calendar and deadlines, with dual entry and advance reminders",
      "File closing and retention, including a zero trust balance and the return of originals",
      "Client offboarding, with a feedback request and a way to stay in touch",
    ],
    start: "Use the matter-opening procedure on your next new client. Change any step that doesn't match how you work.",
    fit: "For solos who want a repeatable process, and for firms about to hire. If you have no clients yet, begin with the 90-Day Firm Launch Checklist.",
    formats: "Word and PDF.",
    cta: "Get the five procedures",
    preview: {
      file: "SOP 01: Matter Opening Procedure",
      heading: "Steps 1 to 3 of 10",
      lines: [
        "Run formal Conflict Check (SOP 02) on client, opposing parties, related entities, and key witnesses.",
        "Send tailored written Engagement / Fee Agreement (scope, fee type, trust/operating terms, withdrawal terms).",
        "Receive fully countersigned Engagement Agreement AND cleared initial retainer / flat fee.",
      ],
    },
    price: pricing.products['core-firm-sop-pack'],
    relatedGuides: ['how-to-open-a-law-firm-90-day-checklist'],
  },
  {
    id: 'lawyer-personal-finance-starter',
    number: 13,
    name: 'Lawyer Personal Finance Starter',
    category: 'money',
    promise: "Get your household ready for income that shows up when clients pay.",
    hook: "The firm can have a slow month. Your landlord won't.",
    story: [
      "When you leave a salary, payday turns into something you arrange. Collections come in lumps, nobody withholds your taxes, and it gets harder to turn down a bad client when rent is due.",
      "This kit sorts out your side of the money. Know your survival number and your normal number. Move the tax money out before you can spend it. Build a cushion for home and another for the firm, so one quiet month stays a quiet month.",
    ],
    inside: [
      "Personal budget with a bare-bones column and a normal column",
      "Tax set-aside tracker that tells you how much to move each month",
      "Emergency-fund plan with two layers, one personal and one for the firm",
      "Insurance questions for malpractice, disability, and life coverage",
    ],
    start: "Fill in the bare-bones column of the budget. That is the least the firm has to pay you.",
    fit: "For anyone about to live on firm income. It covers planning, and your CPA covers advice. For the firm's own money, use the Owner Pay & Profit Allocation Spreadsheet.",
    formats: "Word, PDF, and Excel. Spreadsheets also open in Google Sheets.",
    cta: "Get the money starter",
    preview: {
      file: "Solo Lawyer Emergency-Fund Plan",
      heading: "Two separate cushions",
      lines: [
        "Starter Personal Buffer: 3 months of bare-bones personal expenses",
        "Full Personal Buffer: 6–12 months of bare-bones personal expenses",
        "Firm Operating Cushion: 2–3 months of fixed firm overhead (software, rent, insurance, staff)",
      ],
    },
    price: pricing.products['lawyer-personal-finance-starter'],
    relatedGuides: ['1m-solo-law-firm', 'malpractice-insurance-new-solo-lawyers'],
  },
  {
    id: 'owner-pay-profit-allocation-spreadsheet',
    number: 14,
    name: 'Owner Pay & Profit Allocation Spreadsheet',
    category: 'money',
    promise: "Divide every deposit into taxes, your pay, profit, and expenses, so you get paid on purpose.",
    hook: "You are the only person at your firm working without a paycheck.",
    story: [
      "Plenty of owners pay the software, the rent, and the vendor, then take home whatever is left. Some months that is a good number. Some months it is the tax money.",
      "This workbook gives every dollar a place before you spend it. Set four percentages once. Each time you allocate, enter what the firm earned and move the amounts it gives you into tax, owner pay, profit, and operating accounts. The dashboard shows whether the firm is making money or just moving it around.",
    ],
    inside: [
      "Allocation rules: your percentages for taxes, owner pay, profit, and operating costs",
      "Monthly allocation sheet that turns earned revenue into exact transfer amounts",
      "Dashboard with year-to-date numbers",
      "Quick-start guide for setting up the four-account routine",
    ],
    start: "Set your four percentages with your CPA, then run last month's earned revenue through the sheet.",
    fit: "For firms with money coming in. Before your first collections, start with the Lawyer Personal Finance Starter.",
    formats: "Excel, Word, and PDF. The spreadsheet also opens in Google Sheets.",
    cta: "Get the owner pay workbook",
    preview: {
      file: "Owner Pay Quick-Start Guide",
      heading: "The 4-Account Operating System",
      lines: [
        "Operating Checking (Main): Receives earned fees & pays all firm expenses.",
        "Tax Reserve Savings: Holds federal, state, and self-employment taxes until quarterly due dates.",
        "Owner Pay Account: Funds your consistent personal paycheck/draw on the 1st & 15th.",
        "Profit Reserve Savings: Builds your 2–3 month firm cushion + quarterly owner profit bonus.",
      ],
    },
    price: pricing.products['owner-pay-profit-allocation-spreadsheet'],
    relatedGuides: ['1m-solo-law-firm'],
  },
  {
    id: 'first-year-bookkeeping-tax-checklist',
    number: 15,
    name: 'First-Year Bookkeeping & Tax Checklist',
    category: 'money',
    promise: "Close the books every month and hand your CPA one organized packet in January.",
    hook: "April is a terrible time to meet your own books.",
    story: [
      "Skip a month of bookkeeping and nothing happens. Skip nine and you're paying a CPA to read your bank statements and guess.",
      "This kit makes it a 60-minute close at the end of each month. It includes a chart of accounts built for a law firm, with trust money kept out of revenue, a calendar for estimated taxes, and a year-end list of exactly what to hand over.",
    ],
    inside: [
      "Monthly close checklist, built to take about 60 minutes",
      "Chart of accounts starter for a law firm, including the trust accounts a generic template misses",
      "Quarterly estimated-tax calendar",
      "Year-end CPA handoff checklist",
    ],
    start: "Send the chart of accounts to your CPA or bookkeeper before you load it into your software. Then close last month.",
    fit: "For firms in their first year, and for anyone behind on the books. It does not replace a CPA. It makes the time you pay them for more useful.",
    formats: "Word, PDF, and Excel. Spreadsheets also open in Google Sheets.",
    cta: "Get the books checklist",
    preview: {
      file: "Monthly Bookkeeping Close Checklist",
      heading: "Four of the 12 steps",
      lines: [
        "Reconcile the Business Operating Checking account to the penny against the bank statement.",
        "Reconcile all Business Credit Cards to the penny against monthly statements.",
        "Verify Advanced Client Costs (reimbursable filing/expert costs) are tracked separately from firm overhead per your CPA's guidance.",
        "Review your Accounts Receivable Aging report and follow up on any invoice >15 days past due.",
      ],
    },
    price: pricing.products['first-year-bookkeeping-tax-checklist'],
    relatedGuides: ['1m-solo-law-firm'],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function productsInCategory(category: CategoryId): Product[] {
  return products.filter((product) => product.category === category);
}

export function categoryById(id: CategoryId) {
  return categories.find((category) => category.id === id);
}
