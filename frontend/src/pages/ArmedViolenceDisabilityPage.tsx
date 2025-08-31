import React from 'react';
import './ArmedViolenceDisabilityPage.css';

const ArmedViolenceDisabilityPage: React.FC = () => {
  return (
    <div className="armed-violence-disability-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="container">
            <h1 className="hero-title">Armed Violence and Disability Research</h1>
            <p className="hero-subtitle">
              Partnership with Handicap International Belgium - Understanding the lasting impacts of armed violence on communities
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
              {/* Partnership Overview */}
              <div className="content-card partnership-card">
                <div className="section-header">
                  <span className="section-badge gradient-badge primary">Partnership with Handicap International Belgium</span>
                </div>
                <div className="partnership-content">
                  <div className="partnership-visual">
                    <div className="partnership-icon">
                      <i className="fas fa-handshake"></i>
                    </div>
                    <h3>International Collaboration</h3>
                  </div>
                  <p className="partnership-text">
                    Armed violence has powerful, lasting impacts, inflicting severe injuries and impairments and leaving behind broken families, fearful communities and societies in which violence is the norm. It is a daily fear and fact of life for millions of people, particularly those in low income countries and in the marginalized urban zones of more developed countries.
                  </p>
                  <p className="partnership-text">
                    SPADO has carried out a research, in partnership with Handicap International Belgium, on armed violence and disability. The study focused on the historical context of armed violence, actors, understanding the existing legal frameworks, victims assistance and providing relevant recommendations to the government and civil society organizations.
                  </p>
                </div>
              </div>

              {/* Research Methodology */}
              <div className="content-card methodology-card">
                <div className="section-header">
                  <span className="section-badge gradient-badge success">Research Methodology</span>
                </div>
                <div className="methodology-content">
                  <div className="methodology-grid">
                    <div className="method-item">
                      <div className="method-icon">
                        <i className="fas fa-comments"></i>
                      </div>
                      <h4>Survivor Interviews</h4>
                      <p>Interviews with survivors of armed violence</p>
                    </div>
                    <div className="method-item">
                      <div className="method-icon">
                        <i className="fas fa-users"></i>
                      </div>
                      <h4>Key Informant Interviews</h4>
                      <p>Key informant interviews with diverse stakeholders</p>
                    </div>
                    <div className="method-item">
                      <div className="method-icon">
                        <i className="fas fa-shield-alt"></i>
                      </div>
                      <h4>Police Data Collection</h4>
                      <p>Secondary data collection from police stations</p>
                    </div>
                    <div className="method-item">
                      <div className="method-icon">
                        <i className="fas fa-hospital"></i>
                      </div>
                      <h4>Hospital Analysis</h4>
                      <p>Hospital data analysis and documentation</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Research Focus Areas */}
              <div className="content-card focus-areas-card">
                <div className="section-header">
                  <span className="section-badge gradient-badge warning">Research Focus Areas</span>
                </div>
                <div className="focus-areas-content">
                  <div className="focus-grid">
                    <div className="focus-item">
                      <div className="focus-icon">
                        <i className="fas fa-history"></i>
                      </div>
                      <h4>Historical Context</h4>
                      <p>Historical context of armed violence</p>
                    </div>
                    <div className="focus-item">
                      <div className="focus-icon">
                        <i className="fas fa-users-cog"></i>
                      </div>
                      <h4>Key Actors</h4>
                      <p>Identification of key actors and stakeholders</p>
                    </div>
                    <div className="focus-item">
                      <div className="focus-icon">
                        <i className="fas fa-gavel"></i>
                      </div>
                      <h4>Legal Frameworks</h4>
                      <p>Analysis of existing legal frameworks</p>
                    </div>
                    <div className="focus-item">
                      <div className="focus-icon">
                        <i className="fas fa-hands-helping"></i>
                      </div>
                      <h4>Victims Assistance</h4>
                      <p>Victims assistance mechanisms</p>
                    </div>
                    <div className="focus-item">
                      <div className="focus-icon">
                        <i className="fas fa-clipboard-list"></i>
                      </div>
                      <h4>Policy Recommendations</h4>
                      <p>Policy recommendations for government and CSOs</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Global Impact */}
              <div className="content-card impact-card">
                <div className="section-header">
                  <span className="section-badge gradient-badge info">Global Impact</span>
                </div>
                <div className="impact-content">
                  <div className="impact-visual">
                    <div className="impact-icon">
                      <i className="fas fa-globe"></i>
                    </div>
                    <h3>Comparative Case Study</h3>
                  </div>
                  <p className="impact-text">
                    The research study was published as a comprehensive case study alongside three other conflict-affected countries: Haiti, Colombia, and Uganda. This comparative approach provides valuable insights into the universal challenges faced by communities affected by armed violence and disability.
                  </p>
                  <p className="impact-text">
                    The findings contribute to the global understanding of how armed violence creates lasting disabilities and the urgent need for comprehensive support systems for survivors and their families.
                  </p>
                  
                  <div className="countries-studied">
                    <h4>Countries Studied</h4>
                    <div className="countries-grid">
                      <div className="country-item">
                        <i className="fas fa-flag"></i>
                        <span>Pakistan</span>
                      </div>
                      <div className="country-item">
                        <i className="fas fa-flag"></i>
                        <span>Haiti</span>
                      </div>
                      <div className="country-item">
                        <i className="fas fa-flag"></i>
                        <span>Colombia</span>
                      </div>
                      <div className="country-item">
                        <i className="fas fa-flag"></i>
                        <span>Uganda</span>
                      </div>
                    </div>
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
                  <span className="detail-label">International Partner</span>
                  <span className="detail-value">Handicap International Belgium</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Research Type</span>
                  <span className="detail-value">Comparative Case Study</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Countries Studied</span>
                  <span className="detail-value">Pakistan, Haiti, Colombia, Uganda</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Focus</span>
                  <span className="detail-value">Armed Violence & Disability</span>
                </div>
              </div>

              {/* Key Impacts */}
              <div className="sidebar-card key-impacts">
                <h4>Key Impacts</h4>
                <div className="impact-item">
                  <i className="fas fa-heart text-danger"></i>
                  <span>Severe injuries and impairments</span>
                </div>
                <div className="impact-item">
                  <i className="fas fa-home text-warning"></i>
                  <span>Broken families and communities</span>
                </div>
                <div className="impact-item">
                  <i className="fas fa-shield-alt text-info"></i>
                  <span>Fearful communities</span>
                </div>
                <div className="impact-item">
                  <i className="fas fa-exclamation-triangle text-danger"></i>
                  <span>Normalized violence in society</span>
                </div>
              </div>

              {/* Related Research */}
              <div className="sidebar-card related-research">
                <h4>Related Research</h4>
                <div className="related-links">
                
                  <a href="/small-arms-research" className="related-link">
                    <i className="fas fa-arrow-right"></i>
                    <span>Small Arms Research</span>
                  </a>
                  <a href="/armed-violence-development" className="related-link">
                    <i className="fas fa-arrow-right"></i>
                    <span>Armed Violence and Development</span>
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

export default ArmedViolenceDisabilityPage;
