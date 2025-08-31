import React, { useState, useEffect } from 'react';
import { getPageHero, getYouthEngagementContent, getYouthEngagementProjects, getYouthEngagementSections, getYouthEngagementGallery } from '../services/api';
import type { PageHero as PageHeroType, YouthEngagementPageContent, YouthEngagementProject, YouthEngagementSection, YouthEngagementGallery } from '../types';
import PageHero from '../components/PageHero';
import './YouthEngagementPage.css';

const YouthEngagementPage: React.FC = () => {
  const [hero, setHero] = useState<PageHeroType | null>(null);
  const [content, setContent] = useState<YouthEngagementPageContent | null>(null);
  const [projects, setProjects] = useState<YouthEngagementProject[]>([]);
  const [sections, setSections] = useState<YouthEngagementSection[]>([]);
  const [gallery, setGallery] = useState<YouthEngagementGallery[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchYouthEngagementData = async () => {
      try {
        setLoading(true);
        const [heroResponse, contentResponse, projectsResponse, sectionsResponse, galleryResponse] = await Promise.all([
          getPageHero('youth_engagement').catch(() => null),
          getYouthEngagementContent(),
          getYouthEngagementProjects(),
          getYouthEngagementSections(),
          getYouthEngagementGallery()
        ]);
        
        if (heroResponse?.data && heroResponse.data.length > 0) {
          setHero(heroResponse.data[0]);
        }
        
        const contentData = contentResponse.data?.results || contentResponse.data || [];
        if (contentData.length > 0) {
          setContent(contentData[0]);
        }
        
        const projectsData = projectsResponse.data?.results || projectsResponse.data || [];
        setProjects(projectsData);
        
        const sectionsData = sectionsResponse.data?.results || sectionsResponse.data || [];
        setSections(sectionsData);
        
        const galleryData = galleryResponse.data?.results || galleryResponse.data || [];
        setGallery(galleryData);
      } catch (err) {
        setError('Failed to load youth engagement content');
        console.error('Error fetching youth engagement data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchYouthEngagementData();
  }, []);

  const handleProjectClick = (project: YouthEngagementProject) => {
    if (project.link_type === 'external' && project.external_url) {
      window.open(project.external_url, '_blank', 'noopener noreferrer');
    } else if (project.link_type === 'internal' && project.internal_url_name) {
      // For internal links, we'll need to map Django URL names to React routes
      const routeMap: { [key: string]: string } = {
        'pak_afg_youth_engagement': '/pak-afg-youth-engagement',
        'youth_engagement_bahawalpur': '/youth-engagement-bahawalpur',
        // Add more mappings as needed
      };
      const route = routeMap[project.internal_url_name] || '#';
      if (route !== '#') {
        window.location.href = route;
      }
    }
  };

  if (loading) {
    return (
      <div className="youth-engagement-loading">
        <div className="loading-spinner"></div>
        <p>Loading youth engagement content...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="youth-engagement-error">
        <h2>Error</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="youth-engagement-page">
      {/* Hero Section */}
      {hero ? (
        <PageHero
          title={hero.title}
          backgroundImage={hero.background_image}
        />
      ) : (
        <div className="default-hero">
          <div className="hero-overlay"></div>
          <div className="container">
            <div className="hero-content">
              <h1 className="hero-title">Youth Engagement</h1>
              <p className="hero-subtitle">
                Empowering young leaders for sustainable peace and development
              </p>
            </div>
          </div>
        </div>
      )}

      {content && (
        <>
          {/* Hero Content Section */}
          {(content.hero_title || content.hero_subtitle) && (
            <section className="hero-content-section">
              <div className="container">
                <div className="hero-content-wrapper">
                  {content.hero_title && <h2 className="hero-content-title">{content.hero_title}</h2>}
                  {content.hero_subtitle && <p className="hero-content-subtitle">{content.hero_subtitle}</p>}
                </div>
              </div>
            </section>
          )}

          {/* Introduction Section */}
          <section className="introduction-section">
            <div className="container">
              <div className="introduction-content">
                <p className="introduction-text">
                  {content.introduction_text || "The engagement of youth has been an integral part of SPADO activities since its inception in 2002. With the understanding of the dire need of youth involvement for a peaceful society, SPADO has initiated and provided many youth platforms to actively engage and represent the significant role of youth for peacebuilding. From the platform of SPADO, Pakistani youth have been participating in various national, regional and international peace initiatives for a non violent and peaceful world."}
                </p>
              </div>
            </div>
          </section>

          {/* Dynamic Sections */}
          {sections.map(section => (
            <section key={section.id} className="content-section">
              <div className="container">
                <div className={`section-layout ${section.image_position === 'left' ? 'image-left' : 'image-right'}`}>
                  {section.image && (
                    <div className="section-image">
                      <img
                        src={section.image.startsWith('http') ? section.image : `http://127.0.0.1:8000${section.image}`}
                        alt={section.title}
                        className="img-fluid"
                      />
                    </div>
                  )}
                  <div className="section-content">
                    <h3 className="section-title">{section.title}</h3>
                    <div className="section-description" dangerouslySetInnerHTML={{ __html: section.description }} />
                  </div>
                </div>
              </div>
            </section>
          ))}

          {/* Main Content Section */}
          <section className="main-content-section">
            <div className="container">
              <div className="content-layout">
                {/* Text Content */}
                <div className="text-content">
                  <div className="detailed-description-box">
                    <p>
                      {content.detailed_description || "In this context youth have been participating in awareness activities like seminars, conferences, sports events, exhibition and workshops. The main objective of involving youth is to prepare young individuals to play a leadership role in future and to keep them abreast of the global peace and security situations. From the platform of SPADO youth, the members not only interact with friends at local and national level but at the same time they share information with the youth of other countries and cultures. The overall vision of the youth engagement policy of SPADO is to strive for a non-violent and peaceful society contributing towards a culture of peace."}
                    </p>
                  </div>

                  <div className="section-title-wrapper">
                    <h6 className="section-subtitle">
                      {content.section_title || "Below are some of the major youth related interventions of SPADO:"}
                    </h6>
                  </div>

                  {/* Projects List */}
                  <div className="projects-list">
                    {projects.map(project => (
                      project.link_type === 'none' ? (
                        <div key={project.id} className="project-button disabled">
                          {project.title}
                        </div>
                      ) : (
                        <button
                          key={project.id}
                          className="project-button clickable"
                          onClick={() => handleProjectClick(project)}
                        >
                          {project.title}
                        </button>
                      )
                    ))}
                    {projects.length === 0 && (
                      <p className="no-projects">No youth engagement projects available at the moment.</p>
                    )}
                  </div>
                </div>

                {/* Image Content */}
                <div className="image-content">
                  <figure className="page-image">
                    <img
                      src={content.page_image ? (content.page_image.startsWith('http') ? content.page_image : `http://127.0.0.1:8000${content.page_image}`) : '/assets/images/youth-engagement.jpg'}
                      alt="Youth Engagement"
                      className="img-fluid"
                    />
                  </figure>
                </div>
              </div>
            </div>
          </section>

          {/* Image Gallery Section */}
          {gallery.length > 0 && (
            <section className="gallery-section">
              <div className="container">
                <h3 className="gallery-title">Gallery</h3>
                <div className="gallery-grid">
                  {gallery.map(image => (
                    <div key={image.id} className="gallery-item">
                      <img
                        src={image.image.startsWith('http') ? image.image : `http://127.0.0.1:8000${image.image}`}
                        alt={image.caption || 'Gallery image'}
                        className="gallery-image"
                      />
                      {image.caption && (
                        <p className="gallery-caption">{image.caption}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
};

export default YouthEngagementPage;
