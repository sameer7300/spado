import React from 'react';
import './SmallArmsLightWeaponsPage.css';

const SmallArmsLightWeaponsPage: React.FC = () => {
  return (
    <div className="salw-page">
      {/* Hero Section */}
      <div className="salw-hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Small Arms and Light Weapons</h1>
            <p className="hero-subtitle">
              Working to end gun violence and protect communities from the scourge of firearms
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Section with Gallery */}
      <section className="salw-main-content">
        <div className="container">
          <div className="content-layout">
            {/* Text Content */}
            <div className="text-content">
              <div className="content-text">
                <h3 className="section-title">Project Introduction</h3>
                <p>
                  Gun violence is a daily scourge that threatens our most fundamental right: the right to life. More than 600 people die every day as a result of firearms violence, which is driven in part by easy access to firearms – whether legal or illegal.
                </p>
                
                <p>
                  Anyone can be affected by gun violence, but it often disproportionately impacts people of colour, men and boys in deprived communities, and other marginalized groups. Domestic violence involving firearms also puts women at heightened risk of death or life-changing injuries. Sometimes, the mere presence of firearms can make people feel threatened and fearful for their lives. They may be too afraid to attend schools or health facilities.
                </p>
                
                <p>
                  Community-wide gun violence may prevent services from fully functioning, which can harm access to education or healthcare. The vast majority of gun violence occurs outside of armed conflict settings. A significant proportion – in some states more than half – of firearm deaths are caused by suicide and accidents. Our human rights are not protected if our leaders fail to tackle and end the epidemic of gun violence and gun deaths.
                </p>
                
                <p>
                  SPADO being a peace and development organization along with advocacy and awareness activities is also actively involved in research work related to the issues of small arms and light weapons. SPADO is an active member of the 'International Action Network on Small Arms' a global movement against gun violence.
                </p>

                <h3 className="mission-title">Our National Work</h3>
                <div className="mission-content">
                  <p>
                    At the national level, SPADO is working to stop the proliferation and misuse of small arms and light weapons and putting its efforts to make people safer by:
                  </p>
                  <ul className="mission-list">
                    <li>Reducing demand for small arms and light weapons</li>
                    <li>Helping policy makers improve firearm regulations</li>
                    <li>Strengthening controls on arms transfers</li>
                    <li>Conducting research on gun violence prevention</li>
                    <li>Advocacy and campaigning for safer communities</li>
                    <li>Raising awareness about the impact of gun violence</li>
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
                    alt="Community awareness campaign against gun violence"
                    className="gallery-image"
                  />
                  <div className="image-overlay">
                    <h4 className="image-title">Community Awareness</h4>
                    <p className="image-caption">
                      Educating communities about the dangers of small arms proliferation
                    </p>
                  </div>
                </div>
                
                <div className="gallery-item">
                  <img
                    src="/api/placeholder/300/400"
                    alt="Policy advocacy for firearm regulations"
                    className="gallery-image"
                  />
                  <div className="image-overlay">
                    <h4 className="image-title">Policy Advocacy</h4>
                    <p className="image-caption">
                      Working with policymakers to strengthen firearm regulations and controls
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

export default SmallArmsLightWeaponsPage;
