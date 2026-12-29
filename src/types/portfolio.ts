export type Locale = 'tr' | 'en';

export interface LocalizedText {
  tr: string;
  en: string;
}

export type ProjectCategory = 'web' | 'ai' | 'game' | 'mobile' | 'special';

export type ProjectArtworkVariant =
  | 'architecture'
  | 'planner'
  | 'notary'
  | 'audit'
  | 'engine'
  | 'mobile'
  | 'special';

export type ProjectStatus = 'live' | 'in-progress' | 'showcase-slot';

export interface ProjectMetric {
  label: LocalizedText;
  value: string;
}

export interface ProjectVideo {
  src: string;
  poster: string;
  aspect: 'landscape' | 'portrait';
  duration: string;
  title?: LocalizedText;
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
  /** İsteğe bağlı gerçek ekran görüntüsü veya kapak görseli yolu */
  image?: string;
  /** İsteğe bağlı cinetic-studio / tanıtım videosu */
  video?: ProjectVideo;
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

export type GamePlatform = 'mobile' | 'itch' | 'special';

export interface GameEntry {
  id: string;
  title: LocalizedText;
  genre: LocalizedText;
  summary: LocalizedText;
  platform: GamePlatform;
  storeLabel: LocalizedText;
  status: 'live' | 'ios-prep';
  href?: string;
  video?: ProjectVideo;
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
