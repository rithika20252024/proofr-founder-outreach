export type Category = 'AI' | 'Health' | 'Data';
export type FounderId = 'sarvam' | 'qure' | 'atlan' | 'sarvam-vivek';

export interface Founder {
  id: FounderId;
  name: string;
  role: string;
  company: string;
  mark: string;
  category: Category;
  location: string;
  description: string;
  why: string;
  tags: string[];
  source: string;
  sourceLabel: string;
  focus: string;
  founded: string;
  score: number;
}

export const founders: Founder[] = [
  {
    id: 'sarvam', name: 'Dr. Pratyush Kumar', role: 'Co-founder', company: 'Sarvam AI', mark: 'S',
    category: 'AI', location: 'Bengaluru, India',
    description: 'Building full-stack generative AI for India, with models and tools designed around Indian languages and local needs.',
    why: 'Your machine learning and Python background connects to Sarvam’s work making AI useful across Indian languages.',
    tags: ['Applied AI', 'Python', 'India-first products'], source: 'https://www.sarvam.ai/about-us',
    sourceLabel: 'Company & founders', focus: 'Generative AI · Indian language models', founded: '2023', score: 94,
  },
  {
    id: 'qure', name: 'Prashant Warier', role: 'Co-founder & CEO', company: 'Qure.ai', mark: 'q',
    category: 'Health', location: 'Mumbai, India',
    description: 'Applying deep learning to medical imaging to help clinicians detect disease and support faster decisions.',
    why: 'Your interest in practical ML meets Qure.ai’s focus on turning machine learning into useful healthcare tools.',
    tags: ['Machine learning', 'Health tech', 'Impact'], source: 'https://www.qure.ai/about-us',
    sourceLabel: 'Company & team', focus: 'Medical imaging · Clinical AI', founded: '2016', score: 91,
  },
  {
    id: 'atlan', name: 'Varun Banka', role: 'Co-founder', company: 'Atlan', mark: 'A',
    category: 'Data', location: 'Bengaluru, India',
    description: 'Building a collaborative context layer that helps data teams make information more discoverable and usable.',
    why: 'Your data analysis and engineering interests align with Atlan’s work helping teams collaborate around data.',
    tags: ['Data products', 'Python', 'Developer tools'], source: 'https://atlan.com/activate/data-mesh/',
    sourceLabel: 'Co-founder profile', focus: 'Data collaboration · AI context', founded: '2018', score: 88,
  },
  {
    id: 'sarvam-vivek', name: 'Dr. Vivek Raghavan', role: 'Co-founder', company: 'Sarvam AI', mark: 'S',
    category: 'AI', location: 'Bengaluru, India',
    description: 'Co-founded Sarvam to help catalyze India’s AI ecosystem with cost-efficient, high-quality models and tools.',
    why: 'Your computer science foundation and curiosity about AI products connect to Sarvam’s mission to expand access to AI.',
    tags: ['AI infrastructure', 'Research', 'India-first products'], source: 'https://www.sarvam.ai/about-us',
    sourceLabel: 'Company & founders', focus: 'AI infrastructure · Public digital systems', founded: '2023', score: 86,
  },
];

export const founderById = new Map(founders.map((founder) => [founder.id, founder]));
