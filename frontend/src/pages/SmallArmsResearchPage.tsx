import React from 'react';
import { Link } from 'react-router-dom';
import './SmallArmsResearchPage.css';

const SmallArmsResearchPage: React.FC = () => {
  return (
    <div className="small-arms-research-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="container">
            <h1 className="hero-title">Research on Small Arms and Light Weapons</h1>
            <p className="hero-subtitle">
              Comprehensive analysis of small arms proliferation and its impact on community safety and security
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="main-content">
        <div className="container">
          <div className="content-grid">
            {/* Main Content */}
            <div className="main-column">
              {/* Introduction */}
              <div className="content-card intro-card">
                <div className="section-header">
                  <span className="section-badge gradient-badge primary">Research Overview</span>
                </div>
                <div className="intro-content">
                  <div className="intro-visual">
                    <div className="research-icon">
                      <i className="fas fa-search"></i>
                    </div>
                    <h3>Understanding Small Arms Impact</h3>
                  </div>
                  <p className="intro-text">
                    This research study examines the relationship between small arms proliferation and criminal activities in Peshawar, Pakistan. The study focuses on understanding the patterns, causes, and consequences of crimes committed using small arms and light weapons in the region.
                  </p>
                  <p className="intro-text">
                    Peshawar, being a strategic location near the Afghanistan border, has experienced significant challenges related to the illegal circulation of small arms. This case study provides valuable insights into the dynamics of armed violence and its impact on community safety and security.
                  </p>
                </div>
              </div>

              {/* Research Focus Areas */}
              <div className="content-card focus-areas-card">
                <div className="section-header">
                  <span className="section-badge gradient-badge success">Research Focus Areas</span>
                </div>
                <div className="focus-areas-content">
                  <p className="focus-intro">
                    The study examines various aspects of small arms-related crimes in Peshawar, providing comprehensive analysis of the security challenges faced by the local community.
                  </p>
                  <div className="focus-grid">
                    <div className="focus-item">
                      <div className="focus-icon">
                        <i className="fas fa-chart-line"></i>
                      </div>
                      <h4>Crime Pattern Analysis</h4>
                      <p>Analysis of crime patterns involving small arms and light weapons</p>
                    </div>
                    <div className="focus-item">
                      <div className="focus-icon">
                        <i className="fas fa-shield-alt"></i>
                      </div>
                      <h4>Community Safety Impact</h4>
                      <p>Impact assessment on community safety and security</p>
                    </div>
                    <div className="focus-item">
                      <div className="focus-icon">
                        <i className="fas fa-exclamation-triangle"></i>
                      </div>
                      <h4>Violence Factors</h4>
                      <p>Identification of key factors contributing to armed violence</p>
                    </div>
                    <div className="focus-item">
                      <div className="focus-icon">
                        <i className="fas fa-lightbulb"></i>
                      </div>
                      <h4>Policy Solutions</h4>
                      <p>Recommendations for policy interventions and community-based solutions</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Key Findings */}
              <div className="content-card findings-card">
                <div className="section-header">
                  <span className="section-badge gradient-badge warning">Key Findings</span>
                </div>
                <div className="findings-content">
                  <div className="findings-visual">
                    <div className="findings-icon">
                      <i className="fas fa-clipboard-list"></i>
                    </div>
                    <h3>Research Insights</h3>
                  </div>
                  <p className="findings-text">
                    The research provides important insights into the challenges of small arms proliferation and its connection to criminal activities in Peshawar. The findings contribute to a better understanding of armed violence dynamics in the region and inform policy recommendations for addressing these security challenges.
                  </p>
                  
                  <div className="impact-metrics">
                    <div className="metric-item">
                      <div className="metric-icon">
                        <i className="fas fa-map-marker-alt"></i>
                      </div>
                      <div className="metric-content">
                        <h5>Geographic Focus</h5>
                        <p>Peshawar, Pakistan - Strategic border location</p>
                      </div>
                    </div>
                    <div className="metric-item">
                      <div className="metric-icon">
                        <i className="fas fa-users"></i>
                      </div>
                      <div className="metric-content">
                        <h5>Community Impact</h5>
                        <p>Analysis of effects on local communities and families</p>
                      </div>
                    </div>
                    <div className="metric-item">
                      <div className="metric-icon">
                        <i className="fas fa-balance-scale"></i>
                      </div>
                      <div className="metric-content">
                        <h5>Policy Framework</h5>
                        <p>Legal and regulatory analysis for effective interventions</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Research Categories */}
              <div className="content-card categories-card">
                <div className="section-header">
                  <span className="section-badge gradient-badge info">Research Categories</span>
                </div>
                <div className="categories-content">
                  <div className="category-tags">
                    <span className="category-tag campaigns">Campaigns</span>
                    <span className="category-tag weapons">Light Weapons</span>
                    <span className="category-tag research">Research</span>
                    <span className="category-tag small-arms">Research on Small Arms</span>
                    <span className="category-tag projects">Research Projects</span>
                    <span className="category-tag spado">SPADO Research Projects</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="sidebar-column">
              {/* Research Details */}
              <div className="sidebar-card research-details">
                <h4>Research Details</h4>
                <div className="detail-item">
                  <span className="detail-label">Location</span>
                  <span className="detail-value">Peshawar, Pakistan</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Research Type</span>
                  <span className="detail-value">Case Study Analysis</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Focus</span>
                  <span className="detail-value">Small Arms & Crime Correlation</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Status</span>
                  <span className="detail-value status-completed">Completed</span>
                </div>
              </div>

              {/* Key Statistics */}
              <div className="sidebar-card statistics">
                <h4>Key Statistics</h4>
                <div className="stat-item">
                  <div className="stat-icon">
                    <i className="fas fa-crosshairs"></i>
                  </div>
                  <div className="stat-content">
                    <span className="stat-number">Border Region</span>
                    <span className="stat-label">Strategic Location</span>
                  </div>
                </div>
                <div className="stat-item">
                  <div className="stat-icon">
                    <i className="fas fa-exclamation-triangle"></i>
                  </div>
                  <div className="stat-content">
                    <span className="stat-number">High Risk</span>
                    <span className="stat-label">Security Challenges</span>
                  </div>
                </div>
                <div className="stat-item">
                  <div className="stat-icon">
                    <i className="fas fa-users"></i>
                  </div>
                  <div className="stat-content">
                    <span className="stat-number">Community</span>
                    <span className="stat-label">Safety Focus</span>
                  </div>
                </div>
              </div>

              {/* Related Research */}
              <div className="sidebar-card related-research">
                <h4>Related Research</h4>
                <div className="related-links">
                  <Link to="/international-action" className="related-link">
                    <i className="fas fa-arrow-right"></i>
                    <span>International Action on Small Arms</span>
                  </Link>
                  <Link to="/armed-violence-disability" className="related-link">
                    <i className="fas fa-arrow-right"></i>
                    <span>Armed Violence and Disability</span>
                  </Link>
                  <Link to="/armed-violence-development" className="related-link">
                    <i className="fas fa-arrow-right"></i>
                    <span>Armed Violence and Development</span>
                  </Link>
                </div>
              </div>

              {/* Contact Information */}
              <div className="sidebar-card contact-info">
                <h4>Contact Research Team</h4>
               
                <div className="contact-item">
                  <i className="fas fa-envelope"></i>
                  <span>info@spado.org.pk</span>
                </div>
                <div className="social-links">
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-instagram"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SmallArmsResearchPage;
