import React, { useState, useEffect } from 'react';
import type { TextSliderWidgetProps } from '../types';

interface TextSliderWidgetComponentProps {
  props: TextSliderWidgetProps;
  isSelected?: boolean;
  onClick?: () => void;
}

export const TextSliderWidget: React.FC<TextSliderWidgetComponentProps> = ({ 
  props, 
  isSelected = false, 
  onClick 
}) => {
  const {
    heading = 'Your Heading Here',
    content = '<p>Your text content goes here...</p>',
    images = [],
    sliderPosition = 'left',
    sliderWidth = '50%',
    headingColor = '#1F2937',
    textColor = '#374151',
    backgroundColor = '#FFFFFF',
    padding = '20px',
    borderRadius = '0px',
    gap = '20px',
    autoPlay = true,
    autoPlayInterval = 3000,
    showDots = true,
    showArrows = true,
    button
  } = props;

  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-play functionality
  useEffect(() => {
    if (autoPlay && images.length > 1 && !isHovered) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % images.length);
      }, autoPlayInterval);
      return () => clearInterval(interval);
    }
  }, [autoPlay, autoPlayInterval, images.length, isHovered]);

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
    width: '100%',
    maxWidth: '100%',
    margin: '0',
    boxSizing: 'border-box' as const,
    background: backgroundColor === '#FFFFFF' 
      ? 'linear-gradient(135deg, #FFFFFF 0%, #F9FAFB 100%)'
      : backgroundColor,
  };

  const sliderStyle = {
    width: sliderWidth,
    maxWidth: '100%',
    position: 'relative' as const,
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

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + images.length) % images.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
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

  const renderSlider = () => {
    if (images.length === 0) {
      return (
        <div style={sliderStyle}>
          <div style={{
            width: '100%',
            height: '300px',
            background: 'linear-gradient(135deg, #F3F4F6 0%, #E5E7EB 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '16px',
            color: '#6B7280',
            fontSize: 'clamp(0.875rem, 2vw, 1rem)',
            fontWeight: '500',
            border: '2px dashed #D1D5DB'
          }}>
            No images added
          </div>
        </div>
      );
    }

    return (
      <div 
        style={sliderStyle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div style={{ 
          position: 'relative', 
          overflow: 'hidden', 
          borderRadius: '16px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
        }}>
          <div
            style={{
              display: 'flex',
              transform: `translateX(-${currentSlide * 100}%)`,
              transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            {images.map((image, index) => (
              <img
                key={index}
                src={image.src}
                alt={image.alt || `Slide ${index + 1}`}
                style={{
                  width: '100%',
                  height: '300px',
                  objectFit: 'cover',
                  flexShrink: 0,
                }}
              />
            ))}
          </div>

          {/* Navigation Arrows */}
          {showArrows && images.length > 1 && (
            <>
              <button
                onClick={prevSlide}
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.5) 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '50%',
                  width: '44px',
                  height: '44px',
                  cursor: 'pointer',
                  fontSize: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease',
                  backdropFilter: 'blur(4px)',
                  zIndex: 10,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.7) 100%)';
                  e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.5) 100%)';
                  e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
                }}
              >
                ‹
              </button>
              <button
                onClick={nextSlide}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.5) 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '50%',
                  width: '44px',
                  height: '44px',
                  cursor: 'pointer',
                  fontSize: '20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease',
                  backdropFilter: 'blur(4px)',
                  zIndex: 10,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, rgba(0, 0, 0, 0.9) 0%, rgba(0, 0, 0, 0.7) 100%)';
                  e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.5) 100%)';
                  e.currentTarget.style.transform = 'translateY(-50%) scale(1)';
                }}
              >
                ›
              </button>
            </>
          )}

          {/* Dots Indicator */}
          {showDots && images.length > 1 && (
            <div
              style={{
                position: 'absolute',
                bottom: '16px',
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                gap: '10px',
                padding: '8px 16px',
                background: 'rgba(0, 0, 0, 0.3)',
                borderRadius: '20px',
                backdropFilter: 'blur(8px)',
              }}
            >
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  style={{
                    width: '14px',
                    height: '14px',
                    borderRadius: '50%',
                    border: 'none',
                    backgroundColor: index === currentSlide ? '#FFFFFF' : 'rgba(255, 255, 255, 0.4)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: index === currentSlide ? '0 2px 8px rgba(255, 255, 255, 0.3)' : 'none',
                  }}
                  onMouseEnter={(e) => {
                    if (index !== currentSlide) {
                      e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.7)';
                      e.currentTarget.style.transform = 'scale(1.2)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (index !== currentSlide) {
                      e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.4)';
                      e.currentTarget.style.transform = 'scale(1)';
                    }
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderContent = () => {
    if (images.length === 0) {
      // Text only layout when no images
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
      : (sliderPosition === 'left' ? 'row' : 'row-reverse');
    
    const responsiveGap = isMobile ? '20px' : gap;
    const responsiveSliderWidth = isMobile ? '100%' : sliderWidth;
    
    return (
      <div style={{ 
        display: 'flex', 
        flexDirection, 
        gap: responsiveGap, 
        alignItems: isMobile ? 'stretch' : 'flex-start',
      }}>
        <div style={{
          ...sliderStyle,
          width: responsiveSliderWidth,
          flex: isMobile ? 'none' : '0 0 auto',
        }}>
          {renderSlider()}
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

  return (
    <div
      style={containerStyle}
      onClick={onClick}
      className={`text-slider-widget ${isSelected ? 'selected' : ''}`}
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
      {/* Enhanced Responsive CSS */}
      <style>{`
        @media (max-width: 768px) {
          .text-slider-widget {
            width: 96% !important;
            max-width: 96% !important;
            margin: 0 2% !important;
            padding: 20px !important;
          }
          .text-slider-widget > div {
            flex-direction: column !important;
            gap: 20px !important;
          }
          .text-slider-widget [style*="sliderStyle"] {
            width: 100% !important;
          }
        }
        
        @media (max-width: 480px) {
          .text-slider-widget {
            width: 95% !important;
            max-width: 95% !important;
            margin: 0 2.5% !important;
            padding: 18px !important;
            border-radius: 16px !important;
          }
          .text-slider-widget > div {
            gap: 18px !important;
          }
          .text-slider-widget img {
            height: 250px !important;
          }
          .text-slider-widget button[style*="position: absolute"] {
            width: 36px !important;
            height: 36px !important;
            fontSize: 16px !important;
          }
          .text-slider-widget div[style*="bottom: 16px"] {
            bottom: 12px !important;
          }
        }
        
        @media (max-width: 360px) {
          .text-slider-widget {
            width: 94% !important;
            max-width: 94% !important;
            margin: 0 3% !important;
            padding: 16px !important;
          }
          .text-slider-widget img {
            height: 220px !important;
          }
          .text-slider-widget button[style*="position: absolute"] {
            width: 32px !important;
            height: 32px !important;
            fontSize: 14px !important;
            left: 8px !important;
            right: 8px !important;
          }
          .text-slider-widget div[style*="gap: 10px"] button {
            width: 12px !important;
            height: 12px !important;
          }
        }
        
        .text-slider-widget div[style*="dangerouslySetInnerHTML"] {
          word-wrap: break-word;
          overflow-wrap: break-word;
        }
        
        .text-slider-widget div[style*="dangerouslySetInnerHTML"] p {
          margin-bottom: 1em;
        }
        
        .text-slider-widget div[style*="dangerouslySetInnerHTML"] p:last-child {
          margin-bottom: 0;
        }
        
        .text-slider-widget img {
          transition: transform 0.3s ease;
        }
        
        .text-slider-widget:hover .slider-container {
          transform: scale(1.01);
        }
      `}</style>
      {renderContent()}
    </div>
  );
};

export default TextSliderWidget;