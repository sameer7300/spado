import React, { useState, useEffect } from 'react';
import type { PageHero, PeacebuildingPageContent, PeacebuildingProject } from '../types';
import './PeacebuildingPage.css';

const PeacebuildingPage: React.FC = () => {
  const [hero, setHero] = useState<PageHero | null>(null);
  const [pageContent, setPageContent] = useState<PeacebuildingPageContent | null>(null);
  const [projects, setProjects] = useState<PeacebuildingProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Test basic API connectivity first
        console.log('Testing API connectivity...');
        const testResponse = await fetch('http://127.0.0.1:8000/api/core/');
        console.log('API root response status:', testResponse.status);
        
        // Fetch hero data
        console.log('Fetching hero data...');
        const heroResponse = await fetch('http://127.0.0.1:8000/api/core/page-heroes/?page=peacebuilding');
        console.log('Hero response status:', heroResponse.status);
        console.log('Hero response headers:', Object.fromEntries(heroResponse.headers.entries()));
        
        if (!heroResponse.ok) {
          console.error(`Hero API failed: ${heroResponse.status} ${heroResponse.statusText}`);
          // Continue without hero data instead of throwing
        } else {
          const heroData = await heroResponse.json();
          console.log('Hero data:', heroData);
          
          // Handle both paginated (results) and direct array responses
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
        const contentResponse = await fetch('http://127.0.0.1:8000/api/core/peacebuilding-content/');
        console.log('Content response status:', contentResponse.status);
        console.log('Content response headers:', Object.fromEntries(contentResponse.headers.entries()));
        
        if (!contentResponse.ok) {
          console.error(`Content API failed: ${contentResponse.status} ${contentResponse.statusText}`);
          // Continue without content data instead of throwing
        } else {
          const contentData = await contentResponse.json();
          console.log('Content data:', contentData);
          
          // Handle both paginated (results) and direct array responses
          const content = contentData.results || contentData;
          if (Array.isArray(content) && content.length > 0) {
            setPageContent(content[0]);
          }
        }

        // Fetch projects
        console.log('Fetching projects...');
        const projectsResponse = await fetch('http://127.0.0.1:8000/api/core/peacebuilding-projects/');
        console.log('Projects response status:', projectsResponse.status);
        console.log('Projects response headers:', Object.fromEntries(projectsResponse.headers.entries()));
        
        if (!projectsResponse.ok) {
          console.error(`Projects API failed: ${projectsResponse.status} ${projectsResponse.statusText}`);
          // Continue without projects data instead of throwing
        } else {
          const projectsData = await projectsResponse.json();
          console.log('Projects data:', projectsData);
          
          // Handle both paginated (results) and direct array responses
          const projects = projectsData.results || projectsData;
          if (Array.isArray(projects)) {
            console.log('Setting projects data:', projects);
            console.log('First project image URL:', projects[0]?.image);
            setProjects(projects);
          } else {
            console.log('No projects data found or invalid format');
          }
        }

      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to load peacebuilding data';
        setError(errorMessage);
        console.error('Error fetching peacebuilding data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleProjectClick = (project: PeacebuildingProject) => {
    if (project.link_type === 'external' && project.link_url !== '#') {
      window.open(project.link_url, '_blank', 'noopener,noreferrer');
    } else if (project.link_type === 'internal' && project.link_url !== '#') {
      // For internal links, you might want to use React Router navigation
      window.location.href = project.link_url;
    }
  };


  if (error) {
    return (
      <div className="peacebuilding-page">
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

  // Debug logging for render
  console.log('Rendering with hero:', hero);
  console.log('Rendering with pageContent:', pageContent);
  console.log('Rendering with projects:', projects);

  return (
    <div className="peacebuilding-page">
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
                <i className="fas fa-dove"></i>
                <span>Peace & Development</span>
              </div>
              <h1 className="hero-title">
                {hero?.title || 'Peacebuilding'}
              </h1>
              <p className="hero-subtitle">
                Building sustainable peace through community engagement, dialogue, and collaborative action
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="content-section">
        <div className="container">
          {/* Introduction */}
          {pageContent?.introduction_text && (
            <div className="introduction-section">
              <div className="introduction-content">
                <p className="introduction-text">
                  {pageContent.introduction_text}
                </p>
              </div>
            </div>
          )}

          {/* Projects Section */}
          {projects.length > 0 && (
            <div className="projects-section">
              <div className="section-header">
                <h2 className="section-title">
                  {pageContent?.section_title || 'Peacebuilding Projects'}
                </h2>
                <div className="section-divider"></div>
              </div>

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
            </div>
          )}

          {/* Empty State */}
          {projects.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">
                <i className="fas fa-dove"></i>
              </div>
              <h3>No Projects Available</h3>
              <p>Peacebuilding projects will be displayed here when available.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default PeacebuildingPage;
