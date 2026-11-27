/**
 * Project data for the Projects page. Order = position in the bento grid:
 * 1 large (left), 2 and 3 stacked (middle), 4 and 5 stacked (right).
 * Thumbnails are the 1920×1080 covers supplied for this prototype.
 */

export type Project = {
  slug: string;
  title: string;
  /** Short context label (client / program), shown in the caption. */
  context?: string;
  /** Filter chips this project appears under (besides "All"). */
  categories: string[];
  /** Case-study page. Omitted for projects that aren't published yet. */
  href?: string;
  image?: {
    src: string;
    width: number;
    height: number;
  };
  /** Soft background behind the cover inside its card. */
  tone: string;
  /**
   * 'framed' (default): cover floats on the tinted card with a shadow.
   * 'bleed': cover spans the card width with no frame — for artwork whose
   * edges already match `tone` (e.g. black).
   * 'cover': artwork fills the whole card, cropped to fit.
   */
  fit?: 'framed' | 'bleed' | 'cover';
  comingSoon?: boolean;
};

export const projects: Project[] = [
  {
    slug: 'feelie',
    title: 'Feelie',
    context: 'Bootcamp Project',
    categories: ['App'],
    href: '/work/feelie/',
    image: { src: '/images/projects/feelie-cover.jpg', width: 1403, height: 950 },
    tone: '#1a1838',
    fit: 'cover',
  },
  {
    slug: 'proteams',
    title: 'Proteams',
    context: 'B2B HR Platform',
    categories: ['Dashboard', 'Web'],
    href: '/work/proteams/',
    image: { src: '/images/projects/proteams.webp', width: 1920, height: 1080 },
    tone: 'linear-gradient(160deg, #eaf0fd 0%, #d6e1fb 100%)',
  },
  {
    slug: 'delli-ai',
    title: 'DELLI AI',
    context: 'DELLI Ltd',
    categories: ['Web'],
    href: '/work/delli-ai/',
    image: { src: '/images/projects/delli-ai.webp', width: 1920, height: 1080 },
    tone: 'linear-gradient(160deg, #f7f6df 0%, #ebe9b9 100%)',
  },
  {
    slug: 'od-universe',
    title: 'OD Universe',
    categories: ['Web'],
    image: { src: '/images/projects/od-universe.webp', width: 2000, height: 1014 },
    tone: '#000',
    fit: 'bleed',
    comingSoon: true,
  },
  {
    slug: 'dear-x',
    title: 'Dear X',
    categories: ['Mobile GUI'],
    href: '/work/dear-x/',
    image: { src: '/images/projects/dear-x.webp', width: 1500, height: 1037 },
    tone: '#fbe9ee',
    fit: 'cover',
  },
];
