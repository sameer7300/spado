// Widget exports
export { default as HeroWidget } from './HeroWidget';
export { default as TextWidget } from './TextWidget';
export { default as ImageWidget } from './ImageWidget';
export { default as FeatureWidget } from './FeatureWidget';
export { default as ButtonWidget } from './ButtonWidget';
export { default as TextImageWidget } from './TextImageWidget';
export { default as TextSliderWidget } from './TextSliderWidget';
export { default as TextVideoWidget } from './TextVideoWidget';

// Widget registry for dynamic rendering
import HeroWidget from './HeroWidget';
import TextWidget from './TextWidget';
import ImageWidget from './ImageWidget';
import FeatureWidget from './FeatureWidget';
import ButtonWidget from './ButtonWidget';
import TextImageWidget from './TextImageWidget';
import TextSliderWidget from './TextSliderWidget';
import TextVideoWidget from './TextVideoWidget';

export const widgetRegistry = {
  hero: HeroWidget,
  text: TextWidget,
  image: ImageWidget,
  feature: FeatureWidget,
  button: ButtonWidget,
  textimage: TextImageWidget,
  textslider: TextSliderWidget,
  textvideo: TextVideoWidget
};

// Widget metadata for the palette
export const widgetMetadata = {
  hero: {
    name: 'Hero Section',
    icon: '🎯',
    description: 'Large banner with heading, subheading, and call-to-action',
    defaultProps: {
      heading: 'Your Hero Heading',
      subheading: 'Your compelling subheading goes here',
      backgroundColor: '#1E3A8A',
      textColor: '#FFFFFF',
      alignment: 'center'
    }
  },
  text: {
    name: 'Text Block',
    icon: '📝',
    description: 'Rich text content with formatting options',
    defaultProps: {
      content: '<p>Your text content goes here...</p>',
      fontSize: '16px',
      textColor: '#000000',
      textAlign: 'left',
      fontWeight: 'normal'
    }
  },
  image: {
    name: 'Image',
    icon: '🖼️',
    description: 'Image with optional caption and link',
    defaultProps: {
      src: 'https://via.placeholder.com/600x400?text=Image+Placeholder',
      alt: 'Image',
      alignment: 'center'
    }
  },
  feature: {
    name: 'Feature Box',
    icon: '⭐',
    description: 'Feature highlight with icon, title, and description',
    defaultProps: {
      title: 'Feature Title',
      description: 'Feature description goes here...',
      icon: '⭐',
      iconColor: '#3B82F6',
      backgroundColor: '#F8FAFC',
      textColor: '#1F2937'
    }
  },
  button: {
    name: 'Button',
    icon: '🔘',
    description: 'Call-to-action button with customizable styling',
    defaultProps: {
      text: 'Button Text',
      url: '#',
      style: 'primary',
      size: 'medium',
      alignment: 'left'
    }
  },
  textimage: {
    name: 'Text with Image',
    icon: '📄',
    description: 'Text content with heading and image positioning',
    defaultProps: {
      heading: 'Your Heading Here',
      content: '<p>Your text content goes here...</p>',
      imageSrc: 'https://via.placeholder.com/400x300?text=Image+Placeholder',
      imageAlt: 'Image',
      imagePosition: 'left',
      imageWidth: '40%',
      headingColor: '#1F2937',
      textColor: '#374151',
      backgroundColor: '#FFFFFF',
      padding: '20px',
      borderRadius: '0px',
      gap: '20px'
    }
  },
  textslider: {
    name: 'Text + Image Slider',
    icon: '🎠',
    description: 'Text content with image carousel/slider',
    defaultProps: {
      heading: 'Your Heading',
      content: '<p>Your content goes here...</p>',
      images: [
        { src: 'https://via.placeholder.com/400x300?text=Image+1', alt: 'Image 1' },
        { src: 'https://via.placeholder.com/400x300?text=Image+2', alt: 'Image 2' }
      ],
      sliderPosition: 'right',
      sliderWidth: '400px',
      headingColor: '#000000',
      textColor: '#333333',
      backgroundColor: '#ffffff',
      padding: '2rem',
      borderRadius: '8px',
      gap: '2rem',
      autoPlay: false,
      autoPlayInterval: 3000,
      showDots: true,
      showArrows: true
    }
  },
  textvideo: {
    name: 'Text + Video',
    icon: '🎬',
    description: 'Text content with video player',
    defaultProps: {
      heading: 'Your Video Heading',
      headingLevel: 'h2',
      content: '<p>Your content goes here...</p>',
      videoSrc: '',
      videoPosition: 'right',
      videoWidth: '500px',
      videoHeight: '300px',
      autoplay: false,
      muted: true,
      controls: true,
      loop: false,
      poster: '',
      backgroundColor: '#ffffff',
      textColor: '#000000',
      padding: '40px 20px',
      gap: '2rem'
    }
  }
};
