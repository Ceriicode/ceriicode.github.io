export type Locale = 'tr' | 'en';

export type ThemePreference = 'system' | 'dark' | 'light';
export type ResolvedTheme = 'dark' | 'light';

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
  /** PC / Masaüstü 16:9 yatay video */
  srcDesktop: string;
  /** Mobil 9:16 dikey video */
  srcMobile: string;
  poster: string;
  duration: string;
  title?: LocalizedText;
}

export interface ProjectScreenshot {
  src: string;
  title: LocalizedText;
  caption: LocalizedText;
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
  /** Masaüstü (yatay) ve mobil (dikey) gerçek ürün kapak görselleri */
  imageDesktop?: string;
  imageMobile?: string;
  /** Açıklamalı uygulama / ürün ekran görüntüleri galerisi */
  gallery?: ProjectScreenshot[];
  /** Çift oranlı (16:9 PC + 9:16 Mobil) tanıtım videosu */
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

export type GamePlatform = 'google-play' | 'app-store' | 'itch' | 'special';

export interface GameEntry {
  id: string;
  title: LocalizedText;
  genre: LocalizedText;
  summary: LocalizedText;
  platform: GamePlatform;
  storeLabel: LocalizedText;
  status: 'live' | 'ios-prep';
  href?: string;
  /** Masaüstü (yatay 16:10) ve mobil (dikey 4:5) gerçek önizleme görselleri */
  imageDesktop?: string;
  imageMobile?: string;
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
