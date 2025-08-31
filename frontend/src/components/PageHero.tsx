import React from 'react';
import './PageHero.css';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  description?: string;
}

const PageHero: React.FC<PageHeroProps> = ({ 
  title, 
  subtitle, 
  backgroundImage, 
  description 
}) => {
  return (
    <section className="page-hero">
      <div 
        className="page-hero-background"
        style={{
          backgroundImage: backgroundImage 
            ? `url(${backgroundImage.startsWith('http') ? backgroundImage : `http://127.0.0.1:8000${backgroundImage}`})` 
            : undefined
        }}
      >
        <div className="page-hero-overlay">
          <div className="page-hero-content">
            <h1 className="page-hero-title">{title}</h1>
            {subtitle && (
              <p className="page-hero-subtitle">{subtitle}</p>
            )}
            {description && (
              <div className="page-hero-description">
                <p>{description}</p>
              </div>
            )}
          </div>
          {/* Scroll Indicator */}
          
        </div>
      </div>
    </section>
  );
};

export default PageHero;
