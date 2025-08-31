import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './EmergencyResponsePage.css';

interface Hero {
  id: number;
  title: string;
  background_image: string;
}

interface EmergencyResponseContent {
  introduction_text: string;
  detailed_description: string;
  crisis_list: string[];
  projects_section_title: string;
}

interface EmergencyResponseProject {
  id: number;
  title: string;
  image: string;
  alt_text: string;
  link_type: 'internal' | 'external' | 'none';
  link_url: string;
  order: number;
}

const EmergencyResponsePage = () => {
  const [hero, setHero] = useState<Hero | null>(null);
  const [pageContent, setPageContent] = useState<EmergencyResponseContent | null>(null);
  const [projects, setProjects] = useState<EmergencyResponseProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEmergencyResponseData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Test API connectivity
        console.log('Testing API connectivity...');
        const testResponse = await fetch('http://127.0.0.1:8000/api/core/');
        console.log('API root response status:', testResponse.status);

        // Fetch hero data
        console.log('Fetching hero data...');
        const heroResponse = await fetch('http://127.0.0.1:8000/api/core/page-heroes/?page=emergency_response');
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
        const contentResponse = await fetch('http://127.0.0.1:8000/api/core/emergency-response-content/');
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

        // Fetch projects
        console.log('Fetching projects...');
        const projectsResponse = await fetch('http://127.0.0.1:8000/api/core/emergency-response-projects/');
        console.log('Projects response status:', projectsResponse.status);
        
        if (!projectsResponse.ok) {
          console.error(`Projects API failed: ${projectsResponse.status} ${projectsResponse.statusText}`);
        } else {
          const projectsData = await projectsResponse.json();
          console.log('Projects data:', projectsData);
          
          const projects = projectsData.results || projectsData;
          if (Array.isArray(projects)) {
            console.log('Setting projects data:', projects);
            setProjects(projects);
          } else {
            console.log('No projects data found or invalid format');
          }
        }

      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to load emergency response data';
        setError(errorMessage);
        console.error('Error fetching emergency response data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchEmergencyResponseData();
  }, []);

  const handleProjectClick = (project: EmergencyResponseProject) => {
    if (project.link_type === 'external' && project.link_url) {
      window.open(project.link_url, '_blank', 'noopener,noreferrer');
    } else if (project.link_type === 'internal' && project.link_url) {
      window.location.href = project.link_url;
    }
  };


  if (error) {
    return (
      <div className="emergency-response-page">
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
    <div className="emergency-response-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div 
          className="hero-background"
          style={{
            backgroundImage: hero?.background_image 
              ? `url(${hero.background_image.startsWith('http') ? hero.background_image : `http://127.0.0.1:8000${hero.background_image}`})` 
              : 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)'
          }}
        >
          <div className="hero-overlay"></div>
          <div className="container">
            <div className="hero-content">
              <div className="hero-badge">
                <i className="fas fa-ambulance"></i>
                <span>Rapid Response</span>
              </div>
              <h1 className="hero-title">
                {hero?.title || 'Emergency Response'}
              </h1>
              <p className="hero-subtitle">
                Providing immediate humanitarian assistance and long-term recovery support during crises and natural disasters.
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
                    {pageContent?.introduction_text || 
                    "SPADO is committed to providing rapid and effective emergency response services during times of crisis. Our experienced team works tirelessly to deliver humanitarian assistance, coordinate relief efforts, and support communities in their recovery and rebuilding processes."}
                  </p>
                </div>
              </div>

              {/* Detailed Description with Crisis List */}
              <div className="detailed-description">
                <div className="description-card">
                  <div className="card-header">
                    <i className="fas fa-shield-alt"></i>
                    <h3>Our Emergency Response Approach</h3>
                  </div>
                  <div className="card-content">
                    <p>
                      {pageContent?.detailed_description || 
                      "Our emergency response strategy focuses on immediate life-saving interventions, coordination with local and international partners, and sustainable recovery programs. We have extensive experience responding to various types of emergencies and disasters."}
                    </p>
                    
                    {pageContent?.crisis_list && pageContent.crisis_list.length > 0 && (
                      <div className="crisis-list-section">
                        <h4>Major Crises We've Responded To:</h4>
                        <div className="crisis-grid">
                          {pageContent.crisis_list.map((crisis, index) => (
                            <div key={index} className="crisis-item">
                              <i className="fas fa-exclamation-circle"></i>
                              <span>{crisis}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Projects Section */}
              <div className="projects-section">
                <div className="section-header">
                  <div className="section-badge">
                    <i className="fas fa-hands-helping"></i>
                    <span>Our Response</span>
                  </div>
                  <h2 className="section-title">
                    {pageContent?.projects_section_title || 'Emergency Response Projects'}
                  </h2>
                  <p className="section-description">
                    Explore our comprehensive emergency response initiatives that have provided critical support to communities during their most challenging times.
                  </p>
                </div>

                {projects.length > 0 ? (
                  <div className="projects-grid">
                    {projects.map((project, index) => (
                      <div
                        key={project.id}
                        className={`project-card ${project.link_type !== 'none' ? 'clickable' : ''}`}
                        onClick={() => project.link_type !== 'none' && handleProjectClick(project)}
                        style={{
                          animationDelay: `${index * 0.1}s`
                        }}
                      >
                        <div className="project-image-container">
                          <img
                            src={project.image.startsWith('http') ? project.image : `http://127.0.0.1:8000${project.image}`}
                            alt={project.alt_text}
                            className="project-image"
                            loading="lazy"
                            onError={(e) => {
                              console.error('Failed to load project image:', project.image);
                              e.currentTarget.style.display = 'none';
                            }}
                          />
                          <div className="project-overlay">
                            <div className="project-title">
                              <h3>{project.title}</h3>
                              {project.link_type !== 'none' && (
                                <div className="project-link-icon">
                                  <i className={`fas ${project.link_type === 'external' ? 'fa-external-link-alt' : 'fa-arrow-right'}`}></i>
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
                      <i className="fas fa-ambulance"></i>
                    </div>
                    <h3>No Projects Available</h3>
                    <p>Emergency response projects will be displayed here once they are added to the system.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="sidebar-column">
              <div className="sidebar-content">

                {/* Response Capabilities */}
                <div className="capabilities-card">
                  <h3>Response Capabilities</h3>
                  <div className="capabilities-list">
                    <div className="capability-item">
                      <i className="fas fa-medkit"></i>
                      <span>Medical Emergency Response</span>
                    </div>
                    <div className="capability-item">
                      <i className="fas fa-home"></i>
                      <span>Shelter & Housing</span>
                    </div>
                    <div className="capability-item">
                      <i className="fas fa-utensils"></i>
                      <span>Food & Water Distribution</span>
                    </div>
                    <div className="capability-item">
                      <i className="fas fa-tools"></i>
                      <span>Infrastructure Repair</span>
                    </div>
                    <div className="capability-item">
                      <i className="fas fa-heart"></i>
                      <span>Psychological Support</span>
                    </div>
                    <div className="capability-item">
                      <i className="fas fa-graduation-cap"></i>
                      <span>Emergency Education</span>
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

export default EmergencyResponsePage;
