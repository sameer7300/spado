import React, { useState, useEffect } from 'react';
import { getPageHero, getMission } from '../services/api';
import type { PageHero as PageHeroType, Mission } from '../types';
import PageHero from '../components/PageHero';
import mission2Image from '../assets/images/mission2.jpg';
import './AboutPage.css';

const AboutPage: React.FC = () => {
  const [hero, setHero] = useState<PageHeroType | null>(null);
  const [mission, setMission] = useState<Mission | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        setLoading(true);
        const [heroResponse, missionResponse] = await Promise.all([
          getPageHero('about'),
          getMission()
        ]);
        
        if (heroResponse.data && heroResponse.data.length > 0) {
          setHero(heroResponse.data[0]);
        }
        
        if (missionResponse.data && missionResponse.data.length > 0) {
          setMission(missionResponse.data[0]);
        }
      } catch (err) {
        setError('Failed to load about page content');
        console.error('Error fetching about data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAboutData();
  }, []);

  if (loading) {
    return (
      <div className="about-loading">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="about-error">
        <h2>Error</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="about-page">
      {/* Hero Section */}
      {hero && (
        <PageHero
          title={hero.title}
          backgroundImage={hero.background_image}
        />
      )}

      {/* Mission Section */}
      {mission && (
        <section className="about-mission">
          <div className="container">
            <div className="mission-content">
              {/* Goal Section */}
              <div className="goal-section">
                <h2 className="section-title">{mission.goal_title}</h2>
                <div className="goal-content">
                  <p>{mission.goal_content}</p>
                </div>
              </div>

              {/* Mission Section */}
              <div className="mission-section">
                <div className="mission-text">
                  <h2 className="section-title">{mission.mission_title}</h2>
                  <h3 className="mission-heading">{mission.mission_heading}</h3>
                  <div className="mission-descriptions">
                    <p className="mission-description">{mission.mission_description_1}</p>
                    <p className="mission-description">{mission.mission_description_2}</p>
                  </div>
                </div>
                {mission.mission_image && (
                  <div className="mission-image">
                    <img 
                      src={mission.mission_image.startsWith('http') ? mission.mission_image : `http://127.0.0.1:8000${mission.mission_image}`}
                      alt={mission.mission_title}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Values Section */}
      <section className="about-values">
        <div className="container">
          <h2 className="section-title">Our Core Values</h2>
          <div className="values-grid">
            <div className="value-item">
              <div className="value-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" width="48" height="48">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3>Peace Building</h3>
              <p>We are committed to fostering peace and reconciliation in communities affected by conflict through dialogue, understanding, and sustainable solutions.</p>
            </div>
            <div className="value-item">
              <div className="value-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" width="48" height="48">
                  <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/>
                </svg>
              </div>
              <h3>Education</h3>
              <p>We believe education is the foundation for sustainable development and social transformation, empowering individuals and communities.</p>
            </div>
            <div className="value-item">
              <div className="value-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" width="48" height="48">
                  <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A1.5 1.5 0 0 0 18.54 8H16c-.8 0-1.54.37-2.01.99L12 11l-1.99-2.01A2.5 2.5 0 0 0 8 8H5.46c-.8 0-1.54.37-2.01.99L1 14.5V22h2v-6h2l2-6 2 6h2v6h4z"/>
                </svg>
              </div>
              <h3>Community Empowerment</h3>
              <p>We work to empower communities to take ownership of their development processes and build sustainable futures together.</p>
            </div>
            <div className="value-item">
              <div className="value-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" width="48" height="48">
                  <path d="M9 11H7v6h2v-6zm4 0h-2v6h2v-6zm4 0h-2v6h2v-6zm2.5-9H19V1h-2v1H7V1H5v1H4.5C3.11 2 2 3.11 2 4.5v15C2 20.89 3.11 22 4.5 22h15c1.39 0 2.5-1.11 2.5-2.5v-15C22 3.11 20.89 2 19.5 2zM20 19.5c0 .28-.22.5-.5.5h-15c-.28 0-.5-.22-.5-.5v-15c0-.28.22-.5.5-.5h15c.28 0 .5.22.5.5v15z"/>
                </svg>
              </div>
              <h3>Innovation</h3>
              <p>We embrace innovative approaches and cutting-edge solutions to address complex social challenges and create lasting impact.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Join Our Growing and Talented Youth Section */}
      <section className="youth-section">
        <div className="container">
          <h2 className="section-title">Join Our Growing and Talented Youth</h2>
          <p className="youth-description">
            Be part of SPADO's dynamic youth network and contribute to positive change in your community. 
            We welcome passionate young individuals who are committed to peace building, education, and social development.
          </p>
          
          <div className="youth-content">
            <form className="youth-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input type="text" id="name" name="name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="age">Age *</label>
                  <input type="number" id="age" name="age" min="16" max="35" required />
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input type="tel" id="phone" name="phone" required />
                </div>
                <div className="form-group">
                  <label htmlFor="gender">Gender *</label>
                  <select id="gender" name="gender" required>
                    <option value="">Select Gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="location">Location *</label>
                  <input type="text" id="location" name="location" placeholder="City, Province" required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input type="email" id="email" name="email" required />
                </div>
              </div>
              
              <div className="form-group full-width">
                <label htmlFor="message">Why do you want to join SPADO? *</label>
                <textarea id="message" name="message" rows={4} placeholder="Tell us about your motivation and how you can contribute to our mission..." required></textarea>
              </div>
              
              <button type="submit" className="submit-btn">
                Join Our Youth Network
              </button>
            </form>
            
            <div className="youth-image">
              <img 
                src={mission2Image} 
                alt="SPADO Youth Team"
                onError={(e) => {
                  e.currentTarget.src = 'https://spado.org.pk/assets/images/joining.jpeg';
                }}
              />
              <div className="image-overlay">
                <h3>Empowering Youth for Change</h3>
                <p>Join hundreds of young changemakers across Pakistan</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
