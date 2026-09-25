export type LandingTheme = {
  bg: string;
  surface: string;
  elevated: string;
  ink: string;
  muted: string;
  accent: string;
  accentSoft: string;
  line: string;
  buttonInk: string;
};

export type LandingImages = {
  hero: string;
  detail: string;
  wrist: string;
  lifestyle: string;
  texture: string;
};

export type LandingCard = {
  title: string;
  text: string;
};

/** Serializable landing presentation. Safe to pass into client components. */
export type BraceletLandingView = {
  key: "energy" | "copper" | "hematite" | "amethyst" | "labradorite";
  path: string;
  purpose: string;
  layout: "cinematic" | "editorial";
  align: "left" | "center";
  theme: LandingTheme;
  heroKicker: string;
  heroTitle: [string, string];
  heroLead: string;
  heroPoints: string[];
  pillars: LandingCard[];
  everydayTitle: string;
  everydayLead: string;
  everyday: LandingCard[];
  images: LandingImages;
};
