import React from 'react';
import './ArmedViolenceDevelopmentPage.css';

const ArmedViolenceDevelopmentPage: React.FC = () => {
  return (
    <div className="armed-violence-development-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="container">
            <h1 className="hero-title">Armed Violence and Development</h1>
            <p className="hero-subtitle">
              Geneva Declaration on Armed Violence and Development - Supporting measurable reductions in global armed violence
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
              {/* Geneva Declaration Overview */}
              <div className="content-card declaration-card">
                <div className="section-header">
                  <span className="section-badge gradient-badge primary">Geneva Declaration on Armed Violence and Development</span>
                </div>
                <div className="declaration-content">
                  <div className="declaration-visual">
                    <div className="declaration-icon">
                      <i className="fas fa-dove"></i>
                    </div>
                    <h3>High-Level Diplomatic Initiative</h3>
                  </div>
                  <p className="declaration-text">
                    The Geneva Declaration on Armed Violence and Development represents a high-level diplomatic initiative designed to support states and civil society actors to achieve measurable reductions in the global burden of armed violence in conflict and non-conflict settings by 2015 (and beyond). The Geneva Declaration recognizes that the fight against the global scourge of armed violence and the prospects for sustainable development are closely linked.
                  </p>
                  <p className="declaration-text">
                    They stressed on the right of people to live in dignity, free from fear and from want. They not only acknowledged that armed violence and conflict impede realization of the Millennium Development Goals but also resolved to promote sustainable security and a culture of peace by taking action to reduce armed violence and its negative impact on socio-economic and human development.
                  </p>
                </div>
              </div>

              {/* Key Objectives */}
              <div className="content-card objectives-card">
                <div className="section-header">
                  <span className="section-badge gradient-badge success">Key Objectives</span>
                </div>
                <div className="objectives-content">
                  <div className="objectives-grid">
                    <div className="objective-item">
                      <div className="objective-icon">
                        <i className="fas fa-chart-line"></i>
                      </div>
                      <h4>Reduce Armed Violence</h4>
                      <p>Achieve measurable reductions in global burden of armed violence</p>
                    </div>
                    <div className="objective-item">
                      <div className="objective-icon">
                        <i className="fas fa-hands-helping"></i>
                      </div>
                      <h4>Support Stakeholders</h4>
                      <p>Support states and civil society actors in violence prevention</p>
                    </div>
                    <div className="objective-item">
                      <div className="objective-icon">
                        <i className="fas fa-shield-alt"></i>
                      </div>
                      <h4>Promote Security</h4>
                      <p>Promote sustainable security and culture of peace</p>
                    </div>
                    <div className="objective-item">
                      <div className="objective-icon">
                        <i className="fas fa-chart-bar"></i>
                      </div>
                      <h4>Address Development Impact</h4>
                      <p>Address armed violence impact on socio-economic development</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* SPADO's Role */}
              <div className="content-card spado-role-card">
                <div className="section-header">
                  <span className="section-badge gradient-badge warning">SPADO's Role</span>
                </div>
                <div className="spado-role-content">
                  <p className="role-intro">
                    Sustainable Peace and Development Organization (SPADO) is actively supporting the Geneva Declaration and has participated in ministerial review meetings. The organization promotes the objectives of the Geneva Declaration and is main partner in Pakistan to deal with the issue of armed violence and its links to development.
                  </p>
                  
                  <div className="role-grid">
                    <div className="role-item">
                      <div className="role-icon">
                        <i className="fas fa-check-circle"></i>
                      </div>
                      <h4>Active Supporter</h4>
                      <p>Active supporter of the Geneva Declaration</p>
                    </div>
                    <div className="role-item">
                      <div className="role-icon">
                        <i className="fas fa-users"></i>
                      </div>
                      <h4>Meeting Participation</h4>
                      <p>Participation in ministerial review meetings</p>
                    </div>
                    <div className="role-item">
                      <div className="role-icon">
                        <i className="fas fa-bullhorn"></i>
                      </div>
                      <h4>Objective Promotion</h4>
                      <p>Promotion of Geneva Declaration objectives</p>
                    </div>
                    <div className="role-item">
                      <div className="role-icon">
                        <i className="fas fa-handshake"></i>
                      </div>
                      <h4>Main Partner</h4>
                      <p>Main partner in Pakistan for armed violence and development issues</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Core Principles */}
              <div className="content-card principles-card">
                <div className="section-header">
                  <span className="section-badge gradient-badge info">Core Principles</span>
                </div>
                <div className="principles-content">
                  <div className="principles-visual">
                    <div className="principles-icon">
                      <i className="fas fa-balance-scale"></i>
                    </div>
                    <h3>Fundamental Rights</h3>
                  </div>
                  <p className="principles-text">
                    The Geneva Declaration emphasizes the fundamental right of people to live in dignity, free from fear and want. It acknowledges the critical link between armed violence and the impediment to achieving Millennium Development Goals.
                  </p>
                  <p className="principles-text">
                    The initiative promotes a comprehensive approach to addressing armed violence that encompasses both conflict and non-conflict settings, recognizing that sustainable development cannot be achieved without addressing the root causes and impacts of violence.
                  </p>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="sidebar-column">
              {/* Geneva Declaration Details */}
              <div className="sidebar-card declaration-details">
                <h4>Geneva Declaration Details</h4>
                <div className="detail-item">
                  <span className="detail-label">Initiative Type</span>
                  <span className="detail-value">High-level Diplomatic Initiative</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Target Timeline</span>
                  <span className="detail-value">2015 and Beyond</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Focus Areas</span>
                  <span className="detail-value">Conflict & Non-conflict Settings</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">SPADO's Role</span>
                  <span className="detail-value status-partner">Main Partner in Pakistan</span>
                </div>
              </div>

              {/* Key Focus Areas */}
              <div className="sidebar-card focus-areas">
                <h4>Key Focus Areas</h4>
                <div className="focus-area-item">
                  <i className="fas fa-shield-alt text-primary"></i>
                  <span>Violence Reduction</span>
                </div>
                <div className="focus-area-item">
                  <i className="fas fa-chart-line text-success"></i>
                  <span>Development Goals</span>
                </div>
                <div className="focus-area-item">
                  <i className="fas fa-handshake text-info"></i>
                  <span>Sustainable Security</span>
                </div>
                <div className="focus-area-item">
                  <i className="fas fa-dove text-warning"></i>
                  <span>Culture of Peace</span>
                </div>
              </div>

              {/* Related Research */}
              <div className="sidebar-card related-research">
                <h4>Related Research</h4>
                <div className="related-links">
                  <a href="/armed-violence-disability" className="related-link">
                    <i className="fas fa-arrow-right"></i>
                    <span>Armed Violence and Disability Research</span>
                  </a>
                 
                  <a href="/small-arms-research" className="related-link">
                    <i className="fas fa-arrow-left"></i>
                    <span>Small Arms Research</span>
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

export default ArmedViolenceDevelopmentPage;
