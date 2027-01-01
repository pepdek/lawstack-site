/**
 * The "For your agent" script. Used by the public page (with a placeholder link)
 * and by the order page (with the buyer's private link).
 */
export const AGENT_LINK_PLACEHOLDER = 'https://lawstack.co/agent/k/your-private-link';

export interface AgentStep {
  title: string;
  /** What the script asks the assistant for. */
  text: string;
  /** What the buyer gets, in their words. */
  result: string;
  kits: string[];
}

export const agentSteps: AgentStep[] = [
  { title: 'Runway check', result: 'See the month you would run short, before you get there.', text: 'Runway check: how many months my cash lasts, month by month', kits: ['3l-to-solo-decision-kit'] },
  { title: '90-day plan', result: 'A start date, then what to do each week until you are open.', text: '90-day plan with real dates, skipping what I have already done', kits: ['90-day-firm-launch-checklist'] },
  { title: 'Trust account questions', result: 'The setup order, and what to ask your bar and your bank.', text: 'Account setup order, plus the questions I need to ask my state bar and bank about trust money', kits: ['entity-bank-trust-account-setup-workbook'] },
  { title: 'Software budget', result: 'What to buy now, what can wait, and what it adds up to.', text: 'Software picks that fit my monthly budget, with the total', kits: ['solo-tech-stack-blueprint'] },
  { title: 'Fee menu', result: 'Prices built from your hours and costs, tested against a matter that runs long.', text: 'Fee menu, showing the math from the fee calculator and the 35 percent overrun test', kits: ['flat-fee-pricing-calculator'] },
  { title: 'Intake script', result: 'What to say on the call, and what to send if they go quiet.', text: 'Intake call script, intake form, and follow-up messages', kits: ['intake-speed-to-lead-sop'] },
  { title: 'Billing emails', result: 'When to bill, and the reminders from day 0 to day 60.', text: 'Billing calendar and invoice reminder emails', kits: ['billing-collections-sop'] },
  { title: 'Firm procedures', result: 'How you open, track, and close a matter, and where every file goes.', text: 'Written procedures, folder structure, and file names', kits: ['core-firm-sop-pack', 'firm-document-file-system-kit'] },
  { title: 'Website and review copy', result: 'A homepage to edit, and a way to ask for reviews.', text: 'Website copy, Google Business Profile checklist, and review requests', kits: ['new-firm-marketing-swipe-file', 'reviews-referrals-kit'] },
  { title: 'Money routine', result: 'What to do each month to close the books, set aside tax, and pay yourself.', text: 'Monthly bookkeeping, tax set-aside, and owner pay routine', kits: ['first-year-bookkeeping-tax-checklist', 'owner-pay-profit-allocation-spreadsheet', 'lawyer-personal-finance-starter'] },
  { title: 'AI ground rules', result: 'A one-page policy on what may go into an AI tool and who checks it.', text: 'One-page AI policy for my firm, then ask which office job eats the most time and use the matching prompt on it', kits: ['ai-prompt-pack-for-solo-lawyers'] },
];

export function buildAgentScript(link: string, kitIds: string[]): string {
  const steps = agentSteps.filter((step) => step.kits.some((kit) => kitIds.includes(kit)));
  return `You're setting up the back office of my new solo law firm.

Read every file listed at ${link} before you answer. If you can't open it, tell me and I'll attach the files instead.

First, ask me these in one message: my state, my practice area, when I want to open, what I can spend each month, the hourly rate I want to earn, and what I've already done. Wait for my answers.

${
    steps.length === 1
      ? 'Then finish this, using the templates in the files. Show me the finished version and wait for my OK.'
      : 'Then finish these one at a time, in this order, using the templates in the files. Show me each finished document and wait for my OK before you start the next.'
  }
${steps.map((step, index) => `${index + 1}. ${step.text}`).join('\n')}

Rules:
- Use the files and what I tell you. If a document needs a number you don't have, such as my savings or the hours a job takes, ask before you draft it.
- Example numbers in the files are examples. Use mine.
- Never state a state rule as fact. Put it on a list for me to check with my state bar.
- Vendor prices carry the date they were checked. Tell me to confirm them.
- Don't ask for client names or case facts.
- Mark every spot where I have to decide, verify, or sign.`;
}
