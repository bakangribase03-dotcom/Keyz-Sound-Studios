export interface Service {
  id: string;
  title: string;
  iconName: 'Mic' | 'Activity' | 'Music3' | 'Radio' | 'Disc' | 'Sparkles';
  tagline: string;
  priceFrom: string;
  shortDesc: string;
  detailedDesc: string;
  packages: string[];
}

export interface USP {
  id: string;
  title: string;
  description: string;
  iconName: 'Cpu' | 'Award' | 'RotateCcw';
  detailList: string[];
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  subtitle: string;
  features: string[];
  isPopular: boolean;
  ctaText: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const SERVICES: Service[] = [
  {
    id: 'recording',
    title: 'Vocal & Instrumental Recording',
    iconName: 'Mic',
    tagline: 'Record your masterpiece with custom digital signal chains.',
    priceFrom: '600 BWP / session',
    shortDesc: 'Capture vocal and instrumental sources cleanly using our Behringer 1800s microphone and Behringer UMC 404 HD preamps.',
    detailedDesc: 'Our recording sessions are priced at 600 Botswana Pula per session if you bring your own backing track/beat. If we create a custom instrumental beat for you right in the studio and track your vocals, the package rate is 1000 Botswana Pula.',
    packages: [
      '600 BWP recording sessions (bring your own beat)',
      '1000 BWP recording sessions (we create the beat + vocal recording)',
      'Pristine tracking with the Behringer 1800s microphone',
      'Behringer UMC 404 HD interface with MIDAS preamps'
    ]
  },
  {
    id: 'mixing-mastering',
    title: 'Professional Mixing & Mastering',
    iconName: 'Activity',
    tagline: 'Commercial loudness, crisp separation, and flawless digital balance.',
    priceFrom: '2500 BWP / song',
    shortDesc: 'Step up to radio-polished levels. Full frequency balance, vocal alignment, and loudness mastering using high-tier plugins.',
    detailedDesc: 'Mixing and mastering is 2500 Botswana Pula per song. We leverage the pure surgical precision and recall accuracy of digital plugins from Waves and Plugin Alliance, tuned on M-AUDIO Studio Monitors.',
    packages: [
      'Multi-track mixing & high-headroom loudness mastering',
      'Digital-only precision utilizing premium Waves & Plugin Alliance suites',
      'Vocal pitch-correction, de-essing, dynamic leveling, and spacing',
      'Commercial masters optimized for streaming files (Spotify, Apple, YouTube)'
    ]
  },
  {
    id: 'beat-production',
    title: 'Beat Production & Sound Design',
    iconName: 'Music3',
    tagline: 'Custom instrumentals tailored strictly to your aesthetic.',
    priceFrom: '600 BWP',
    shortDesc: 'Exclusive, customized instrumentals built from scratch. Highly qualified sound design arrangements for Gospel, R&B, and Pop.',
    detailedDesc: 'Collaborate with Bakang Creflo Ribase for premium beat production and sound design priced at 600 Botswana Pula. Get high-energy drum arrangements, deep sub-basses, melodic chords, or church-friendly Gospel layouts tailored to your exact voice.',
    packages: [
      '600 BWP flat rate for custom instrumentals and sound design',
      'Isolated track stems delivered in high-res WAV format',
      'Arranged around your melodic prompts, vocal hums, or references',
      'Full exclusive commercial distribution safety agreements'
    ]
  },
  {
    id: 'voiceover-recording',
    title: 'Voiceover Recording & Editing',
    iconName: 'Radio',
    tagline: 'Outstanding monologue, dialogue, and advertising vocal capture.',
    priceFrom: '300 BWP',
    shortDesc: 'Clean vocal monologue tracking for ads, video narration, books, and TV. Meticulous dynamic breath cleanup included.',
    detailedDesc: 'Spoken word packages are 300 Botswana Pula. We capture crisp vocal takes using our quiet digital equipment and strip out pops, mouth clicks, or unwanted resonance so your narration sounds incredibly clean and clear.',
    packages: [
      '300 BWP spoken word voiceover tracking sessions',
      'Behringer 1800s microphone with custom dynamic pop filters',
      'Digital sibilance control, noise floor gating, and breath pacing',
      'Final high-definition files aligned to ACX, television, or online standards'
    ]
  }
];

export const USPS: USP[] = [
  {
    id: 'industry-gear',
    title: 'Modern Digital Interface',
    description: 'We run pure digital workflows with precision hardware interfaces and high-performance monitoring.',
    iconName: 'Cpu',
    detailList: [
      'Behringer 1800s high-performance microphone',
      'Behringer UMC 404 HD interface with premium MIDAS preamps',
      'M-AUDIO Studio monitors for absolute acoustic reference',
      'Surgical DSP processing with Waves & Plugin Alliance suites'
    ]
  },
  {
    id: 'experienced-engineer',
    title: '5+ Years Experienced Chief Engineer',
    description: 'Under the sole expertise of chief engineer Bakang Creflo Ribase, working exclusively in Botswana.',
    iconName: 'Award',
    detailList: [
      'Headed by chief engineer Bakang Creflo Ribase',
      'Over 5 years of professional audio production experience exclusively in Botswana',
      'Versatile style master spanning Gospel, R&B, and Pop genres',
      'Warm coaching to pull out your absolute highest vocal potential'
    ]
  },
  {
    id: 'unlimited-revisions',
    title: 'Meticulous Revisions',
    description: 'We edit and refine until your mix sounds precisely like your reference tracks.',
    iconName: 'RotateCcw',
    detailList: [
      'Applies to Pro session & Platinum production agreements',
      'Interactive timing-linked customer notes for rapid adjustments',
      'Direct playback checks using professional digital monitors',
      'Clear, friendly, professional assistance for every artist'
    ]
  }
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter Package',
    price: '1000 BWP',
    subtitle: 'Great for vocal recording on your own beat.',
    features: [
      'Vocal & instrumental tracking session',
      'Bringing your own backing track/beat',
      'Behringer 1800s or Behringer UMC 404 HD setup',
      'Surgical digital vocal level matching & compression',
      'Completed stereo WAV mix file delivered'
    ],
    isPopular: false,
    ctaText: 'Book Starter Package'
  },
  {
    id: 'pro',
    name: 'Pro Studio Session',
    price: '2800 BWP',
    subtitle: 'Ideal standard for a professional level breakout single.',
    features: [
      'Vocal recording with custom beat creation included',
      'Custom beat produced inside the studio tailored to you',
      'Tracked with Behringer gear and MIDAS preamplification',
      'Expert digital level balancing & spacing',
      'Lossless master WAV files plus back-up track stems'
    ],
    isPopular: true,
    ctaText: 'Book Pro Session'
  },
  {
    id: 'platinum',
    name: 'Platinum Production',
    price: '4000 BWP',
    subtitle: 'Complete artist bundle for our top gospel, R&B, and pop talent.',
    features: [
      'Full custom premium beat production & sound design (600 Pula value)',
      'Highly detailed multi-track vocal and instrument recording sessions',
      'Full professional digital mixing & mastering (2500 Pula value)',
      'Waves & Plugin Alliance digital plugin effects suite application',
      'Unlimited digital feedback revisions until you are proud to release',
      'Full master package: WAV stems, a capella tracking, and backing cuts'
    ],
    isPopular: false,
    ctaText: 'Go Platinum'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'g-1',
    question: 'Where is your studio located and how can I book?',
    answer: 'We are based in Mogoditshane Block 5, plot 5442, in the Kweneng district of Botswana. You can book using our online availability check, via email at bakangribase03@gmail.com, or call/WhatsApp us directly at +267 76 632 071.'
  },
  {
    id: 'g-2',
    question: 'What genres does chief engineer Bakang Creflo Ribase specialize in?',
    answer: 'Bakang specializes in highly versatile modern styles, spanning Gospel, R&B, and Pop. He has spent the last 5 years working in Botswana, perfecting clean vocal production, beat building, and custom digital sound design.'
  },
  {
    id: 'g-4',
    question: 'How much are your individual service rates?',
    answer: 'Vocal recording is 600 Botswana Pula per session when bringing your own beat, and 1000 Botswana Pula when we create a beat in the studio paired with vocal recording. Mixing and mastering is 2500 Botswana Pula per song, custom beat production is 600 Botswana Pula, and voiceover recording is 300 Botswana Pula.'
  }
];
