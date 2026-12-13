export type Lang = "es" | "en";
export const LANGS: Lang[] = ["es", "en"];
export type L = { es: string; en: string };
export type LList = { es: string[]; en: string[] };

export type Seo = { title: L; description: L; image?: string };

export type Category = {
  id: string;
  slug: string;
  icon: string;
  image: string;
  video?: string;
  title: L;
  summary: L;
  intro: L;
  active: boolean;
  featured: boolean;
  seo?: Seo;
};

export type Service = {
  id: string;
  categoryId: string;
  slug: string;
  title: L;
  summary: L;
  description: L;
  image: string;
  video?: string;
  gallery: string[];
  features: LList;
  customization: LList;
  requirements: L;
  eventTypes: LList;
  related: string[]; // service ids
  price?: string; // solo visible si settings.showPrices
  active: boolean;
  featured: boolean;
  seo?: Seo;
};

export type Project = {
  id: string;
  slug: string;
  type: string; // id de projectFilters
  title: L;
  description: L;
  image: string;
  video?: string;
  gallery: string[];
  services: string[]; // service ids
  active: boolean;
};

export type HeroSlide = { id: string; image: string; video?: string; label: L };

export type SiteSettings = {
  brand: { name: string; logo: string };
  contact: { whatsapp: string; email: string; phone: string; phone2: string; address: L; hours: L };
  social: { instagram: string; facebook: string; tiktok: string; youtube: string; linkedin: string };
  theme: { accent: string; accent2: string; cyan: string; bg: string; fontDisplay: FontId; fontBody: FontId };
  showPrices: boolean;
};
export type FontId = "space-grotesk" | "inter" | "sora";

export type SiteDoc = {
  version: 1;
  settings: SiteSettings;
  ui: Record<string, L>;
  hero: {
    eyebrow: L;
    titleLead: L;
    titleAccent: L;
    text: L;
    ctaPrimary: L;
    ctaSecondary: L;
    slides: HeroSlide[];
  };
  pillars: { id: string; icon: string; title: L; text: L }[];
  custom: { title: L; text: L; items: LList; button: L; whatsappButton: L };
  brand: { eyebrow: string; title1: L; title2: L; subtitle: L; video: string; poster: string };
  about: { eyebrow: L; title: L; paragraphs: L[]; stats: { id: string; value: string; label: L }[]; image: string };
  categories: Category[];
  services: Service[];
  projects: Project[];
  projectFilters: { id: string; label: L }[];
  pages: Record<"home" | "projects" | "quote", Seo>;
};

export type QuoteInput = {
  name: string;
  company?: string;
  email: string;
  phone: string;
  eventDate?: string;
  city?: string;
  guests?: string;
  eventType?: string;
  services: string[]; // service ids
  message?: string;
  lang: Lang;
};
