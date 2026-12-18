// Plan prices shown on the site. Keep in step with the API's plan table
// (app/services/entitlements.py in apsims_api): FREE_ENTRIES_PER_DAY,
// BUNDLES, DAY_PASS_PRICE_NGN and the Business plan.

export const FREE_CHAT_ENTRIES_PER_DAY = 5;
export const BUNDLE_FROM_NGN = 500;
export const DAY_PASS_NGN = 500;
export const BUSINESS_MONTH_NGN = 15000;
export const BUSINESS_YEAR_NGN = 150000;

export function naira(n) {
  return '₦' + n.toLocaleString('en-NG');
}

export const PLANS = [
  {
    name: 'Free',
    price: naira(0),
    period: 'for one shop',
    blurb: 'Everything one shop needs to keep its books.',
    points: [
      'Web app with no limit on sales, stock, credit and expenses',
      `${FREE_CHAT_ENTRIES_PER_DAY} free chat entries every day on WhatsApp or Telegram`,
      '“Who owes me” and one-tap payment reminders',
      'Daily and weekly reports',
      'Up to 2 staff',
    ],
    cta: 'Start free',
    highlight: true,
  },
  {
    name: 'Top up chat',
    price: `from ${naira(BUNDLE_FROM_NGN)}`,
    period: 'pay as you go',
    blurb: 'For busy days when you record more by chat.',
    points: [
      `Entry bundles from ${naira(BUNDLE_FROM_NGN)}, used only when you go past the free ${FREE_CHAT_ENTRIES_PER_DAY}`,
      `Day pass ${naira(DAY_PASS_NGN)} for a heavy day`,
      'No subscription and nothing renews',
      'Unused bundle entries carry over',
    ],
    cta: 'Start free',
  },
  {
    name: 'Business',
    price: naira(BUSINESS_MONTH_NGN),
    period: `a month, or ${naira(BUSINESS_YEAR_NGN)} a year`,
    blurb: 'For shops with several branches or a bigger team.',
    points: [
      'Up to 10 locations and 25 staff',
      '200 chat entries a month included',
      'Stock transfers between branches',
      'Purchase orders, batch and expiry tracking, barcodes',
      'Advanced reports and CSV export',
    ],
    cta: 'Talk to us',
  },
];
