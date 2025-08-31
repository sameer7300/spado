import React from 'react';
import type { HeroWidgetProps } from '../types';

interface HeroWidgetComponentProps {
  props: HeroWidgetProps;
  isSelected?: boolean;
  onClick?: () => void;
}

export const HeroWidget: React.FC<HeroWidgetComponentProps> = ({ 
  props, 
  isSelected = false, 
  onClick 
}) => {
  const {
    heading = 'Your Hero Heading',
    subheading = 'Your compelling subheading goes here',
    backgroundImage,
    backgroundColor = '#1E3A8A',
    textColor = '#FFFFFF',
    button,
    alignment = 'center'
  } = props;

  const alignmentClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  };

  const backgroundStyle: React.CSSProperties = {
    backgroundColor,
    backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    color: textColor
  };

  return (
    <div
      className={`relative min-h-[400px] flex items-center justify-center ${alignmentClasses[alignment]} ${
        isSelected ? 'ring-2 ring-blue-500 ring-offset-2' : ''
      } cursor-pointer transition-all duration-200`}
      style={{
        ...backgroundStyle,
        width: '100vw',
        marginLeft: 'calc(-50vw + 50%)',
        padding: '4rem 2rem'
      }}
      onClick={onClick}
    >
      {backgroundImage && (
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      )}
      
      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 
          className="text-4xl md:text-6xl font-bold mb-4 leading-tight"
          style={{ color: textColor }}
        >
          {heading}
        </h1>
        
        <p 
          className="text-xl md:text-2xl mb-8 opacity-90"
          style={{ color: textColor }}
        >
          {subheading}
        </p>
        
        {button && (
          <a
            href={button.url}
            className={`inline-block px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 hover:transform hover:scale-105 ${
              button.style === 'primary' 
                ? 'bg-white text-gray-900 hover:bg-gray-100' 
                : button.style === 'secondary'
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'border-2 border-white text-white hover:bg-white hover:text-gray-900'
            }`}
          >
            {button.text}
          </a>
        )}
      </div>
    </div>
  );
};

export default HeroWidget;
