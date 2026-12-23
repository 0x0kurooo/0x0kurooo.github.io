import livo from '../assets/logos/livo.png?url';
import sky_mavis from '../assets/logos/sky-mavis.svg?url';
import parcel_perform from '../assets/logos/parcel-perform.png?url';
import liquid from '../assets/logos/liquid.png?url';
import ninja_van from '../assets/logos/ninja-van.png?url';
import zalopay from '../assets/logos/zalopay.png?url';

export type Icon = 'people' | 'pulse' | 'place' | 'parcel' | 'up' | 'link' | 'check' | 'down';

export interface Change {
  title: string;
  /** Short value, then a sentence that explains it. */
  before: [value: string, note: string];
  after: [value: string, note: string];
  /** Optional bar: number of parts, and how many are filled before and after. */
  bar?: [total: number, before: number, after: number];
}

export interface Job {
  id: string;
  company: string;
  /** Drawn for white paper; height in pixels so all six look the same size. */
  logo: [src: string, height: number];
  /** Continues the sentence that starts with the company name. */
  did: string;
  role: string;
  years: string;
  story: [string, string];
  steps: [string, string];
  facts: { icon: Icon; title: string; note: string }[];
  /** The result, shown only in the second step. */
  win: { icon: Icon; title: string; note: string };
  changes: Change[];
  sources?: [name: string, href: string][];
}

