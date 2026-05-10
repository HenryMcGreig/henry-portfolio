export type Category = 'short-film' | 'feature-film' | 'youtube' | 'showreel';

export interface Project {
  id: string;
  title: string;
  category: Category;
  role: string;
  runtime: string;
  productionCompany: string;
  year: string;
  software: string[];
  description: string;
  thumbnail: string;
  thumbnailPosition?: string; // CSS object-position for portrait posters
  videoUrl?: string;
  featured?: boolean;
  imdb?: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'showreel-2024',
    title: 'Editing Showreel 2024',
    category: 'showreel',
    role: 'Editor',
    runtime: '2:30',
    productionCompany: 'Henry McGreig',
    year: '2024',
    software: ['Avid Media Composer', 'Adobe Premiere Pro', 'DaVinci Resolve'],
    description:
      'A curated showreel spanning short films, festival content, and broadcast post-production.',
    thumbnail:
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80',
    videoUrl: 'https://www.youtube.com/watch?v=YOUR_VIDEO_ID', // ← replace with your YouTube URL
    featured: true,
  },
  {
    id: 'class-s',
    title: 'Class S',
    category: 'short-film',
    role: 'Editor',
    runtime: '48:05',
    productionCompany: 'Pyraglyphix Pictures',
    year: '2023',
    software: ['Avid Media Composer', 'Adobe After Effects'],
    description:
      'A mid-length dramatic short demanding nuanced performance-driven editing. Managing a complex multi-character arc within a single unified location.',
    thumbnail: '/images/class-s.jpg',
    thumbnailPosition: 'center center',
    featured: true,
    imdb: 'https://www.imdb.com/title/tt15747780/?ref_=nm_knf_t_1',
  },
  {
    id: 'karmarkus',
    title: 'KARMArcus',
    category: 'short-film',
    role: 'Editor',
    runtime: '16:18',
    productionCompany: 'Open Box Productions',
    year: '2022',
    software: ['Avid Media Composer', 'Adobe Premiere Pro'],
    description:
      'A genre-blending short film exploring consequence and moral reciprocity. Cut to maintain sustained tension throughout the second act.',
    thumbnail: '/images/karmarcus.jpg',
    thumbnailPosition: 'center center',
    featured: true,
    imdb: 'https://www.imdb.com/title/tt15455566/?ref_=nm_knf_t_2',
  },
  {
    id: 'idiomatic',
    title: 'Idiomatic',
    category: 'short-film',
    role: 'Post-Credit Editor',
    runtime: '15:00',
    productionCompany: 'Stigma Films',
    year: '2023',
    software: ['Adobe Premiere Pro', 'DaVinci Resolve'],
    description:
      'Brought in at post-credit stage to finesse the final cut. Collaborated closely with the director on pacing and emotional throughline.',
    thumbnail: '/images/idiomatic.jpg',
    thumbnailPosition: 'center center',
    imdb: 'https://www.imdb.com/title/tt28641482/?ref_=nm_flmg_job_2_accord_1_cdt_t_1',
  },
  {
    id: 'world-fiction',
    title: 'World Fiction',
    category: 'short-film',
    role: 'Editor',
    runtime: '13:31',
    productionCompany: 'Pyraglyphix Pictures',
    year: '2022',
    software: ['Avid Media Composer'],
    description:
      'An intimate drama requiring careful rhythm and restraint. Shaped the story\'s quiet emotional power through considered editorial choices.',
    thumbnail: '/images/world-fiction.jpg',
    thumbnailPosition: 'center top',
    imdb: 'https://www.imdb.com/title/tt20118480/?ref_=nm_knf_t_3',
  },
  {
    id: 'soaperstar',
    title: 'Soaperstar',
    category: 'short-film',
    role: 'Editor',
    runtime: '15:00',
    productionCompany: 'Open Box Productions',
    year: '2023',
    software: ['Adobe Premiere Pro', 'Adobe After Effects'],
    description:
      'A comedic short film calling for tight comic timing and punchy transitions. Embraced a faster-paced editorial style to serve the genre.',
    thumbnail: '/images/soaperstar.jpg',
    thumbnailPosition: 'center 10%',
    imdb: 'https://www.imdb.com/title/tt12801734/?ref_=nm_knf_t_4',
  },
  {
    id: 'sheffield-docfest',
    title: 'Sheffield DocFest — Opening Reel',
    category: 'feature-film',
    role: 'Editor',
    runtime: '3:00',
    productionCompany: 'Sheffield DocFest',
    year: '2023',
    software: ['Avid Media Composer', 'Adobe After Effects'],
    description:
      'Edited the festival introduction screened before every showing at Sheffield DocFest — viewed by thousands of documentary industry professionals throughout the event.',
    thumbnail:
      'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&q=80',
    featured: true,
    videoUrl: 'https://www.youtube.com/watch?v=w7BfrPVmTkQ',
  },
];

export const CATEGORY_LABELS: Record<Category | 'all', string> = {
  all:            'All Work',
  showreel:       'Showreel',
  'short-film':   'Short Films',
  'feature-film': 'Feature / Festival',
  youtube:        'YouTube (10m+)',
};

export const SOFTWARE_COLORS: Record<string, string> = {
  'Avid Media Composer': 'border-blue-500/40 text-blue-300',
  'Adobe Premiere Pro':  'border-violet-500/40 text-violet-300',
  'Adobe After Effects': 'border-teal-500/40 text-teal-300',
  'DaVinci Resolve':     'border-amber-500/40 text-amber-300',
  'Media Encoder':       'border-pink-500/40 text-pink-300',
};
