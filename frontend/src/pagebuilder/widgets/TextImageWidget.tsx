import React from 'react';
import type { TextImageWidgetProps } from '../types';

interface TextImageWidgetComponentProps {
  props: TextImageWidgetProps;
  isSelected?: boolean;
  onClick?: () => void;
}

const TextImageWidget: React.FC<TextImageWidgetComponentProps> = ({ 
  props, 
  isSelected = false, 
  onClick 
}) => {
  const {
    heading = 'Your Heading Here',
    content = '<p>Your text content goes here...</p>',
    imageSrc = '',
    imageAlt = 'Image',
    imagePosition = 'left',
    imageWidth = '50%',
    headingColor = '#1F2937',
    textColor = '#374151',
    backgroundColor = '#FFFFFF',
    padding = '20px',
    borderRadius = '0px',
    gap = '20px',
    button
  } = props;

  const containerStyle = {
    backgroundColor,
    padding,
    borderRadius,
    border: isSelected ? '2px solid #3B82F6' : '1px solid #E5E7EB',
    cursor: onClick ? 'pointer' : 'default',
    boxShadow: isSelected 
      ? '0 4px 12px rgba(59, 130, 246, 0.15)' 
      : '0 1px 3px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.3s ease',
    position: 'relative' as const,
    overflow: 'hidden',
    '&:hover': {
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)',
      transform: 'translateY(-2px)',
    }
  };

  const imageStyle = {
    width: imageWidth,
    maxWidth: '100%',
    height: 'auto',
    borderRadius: '12px',
    objectFit: 'cover' as const,
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
    transition: 'transform 0.3s ease',
  };

  const textContainerStyle = {
    flex: 1,
    color: textColor,
    lineHeight: '1.6',
  };

  const headingStyle = {
    color: headingColor,
    margin: '0 0 16px 0',
    fontSize: 'clamp(1.25rem, 2.5vw, 1.5rem)',
    fontWeight: '700',
    letterSpacing: '-0.025em',
    lineHeight: '1.2',
  };

  const contentStyle = {
    fontSize: 'clamp(0.875rem, 2vw, 1rem)',
    lineHeight: '1.7',
    marginBottom: '20px',
  };

  const renderButton = () => {
    if (!button || !button.text) return null;

    const buttonStyles = {
      primary: {
        background: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
        color: '#FFFFFF',
        border: 'none',
        boxShadow: '0 4px 15px rgba(59, 130, 246, 0.4)',
      },
      secondary: {
        background: 'linear-gradient(135deg, #6B7280 0%, #374151 100%)',
        color: '#FFFFFF',
        border: 'none',
        boxShadow: '0 4px 15px rgba(107, 114, 128, 0.4)',
      },
      outline: {
        backgroundColor: 'transparent',
        color: '#3B82F6',
        border: '2px solid #3B82F6',
        boxShadow: '0 2px 8px rgba(59, 130, 246, 0.2)',
      },
    };

    const sizeStyles = {
      small: { 
        padding: '10px 20px', 
        fontSize: 'clamp(0.75rem, 1.8vw, 0.875rem)',
        minHeight: '40px'
      },
      medium: { 
        padding: '14px 28px', 
        fontSize: 'clamp(0.875rem, 2vw, 1rem)',
        minHeight: '48px'
      },
      large: { 
        padding: '18px 36px', 
        fontSize: 'clamp(1rem, 2.2vw, 1.125rem)',
        minHeight: '56px'
      },
    };

    const buttonStyle = {
      ...buttonStyles[button.style || 'primary'],
      ...sizeStyles[button.size || 'medium'],
      borderRadius: '12px',
      cursor: 'pointer',
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: '20px',
      fontWeight: '600',
      letterSpacing: '0.025em',
      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      textAlign: 'center' as const,
      minWidth: '120px',
    };

    return (
      <a
        href={button.url || '#'}
        style={buttonStyle}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)';
          e.currentTarget.style.boxShadow = button.style === 'outline' 
            ? '0 8px 25px rgba(59, 130, 246, 0.3)'
            : '0 8px 30px rgba(0, 0, 0, 0.3)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0) scale(1)';
          e.currentTarget.style.boxShadow = buttonStyles[button.style || 'primary'].boxShadow || '0 4px 15px rgba(59, 130, 246, 0.4)';
        }}
      >
        {button.text}
      </a>
    );
  };

  const renderContent = () => {
    if (!imageSrc) {
      // Text only layout when no image
      return (
        <div style={textContainerStyle}>
          <h3 style={headingStyle}>{heading}</h3>
          <div 
            style={contentStyle}
            dangerouslySetInnerHTML={{ __html: content }} 
          />
          {renderButton()}
        </div>
      );
    }

    // Responsive layout calculation
    const isMobile = window.innerWidth <= 768;
    const flexDirection = isMobile 
      ? 'column' 
      : (imagePosition === 'left' ? 'row' : 'row-reverse');
    
    const responsiveGap = isMobile ? '16px' : gap;
    const responsiveImageWidth = isMobile ? '100%' : imageWidth;
    
    return (
      <div style={{ 
        display: 'flex', 
        flexDirection, 
        gap: responsiveGap, 
        alignItems: isMobile ? 'stretch' : 'flex-start',
        '@media (max-width: 768px)': {
          flexDirection: 'column',
        }
      }}>
        <div style={{ 
          flex: isMobile ? 'none' : '0 0 auto',
          width: isMobile ? '100%' : 'auto',
        }}>
          <img
            src={imageSrc}
            alt={imageAlt}
            style={{
              ...imageStyle,
              width: responsiveImageWidth,
              maxHeight: isMobile ? '300px' : 'none',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.02)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
          />
        </div>
        <div style={textContainerStyle}>
          <h3 style={headingStyle}>{heading}</h3>
          <div 
            style={contentStyle}
            dangerouslySetInnerHTML={{ __html: content }} 
          />
          {renderButton()}
        </div>
      </div>
    );
  };

  // Enhanced container with responsive behavior
  const enhancedContainerStyle = {
    ...containerStyle,
    width: '100%',
    maxWidth: '100%',
    margin: '0',
    position: 'relative' as const,
    background: backgroundColor === '#FFFFFF' 
      ? 'linear-gradient(135deg, #FFFFFF 0%, #F9FAFB 100%)'
      : backgroundColor,
    boxSizing: 'border-box' as const,
  };

  return (
    <div
      style={enhancedContainerStyle}
      onClick={onClick}
      className={`text-image-widget ${isSelected ? 'selected' : ''}`}
      onMouseEnter={(e) => {
        if (onClick) {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = isSelected 
            ? '0 8px 25px rgba(59, 130, 246, 0.25)' 
            : '0 8px 25px rgba(0, 0, 0, 0.15)';
        }
      }}
      onMouseLeave={(e) => {
        if (onClick) {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = isSelected 
            ? '0 4px 12px rgba(59, 130, 246, 0.15)' 
            : '0 1px 3px rgba(0, 0, 0, 0.1)';
        }
      }}
    >
      {/* Responsive CSS for mobile */}
      <style>{`
        @media (max-width: 768px) {
          .text-image-widget {
            width: 96% !important;
            max-width: 96% !important;
            margin: 0 2% !important;
            padding: 20px !important;
          }
          .text-image-widget img {
            width: 100% !important;
            max-height: 280px !important;
          }
          .text-image-widget > div {
            flex-direction: column !important;
            gap: 20px !important;
          }
        }
        
        @media (max-width: 480px) {
          .text-image-widget {
            width: 95% !important;
            max-width: 95% !important;
            margin: 0 2.5% !important;
            padding: 18px !important;
            border-radius: 16px !important;
          }
          .text-image-widget > div {
            gap: 18px !important;
          }
        }
        
        @media (max-width: 360px) {
          .text-image-widget {
            width: 94% !important;
            max-width: 94% !important;
            margin: 0 3% !important;
            padding: 16px !important;
          }
        }
        
        .text-image-widget img {
          transition: transform 0.3s ease;
        }
        
        .text-image-widget:hover img {
          transform: scale(1.02);
        }
        
        .text-image-widget div[style*="dangerouslySetInnerHTML"] {
          word-wrap: break-word;
          overflow-wrap: break-word;
        }
        
        .text-image-widget div[style*="dangerouslySetInnerHTML"] p {
          margin-bottom: 1em;
        }
        
        .text-image-widget div[style*="dangerouslySetInnerHTML"] p:last-child {
          margin-bottom: 0;
        }
      `}</style>
      {renderContent()}
    </div>
  );
};

export default TextImageWidget;