import React, { useState, useEffect } from 'react';
import { getPageHero, getArmsControlContent, getArmsControlCards } from '../services/api';
import type { PageHero as PageHeroType, ArmsControlPageContent, ArmsControlCard } from '../types';
import PageHero from '../components/PageHero';
import './ArmsControlPage.css';

const ArmsControlPage: React.FC = () => {
  const [hero, setHero] = useState<PageHeroType | null>(null);
  const [content, setContent] = useState<ArmsControlPageContent | null>(null);
  const [cards, setCards] = useState<ArmsControlCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchArmsControlData = async () => {
      try {
        setLoading(true);
        const [heroResponse, contentResponse, cardsResponse] = await Promise.all([
          getPageHero('arms_control').catch(() => null),
          getArmsControlContent(),
          getArmsControlCards()
        ]);
        
        // Debug logging
        console.log('API Responses:', {
          heroResponse: heroResponse?.data,
          contentResponse: contentResponse.data,
          cardsResponse: cardsResponse.data
        });
        
        if (heroResponse?.data && heroResponse.data.length > 0) {
          setHero(heroResponse.data[0]);
        }
        
        // Handle both paginated (results) and direct array responses
        const contentData = contentResponse.data?.results || contentResponse.data || [];
        if (contentData.length > 0) {
          setContent(contentData[0]);
        }
        
        const cardsData = cardsResponse.data?.results || cardsResponse.data || [];
        setCards(cardsData);
      } catch (err) {
        setError('Failed to load arms control content');
        console.error('Error fetching arms control data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchArmsControlData();
  }, []);

  const handleCardClick = (card: ArmsControlCard) => {
    if (card.link_url && card.link_url !== '#') {
      if (card.link_type === 'external') {
        window.open(card.link_url, '_blank', 'noopener noreferrer');
      } else {
        window.location.href = card.link_url;
      }
    }
  };

  if (loading) {
    return (
      <div className="arms-control-loading">
        <div className="loading-spinner"></div>
        <p>Loading arms control content...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="arms-control-error">
        <h2>Error</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="arms-control-page">
      {/* Hero Section */}
      {hero ? (
        <PageHero
          title={hero.title}
          backgroundImage={hero.background_image}
        />
      ) : (
        <div className="default-hero">
          <div className="hero-overlay"></div>
          <div className="container">
            <div className="hero-content">
              <h1 className="hero-title">Arms Control & Humanitarian Disarmament</h1>
              <p className="hero-subtitle">
                Working towards a world free from the threat of weapons of mass destruction and conventional arms
              </p>
            </div>
          </div>
        </div>
      )}

      {content && (
        <>
          {/* Full-width Introduction Section */}
          <section className="introduction-section">
            <div className="container">
              <div className="introduction-content">
                <div 
                  className="introduction-text" 
                  dangerouslySetInnerHTML={{ __html: content.introduction_text }}
                />
              </div>
            </div>
          </section>

          {/* Main Content Section */}
          <section className="main-content-section">
            <div className="container">
              <div className="content-layout">
                {/* Text Content */}
                <div className="text-content">
                  <h2 className="section-title">{content.section_title}</h2>
                  <div 
                    className="formatted-content" 
                    dangerouslySetInnerHTML={{ __html: content.section_content }}
                  />
                </div>

               
              </div>
            </div>
          </section>
        </>
      )}

      {/* Cards Gallery Section at Bottom */}
      {cards.length > 0 && (
        <section className="cards-gallery-section">
          <div className="container">
            <h2 className="gallery-title">Arms Control & Disarmament Initiatives</h2>
            <div className="cards-gallery">
              {cards.map(card => (
                <div 
                  key={`gallery-${card.id}`} 
                  className={`gallery-card ${card.link_url && card.link_url !== '#' ? 'clickable' : ''}`}
                  onClick={() => handleCardClick(card)}
                >
                  <div className="gallery-card-image">
                    <img
                      src={card.image.startsWith('http') ? card.image : `http://127.0.0.1:8000${card.image}`}
                      alt={card.alt_text || card.title}
                    />
                    <div className="gallery-card-overlay">
                      <h3 className="gallery-card-title">{card.title}</h3>
                    </div>
                  </div>
                  <div className="gallery-card-content">
                    <p className="gallery-card-description">{card.description}</p>
                    {card.link_url && card.link_url !== '#' && (
                      <div className="gallery-card-link-indicator">
                        <span>Learn More</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
          </section>
        )}
    </div>
  );
};

export default ArmsControlPage;
