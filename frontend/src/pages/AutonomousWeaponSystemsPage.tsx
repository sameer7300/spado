import React from 'react';
import './AutonomousWeaponSystemsPage.css';

const AutonomousWeaponSystemsPage: React.FC = () => {
  return (
    <div className="aws-page">
      {/* Hero Section */}
      <div className="aws-hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Autonomous Weapon Systems (AWS)</h1>
            <p className="hero-subtitle">
              Working to ensure human control in the use of force and prevent the development of killer robots
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Section with Gallery */}
      <section className="aws-main-content">
        <div className="container">
          <div className="content-layout">
            {/* Text Content */}
            <div className="text-content">
              <div className="content-text">
                <h3 className="section-title">Project Introduction</h3>
                <p>
                  Autonomous weapon systems (AWS) are advanced military technologies that are capable of independently identifying, selecting, and engaging targets without direct human control or intervention. These systems use artificial intelligence (AI), machine learning, and advanced sensors to make real-time decisions in complex environments. AWS can include various platforms, such as drones, ground robots, and naval or underwater vehicles, that are equipped with weapons and operate based on pre-programmed algorithms or real-time data inputs. While these systems can operate autonomously or with minimal human oversight, they are designed to carry out missions that traditionally required human involvement, such as reconnaissance, surveillance, and combat operations.
                </p>
                
                <p>
                  Governments and companies are rapidly developing weapons systems with increasing autonomy using new technology and artificial intelligence. These 'killer robots' could be used in conflict zones, by police forces and in border control. But a machine should not be allowed to make a decision over life and death. UN experts have reported to the Security Council on the recent use of "lethal autonomous weapons" in conflict in Gaza, Ukraine and Libya. The use of these munitions, with no specific limits on how they function or how they are used, shows that the need for new law is urgent.
                </p>
                
                <p>
                  Autonomy in weapons systems is a profoundly human problem. Killer robots change the relationship between people and technology by handing over life and death decision-making to machines. They challenge human control over the use of force, and where they target people, they dehumanise us – reducing us to data points. But, technologies are designed and created by people. We have a responsibility to establish boundaries between what is acceptable and what is unacceptable. We have the capacity to do this, to protect our humanity and ensure that the society we live in, that we continue to build, is one in which human life is valued – not quantified.
                </p>
                
                <p>
                  SPADO is one of the founding members of the Campaign to Stop Killer Robots. With growing digital dehumanisation, the Stop Killer Robots coalition works to ensure human control in the use of force. Our campaign calls for new international law on autonomy in weapons systems. A united voice with national, regional and international affect. We are a vibrant, inclusive team driving change to protect our shared humanity for the future.
                </p>

                <h3 className="campaign-title">The Campaign Calls on States to:</h3>
                <ul className="campaign-list">
                  <li>Adopt an international, legally binding instrument that prohibits the development, production, and use of fully autonomous weapons</li>
                  <li>Adopt national laws or policies that establish prohibitions on the development, production, and use of fully autonomous weapons</li>
                  <li>Companies and individuals working on artificial intelligence and related technologies should support the call for a ban and pledge not to help develop fully autonomous weapons</li>
                </ul>
              </div>
            </div>

            {/* Vertical Image Gallery with 3 images */}
            <div className="vertical-gallery">
              <h3 className="gallery-title">Campaign Gallery</h3>
              <div className="gallery-images">
                <div className="gallery-item">
                  <img
                    src="/api/placeholder/300/350"
                    alt="Stop Killer Robots campaign event"
                    className="gallery-image"
                  />
                  <div className="image-overlay">
                    <h4 className="image-title">Campaign Event</h4>
                    <p className="image-caption">
                      International advocacy for banning autonomous weapons systems
                    </p>
                  </div>
                </div>
                
                <div className="gallery-item">
                  <img
                    src="/api/placeholder/300/350"
                    alt="Human rights advocacy meeting"
                    className="gallery-image"
                  />
                  <div className="image-overlay">
                    <h4 className="image-title">Human Rights Advocacy</h4>
                    <p className="image-caption">
                      Protecting human dignity in the age of artificial intelligence
                    </p>
                  </div>
                </div>

                <div className="gallery-item">
                  <img
                    src="/api/placeholder/300/350"
                    alt="International coalition meeting"
                    className="gallery-image"
                  />
                  <div className="image-overlay">
                    <h4 className="image-title">Coalition Building</h4>
                    <p className="image-caption">
                      Building a global movement to stop killer robots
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

export default AutonomousWeaponSystemsPage;
