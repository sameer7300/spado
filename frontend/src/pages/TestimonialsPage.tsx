import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TestimonialForm from '../components/TestimonialForm';
import PageHero from '../components/PageHero';
import './TestimonialsPage.css';

interface Testimonial {
  id: number;
  full_name: string;
  message: string;
  rating: number;
  star_rating_display: string;
  image_url: string | null;
  is_featured: boolean;
  submitted_at: string;
}

interface PageHero {
  id: number;
  title: string;
  background_image: string;
}

const TestimonialsPage: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [heroData, setHeroData] = useState<PageHero | null>(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchData();
  }, [currentPage]);

  const fetchData = async () => {
    try {
      const [testimonialsRes, heroRes] = await Promise.all([
        axios.get(`/api/core/testimonials/?page=${currentPage}`),
        axios.get('/api/core/page-heroes/?page=testimonials')
      ]);
      
      setTestimonials(testimonialsRes.data.results || testimonialsRes.data);
      if (testimonialsRes.data.count) {
        setTotalPages(Math.ceil(testimonialsRes.data.count / 10));
      }
      
      setHeroData(heroRes.data.results?.[0] || heroRes.data[0] || null);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFormSuccess = () => {
    setShowForm(false);
    // Optionally refresh testimonials or show a success message
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <div key={index} className={`star-display ${index < rating ? 'filled' : ''}`}>
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      </div>
    ));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="testimonials-page">
        <PageHero title="Testimonials" />
        <div className="container">
          <div className="loading-container">
            <div className="loading-spinner-large"></div>
            <p>Loading testimonials...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="testimonials-page">
      <PageHero 
        title={heroData?.title || "Testimonials"} 
        backgroundImage={heroData?.background_image}
      />
      
      <div className="container">
        <div className="testimonials-header">
          <div className="header-decoration"></div>
          <h2>
            <span className="header-icon">💬</span>
            What People Say About SPADO
          </h2>
          <p>Read testimonials from people who have experienced our work firsthand and see the impact we're making together.</p>
          
          <button 
            className="btn-primary toggle-btn"
            onClick={() => setShowForm(!showForm)}
          >
            <span>{showForm ? 'View Testimonials' : 'Share Your Experience'}</span>
            <svg className="btn-icon" viewBox="0 0 24 24" fill="currentColor">
              {showForm ? (
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              ) : (
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
              )}
            </svg>
          </button>
        </div>

        {showForm ? (
          <div className="form-section">
            <div className="form-section-header">
              <h3>
                <span className="section-icon">✨</span>
                Submit Your Testimonial
              </h3>
              <p>Share your experience and help others understand the impact of our work</p>
            </div>
            <TestimonialForm onSuccess={handleFormSuccess} />
          </div>
        ) : (
          <>
            <div className="testimonials-grid">
              {testimonials.length > 0 ? (
                testimonials.map((testimonial, index) => (
                  <div 
                    key={testimonial.id} 
                    className={`testimonial-card ${testimonial.is_featured ? 'featured' : ''}`}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {testimonial.is_featured && (
                      <div className="featured-badge">
                        <svg className="badge-icon" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                        </svg>
                        Featured
                      </div>
                    )}
                    
                    <div className="testimonial-header">
                      <div className="avatar-container">
                        {testimonial.image_url ? (
                          <img 
                            src={`http://127.0.0.1:8000${testimonial.image_url}`} 
                            alt={testimonial.full_name}
                            className="testimonial-avatar"
                          />
                        ) : (
                          <div className="avatar-placeholder">
                            <svg viewBox="0 0 24 24" fill="currentColor">
                              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                            </svg>
                          </div>
                        )}
                      </div>
                      <div className="testimonial-info">
                        <h3>{testimonial.full_name}</h3>
                        <div className="rating-display">
                          {renderStars(testimonial.rating)}
                          <span className="rating-text">({testimonial.rating}/5)</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="testimonial-content">
                      <div className="quote-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
                        </svg>
                      </div>
                      <p>{testimonial.message}</p>
                    </div>
                    
                    <div className="testimonial-footer">
                      <div className="date-container">
                        <svg className="date-icon" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                        </svg>
                        <span className="date">{formatDate(testimonial.submitted_at)}</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-testimonials">
                  <div className="empty-state-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4v3c0 .6.4 1 1 1h.5c.2 0 .5-.1.7-.3L12.9 18H20c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
                    </svg>
                  </div>
                  <h3>No testimonials yet</h3>
                  <p>Be the first to share your experience with SPADO!</p>
                  <button 
                    className="btn-primary"
                    onClick={() => setShowForm(true)}
                  >
                    <span>Share Your Experience</span>
                    <svg className="btn-icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                    </svg>
                  </button>
                </div>
              )}
            </div>

            {totalPages > 1 && (
              <div className="pagination">
                <button 
                  className="btn-secondary"
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                >
                  <svg className="btn-icon-small" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
                  </svg>
                  Previous
                </button>
                
                <div className="page-info">
                  <span className="page-current">{currentPage}</span>
                  <span className="page-separator">of</span>
                  <span className="page-total">{totalPages}</span>
                </div>
                
                <button 
                  className="btn-secondary"
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <svg className="btn-icon-small" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z"/>
                  </svg>
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default TestimonialsPage;