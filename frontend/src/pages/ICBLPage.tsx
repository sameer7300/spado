import React from 'react';
import { Link } from 'react-router-dom';
import './ICBLPage.css';

const ICBLPage: React.FC = () => {
  return (
    <div className="icbl-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="container">
            <h1 className="hero-title">International Campaign to Ban Landmines (ICBL)</h1>
            <p className="hero-subtitle">
              Working towards a mine-free world through research, advocacy, and victim assistance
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
                  <span className="section-badge gradient-badge primary">About ICBL</span>
                </div>
                <div className="intro-content">
                  <p>
                    SPADO serves as the focal point for the International Campaign to Ban Landmines (ICBL) in Pakistan. 
                    We conduct annual research on landmines, covering policy, mine action, stockpiles, use, casualties, 
                    and victim assistance. Our comprehensive reports are published and presented during the meetings of 
                    State Parties to the Landmine Ban Convention.
                  </p>
                </div>
              </div>

              {/* Research Overview */}
              <div className="content-card research-overview">
                <div className="section-header">
                  <span className="section-badge gradient-badge success">Research Initiatives</span>
                </div>
                <div className="research-content">
                  <p>
                    In 2012, SPADO conducted the first comprehensive research on the Impacts of Landmines and 
                    Explosive Remnants of War in Pakistan, in partnership with Geneva Call. The study covered:
                  </p>
                  <ul className="research-list">
                    <li>Background of the landmine problem in Pakistan</li>
                    <li>Documentation of casualties and affected communities</li>
                    <li>Mine risk education initiatives</li>
                    <li>Mine action and clearance efforts</li>
                    <li>Support systems for landmine victims</li>
                    <li>Policy recommendations for government and stakeholders</li>
                  </ul>
                  
                  <div className="highlight-box">
                    <h4>FATA Research Project</h4>
                    <p>
                      A major component of our research focused on FATA, where landmine and explosive weapon 
                      casualties have remained high. The field data was collected across all tribal areas, 
                      including key informant interviews and focus group discussions. The report was launched 
                      during the 12th Meeting of State Parties to the Mine Ban Treaty in Geneva in 2012.
                    </p>
                  </div>
                </div>
              </div>

              {/* Key Activities */}
              <div className="content-card activities-card">
                <div className="section-header">
                  <span className="section-badge gradient-badge warning">Key Activities</span>
                </div>
                <div className="activities-grid">
                  <div className="activity-item">
                    <div className="activity-icon">
                      <i className="fas fa-chart-line"></i>
                    </div>
                    <h4>Annual Research</h4>
                    <p>Comprehensive studies on landmines covering policy, mine action, and victim assistance</p>
                  </div>
                  <div className="activity-item">
                    <div className="activity-icon">
                      <i className="fas fa-database"></i>
                    </div>
                    <h4>Casualty Database</h4>
                    <p>Maintaining a detailed database of landmine and UXO casualties in Pakistan</p>
                  </div>
                  <div className="activity-item">
                    <div className="activity-icon">
                      <i className="fas fa-file-alt"></i>
                    </div>
                    <h4>Annual Reports</h4>
                    <p>Publishing and presenting findings at State Parties meetings</p>
                  </div>
                  <div className="activity-item">
                    <div className="activity-icon">
                      <i className="fas fa-users"></i>
                    </div>
                    <h4>Field Research</h4>
                    <p>Conducting comprehensive studies in FATA and tribal areas</p>
                  </div>
                  <div className="activity-item">
                    <div className="activity-icon">
                      <i className="fas fa-handshake"></i>
                    </div>
                    <h4>Partnerships</h4>
                    <p>Collaborating with Geneva Call and other organizations</p>
                  </div>
                </div>
              </div>

              {/* Research Impact */}
              <div className="content-card impact-card">
                <div className="section-header">
                  <span className="section-badge gradient-badge info">Research Impact</span>
                </div>
                <div className="impact-content">
                  <p>
                    The comprehensive research conducted by SPADO has provided crucial insights into the landmine 
                    situation in Pakistan, particularly in the Federally Administered Tribal Areas (FATA). The study 
                    has helped inform policy decisions and has been instrumental in raising awareness about the 
                    ongoing challenges posed by landmines and explosive remnants of war.
                  </p>
                  <p>
                    The research findings have been presented at international forums, including the meetings of 
                    State Parties to the Mine Ban Treaty in Geneva, contributing to the global understanding of 
                    landmine impacts in conflict-affected regions.
                  </p>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="sidebar-column">
              {/* Research Highlights */}
              <div className="sidebar-card highlights-card">
                <h4>Research Highlights</h4>
                <div className="highlight-item">
                  <div className="highlight-label">Partnership</div>
                  <div className="highlight-value">Geneva Call</div>
                </div>
                <div className="highlight-item">
                  <div className="highlight-label">Focus Area</div>
                  <div className="highlight-value">FATA & Tribal Areas</div>
                </div>
                <div className="highlight-item">
                  <div className="highlight-label">Launch Year</div>
                  <div className="highlight-value">2012</div>
                </div>
                <div className="highlight-item">
                  <div className="highlight-label">International Presentation</div>
                  <div className="highlight-value">12th Meeting of State Parties, Geneva</div>
                </div>
              </div>

              {/* Related Research */}
              <div className="sidebar-card related-research">
                <h4>Related Research</h4>
                <div className="related-links">
                  <Link to="/small-arms-research" className="related-link">
                    <i className="fas fa-arrow-right"></i>
                    <span>Small Arms Research</span>
                  </Link>
                  <Link to="/international-action" className="related-link">
                    <i className="fas fa-arrow-right"></i>
                    <span>International Action</span>
                  </Link>
                  <Link to="/armed-violence-development" className="related-link">
                    <i className="fas fa-arrow-right"></i>
                    <span>Armed Violence & Development</span>
                  </Link>
                </div>
              </div>

              {/* Contact Information */}
              <div className="sidebar-card contact-info">
                <h4>Contact Our Team</h4>
                <div className="contact-item">
                  <i className="fas fa-envelope"></i>
                  <span>info@spado.org.pk</span>
                </div>
                <div className="social-links">
                  <a href="https://twitter.com/SPADO_Pakistan" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-twitter"></i>
                  </a>
                  <a href="https://facebook.com/SPADOPakistan" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-facebook"></i>
                  </a>
                  <a href="https://www.linkedin.com/company/spado-pakistan" target="_blank" rel="noopener noreferrer">
                    <i className="fab fa-linkedin"></i>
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

export default ICBLPage;
