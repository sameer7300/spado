import React from 'react';
import './PakistanYouthClimateInitiativePage.css';

const PakistanYouthClimateInitiativePage: React.FC = () => {
  return (
    <div className="pyli-page">
      {/* Hero Section */}
      <div className="pyli-hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Pakistan Youth Led Climate Initiative</h1>
            <p className="hero-subtitle">
              Empowering young voices for climate action and sustainable development
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Section with Gallery */}
      <section className="pyli-main-content">
        <div className="container">
          <div className="content-layout">
            {/* Text Content */}
            <div className="text-content">
              <div className="content-text">
                <p>
                  Pakistan is the fifth largest young country in the world and has largest generation of young people ever recorded in national history, 27% are aged between 15 and 29. Large disparities exist among the youth demographic, depending on gender, location, and socio-economic background.
                </p>
                
                <p>
                  The project is being implemented in partnership with the British Council where and play a key role in creating an enabling environment for equitable inclusion of youth at local, national, and international levels of policy and decision making on climate action leading to implementation of climate mitigation and adaptation approaches. Key stakeholders engaged include CSOs, academia, government, local communities, political and religious leaders advocating for climate action, increased youth inclusion, leadership, and engagement and youth engagement for climate action.
                </p>
                
                <p>
                  The major objective of the project is that young women and men in Pakistan are aware of social and ethical values, and respectful of diversity by taking inclusive and responsible actions to influence local, national, and global sustainable development agenda on climate action.
                </p>
                
                <p>
                  PYLI project aims to reach young people present in rural and semi-urban areas across with intersectionality of gender, age, education, socio-economic status, disability, and religion, as well as at-risk youth groups who are directly impacted by climate change and its negative impact on human lives, livelihood and ecosystems.
                </p>

                <h3 className="achievements-title">Key Achievements</h3>
                <ul className="achievements-list">
                  <li>More than 600 youth have been trained on climate change through 16 training workshops of 4 days each</li>
                  <li>2 Youth Green Youth Clubs have been established in Malakand and Dir</li>
                  <li>The trained youth have implemented 96 community based social action projects focused on various themes of climate change</li>
                  <li>2 Community events were held in Malakand and Dir inviting the engaged youth, government officials, academia, media and community leaders</li>
                </ul>
              </div>
            </div>

            {/* Vertical Image Gallery */}
            <div className="vertical-gallery">
              <h3 className="gallery-title">Project Gallery</h3>
              <div className="gallery-images">
                <div className="gallery-item">
                  <img
                    src="/api/placeholder/300/400"
                    alt="Youth training workshop on climate change"
                    className="gallery-image"
                  />
                  <div className="image-overlay">
                    <h4 className="image-title">Youth Training Workshop</h4>
                    <p className="image-caption">
                      Young participants engaged in climate change awareness training
                    </p>
                  </div>
                </div>
                
                <div className="gallery-item">
                  <img
                    src="/api/placeholder/300/400"
                    alt="Community event in Malakand"
                    className="gallery-image"
                  />
                  <div className="image-overlay">
                    <h4 className="image-title">Community Event</h4>
                    <p className="image-caption">
                      Community leaders and youth gathered for climate action discussion
                    </p>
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

export default PakistanYouthClimateInitiativePage;
