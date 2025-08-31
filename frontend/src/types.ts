// From core/serializers.py

export interface SubNavigationItem {
  title: string;
  url: string;
  order: number;
  is_active: boolean;
  is_external: boolean;
  open_in_new_tab: boolean;
  css_class: string;
}

export interface NavigationItem {
  title: string;
  url: string;
  order: number;
  is_active: boolean;
  is_external: boolean;
  open_in_new_tab: boolean;
  css_class: string;
  sub_navigation: SubNavigationItem[];
}

export interface HomePageSlider {
  id: number;
  title: string;
  subtitle: string;
  background_image: string;
  link_url: string;
  link_text: string;
  order: number;
  is_active: boolean;
}

export interface WelcomeSection {
  id: number;
  title: string;
  content: string;
  image: string;
  is_active: boolean;
  section_title?: string;
  main_title?: string;
  description_1?: string;
  description_2?: string;
  left_image?: string;
  right_image?: string;
}

export interface LatestEvent {
  id: number;
  title: string;
  description: string;
  event_date: string;
  location: string;
  image: string;
  is_active: boolean;
  link_url: string;
}

export interface ThematicArea {
  id: number;
  title: string;
  description: string;
  icon: string;
  image: string;
  background_image?: string;
  column_size?: string;
  order: number;
  is_active: boolean;
  link_url: string;
}

export interface Campaign {
  id: number;
  title: string;
  description: string;
  image: string;
  link_url: string;
  link_text: string;
  is_active: boolean;
  order: number;
}

export interface PageHero {
  id: number;
  page: string;
  title: string;
  background_image: string;
  is_active: boolean;
}

export interface Publication {
  id: number;
  title: string;
  image: string;
  alt_text: string;
  order: number;
  is_active: boolean;
}

export interface Mission {
  id: number;
  goal_title: string;
  goal_content: string;
  mission_title: string;
  mission_heading: string;
  mission_description_1: string;
  mission_description_2: string;
  mission_image: string;
  is_active: boolean;
}

export interface BlogCategory {
    id: number;
    name: string;
    slug: string;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  category: BlogCategory;
  featured_image?: string;
  summary: string;
  content: string;
  author: number;
  published_date: string;
  is_published: boolean;
}

export interface PeacebuildingPageContent {
  introduction_text: string;
  section_title: string;
}

export interface PeacebuildingProject {
  id: number;
  title: string;
  image: string;
  alt_text: string;
  link_type: 'internal' | 'external' | 'none';
  link_url: string;
  order: number;
  aos_duration: string;
  aos_delay: string;
}

// From pages/serializers.py

export interface PageImage {
    id: number;
    image: string;
    caption: string;
}

export interface SliderImage {
    id: number;
    image: string;
    caption: string;
}

export interface PageSlider {
    id: number;
    name: string;
    slides: SliderImage[];
}

export interface SectionSliderImage {
    id: number;
    image: string;
    caption: string;
}

export interface ContentSection {
    id: number;
    title: string;
    content: string;
    order: number;
    slider_images: SectionSliderImage[];
}

export interface PageVideo {
    id: number;
    title: string;
    video_url: string;
    caption: string;
}

export interface DynamicPage {
  id: number;
  title: string;
  slug: string;
  meta_description: string;
  layout: any; // Can be defined if needed
  hero_title: string;
  hero_subtitle: string;
  hero_image: string | null;
  content: string;
  images: PageImage[];
  sliders: PageSlider[];
  sections: ContentSection[];
  videos: PageVideo[];
}

// Climate Change Types
export interface ClimateChangePageContent {
  introduction_text: string;
  section_title: string;
  section_content: string;
}

export interface ClimateChangeGalleryImage {
  id: number;
  title: string;
  image: string;
  alt_text: string;
  caption: string;
  order: number;
}

export interface ClimateChangeCard {
  id: number;
  title: string;
  description: string;
  image: string;
  alt_text: string;
  link_type: 'internal' | 'external' | 'none';
  link_url: string;
  order: number;
}

// Good Governance Types
export interface GoodGovernancePageContent {
  introduction_text: string;
  section_title: string;
  section_content: string;
}

export interface GoodGovernanceCard {
  id: number;
  title: string;
  description: string;
  image: string;
  alt_text: string;
  link_type: 'internal' | 'external' | 'none';
  link_url: string;
  order: number;
}

// Arms Control Types
export interface ArmsControlPageContent {
  introduction_text: string;
  section_title: string;
  section_content: string;
}

export interface ArmsControlCard {
  id: number;
  title: string;
  description: string;
  image: string;
  alt_text: string;
  link_type: 'internal' | 'external' | 'none';
  link_url: string;
  order: number;
}

// Youth Engagement Types
export interface YouthEngagementPageContent {
  hero_title: string;
  hero_subtitle: string;
  introduction_text: string;
  detailed_description: string;
  section_title: string;
  page_image: string;
}

export interface YouthEngagementSection {
  id: number;
  title: string;
  description: string;
  image: string;
  image_alt: string;
  image_position: 'left' | 'right';
  order: number;
}

export interface YouthEngagementGallery {
  id: number;
  title: string;
  image: string;
  alt_text: string;
  caption: string;
  order: number;
}

export interface YouthEngagementProject {
  id: number;
  title: string;
  link_type: 'internal' | 'external' | 'none';
  internal_url_name: string;
  external_url: string;
  order: number;
  is_active: boolean;
}
