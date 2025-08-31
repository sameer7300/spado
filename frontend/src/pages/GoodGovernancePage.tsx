import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './GoodGovernancePage.css';

interface GoodGovernanceContent {
  introduction_text: string;
  section_title: string;
  section_content: string;
}

interface GoodGovernanceCard {
  id: number;
  title: string;
  description: string;
  image: string;
  alt_text: string;
  link_url: string;
}

const GoodGovernancePage: React.FC = () => {
  const [content, setContent] = useState<GoodGovernanceContent | null>(null);
  const [cards, setCards] = useState<GoodGovernanceCard[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [contentRes, cardsRes] = await Promise.all([
          axios.get('/api/core/good-governance-content/'),
          axios.get('/api/core/good-governance-cards/')
        ]);

        // Debug logging
        console.log('API Responses:', {
          contentResponse: contentRes.data,
          cardsResponse: cardsRes.data
        });

        if (contentRes.data.length > 0) {
          setContent(contentRes.data[0]);
        }

        // Handle paginated response from Django REST Framework
        const cardsData = cardsRes.data?.results || cardsRes.data || [];
        setCards(cardsData);

      } catch (err) {
        setError('Failed to load good governance content');
        console.error('Error fetching good governance data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleCardClick = (card: GoodGovernanceCard) => {
    if (card.link_url && card.link_url !== '#') {
      window.open(card.link_url, '_blank', 'noopener noreferrer');
    }
  };

  if (loading) {
    return (
      <div className="good-governance-loading">
        <div className="loading-spinner"></div>
        <p>Loading good governance content...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="good-governance-error">
        <h2>Error</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="good-governance-page">
      {/* Hero Section */}
      <div className="default-hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Good Governance</h1>
            <p className="hero-subtitle">
              Building transparent, accountable, and effective governance for sustainable development
            </p>
          </div>
        </div>
      </div>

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

                {/* Cards Sidebar */}
                {cards.length > 0 && (
                  <aside className="cards-sidebar">
                    <h3 className="sidebar-title">Related Initiatives</h3>
                    <div className="cards-container">
                      {cards.map(card => (
                        <div 
                          key={card.id} 
                          className={`governance-card ${card.link_url && card.link_url !== '#' ? 'clickable' : ''}`}
                          onClick={() => handleCardClick(card)}
                        >
                          <div className="card-image">
                            <img
                              src={card.image.startsWith('http') ? card.image : `http://127.0.0.1:8000${card.image}`}
                              alt={card.alt_text || card.title}
                            />
                            <div className="card-overlay">
                              <h4 className="card-title">{card.title}</h4>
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
                  </aside>
                )}
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default GoodGovernancePage;