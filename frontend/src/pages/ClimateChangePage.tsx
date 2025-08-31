import React, { useState, useEffect } from 'react';
import { getPageHero, getClimateChangeContent, getClimateChangeGallery, getClimateChangeCards } from '../services/api';
import type { PageHero as PageHeroType, ClimateChangePageContent, ClimateChangeGalleryImage, ClimateChangeCard } from '../types';
import PageHero from '../components/PageHero';
import './ClimateChangePage.css';

const ClimateChangePage: React.FC = () => {
  const [hero, setHero] = useState<PageHeroType | null>(null);
  const [content, setContent] = useState<ClimateChangePageContent | null>(null);
  const [galleryImages, setGalleryImages] = useState<ClimateChangeGalleryImage[]>([]);
  const [cards, setCards] = useState<ClimateChangeCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const fetchClimateChangeData = async () => {
      try {
        setLoading(true);
        const [heroResponse, contentResponse, galleryResponse, cardsResponse] = await Promise.all([
          getPageHero('climate-change').catch(() => null),
          getClimateChangeContent(),
          getClimateChangeGallery(),
          getClimateChangeCards()
        ]);
        
        // Debug logging
        console.log('API Responses:', {
          heroResponse: heroResponse?.data,
          contentResponse: contentResponse.data,
          galleryResponse: galleryResponse.data,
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
        
        const galleryData = galleryResponse.data?.results || galleryResponse.data || [];
        setGalleryImages(galleryData);
        
        const cardsData = cardsResponse.data?.results || cardsResponse.data || [];
        setCards(cardsData);
      } catch (err) {
        setError('Failed to load climate change page content');
        console.error('Error fetching climate change data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchClimateChangeData();
  }, []);


  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(cards.length / 3));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(cards.length / 3)) % Math.ceil(cards.length / 3));
  };

  const handleCardClick = (card: ClimateChangeCard) => {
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
      <div className="climate-change-loading">
        <div className="loading-spinner"></div>
        <p>Loading climate change content...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="climate-change-error">
        <h2>Error</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="climate-change-page">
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
              <h1 className="hero-title">Climate Change Action</h1>
              <p className="hero-subtitle">
                Addressing the climate crisis through sustainable solutions and community engagement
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

          {/* Main Content Section with Gallery */}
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

                {/* Vertical Image Gallery */}
                <div className="vertical-gallery">
                  <h3 className="gallery-title">Gallery</h3>
                  <div className="gallery-images">
                    {galleryImages.map((image) => (
                      <div key={image.id} className="gallery-item">
                        <img
                          src={image.image.startsWith('http') ? image.image : `http://127.0.0.1:8000${image.image}`}
                          alt={image.alt_text || image.title}
                          className="gallery-image"
                        />
                        <div className="image-overlay">
                          <h4 className="image-title">{image.title}</h4>
                          {image.caption && (
                            <p className="image-caption">{image.caption}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Cards Slider Section */}
      {cards.length > 0 && (
        <section className="cards-section">
          <div className="container">
            <h2 className="cards-title">Our Climate Initiatives</h2>
            <div className="cards-slider">
              <button 
                className="slider-btn prev-btn" 
                onClick={prevSlide}
                disabled={cards.length <= 3}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
                </svg>
              </button>
              
              <div className="cards-container">
                <div 
                  className="cards-track"
                  style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                  {Array.from({ length: Math.ceil(cards.length / 3) }).map((_, slideIndex) => (
                    <div key={slideIndex} className="cards-slide">
                      <div className="cards-row">
                        {cards.slice(slideIndex * 3, (slideIndex + 1) * 3).map((card) => (
                          <div 
                            key={card.id} 
                            className={`climate-card ${card.link_url && card.link_url !== '#' ? 'clickable' : ''}`}
                            onClick={() => handleCardClick(card)}
                          >
                            <div className="card-image">
                              <img
                                src={card.image.startsWith('http') ? card.image : `http://127.0.0.1:8000${card.image}`}
                                alt={card.alt_text || card.title}
                              />
                              <div className="card-overlay">
                                <h3 className="card-title">{card.title}</h3>
                              </div>
                            </div>
                            <div className="card-content">
                              <p className="card-description">{card.description}</p>
                              {card.link_url && card.link_url !== '#' && (
                                <div className="card-link-indicator">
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
                  ))}
                </div>
              </div>
              
              <button 
                className="slider-btn next-btn" 
                onClick={nextSlide}
                disabled={cards.length <= 3}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
                </svg>
              </button>
            </div>
            
            {/* Slider Indicators */}
            {cards.length > 3 && (
              <div className="slider-indicators">
                {Array.from({ length: Math.ceil(cards.length / 3) }).map((_, index) => (
                  <button
                    key={index}
                    className={`indicator ${index === currentSlide ? 'active' : ''}`}
                    onClick={() => setCurrentSlide(index)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};

export default ClimateChangePage;
