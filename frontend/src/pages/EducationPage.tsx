import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './EducationPage.css';

interface Hero {
  id: number;
  title: string;
  background_image: string;
}

interface EducationContent {
  introduction_text: string;
  detailed_description: string;
  section_title: string;
  page_image: string;
}

interface EducationProject {
  id: number;
  title: string;
  image: string;
  alt_text: string;
  link_type: 'internal' | 'external' | 'none';
  link_url: string;
  order: number;
}

const EducationPage = () => {
  const [hero, setHero] = useState<Hero | null>(null);
  const [pageContent, setPageContent] = useState<EducationContent | null>(null);
  const [projects, setProjects] = useState<EducationProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEducationData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Test API connectivity
        console.log('Testing API connectivity...');
        const testResponse = await fetch('http://127.0.0.1:8000/api/core/');
        console.log('API root response status:', testResponse.status);

        // Fetch hero data
        console.log('Fetching hero data...');
        const heroResponse = await fetch('http://127.0.0.1:8000/api/core/page-heroes/?page=education');
        console.log('Hero response status:', heroResponse.status);
        console.log('Hero response headers:', Object.fromEntries(heroResponse.headers.entries()));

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
        const contentResponse = await fetch('http://127.0.0.1:8000/api/core/education-content/');
        console.log('Content response status:', contentResponse.status);
        console.log('Content response headers:', Object.fromEntries(contentResponse.headers.entries()));
        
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
        const projectsResponse = await fetch('http://127.0.0.1:8000/api/core/education-projects/');
        console.log('Projects response status:', projectsResponse.status);
        console.log('Projects response headers:', Object.fromEntries(projectsResponse.headers.entries()));
        
        if (!projectsResponse.ok) {
          console.error(`Projects API failed: ${projectsResponse.status} ${projectsResponse.statusText}`);
        } else {
          const projectsData = await projectsResponse.json();
          console.log('Projects data:', projectsData);
          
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
        const errorMessage = err instanceof Error ? err.message : 'Failed to load education data';
        setError(errorMessage);
        console.error('Error fetching education data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchEducationData();
  }, []);

  const handleProjectClick = (project: EducationProject) => {
    if (project.link_type === 'external' && project.link_url) {
      window.open(project.link_url, '_blank', 'noopener,noreferrer');
    } else if (project.link_type === 'internal' && project.link_url) {
      window.location.href = project.link_url;
    }
  };


  if (error) {
    return (
      <div className="education-page">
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
    <div className="education-page">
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
                <i className="fas fa-graduation-cap"></i>
                <span>Transformative Learning</span>
              </div>
              <h1 className="hero-title">
                {hero?.title || 'Education'}
              </h1>
              <p className="hero-subtitle">
                Promoting education as a tool for peace, cultural diversity, social justice, and human rights through transformative learning experiences.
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
                    "In line with the mission of SPADO, promotion of education is an important tool in promoting peace, cultural diversity, social justice and human rights. Transformative education and development in any society can play a key role. In this relation SPADO strongly believe in the promotion of education for all the youth of Pakistan so that they could contribute to the prosperity of the country."}
                  </p>
                </div>
              </div>

              {/* Detailed Description */}
              <div className="detailed-description">
                <div className="description-card">
                  <div className="card-header">
                    <i className="fas fa-lightbulb"></i>
                    <h3>Our Approach to Education</h3>
                  </div>
                  <div className="card-content">
                    <p>
                      {pageContent?.detailed_description || 
                      "However, SPADO contemplates that education could be a driver of conflict and violence when it involves inequitable provision, biased teaching methods/ curriculum that reinforce existing stereotype, exclusion and irrelevant education. In this case the culture of conflict and violence based on chauvinism, bigotry and distrust of the 'other' becomes the norm. Keeping it in view, organization has been engaged in campaigns, training programs and projects related to the promotion of education that promotes respect for others, promotion of tolerance and appreciation of the complex identities that make up multi-ethnic societies. Additionally, all the Initiatives have also contributed to different dimensions of peacebuilding e.g. civic engagement, social transformation and economic progress; among and within the communities."}
                    </p>
                  </div>
                </div>
              </div>

              {/* Projects Section */}
              <div className="projects-section">
                <div className="section-header">
                  <div className="section-badge">
                    <i className="fas fa-project-diagram"></i>
                    <span>Our Impact</span>
                  </div>
                  <h2 className="section-title">
                    {pageContent?.section_title || 'Education Projects'}
                  </h2>
                  <p className="section-description">
                    Explore our comprehensive education initiatives that have transformed communities and empowered individuals across Pakistan.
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
                      <i className="fas fa-graduation-cap"></i>
                    </div>
                    <h3>No Projects Available</h3>
                    <p>Education projects will be displayed here once they are added to the system.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="sidebar-column">
              <div className="sidebar-content">
                {/* Featured Image */}
                <div className="featured-image-card">
                  <div className="image-container">
                    <img
                      src={pageContent?.page_image 
                        ? (pageContent.page_image.startsWith('http') 
                          ? pageContent.page_image 
                          : `http://127.0.0.1:8000${pageContent.page_image}`)
                        : '/api/placeholder/400/500'
                      }
                      alt="Education initiatives"
                      className="featured-image"
                      onError={(e) => {
                        e.currentTarget.src = '/api/placeholder/400/500';
                      }}
                    />
                    <div className="image-overlay">
                      <div className="overlay-content">
                        <i className="fas fa-book-open"></i>
                        <span>Empowering Through Education</span>
                      </div>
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
                    <Link to="/youth-engagement" className="quick-link">
                      <i className="fas fa-users"></i>
                      <span>Youth Engagement</span>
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

export default EducationPage;
