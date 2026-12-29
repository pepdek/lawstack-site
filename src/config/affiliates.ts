/**
 * Affiliate and vendor links.
 *
 * Until a program is approved, `approved` stays false and the site uses the
 * official vendor URL (not an affiliate link). After approval, paste the
 * affiliate URL and set approved: true.
 */
export type AffiliateProgram = {
  id: string;
  name: string;
  officialUrl: string;
  affiliateUrl: string;
  approved: boolean;
  notes: string;
};

export const affiliates = {
  clio: {
    id: 'clio',
    name: 'Clio',
    officialUrl: 'https://www.clio.com/',
    affiliateUrl: '',
    approved: false,
    notes:
      'Clio Channel Partner Program exists. Commission is not stated on the public page. Apply before using an affiliate URL. https://www.clio.com/partnerships/channel-partners/become-a-partner/',
  },
  practicepanther: {
    id: 'practicepanther',
    name: 'PracticePanther',
    officialUrl: 'https://www.practicepanther.com/',
    affiliateUrl: '',
    approved: false,
    notes:
      'Referral portal: 10% on annual plans, 5% on monthly. Page says no application required. https://www.practicepanther.com/simple-referral-program-portal',
  },
  mycase: {
    id: 'mycase',
    name: 'MyCase',
    officialUrl: 'https://www.mycase.com/',
    affiliateUrl: '',
    approved: false,
    notes: 'Affiliate program not verified on an official page as of 2026-12-29. Confirm before listing a commission.',
  },
  smokeball: {
    id: 'smokeball',
    name: 'Smokeball',
    officialUrl: 'https://www.smokeball.com/',
    affiliateUrl: '',
    approved: false,
    notes: 'Affiliate program not verified on an official page as of 2026-12-29.',
  },
  lawmatics: {
    id: 'lawmatics',
    name: 'Lawmatics',
    officialUrl: 'https://www.lawmatics.com/',
    affiliateUrl: '',
    approved: false,
    notes:
      'Affiliates get 10% of annual contract value at the 90-day mark. https://www.lawmatics.com/partners/affiliate',
  },
  lawpay: {
    id: 'lawpay',
    name: 'LawPay',
    officialUrl: 'https://www.lawpay.com/',
    affiliateUrl: '',
    approved: false,
    notes:
      'Referral program: up to a $200 Visa gift card per referral that becomes a customer, tracked through Impact. https://www.lawpay.com/refer-a-colleague/',
  },
  smithai: {
    id: 'smithai',
    name: 'Smith.ai',
    officialUrl: 'https://smith.ai/',
    affiliateUrl: '',
    approved: false,
    notes:
      'Referral affiliate reward described as a recurring monthly discount on the affiliate\'s own Smith.ai bill, not cash. Weak fit for a faceless publisher. https://smith.ai/partners/referral-affiliate-program',
  },
  nextinsurance: {
    id: 'nextinsurance',
    name: 'ERGO NEXT Insurance',
    officialUrl: 'https://www.nextinsurance.com/',
    affiliateUrl: '',
    approved: false,
    notes:
      'Affiliate program for small business insurance. Page says no insurance license necessary. Commission not stated. https://www.nextinsurance.com/become-a-next-insurance-affiliate/',
  },
  rocketlawyer: {
    id: 'rocketlawyer',
    name: 'Rocket Lawyer',
    officialUrl: 'https://www.rocketlawyer.com/',
    affiliateUrl: '',
    approved: false,
    notes: 'Affiliate program not verified on an official page as of 2026-12-29.',
  },
  northwestregisteredagent: {
    id: 'northwestregisteredagent',
    name: 'Northwest Registered Agent',
    officialUrl: 'https://www.northwestregisteredagent.com/',
    affiliateUrl: '',
    approved: false,
    notes: 'Affiliate program not verified on an official page as of 2026-12-29.',
  },
} as const satisfies Record<string, AffiliateProgram>;

export type AffiliateId = keyof typeof affiliates;

export function vendorHref(id: AffiliateId): { href: string; rel: string; isAffiliate: boolean } {
  const program = affiliates[id];
  if (program.approved && program.affiliateUrl) {
    return {
      href: program.affiliateUrl,
      rel: 'sponsored noopener noreferrer',
      isAffiliate: true,
    };
  }
  return {
    href: program.officialUrl,
    rel: 'noopener noreferrer',
    isAffiliate: false,
  };
}

export function anyAffiliateLive(): boolean {
  return Object.values(affiliates).some((program) => program.approved && Boolean(program.affiliateUrl));
}
