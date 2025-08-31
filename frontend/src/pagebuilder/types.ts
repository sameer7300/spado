// Page Builder Types
export interface WidgetProps {
  [key: string]: any;
}

export interface Widget {
  id: string;
  type: string;
  props: WidgetProps;
}

export interface Column {
  id: string;
  width: number; // 1-12 (Bootstrap-like grid)
  widgets: Widget[];
}

export interface Section {
  id: string;
  type: 'section';
  props: {
    backgroundColor?: string;
    backgroundImage?: string;
    padding?: string;
    margin?: string;
    className?: string;
  };
  columns: Column[];
}

export interface PageSchema {
  sections: Section[];
}

export interface PageData {
  id?: number;
  title: string;
  slug: string;
  schema: PageSchema;
  status: 'draft' | 'published' | 'archived';
  created_at?: string;
  updated_at?: string;
}

export interface HistoryState {
  schema: PageSchema;
  timestamp: number;
}

export interface BuilderState {
  // Current page data
  pageData: PageData | null;
  schema: PageSchema;
  selectedWidget: string | null;
  selectedSection: string | null;
  
  // History for undo/redo
  history: HistoryState[];
  historyIndex: number;
  
  // UI state
  isPreviewMode: boolean;
  isSaving: boolean;
  isDirty: boolean;
  
  // Actions
  setPageData: (data: PageData) => void;
  setSchema: (schema: PageSchema) => void;
  selectWidget: (widgetId: string | null) => void;
  selectSection: (sectionId: string | null) => void;
  
  // Schema manipulation
  addSection: (section: Section) => void;
  updateSection: (sectionId: string, props: Partial<Section['props']>) => void;
  deleteSection: (sectionId: string) => void;
  moveSection: (fromIndex: number, toIndex: number) => void;
  setSectionColumns: (sectionId: string, columnSizes: number[]) => void;
  
  addWidget: (sectionId: string, columnId: string, widget: Widget) => void;
  updateWidget: (widgetId: string, props: Partial<WidgetProps>) => void;
  deleteWidget: (widgetId: string) => void;
  moveWidget: (widgetId: string, toSectionId: string, toColumnId: string, toIndex: number) => void;
  
  // History
  pushToHistory: () => void;
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
  
  // UI actions
  togglePreview: () => void;
  setSaving: (saving: boolean) => void;
  setDirty: (dirty: boolean) => void;
}

// Widget type definitions
export interface HeroWidgetProps {
  heading: string;
  subheading: string;
  backgroundImage?: string;
  backgroundColor?: string;
  textColor?: string;
  button?: {
    text: string;
    url: string;
    style?: 'primary' | 'secondary' | 'outline';
  };
  alignment?: 'left' | 'center' | 'right';
}

export interface TextWidgetProps {
  content: string;
  fontSize?: string;
  textColor?: string;
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  fontWeight?: 'normal' | 'bold' | 'light';
}

export interface ImageWidgetProps {
  src: string;
  alt: string;
  width?: string;
  height?: string;
  alignment?: 'left' | 'center' | 'right';
  caption?: string;
  link?: string;
}

export interface FeatureWidgetProps {
  title: string;
  description: string;
  icon?: string;
  iconColor?: string;
  backgroundColor?: string;
  textColor?: string;
  link?: string;
}

export interface ButtonWidgetProps {
  text: string;
  url: string;
  style: 'primary' | 'secondary' | 'outline';
  size: 'small' | 'medium' | 'large';
  alignment?: 'left' | 'center' | 'right';
  backgroundColor?: string;
  textColor?: string;
}

export interface TextImageWidgetProps {
  heading: string;
  content: string;
  imageSrc?: string;
  imageAlt?: string;
  imagePosition: 'left' | 'right';
  imageWidth?: string;
  headingColor?: string;
  textColor?: string;
  backgroundColor?: string;
  padding?: string;
  borderRadius?: string;
  gap?: string;
  button?: {
    text: string;
    url: string;
    style: 'primary' | 'secondary' | 'outline';
    size: 'small' | 'medium' | 'large';
  };
}

export interface SliderImage {
  src: string;
  alt?: string;
  caption?: string;
}

export interface TextSliderWidgetProps {
  heading: string;
  content: string;
  images: SliderImage[];
  sliderPosition: 'left' | 'right';
  sliderWidth?: string;
  headingColor?: string;
  textColor?: string;
  backgroundColor?: string;
  padding?: string;
  borderRadius?: string;
  gap?: string;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  showDots?: boolean;
  showArrows?: boolean;
  button?: {
    text: string;
    url: string;
    style: 'primary' | 'secondary' | 'outline';
    size: 'small' | 'medium' | 'large';
  };
}

export interface TextVideoWidgetProps {
  heading?: string;
  headingLevel?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  content?: string;
  videoSrc?: string;
  videoPosition?: 'left' | 'right';
  videoWidth?: string;
  videoHeight?: string;
  autoplay?: boolean;
  muted?: boolean;
  controls?: boolean;
  loop?: boolean;
  poster?: string;
  backgroundColor?: string;
  textColor?: string;
  padding?: string;
  gap?: string;
  button?: {
    text: string;
    url: string;
    style: 'primary' | 'secondary' | 'outline';
    size: 'small' | 'medium' | 'large';
  };
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface UploadResponse {
  url: string;
  filename: string;
}

export interface AuthUser {
  id: number;
  username: string;
  is_superuser: boolean;
}
