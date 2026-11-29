export interface StoryBeat {
  index: number;
  tag: string;
  headline: string;
  caption: string;
  startSeconds: number;
  durationSeconds: number;
  visual:
    | 'paradox'
    | 'consulting'
    | 'tax_vault'
    | 'forecast'
    | 'leaks'
    | 'triage'
    | 'timing'
    | 'agency'
    | 'owner_pay'
    | 'firewall'
    | 'friday_audit'
    | 'outro';
}

export const VOICEOVER_URL =
  'https://assets.vidiq.com/voiceovers/a232da8b-2276-4d23-bd3f-4226287bc0c3/b146068a-6ffa-4500-8b41-dc012163b9e6.mp3';

export const BEATS: StoryBeat[] = [
  {
    index: 0,
    tag: 'THE CASH FLOW PARADOX',
    headline: 'Record Sales. Empty Bank.',
    caption:
      'A small business can book record sales, show a healthy profit on paper, and still fail to make payroll next Friday. That is why cash flow is not an accounting chore. It is a survival system.',
    startSeconds: 0,
    durationSeconds: 12.513,
    visual: 'paradox',
  },
  {
    index: 1,
    tag: 'CASE STUDY · CONSULTING',
    headline: '$20,000 Invoice ≠ $20,000 Cash',
    caption:
      'Imagine a consulting firm invoices a client for twenty thousand dollars today. The profit margin looks great. But the client has sixty days to pay. No cash arrived today. Meanwhile, six thousand in payroll hits next week.',
    startSeconds: 12.513,
    durationSeconds: 14.681,
    visual: 'consulting',
  },
  {
    index: 2,
    tag: 'RULE 01 / 07',
    headline: 'Lock Away a Separate Tax Vault',
    caption:
      'That brings us to rule one: open a separate tax vault. Every Friday, sweep twenty-five to thirty percent of collected cash into a dedicated account with no debit card. Tax money was never yours to spend.',
    startSeconds: 27.193,
    durationSeconds: 13.558,
    visual: 'tax_vault',
  },
  {
    index: 3,
    tag: 'RULE 02 / 07',
    headline: 'The 13-Week Rolling Forecast',
    caption:
      'Rule two: build a thirteen-week rolling cash forecast. Monthly profit reports are a rearview mirror. A weekly cash map is your windshield, showing a cash dip eight weeks early while you still have choices.',
    startSeconds: 40.751,
    durationSeconds: 13.793,
    visual: 'forecast',
  },
  {
    index: 4,
    tag: 'CASE STUDY · RESTAURANT',
    headline: 'Death by 10 Silent Cash Leaks',
    caption:
      'Imagine a busy restaurant earning steady sales every month, yet its bank balance quietly shrinks. Not from one big disaster, but from ten small leaks: unused software, overtime creep, and rising delivery fees.',
    startSeconds: 54.544,
    durationSeconds: 14.759,
    visual: 'leaks',
  },
  {
    index: 5,
    tag: 'RULE 03 / 07',
    headline: 'Run a Monthly Cash Leak Audit',
    caption:
      'Rule three: run a monthly cash leak audit. Sort every recurring outflow into essential, productive, or questionable. Ask one blunt question: if we stopped paying this tomorrow, would real revenue drop?',
    startSeconds: 69.303,
    durationSeconds: 14.211,
    visual: 'triage',
  },
  {
    index: 6,
    tag: 'RULE 04 / 07',
    headline: 'Close the Receivables Timing Gap',
    caption:
      'Rule four: close the timing gap. If you pay suppliers in fifteen days but let clients pay in sixty, growth drains your bank account. Require fifty percent upfront deposits and move retainers to automatic billing.',
    startSeconds: 83.513,
    durationSeconds: 14.446,
    visual: 'timing',
  },
  {
    index: 7,
    tag: 'CASE STUDY · AGENCY',
    headline: 'The $80,000 Illusion',
    caption:
      'Imagine an agency with eighty thousand dollars in the bank. The owner buys new gear and hires fast. Three weeks later, taxes, payroll, and insurance hit at once. That eighty thousand already had a future owner.',
    startSeconds: 97.959,
    durationSeconds: 14.028,
    visual: 'agency',
  },
  {
    index: 8,
    tag: 'RULE 05 / 07',
    headline: 'Pay a Fixed Owner Salary',
    caption:
      'Rule five: pay yourself a fixed owner salary. Random personal transfers blind you to real profitability. Pay a steady bi-weekly base, and only take profit bonuses once per quarter after reserves are full.',
    startSeconds: 111.987,
    durationSeconds: 13.949,
    visual: 'owner_pay',
  },
  {
    index: 9,
    tag: 'RULE 06 / 07',
    headline: 'Build a 90-Day Cash Firewall',
    caption:
      'Rule six: build a ninety-day cash firewall. Multiply your non-negotiable monthly costs by three, and sweep five percent of revenue into a separate high-yield reserve until it is full. Reserves buy decision time.',
    startSeconds: 125.936,
    durationSeconds: 14.681,
    visual: 'firewall',
  },
  {
    index: 10,
    tag: 'RULE 07 / 07',
    headline: 'The 15-Minute Friday Audit',
    caption:
      'Rule seven: lock in a fifteen-minute Friday cash audit. Check four numbers: operating cash, your tax vault, overdue invoices, and next months bills. Fifteen calm minutes on Friday prevent fifty hours of panic.',
    startSeconds: 140.617,
    durationSeconds: 15.726,
    visual: 'friday_audit',
  },
  {
    index: 11,
    tag: 'CASHFLOW DESK',
    headline: 'Profit Is Opinion. Cash Is Control.',
    caption:
      'Profit is an opinion. Cash is control. Start this Friday with two steps: open your tax vault and run your first fifteen-minute audit. Subscribe to Cashflow Desk for weekly plain-English finance playbooks.',
    startSeconds: 156.343,
    durationSeconds: 14.028,
    visual: 'outro',
  },
];
