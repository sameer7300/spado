import React from 'react';
import './ExplosiveWeaponsPage.css';

const ExplosiveWeaponsPage: React.FC = () => {
  return (
    <div className="ewipa-page">
      {/* Hero Section */}
      <div className="ewipa-hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Explosive Weapons in Populated Areas (EWIPA)</h1>
            <p className="hero-subtitle">
              Working to prevent civilian harm from explosive weapons in cities, towns and villages
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Section with Gallery */}
      <section className="ewipa-main-content">
        <div className="container">
          <div className="content-layout">
            {/* Text Content */}
            <div className="text-content">
              <div className="content-text">
                <h3 className="section-title">Project Introduction</h3>
                <p>
                  Explosive weapons are conventional weapons that detonate explosives to affect an area with blast and fragmentation. They come in a wide range of types and sizes. There are many types of explosive weapons, including grenades, mortar bombs, artillery shells and aircraft bombs, as well as improvised explosive devices (IEDs). As the name suggests, these weapons explode – killing and injuring people, or damaging vehicles and buildings, through the blast and fragmentation that an explosion creates around the point of detonation.
                </p>
                
                <p>
                  Different types of explosive weapons may be delivered in different ways (some are thrown, others are fired from the ground or dropped from the air), and they may vary in the scale of effects that they create, but they share the tendency to affect an area with blast and fragmentation.
                </p>
                
                <p>
                  Explosive weapons are usually weapons of war. Although civilians may not be targeted in war and must be protected against the effects of weapons, when explosive weapons are used in cities, towns and villages, it is often civilians that are most severely affected. When explosive weapons are used in populated areas, over 90 per cent of casualties are reportedly civilians.
                </p>
                
                <p>
                  Not only do explosive weapons kill and injure, but such attacks, especially if repeated or prolonged, also severely affect people through damage to infrastructure and psychological distress. Such attacks can destroy infrastructure vital to the wellbeing and the survival of civilians, such as homes, power plants, water pipes, schools and hospitals – resulting in displacement, disrupted education and the loss of healthcare.
                </p>

                <h3 className="mission-title">INEW Network & SPADO's Role</h3>
                <div className="mission-content">
                  <p>
                    INEW is an international network of NGOs that calls for immediate action to prevent human suffering from the use of explosive weapons in populated areas. INEW members engage in research, policy and advocacy to promote greater understanding of the issues that arise from the use of explosive weapons in populated areas, and concrete steps that can be taken to address it.
                  </p>
                  <p>
                    SPADO is one of the pioneer members of the INEW and since 2011 has hosted and participated in various meetings, conferences and seminars around the world advocating for international legal instruments to reduce and prevent human sufferings due to the use of indiscriminate weapons in civilian populated areas.
                  </p>
                  <ul className="mission-list">
                    <li>Research on explosive weapons impact in populated areas</li>
                    <li>Policy advocacy for stronger international standards</li>
                    <li>Partnerships with governments for improved operational practices</li>
                    <li>International conferences and seminars on civilian protection</li>
                    <li>Documentation of civilian harm from explosive weapons</li>
                    <li>Promoting legal instruments to prevent human suffering</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Vertical Image Gallery with 3 images */}
            <div className="vertical-gallery">
              <h3 className="gallery-title">Campaign Gallery</h3>
              <div className="gallery-images">
                <div className="gallery-item">
                  <img
                    src="/api/placeholder/300/350"
                    alt="INEW conference on explosive weapons"
                    className="gallery-image"
                  />
                  <div className="image-overlay">
                    <h4 className="image-title">INEW Conference</h4>
                    <p className="image-caption">
                      International advocacy for protecting civilians from explosive weapons
                    </p>
                  </div>
                </div>
                
                <div className="gallery-item">
                  <img
                    src="/api/placeholder/300/350"
                    alt="Civilian protection advocacy meeting"
                    className="gallery-image"
                  />
                  <div className="image-overlay">
                    <h4 className="image-title">Civilian Protection</h4>
                    <p className="image-caption">
                      Working to prevent harm to civilians in populated areas
                    </p>
                  </div>
                </div>

                <div className="gallery-item">
                  <img
                    src="/api/placeholder/300/350"
                    alt="Policy research and documentation"
                    className="gallery-image"
                  />
                  <div className="image-overlay">
                    <h4 className="image-title">Policy Research</h4>
                    <p className="image-caption">
                      Documenting impact and advocating for stronger legal frameworks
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

export default ExplosiveWeaponsPage;
