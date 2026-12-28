export type Locale = 'tr' | 'en';

export interface LocalizedText {
  tr: string;
  en: string;
}

export type ProjectCategory = 'web' | 'ai' | 'game' | 'mobile';

export type ProjectArtworkVariant =
  | 'architecture'
  | 'planner'
  | 'notary'
  | 'audit'
  | 'engine'
  | 'mobile';

export type ProjectStatus = 'live' | 'in-progress' | 'showcase-slot';

export interface ProjectMetric {
  label: LocalizedText;
  value: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  slug: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  category: ProjectCategory;
  year: string;
  status: ProjectStatus;
  featured?: boolean;
  /** İsteğe bağlı gerçek ekran görüntüsü veya kapak görseli yolu (örn. "/projects/proje-1.webp") */
  image?: string;
  artworkVariant: ProjectArtworkVariant;
  accentColor: string;
  role: LocalizedText;
  summary: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  highlights: {
    tr: string[];
    en: string[];
  };
  stack: string[];
  metrics: ProjectMetric[];
  links?: {
    live?: string;
    github?: string;
    itch?: string;
    play?: string;
  };
}

export type GamePlatform = 'mobile' | 'itch';

export interface GameEntry {
  id: string;
  title: LocalizedText;
  genre: LocalizedText;
  summary: LocalizedText;
  platform: GamePlatform;
  storeLabel: LocalizedText;
  status: 'live' | 'ios-prep';
  href?: string;
  tags: string[];
  year: string;
}

export interface DisciplineItem {
  index: string;
  title: LocalizedText;
  headline: LocalizedText;
  description: LocalizedText;
  capabilities: {
    tr: string[];
    en: string[];
  };
}

export interface StackGroup {
  index: string;
  category: LocalizedText;
  items: string[];
}

export interface PrincipleItem {
  index: string;
  title: LocalizedText;
  description: LocalizedText;
}
