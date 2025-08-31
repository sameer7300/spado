import React from 'react';
import './ActiveCitizensCombatClimateChangePage.css';

const ActiveCitizensCombatClimateChangePage: React.FC = () => {
  return (
    <div className="accc-page">
      {/* Hero Section */}
      <div className="accc-hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Active Citizens to Combat Climate Change</h1>
            <p className="hero-subtitle">
              Empowering young leaders to drive intercultural understanding and climate action
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Section with Gallery */}
      <section className="accc-main-content">
        <div className="container">
          <div className="content-layout">
            {/* Text Content */}
            <div className="text-content">
              <div className="content-text">
                <p>
                  The Active Citizens Programme (ACP) is a global British Council initiative which seeks to deepen the trust and understanding within and between communities through establishing a local network of Active Citizens comprising of young people. Through the programme, these young people are trained to serve as catalysts for promoting intercultural understanding within and among local and international communities as social actors, influencers and leaders.
                </p>
                
                <p>
                  SPADO in partnership with British Council implemented the project in Swat and Malakand districts with the aim of developing a cohort of young people between the ages of 18-30 and equip them with confidence and a suitable skill set to enable them to address local, social issues in their communities and in the light of their learning understand the global context.
                </p>
                
                <p>
                  Young people are key actors in raising awareness, running educational programmes, promoting sustainable lifestyles, conserving nature and adopting environmentally-friendly practices in their local societies.
                </p>
                
                <p>
                  The project brought together a significant number of youth leaders from local communities of the selected districts who received the AC programme through a digital/blended learning methodology and implemented social action projects focusing on climate change in selected communities, influence their government stakeholders including local, provincial and national levels to prioritize climate action plans and play a key contributing role.
                </p>

                <h3 className="achievements-title">Major Activities & Achievements</h3>
                <ul className="achievements-list">
                  <li>The local communities were productively engaged where they positively contributed towards achieving the objectives of the project</li>
                  <li>The British Council trained 6 facilitators who then successfully delivered 12 capacity building workshops of four days each</li>
                  <li>253 youth from the local communities were trained through 12 training workshops</li>
                  <li>16 Social Action Projects were successfully completed</li>
                  <li>Organized three Community Events one each in the target districts</li>
                  <li>Local community influential, leaders, educational institutes and government officials were mobilized, engaged during the SAPs and community events</li>
                  <li>Awareness and advocacy on climate change was carried out through various digital platforms</li>
                  <li>Greater media coverage was achieved in both print and electronic media</li>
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
                    alt="Active Citizens training workshop"
                    className="gallery-image"
                  />
                  <div className="image-overlay">
                    <h4 className="image-title">Capacity Building Workshop</h4>
                    <p className="image-caption">
                      253 youth participating in comprehensive training workshops on climate action
                    </p>
                  </div>
                </div>
                
                <div className="gallery-item">
                  <img
                    src="/api/placeholder/300/400"
                    alt="Social Action Projects implementation"
                    className="gallery-image"
                  />
                  <div className="image-overlay">
                    <h4 className="image-title">Social Action Projects</h4>
                    <p className="image-caption">
                      Community members engaged in implementing 16 successful climate-focused projects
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

export default ActiveCitizensCombatClimateChangePage;
