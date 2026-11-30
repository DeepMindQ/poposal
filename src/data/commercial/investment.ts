/**
 * Chapter 07 — Investment & Performance Assurance (investment stack)
 * Source: Document A §10 (Tables 39–47). All figures AED as published.
 */
export const ONE_TIME_ITEMS: { item: string; aed: number }[] = [
  { item: "Company incorporation and trade licence", aed: 18000 },
  { item: "Insurance, Emirates ID, medicals and biometrics", aed: 3000 },
  { item: "Engagement commencement fee (5 December)", aed: 5000 },
  { item: "One-way Hyderabad–Dubai airfare", aed: 1000 },
  { item: "Colour multifunction printer / scanner", aed: 350 },
  { item: "Initial printer cartridges", aed: 150 },
  { item: "Initial A4 paper", aed: 50 },
  { item: "UAE business cards", aed: 100 },
  { item: "Folders, notebooks and stationery", aed: 100 },
  { item: "Power adapters / extension board", aed: 100 },
  { item: "Kitchen and household essentials", aed: 75 },
  { item: "Airport transfer", aed: 250 },
  { item: "SIM activation", aed: 125 },
  { item: "Five annual outreach domains", aed: 432 },
  { item: "Refundable housing security deposit", aed: 1500 },
];

export const ONE_TIME_TOTAL = 30232;
export const ONE_TIME_NOTES = [
  "The AED 1,500 housing deposit is recoverable cash, not consumed expenditure.",
  "The AED 2,800 of arrival purchases and deposit is funded from the January advance (AED 1,070 of its cushion) and the AED 1,730 deployment top-up. Annual domains are funded in December.",
  "Achala provides the corporate laptop, branded shirts, existing CRM and offshore delivery support. No standing rental car, handset, separate operating office or return airfare is budgeted.",
];

export const MONTHLY_OPERATING: { item: string; monthly: number; total: number }[] = [
  { item: "Accommodation with kitchen", monthly: 4200, total: 25200 },
  { item: "Electricity, water and Wi-Fi", monthly: 400, total: 2400 },
  { item: "Groceries (600 per week)", monthly: 2600, total: 15600 },
  { item: "Laundry, toiletries and essentials", monthly: 150, total: 900 },
  { item: "Local Careem / Hala / Uber", monthly: 1620, total: 9720 },
  { item: "Inter-emirate customer travel", monthly: 1000, total: 6000 },
  { item: "Customer meeting refreshments", monthly: 400, total: 2400 },
  { item: "Networking and events", monthly: 100, total: 600 },
  { item: "Unlimited mobile data provision", monthly: 400, total: 2400 },
  { item: "Printing and stationery replenishment", monthly: 60, total: 360 },
];

export const MONTHLY_OPERATING_TOTAL = { monthly: 10930, sixMonth: 65580 };
export const ADVANCE_FUNDING = { monthly: 12000, sixMonth: 72000, note: "January's AED 12,000 operating advance is payable on 30 December before departure. February–June retain AED 1,070 monthly for operational variance (AED 5,350 total)." };

export const SUBSCRIPTIONS: { item: string; monthly: number; total: number }[] = [
  { item: "ChatGPT Plus", monthly: 74, total: 518 },
  { item: "Z.ai", monthly: 66, total: 462 },
  { item: "Canva Pro", monthly: 28, total: 196 },
  { item: "lemlist", monthly: 253, total: 1771 },
  { item: "Contact enrichment / verification", monthly: 147, total: 1029 },
  { item: "Five outreach mailboxes", monthly: 130, total: 910 },
];

export const SUBSCRIPTION_NOTES = {
  subtotalMonthly: 698,
  subtotalTotal: 4886,
  window: "December through June; five annual domains add AED 432 in December only",
  variance: { monthly: 1070, total: 5350, window: "February–June operational variance" },
  cushion: 10236,
  reserves: [
    { item: "Corporate administration reserve", aed: 600 },
    { item: "Subscription taxes / FX reserve", aed: 400 },
    { item: "July close-out reserve", aed: 624 },
  ],
  reserveTotal: 1624,
  reserveNote: "The AED 1,624 reserve is not a dated payment obligation: draw only against approved actual requirements.",
  techTotal: 11860,
};

export const RECURRING_TOTAL = {
  recurringEstimate: 65580,
  techCushion: 10236,
  approvalOnlyReserve: 1624,
  total: 77440,
};

export interface DatedPayment {
  date: string;
  purpose: string;
  aed: number;
  note?: string;
}

export const PAYMENTS_DECEMBER: DatedPayment[] = [
  { date: "05 Dec 2026", purpose: "Engagement commencement fee", aed: 5000 },
  { date: "07 Dec 2026", purpose: "Company incorporation", aed: 18000 },
  { date: "07 Dec 2026", purpose: "December software subscriptions", aed: 698 },
  { date: "07 Dec 2026", purpose: "Five annual outreach domains", aed: 432 },
  { date: "21 Dec 2026", purpose: "One-way airfare", aed: 1000 },
  { date: "28 Dec 2026", purpose: "Immigration and insurance provision", aed: 3000 },
  { date: "30 Dec 2026", purpose: "January operating advance — before departure", aed: 12000 },
  { date: "30 Dec 2026", purpose: "Initial deployment top-up — before departure", aed: 1730 },
  { date: "31 Dec 2026", purpose: "December consulting retainer — no charge", aed: 0, note: "No December retainer" },
];
export const DECEMBER_TOTAL = 41860;

export const PAYMENTS_JANUARY: DatedPayment[] = [
  { date: "07 Jan 2027", purpose: "January tools", aed: 698 },
  { date: "31 Jan 2027", purpose: "January gross retainer — in arrears", aed: 12000 },
];
export const JANUARY_TOTAL = 12698;

export interface MonthlyPattern {
  month: string;
  advanceDate: string;
  toolsDate: string;
  retainerDate: string;
  total: number;
}

export const PAYMENTS_MONTHLY: MonthlyPattern[] = [
  { month: "February", advanceDate: "01 Feb", toolsDate: "05 Feb", retainerDate: "28 Feb", total: 24698 },
  { month: "March", advanceDate: "01 Mar", toolsDate: "05 Mar", retainerDate: "31 Mar", total: 24698 },
  { month: "April", advanceDate: "01 Apr", toolsDate: "07 Apr", retainerDate: "30 Apr", total: 24698 },
  { month: "May", advanceDate: "02 May", toolsDate: "07 May", retainerDate: "31 May", total: 24698 },
  { month: "June", advanceDate: "01 Jun", toolsDate: "07 Jun", retainerDate: "30 Jun", total: 24698 },
];
export const MONTHLY_PATTERN = { advance: 12000, tools: 698, retainerInArrears: 12000, total: 24698 };

export const PAYMENTS_CLOSE: DatedPayment[] = [
  { date: "02 Jul 2027", purpose: "Completion and expense reconciliation", aed: 0 },
  { date: "30 Jul 2027", purpose: "Any agreed performance refund (contingent recovery)", aed: 0, note: "TBD — refund only if triggered" },
];

export const FUNDING_TOTAL = {
  dec: 41860,
  jan: 12698,
  febJunEach: 24698,
  scheduled: 178048,
  approvalOnlyReserve: 1624,
  ceiling: 179672,
  note: "Scheduled gross funding by payment month (Table 47). The AED 179,672 ceiling excludes contingent sales commission and project delivery costs.",
};
