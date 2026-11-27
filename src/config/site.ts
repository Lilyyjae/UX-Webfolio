/**
 * Site-wide identity and destinations.
 * About and Contact stay on the published Framer site for now.
 */
const FRAMER_BASE = 'https://ejaekim-ux.framer.website';

export const site = {
  name: 'Ejae Kim',
  role: 'Product & UX Designer',
  /** Hero supporting line. */
  summary: 'User Experience Designer | B2B SaaS products Branding and Digital Marketing, UX Research',
  framerBase: FRAMER_BASE,
  links: {
    home: '/',
    about: '/about/',
    /** Separate Projects page (the homepage is the Dashboard). */
    projects: '/projects/',
    contact: `${FRAMER_BASE}/contact`,
    linkedin: 'https://www.linkedin.com/in/ejae-kim-design',
    email: 'mailto:ejaekim.b@gmail.com',
    /**
     * Résumé PDF. Put the file in /public (e.g. public/ejae-kim-resume.pdf)
     * and set this to its path ('/ejae-kim-resume.pdf'). While it is null
     * the contact card shows "Résumé coming soon" instead of a broken link.
     */
    resume: null as string | null,
  },
  /**
   * Dashboard hike recap, from an AllTrails 3D flyover export
   * (Showreel/384778286.MP4, 3.8–14.4s). The sprite holds the frames in a
   * grid, cropped to follow the route head; stats are from the recap.
   */
  trailRecap: {
    sprite: '/media/trail-recap.webp',
    frames: 54,
    columns: 6,
    frameWidth: 640,
    frameHeight: 360,
    source: 'AllTrails',
    stats: [
      { value: '2.88', unit: 'mi', label: 'Distance', spoken: '2.88 miles' },
      { value: '38:42', unit: '', label: 'Time', spoken: '38 minutes 42 seconds' },
      { value: '266', unit: 'ft', label: 'Elev. gain', spoken: '266 feet elevation gain' },
    ],
  },
} as const;

/** Header navigation (case-study pages) — exactly three items, in this order. */
export const primaryNav = [
  { label: 'Dashboard', href: site.links.home },
  { label: 'Projects', href: site.links.projects },
  { label: 'Contact', href: site.links.contact },
] as const;

/** Homepage dashboard navigation (bottom-left on desktop). */
export const dashNav = [
  { id: 'dashboard', label: 'Dashboard', href: '/' },
  { id: 'projects', label: 'Projects', href: '/projects/' },
] as const;
