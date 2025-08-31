import React from 'react';
import './LandminesClusterMunitionsPage.css';

const LandminesClusterMunitionsPage: React.FC = () => {
  return (
    <div className="lcm-page">
      {/* Hero Section */}
      <div className="lcm-hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Landmines and Cluster Munitions</h1>
            <p className="hero-subtitle">
              Working to eliminate indiscriminate weapons and protect civilian lives worldwide
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Section with Gallery */}
      <section className="lcm-main-content">
        <div className="container">
          <div className="content-layout">
            {/* Text Content */}
            <div className="text-content">
              <div className="content-text">
                <h3 className="section-title">Project Introduction</h3>
                <p>
                  Antipersonnel mines and cluster munitions are indiscriminate weapons that injure and kill civilians in every corner of the globe, every day. They don't recognize ceasefires and claim victims long after the end of conflicts. They instill fear in communities and are a lethal barrier to development. The Mine Ban Treaty (1997) is the best framework for solving the problems still posed by antipersonnel mines all over the world.
                </p>
                
                <p>
                  The mobilization of thousands of ordinary citizens, through the International Campaign To Ban Landmines (ICBL) and the Cluster Munitions Coalition (CMC) campaign network, has played a crucial part in the adoption of this international treaty and the 2008 Convention on Cluster Munitions. SPADO being the official contact point of the International Campaign To Ban Landmines (ICBL), laureate of the 1997 Nobel Peace Prize and Cluster Munitions Coalition (CMC) is striving for the universalization of the Mine Ban Treaty and the Convention on Cluster Munitions.
                </p>
                
                <p>
                  At the same time the organization is promoting and creating awareness, providing risk education to the conflict affected communities and striving for the rehabilitation of landmine victims in Pakistan. SPADO is aimed to eradicate cluster munitions, prevent further casualties from these weapons and put an end to the suffering they cause, through its awareness, advocacy and research initiatives.
                </p>

                <h3 className="mission-title">Our Mission</h3>
                <div className="mission-content">
                  <p>
                    As the official contact point of the International Campaign To Ban Landmines (ICBL) and Cluster Munitions Coalition (CMC), SPADO works tirelessly to:
                  </p>
                  <ul className="mission-list">
                    <li>Promote universalization of the Mine Ban Treaty and Convention on Cluster Munitions</li>
                    <li>Provide risk education to conflict-affected communities</li>
                    <li>Support rehabilitation of landmine victims in Pakistan</li>
                    <li>Conduct awareness and advocacy campaigns</li>
                    <li>Research initiatives to end suffering caused by these weapons</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Vertical Image Gallery with 2 images */}
            <div className="vertical-gallery">
              <h3 className="gallery-title">Campaign Gallery</h3>
              <div className="gallery-images">
                <div className="gallery-item">
                  <img
                    src="/api/placeholder/300/400"
                    alt="Mine risk education program"
                    className="gallery-image"
                  />
                  <div className="image-overlay">
                    <h4 className="image-title">Mine Risk Education</h4>
                    <p className="image-caption">
                      Providing life-saving education to communities affected by landmines
                    </p>
                  </div>
                </div>
                
                <div className="gallery-item">
                  <img
                    src="/api/placeholder/300/400"
                    alt="Victim assistance and rehabilitation"
                    className="gallery-image"
                  />
                  <div className="image-overlay">
                    <h4 className="image-title">Victim Assistance</h4>
                    <p className="image-caption">
                      Supporting survivors and families affected by landmines and cluster munitions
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

export default LandminesClusterMunitionsPage;
