export interface Link { label: string; href: string }
export interface IconCard { icon: string; title: string; text: string }
export interface SectionIntro { id: string; eyebrow: string; title: string; description?: string }

export interface TechItem { name: string; logo?: string; icon?: string }
export interface SkillCategory { name: string; items: TechItem[] }

export interface Project {
  slug: string;
  title: string;
  category: string;
  summary: string;
  image: string;
  imageAlt: string;
  tags: string[];
  liveUrl?: string;
  sourceUrl?: string;
  detail: { overview: string; role: string; highlights: string[]; stack: string[]; status?: string };
}

export interface ExperienceItem {
  role: string; company: string; period: string; type: string; points: string[];
}
export interface ProcessStep { step: string; icon: string; title: string; text: string }
export interface Testimonial { quote: string; name: string; role: string }
export interface SocialLink { label: string; value: string; href: string; icon: string }

export interface Portfolio {
  meta: { siteUrl: string; title: string; description: string; keywords: string[]; locale: string; themeColor: string };
  person: { name: string; monogram: string; title: string; summary: string };
  navigation: { links: Link[]; cta: Link };
  hero: {
    id: string; greeting: string; description: string;
    primaryCta: Link; resume: { label: string; url: string };
    profileImage?: { src: string; alt: string };
    floatingCards: { icon: string; title: string; text: string }[];
  };
  about: SectionIntro & { paragraphs: string[]; cards: IconCard[] };
  skills: SectionIntro & { categories: SkillCategory[] };
  projects: SectionIntro & {
    liveLabel: string; sourceLabel: string; detailsLabel: string; backLabel: string;
    labels: { overview: string; role: string; highlights: string; stack: string; status: string };
    items: Project[];
  };
  experience: SectionIntro & { items: ExperienceItem[] };
  process: SectionIntro & { steps: ProcessStep[] };
  testimonials: SectionIntro & { items: Testimonial[] };
  contact: SectionIntro & {
    form: {
      nameLabel: string; namePlaceholder: string; emailLabel: string; emailPlaceholder: string;
      projectTypeLabel: string; projectTypePlaceholder: string; projectTypes: string[];
      messageLabel: string; messagePlaceholder: string;
      submitLabel: string; loadingLabel: string; successMessage: string; errorMessage: string;
    };
  };
  social: SocialLink[];
  footer: { text: string };
}
