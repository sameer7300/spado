import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './ResearchAnalysisPage.css';

interface Hero {
  id: number;
  title: string;
  background_image: string;
}

interface ResearchAnalysisContent {
  projects_section_title: string;
}

interface ResearchPublication {
  id: number;
  title: string;
  image: string;
  alt_text: string;
  link_type: 'internal' | 'external' | 'none';
  link_url: string;
  order: number;
}

const ResearchAnalysisPage = () => {
  const [hero, setHero] = useState<Hero | null>(null);
  const [pageContent, setPageContent] = useState<ResearchAnalysisContent | null>(null);
  const [publications, setPublications] = useState<ResearchPublication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchResearchAnalysisData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Test API connectivity
        console.log('Testing API connectivity...');
        const testResponse = await fetch('http://127.0.0.1:8000/api/core/');
        console.log('API root response status:', testResponse.status);

        // Fetch hero data
        console.log('Fetching hero data...');
        const heroResponse = await fetch('http://127.0.0.1:8000/api/core/page-heroes/?page=research');
        console.log('Hero response status:', heroResponse.status);

        if (!heroResponse.ok) {
          console.error(`Hero API failed: ${heroResponse.status} ${heroResponse.statusText}`);
        } else {
          const heroData = await heroResponse.json();
          console.log('Hero data:', heroData);
          
          const heroes = heroData.results || heroData;
          if (Array.isArray(heroes) && heroes.length > 0) {
            console.log('Setting hero data:', heroes[0]);
            setHero(heroes[0]);
          } else {
            console.log('No hero data found or invalid format');
          }
        }

        // Fetch page content
        console.log('Fetching page content...');
        const contentResponse = await fetch('http://127.0.0.1:8000/api/core/research-analysis-content/');
        console.log('Content response status:', contentResponse.status);
        
        if (!contentResponse.ok) {
          console.error(`Content API failed: ${contentResponse.status} ${contentResponse.statusText}`);
        } else {
          const contentData = await contentResponse.json();
          console.log('Content data:', contentData);
          
          const content = contentData.results || contentData;
          if (Array.isArray(content) && content.length > 0) {
            console.log('Setting content data:', content[0]);
            setPageContent(content[0]);
          } else {
            console.log('No content data found or invalid format');
          }
        }

        // Fetch publications
        console.log('Fetching publications...');
        const publicationsResponse = await fetch('http://127.0.0.1:8000/api/core/research-publications/');
        console.log('Publications response status:', publicationsResponse.status);
        
        if (!publicationsResponse.ok) {
          console.error(`Publications API failed: ${publicationsResponse.status} ${publicationsResponse.statusText}`);
        } else {
          const publicationsData = await publicationsResponse.json();
          console.log('Publications data:', publicationsData);
          
          const publications = publicationsData.results || publicationsData;
          if (Array.isArray(publications)) {
            console.log('Setting publications data:', publications);
            setPublications(publications);
          } else {
            console.log('No publications data found or invalid format');
          }
        }

      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to load research and analysis data';
        setError(errorMessage);
        console.error('Error fetching research and analysis data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchResearchAnalysisData();
  }, []);

  const handlePublicationClick = (publication: ResearchPublication) => {
    if (publication.link_type === 'external' && publication.link_url) {
      window.open(publication.link_url, '_blank', 'noopener,noreferrer');
    } else if (publication.link_type === 'internal' && publication.link_url) {
      window.location.href = publication.link_url;
    }
  };


  if (error) {
    return (
      <div className="research-analysis-page">
        <div className="error-container">
          <div className="error-content">
            <i className="fas fa-exclamation-triangle"></i>
            <h2>Unable to Load Content</h2>
            <p>{error}</p>
            <button onClick={() => window.location.reload()} className="retry-btn">
              <i className="fas fa-redo"></i>
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return null;
  }

  return (
    <div className="research-analysis-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div 
          className="hero-background"
          style={{
            backgroundImage: hero?.background_image 
              ? `url(${hero.background_image.startsWith('http') ? hero.background_image : `http://127.0.0.1:8000${hero.background_image}`})` 
              : 'linear-gradient(135deg, #01411C 0%, #006633 100%)'
          }}
        >
          <div className="hero-overlay"></div>
          <div className="container">
            <div className="hero-content">
              <div className="hero-badge">
                <i className="fas fa-microscope"></i>
                <span>Evidence-Based</span>
              </div>
              <h1 className="hero-title">
                {hero?.title || 'Research & Analysis'}
              </h1>
              <p className="hero-subtitle">
                Conducting comprehensive research and analysis to inform policy decisions and drive evidence-based solutions for sustainable peace and development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="content-section">
        <div className="container">
          <div className="content-grid">
            {/* Left Column - Content */}
            <div className="content-column">
              {/* Introduction */}
              <div className="introduction-section">
                <div className="introduction-text">
                  <p>
                    SPADO's Research and Analysis division is dedicated to producing high-quality, evidence-based research that informs policy decisions and contributes to the global knowledge base on peace, security, and development. Our research initiatives focus on critical issues affecting Pakistan and the broader region.
                  </p>
                </div>
              </div>

              {/* Research Areas */}
              <div className="research-areas-section">
                <div className="section-header">
                  <div className="section-badge">
                    <i className="fas fa-search"></i>
                    <span>Our Focus</span>
                  </div>
                  <h2 className="section-title">Research Areas</h2>
                  <p className="section-description">
                    Our research spans multiple thematic areas, providing comprehensive insights into complex challenges.
                  </p>
                </div>

                <div className="research-areas-grid">
                  <div className="research-area-card">
                    <div className="area-icon">
                      <i className="fas fa-balance-scale"></i>
                    </div>
                    <h3>Conflict Analysis</h3>
                    <p>In-depth studies on conflict dynamics, root causes, and sustainable resolution mechanisms.</p>
                  </div>
                  <div className="research-area-card">
                    <div className="area-icon">
                      <i className="fas fa-shield-alt"></i>
                    </div>
                    <h3>Security Studies</h3>
                    <p>Comprehensive analysis of security challenges, including small arms proliferation and violence prevention.</p>
                  </div>
                  <div className="research-area-card">
                    <div className="area-icon">
                      <i className="fas fa-chart-line"></i>
                    </div>
                    <h3>Development Research</h3>
                    <p>Evidence-based research on sustainable development practices and poverty reduction strategies.</p>
                  </div>
                  <div className="research-area-card">
                    <div className="area-icon">
                      <i className="fas fa-users"></i>
                    </div>
                    <h3>Social Impact</h3>
                    <p>Studies on the social dimensions of peace, including disability, youth engagement, and community resilience.</p>
                  </div>
                </div>
              </div>

              {/* Publications Section */}
              <div className="publications-section">
                <div className="section-header">
                  <div className="section-badge">
                    <i className="fas fa-book-open"></i>
                    <span>Our Work</span>
                  </div>
                  <h2 className="section-title">
                    {pageContent?.projects_section_title || 'Research Publications'}
                  </h2>
                  <p className="section-description">
                    Explore our comprehensive collection of research publications that contribute to evidence-based policy making and academic discourse.
                  </p>
                </div>

                {publications.length > 0 ? (
                  <div className="publications-grid">
                    {publications.map((publication, index) => (
                      <div
                        key={publication.id}
                        className={`publication-card ${publication.link_type !== 'none' ? 'clickable' : ''}`}
                        onClick={() => publication.link_type !== 'none' && handlePublicationClick(publication)}
                        style={{
                          animationDelay: `${index * 0.1}s`
                        }}
                      >
                        <div className="publication-image-container">
                          <img
                            src={publication.image.startsWith('http') ? publication.image : `http://127.0.0.1:8000${publication.image}`}
                            alt={publication.alt_text}
                            className="publication-image"
                            loading="lazy"
                            onError={(e) => {
                              console.error('Failed to load publication image:', publication.image);
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                          <div className="publication-overlay">
                            <div className="publication-title">
                              <h3>{publication.title}</h3>
                              {publication.link_type !== 'none' && (
                                <div className="publication-link-icon">
                                  <i className={`fas ${publication.link_type === 'external' ? 'fa-external-link-alt' : 'fa-arrow-right'}`}></i>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <div className="empty-icon">
                      <i className="fas fa-book-open"></i>
                    </div>
                    <h3>No Publications Available</h3>
                    <p>Research publications will be displayed here once they are added to the system.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="sidebar-column">
              <div className="sidebar-content">
                {/* Research Impact */}
                <div className="impact-card">
                  <h3>Research Impact</h3>
                  <div className="impact-stats">
                    <div className="impact-stat">
                      <div className="stat-number">25+</div>
                      <div className="stat-label">Publications</div>
                    </div>
                    <div className="impact-stat">
                      <div className="stat-number">10+</div>
                      <div className="stat-label">Years Experience</div>
                    </div>
                    <div className="impact-stat">
                      <div className="stat-number">50+</div>
                      <div className="stat-label">Policy Recommendations</div>
                    </div>
                  </div>
                </div>

                {/* Research Methods */}
                <div className="methods-card">
                  <h3>Research Methods</h3>
                  <div className="methods-list">
                    <div className="method-item">
                      <i className="fas fa-poll"></i>
                      <span>Quantitative Analysis</span>
                    </div>
                    <div className="method-item">
                      <i className="fas fa-comments"></i>
                      <span>Qualitative Research</span>
                    </div>
                    <div className="method-item">
                      <i className="fas fa-users"></i>
                      <span>Field Studies</span>
                    </div>
                    <div className="method-item">
                      <i className="fas fa-chart-bar"></i>
                      <span>Data Analysis</span>
                    </div>
                    <div className="method-item">
                      <i className="fas fa-handshake"></i>
                      <span>Stakeholder Interviews</span>
                    </div>
                    <div className="method-item">
                      <i className="fas fa-map-marked-alt"></i>
                      <span>Case Studies</span>
                    </div>
                  </div>
                </div>

                {/* Quick Links */}
                <div className="quick-links-card">
                  <h3>Related Areas</h3>
                  <div className="links-list">
                    <Link to="/peacebuilding" className="quick-link">
                      <i className="fas fa-dove"></i>
                      <span>Peacebuilding</span>
                      <i className="fas fa-chevron-right"></i>
                    </Link>
                    <Link to="/education" className="quick-link">
                      <i className="fas fa-graduation-cap"></i>
                      <span>Education</span>
                      <i className="fas fa-chevron-right"></i>
                    </Link>
                    <Link to="/good-governance" className="quick-link">
                      <i className="fas fa-balance-scale"></i>
                      <span>Good Governance</span>
                      <i className="fas fa-chevron-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResearchAnalysisPage;
