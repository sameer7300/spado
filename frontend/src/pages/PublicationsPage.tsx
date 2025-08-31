import React, { useState, useEffect } from 'react';
import { getPageHero, getPublications } from '../services/api';
import type { PageHero as PageHeroType, Publication } from '../types';
import PageHero from '../components/PageHero';
import './PublicationsPage.css';

const PublicationsPage: React.FC = () => {
  const [hero, setHero] = useState<PageHeroType | null>(null);
  const [publications, setPublications] = useState<Publication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPublication, setSelectedPublication] = useState<Publication | null>(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const fetchPublicationsData = async () => {
      try {
        setLoading(true);
        const [heroResponse, publicationsResponse] = await Promise.all([
          getPageHero('publications'),
          getPublications()
        ]);
        
        if (heroResponse.data.length > 0) {
          setHero(heroResponse.data[0]);
        }
        setPublications(publicationsResponse.data);
      } catch (err) {
        console.error('Error fetching publications data:', err);
        setError('Failed to load publications data');
      } finally {
        setLoading(false);
      }
    };

    fetchPublicationsData();
  }, []);

  const handlePublicationClick = (publication: Publication) => {
    setSelectedPublication(publication);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedPublication(null);
  };


  if (error) {
    return (
      <div className="publications-page">
        <div className="error-container">
          <h2>Error</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return null;
  }

  return (
    <div className="publications-page">
      {/* Hero Section */}
      {hero ? (
        <PageHero
          title={hero.title}
          backgroundImage={hero.background_image}
        />
      ) : (
        <PageHero
          title="Publications"
          subtitle="Explore our research and publications"
        />
      )}

      {/* Publications Section */}
      <section className="publications-section">
        <div className="container">
          <div className="publications-grid">
            {publications.map((publication, index) => (
              <div 
                key={publication.id}
                className="publication-card"
                onClick={() => handlePublicationClick(publication)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="publication-image-wrapper">
                  <img 
                    src={publication.image.startsWith('http') 
                      ? publication.image 
                      : `http://127.0.0.1:8000${publication.image}`
                    }
                    alt={publication.alt_text || publication.title}
                    className="publication-image"
                    onError={(e) => {
                      e.currentTarget.src = 'https://via.placeholder.com/300x400/01411C/ffffff?text=Publication';
                    }}
                  />
                  <div className="publication-overlay">
                    <div className="publication-overlay-content">
                      <i className="fas fa-book publication-icon"></i>
                      <span className="publication-overlay-text">View Details</span>
                    </div>
                  </div>
                </div>
                <div className="publication-content">
                  <h3 className="publication-title">{publication.title}</h3>
                  <div className="publication-meta">
                    <span className="publication-badge">Available on Request</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {publications.length === 0 && (
            <div className="no-publications">
              <div className="no-publications-content">
                <i className="fas fa-book-open no-publications-icon"></i>
                <h3>No Publications Available</h3>
                <p>Publications will be displayed here once they are added.</p>
              </div>
            </div>
          )}
        </div>
      </section>


      {/* Publication Modal */}
      {showModal && (
        <div className="publication-modal-overlay" onClick={closeModal}>
          <div className="publication-modal" onClick={(e) => e.stopPropagation()}>
            <div className="publication-modal-header">
              <h3>Publication Request</h3>
              <button className="modal-close-btn" onClick={closeModal}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="publication-modal-body">
              {selectedPublication && (
                <div className="selected-publication-info">
                  <img 
                    src={selectedPublication.image.startsWith('http') 
                      ? selectedPublication.image 
                      : `http://127.0.0.1:8000${selectedPublication.image}`
                    }
                    alt={selectedPublication.alt_text || selectedPublication.title}
                    className="modal-publication-image"
                  />
                  <h4>{selectedPublication.title}</h4>
                </div>
              )}
              <div className="modal-content">
                <div className="availability-notice">
                  <i className="fas fa-book fa-2x"></i>
                  <h5>Publication Available on Request</h5>
                  <p>This publication is available upon request. Please contact us using the information below.</p>
                </div>
                <div className="contact-options">
                  <div className="contact-option">
                    <i className="fas fa-phone text-success"></i>
                    <strong>Phone: +92-51-2293658-9</strong>
                  </div>
                  <div className="contact-option">
                    <i className="fas fa-envelope text-info"></i>
                    <strong>Email: info@spado.org.pk</strong>
                  </div>
                </div>
              </div>
            </div>
            <div className="publication-modal-footer">
              <button className="modal-btn secondary" onClick={closeModal}>
                Close
              </button>
              <a href="tel:+92-51-2293658-9" className="modal-btn success">
                <i className="fas fa-phone"></i> Call Now
              </a>
              <a href="mailto:info@spado.org.pk" className="modal-btn primary">
                <i className="fas fa-envelope"></i> Send Email
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PublicationsPage;