/** Newest first. */
export const jobs: Job[] = [
  {
    id: 'livo',
    company: 'Livo',
    logo: [livo, 36],
    did: 'fills hospital shifts. I replaced hand-typed prices with rules each hospital sets for itself.',
    role: 'Software Engineer',
    years: '2025 to now',
    story: [
      'No two hospitals pay the same way. Prices change with the role, the hours and how the work is billed, so staff typed one in for every shift.',
      'We turned price into rules that each hospital sets for itself, and tested them against the old way before the full release.',
    ],
    steps: ['Before', 'After'],
    facts: [
      { icon: 'place', title: '200+ health centres', note: 'Use Livo to fill shifts' },
      { icon: 'people', title: '52K+ shifts covered', note: 'Since Livo began' },
    ],
    win: { icon: 'check', title: 'The price is already there', note: 'When staff post a shift' },
    changes: [
      { title: 'Setting a price', before: ['By hand', 'Staff type one in for every shift'], after: ['By rules', 'Each hospital’s own rules fill it in'] },
      { title: 'Role, hours and billing', before: ['Worked out', 'Staff keep the differences in mind'], after: ['Built in', 'Each one is a choice in the rules'] },
    ],
    sources: [['getlivo.com', 'https://getlivo.com/en']],
  },
  {
    id: 'sky-mavis',
    company: 'Sky Mavis',
    logo: [sky_mavis, 25],
    did: 'runs the Ronin blockchain. I redesigned how its data is stored, which halved the database load.',
    role: 'Software Engineer',
    years: '2023 to 2025',
    story: [
      'In 2024 Ronin, the blockchain behind Axie Infinity, grew from 1 million to 4.7 million monthly users at its peak.',
      'We changed how its data was stored and how it arrived, so the same work took less effort and cost less.',
    ],
    steps: ['Before', 'After'],
    facts: [
      { icon: 'people', title: '4.7M monthly users', note: 'Ronin, at its 2024 peak' },
      { icon: 'pulse', title: '99.99% uptime', note: 'At up to 20K requests a second' },
    ],
    win: { icon: 'down', title: '$10K saved every month', note: 'Database bill' },
    changes: [
      { title: 'Database load', before: ['Full', 'Related records are spread everywhere'], after: ['Half', 'Related records sit side by side'], bar: [2, 2, 1] },
      { title: 'Parts of a block to wait for', before: ['4', 'They arrive at different times'], after: ['1', 'Each block arrives whole'], bar: [4, 4, 1] },
      { title: 'Time to load a block', before: ['600 ms', 'Checking the parts takes time'], after: ['400 ms', 'New blocks show up sooner'], bar: [3, 3, 2] },
    ],
    sources: [['Ronin’s 2024 review', 'https://blog.roninchain.com/p/ronins-roaring-2024']],
  },
  {
    id: 'parcel-perform',
    company: 'Parcel Perform',
    logo: [parcel_perform, 23],
    did: 'tracks online orders. I turned over a million updates a day into live tracking.',
    role: 'Software Engineer',
    years: '2022 to 2023',
    story: [
      'Shoppers want to know where their parcel is right now, and in sales season they all ask at once.',
      'We separated accepting a request from finishing it. A rush waits in line, and the work behind it keeps a steady pace.',
    ],
    steps: ['Before', 'After'],
    facts: [
      { icon: 'pulse', title: '100M+ updates a day', note: 'Across the whole platform, 2023' },
      { icon: 'link', title: '1,045 delivery companies', note: 'Connected in one place' },
    ],
    win: { icon: 'check', title: '1M+ updates a day, live', note: 'Through the engine I built' },
    changes: [
      { title: 'A sales season rush', before: ['Hits at once', 'Every request is handled on the spot'], after: ['Waits in line', 'Requests are accepted, then worked through'] },
    ],
    sources: [['Parcel Perform', 'https://www.parcelperform.com/insights/overhaul-and-parcel-perform-supply-chain-visibility']],
  },
  {
    id: 'liquid',
    company: 'Liquid',
    logo: [liquid, 29],
    did: 'was a crypto exchange. I designed a wallet with no key for customers to lose.',
    role: 'Software Engineer',
    years: '2021 to 2022',
    story: [
      'Most crypto wallets are protected by one secret. If the owner loses it, the money is gone and nobody can help.',
      'We took that secret out of the customer’s hands and gave them a way back in.',
    ],
    steps: ['A usual wallet', 'Our wallet'],
    facts: [{ icon: 'link', title: '6 blockchains', note: 'For deposits and withdrawals' }],
    win: { icon: 'check', title: 'No key to lose', note: 'Customers never see one' },
    changes: [
      { title: 'What protects the money', before: ['One secret', 'The owner has to keep it safe'], after: ['Several proofs', 'Together they show who the owner is'] },
      { title: 'If access is lost', before: ['Gone', 'Nobody can open the wallet again'], after: ['Recovered', 'The owner proves who they are'] },
    ],
  },
  {
    id: 'ninja-van',
    company: 'Ninja Van',
    logo: [ninja_van, 32],
    did: 'delivers parcels. I let customers follow theirs across six countries.',
    role: 'Software Engineer',
    years: '2020 to 2021',
    story: [
      'A parcel that crosses a border passes through several hands, and each one is a place where it can seem to disappear.',
      'We joined the steps into one trail, and sent the news out as it happened.',
    ],
    steps: ['Without tracking', 'With tracking'],
    facts: [
      { icon: 'parcel', title: '2M parcels a day', note: 'Across six countries' },
      { icon: 'up', title: '1,100% growth', note: 'In cross-border parcels, 2019 to 2020' },
    ],
    win: { icon: 'check', title: 'One trail, six countries', note: 'From sender to front door' },
    changes: [
      { title: 'Crossing a border', before: ['Out of sight', 'Each handover hides the parcel'], after: ['In sight', 'Every step joins the same trail'] },
      { title: 'Finding out', before: ['You ask', 'Customers have to go looking'], after: ['You’re told', 'News goes out as it happens'] },
    ],
    sources: [['Ninja Van', 'https://www.ninjavan.co/files/ecommerce-beyond-borders.pdf']],
  },
  {
    id: 'zalopay',
    company: 'ZaloPay',
    logo: [zalopay, 25],
    did: 'moves money. I built transfers and bill splitting inside Zalo Chat.',
    role: 'Associate Software Engineer',
    years: '2019 to 2020',
    story: [
      'Sending money to a friend should feel like sending a message. But a payment can be slow or fail, and news about it can arrive late.',
      'Every transfer starts as pending and changes only when the payment system reports back. Old news is ignored.',
    ],
    steps: ['Without it', 'With it'],
    facts: [
      { icon: 'up', title: '35M payments in 2020', note: 'Up from 16.5M the year before' },
      { icon: 'people', title: '10.3M lucky money transactions', note: 'In Zalo groups, Lunar New Year 2020' },
    ],
    win: { icon: 'check', title: 'Split Bill', note: 'Share a cost with the whole group' },
    changes: [
      { title: 'Paying a friend', before: ['Leave the chat', 'Open another app to send money'], after: ['Stay in the chat', 'Send it like a message'] },
      { title: 'Old news arriving late', before: ['Confusing', 'A finished payment looks unfinished'], after: ['Ignored', 'A finished payment stays finished'] },
    ],
    sources: [
      ['VNG’s SEC filing', 'https://www.sec.gov/Archives/edgar/data/1930799/000095012322011930/filename1.htm'],
      ['campaign case study', 'https://www.mmaglobal.com/case-study-hub/case_studies/view/64130'],
    ],
  },
];

/** The story shown first. */
export const first = 'sky-mavis';
