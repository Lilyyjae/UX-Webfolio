/**
 * About page content — kept separate from the layout so entries can be
 * added or reordered without touching the component.
 */

export type JourneyFocus = 'Education' | 'Experience' | 'Award';

export type JourneyEntry = {
  title: string;
  detail: string;
  focus: JourneyFocus;
  /**
   * One or two short sentences shown when the entry is expanded on the
   * homepage timeline. Entries marked "TODO" restate the title only —
   * replace them with your own description of the work.
   */
  description: string;
};

export type JourneyYear = {
  year: number;
  entries: JourneyEntry[];
  /** Highlights the year, dot and focus label in the accent color. */
  current?: boolean;
};

export const about = {
  heading: ['From graphic foundations', 'to digital experiences.'],
  subheading: 'UX/UI Designer and Visual Strategist',
  disciplines: ['UX', 'GUI', 'Product Design'],
} as const;

/** Dashboard heading (next to the pixel robot). */
export const dashboardIntro = {
  heading: ['Love tech-crafting.', 'Driven by people.'],
} as const;

export const journey: JourneyYear[] = [
  {
    year: 2021,
    entries: [{ title: 'Central Saint Martins, UAL', detail: 'Foundation Diploma (Graphic Design)', focus: 'Education',
        // TODO: replace with your own description.
        description: 'Foundation Diploma in Graphic Design at Central Saint Martins, University of the Arts London.' }],
  },
  {
    year: 2022,
    entries: [{ title: 'Central Saint Martins, UAL', detail: 'BA(Hons) Graphic Communication Design', focus: 'Education',
        // TODO: replace with your own description.
        description: 'BA (Hons) in Graphic Communication Design at Central Saint Martins, University of the Arts London.' }],
  },
  {
    year: 2024,
    entries: [{ title: 'RightBrain', detail: 'GUI Intern', focus: 'Experience',
        // TODO: replace with your own description.
        description: 'GUI design internship at RightBrain.' }],
  },
  {
    year: 2025,
    entries: [
      { title: 'LFG X BASIS Hackathon', detail: 'Lead Designer, 2nd Winning — Puck AI', focus: 'Award',
        description: 'Led the design of Puck AI at the LFG X BASIS Hackathon, where the project won second place.' },
      { title: 'Voltview', detail: 'Graphic, UI Designer', focus: 'Experience',
        // TODO: replace with your own description.
        description: 'Graphic and UI design for Voltview.' },
    ],
  },
  {
    year: 2026,
    current: true,
    entries: [{ title: 'Proteams', detail: 'UX/UI Designer', focus: 'Experience',
        description: 'Redesigned the client dashboard of a B2B talent platform around core hiring tasks, and designed an SOW extension workflow with a live document preview.' }],
  },
];
