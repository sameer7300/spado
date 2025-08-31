import React from 'react';
import { Link } from 'react-router-dom';
import './InternationalActionPage.css';

const InternationalActionPage: React.FC = () => {
  return (
    <div className="international-action-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="container">
            <h1 className="hero-title">International Action on Small Arms</h1>
            <p className="hero-subtitle">
              Global initiatives and frameworks for arms control and non-proliferation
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
                  <span className="section-badge gradient-badge primary">Global Framework</span>
                </div>
                <div className="intro-content">
                  <p>
                    The international community has developed several key instruments and frameworks to address the 
                    proliferation of small arms and light weapons (SALW) and their impact on global security and 
                    development.
                  </p>
                </div>
              </div>

              {/* Key Instruments */}
              <div className="content-card instruments-card">
                <div className="section-header">
                  <span className="section-badge gradient-badge success">Key Instruments</span>
                </div>
                <div className="instruments-grid">
                  <div className="instrument-item">
                    <div className="instrument-icon">
                      <i className="fas fa-treaty"></i>
                    </div>
                    <h3>UN Programme of Action (PoA)</h3>
                    <p>
                      The UN PoA to Prevent, Combat and Eradicate the Illicit Trade in Small Arms and Light Weapons 
                      in All Its Aspects is the primary global framework for addressing the illicit trade in SALW.
                    </p>
                  </div>
                  <div className="instrument-item">
                    <div className="instrument-icon">
                      <i className="fas fa-balance-scale"></i>
                    </div>
                    <h3>Arms Trade Treaty (ATT)</h3>
                    <p>
                      The ATT establishes common international standards for the regulation of the international 
                      trade in conventional arms, including small arms and light weapons.
                    </p>
                  </div>
                  <div className="instrument-item">
                    <div className="instrument-icon">
                      <i className="fas fa-globe-africa"></i>
                    </div>
                    <h3>Regional Instruments</h3>
                    <p>
                      Various regional frameworks like the Nairobi Protocol, the ECOWAS Convention, and the 
                      Firearms Protocol complement global efforts in different parts of the world.
                    </p>
                  </div>
                </div>
              </div>

              {/* Implementation and Challenges */}
              <div className="content-card challenges-card">
                <div className="section-header">
                  <span className="section-badge gradient-badge warning">Implementation & Challenges</span>
                </div>
                <div className="challenges-content">
                  <p>
                    While significant progress has been made in establishing international norms and standards, 
                    challenges remain in their effective implementation at national and regional levels.
                  </p>
                  
                  <div className="challenges-grid">
                    <div className="challenge-item">
                      <i className="fas fa-exclamation-triangle"></i>
                      <h4>Illicit Trade</h4>
                      <p>Persistent challenges in controlling the illicit trade and diversion of SALW</p>
                    </div>
                    <div className="challenge-item">
                      <i className="fas fa-hands-helping"></i>
                      <h4>Capacity Building</h4>
                      <p>Need for enhanced capacity building in affected regions</p>
                    </div>
                    <div className="challenge-item">
                      <i className="fas fa-hand-holding-usd"></i>
                      <h4>Resource Mobilization</h4>
                      <p>Challenges in mobilizing adequate resources for implementation</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="sidebar-column">
              {/* Related Research */}
              <div className="sidebar-card related-research">
                <h4>Related Research</h4>
                <div className="related-links">
                  <Link to="/small-arms-research" className="related-link">
                    <i className="fas fa-arrow-right"></i>
                    <span>Small Arms Research</span>
                  </Link>
                  <Link to="/armed-violence-disability" className="related-link">
                    <i className="fas fa-arrow-right"></i>
                    <span>Armed Violence & Disability</span>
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

export default InternationalActionPage;
