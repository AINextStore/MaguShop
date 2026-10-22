export type ProgramStep = {
  text: string;
  /** Set only when the step states a single duration. */
  seconds?: number;
};

export type Program = {
  slug: string;
  title: string;
  durationMinutes: number;
  summary: string;
  steps: ProgramStep[];
  note?: string;
  relatedCategorySlug?: string;
  relatedLabel?: string;
};

export type BreathPattern = {
  inhaleSeconds: number;
  exhaleSeconds: number;
  cycles: number;
};

export type ProgramProductRef = {
  slug: string;
  name: string;
  categories: Array<{ slug: string }>;
};

export type ProgramCategoryRef = {
  slug: string;
  count: number;
  name: string;
};
