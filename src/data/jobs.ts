import livo from '../assets/marks/livo.png?url';
import sky_mavis from '../assets/marks/sky-mavis.svg?url';
import parcel_perform from '../assets/marks/parcel-perform.png?url';
import liquid from '../assets/marks/liquid.png?url';
import ninja_van from '../assets/marks/ninja-van.png?url';
import zalopay from '../assets/marks/zalopay.png?url';

export interface Job {
  id: string;
  company: string;
  /** One-colour mark, used as a mask so it follows the theme. */
  mark: string;
  site: string;
  role: string;
  /** Short form for the Work list, full form for the story. */
  years: string;
  dates: string;
  /** Title of the story in the Work list. */
  title: string;
  /** What the company does, and its scale. */
  about: string;
  /** Same facts as the CV: keep the two in step. */
  points: string[];
  stack: string;
}

/** Newest first. */
export const jobs: Job[] = [
  {
    id: 'livo',
    company: 'Livo',
    mark: livo,
    site: 'https://getlivo.com/en',
    role: 'Software Engineer',
    years: '2025 to now',
    dates: 'July 2025 to now',
    title: 'Healthcare shifts that price themselves',
    about: 'Healthcare staffing marketplace, with 114K shifts published in 2026.',
    points: [
      'Ended manual pricing for healthcare shifts by designing a pricing engine that adapts to each facility, clinical role and billing unit. Released with A/B testing, it now prices 99% of new shifts, 84K of them in 2026.',
      'Gave operations a way to review each legal document on its own. It has supported nearly 90K reviews since June, with 4,000+ forms confirmed without manual review.',
      'Gave 1,200+ staff at 200+ healthcare facilities access that matches their role, by rolling out permissions for each feature.',
      'Led 23 projects to release in 2026, typically with 3 or 4 people. I owned architecture, API contracts and delivery, then tracked usage after launch and reported it to the product team.',
    ],
    stack: 'Kotlin, Spring Boot, MySQL, GCP',
  },
  {
    id: 'sky-mavis',
    company: 'Sky Mavis',
    mark: sky_mavis,
    site: 'https://skymavis.com',
    role: 'Software Engineer',
    years: '2023 to 2025',
    dates: 'November 2023 to July 2025',
    title: 'Faster blockchain data at half the database load',
    about: 'Infrastructure for Ronin, a blockchain that grew from 220K to 2.2M peak daily active addresses in 2024.',
    points: [
      'Kept on-chain data available to Ronin apps 99.99% of the time with a rebuilt RPC layer, peaking at 20K requests a second.',
      'Made on-chain queries faster and halved Google Spanner CPU by redesigning the schema for all blockchain data. Keys ordered by block, transaction and log index replaced random hashes.',
      'Made new blocks available a third sooner, from 600 to 400 ms, by replacing four Kafka topics with one compressed message per block. That also removed a reconciliation job that deadlocked with consumers.',
    ],
    stack: 'Go, Spanner, Kafka, Kubernetes',
  },
  {
    id: 'parcel-perform',
    company: 'Parcel Perform',
    mark: parcel_perform,
    site: 'https://www.parcelperform.com',
    role: 'Software Engineer',
    years: '2022 to 2023',
    dates: 'December 2022 to November 2023',
    title: 'A million parcel events a day, in real time',
    about: 'Parcel tracking for e-commerce.',
    points: [
      'Gave online retailers real-time parcel tracking by building an Apache Flink engine that handles 1M+ events a day.',
      'Prepared the API for peak-season traffic spikes by moving the gateway to asynchronous processing with Kafka.',
    ],
    stack: 'Python, Apache Flink, Kafka, AWS',
  },
  {
    id: 'liquid',
    company: 'Liquid',
    mark: liquid,
    site: 'https://www.liquid.com',
    role: 'Software Engineer',
    years: '2021 to 2022',
    dates: 'July 2021 to August 2022',
    title: 'A crypto wallet with no key to lose',
    about: 'Cryptocurrency exchange.',
    points: [
      'Removed the risk of losing private keys or seed phrases by designing a keyless wallet with multi-factor recovery.',
      'Let customers deposit and withdraw crypto across 6 blockchains by building and maintaining the wallet service.',
    ],
    stack: 'Go, RabbitMQ, Redis, PostgreSQL',
  },
  {
    id: 'ninja-van',
    company: 'Ninja Van',
    mark: ninja_van,
    site: 'https://www.ninjavan.co',
    role: 'Software Engineer',
    years: '2020 to 2021',
    dates: 'October 2020 to June 2021',
    title: 'Following a parcel through six countries',
    about: 'Southeast Asian logistics.',
    points: ['Let customers follow cross-border parcels through six countries by building tracking, webhooks and notifications.'],
    stack: 'Go, Kafka, Redis, MySQL',
  },
  {
    id: 'zalopay',
    company: 'ZaloPay',
    mark: zalopay,
    site: 'https://zalopay.vn',
    role: 'Associate Software Engineer',
    years: '2019 to 2020',
    dates: 'April 2019 to July 2020',
    title: 'Sending money without leaving the chat',
    about: 'Mobile payments.',
    points: ['Let friends send money and split bills without leaving Zalo Chat by building transfers and group settlement.'],
    stack: 'Go, Kafka, gRPC, MySQL',
  },
];

export const skills: [name: string, list: string][] = [
  ['Languages', 'Go, Kotlin, Python'],
  ['Data', 'MySQL, PostgreSQL, Google Spanner, Redis'],
  ['Streaming', 'Kafka, Apache Flink, RabbitMQ'],
  ['Platform', 'Spring Boot, gRPC, Kubernetes, GCP, AWS'],
];
