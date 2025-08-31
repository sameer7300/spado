import React, { useState } from 'react';
import './TakeChildToSchoolPage.css';

const TakeChildToSchoolPage: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Sample images for the multi-row slider
  const galleryImages = [
    {
      id: 1,
      src: 'https://via.placeholder.com/400x300/4CAF50/FFFFFF?text=TACS+Workshop+1',
      title: 'Community Workshop',
      caption: 'Capacity building workshop with ILM Bassadors'
    },
    {
      id: 2,
      src: 'https://via.placeholder.com/400x300/2196F3/FFFFFF?text=TACS+Enrollment+1',
      title: 'Enrollment Drive',
      caption: 'Door-to-door enrollment campaign in Malakand'
    },
    {
      id: 3,
      src: 'https://via.placeholder.com/400x300/FF9800/FFFFFF?text=TACS+Children+1',
      title: 'Children Assessment',
      caption: 'Identifying out-of-school children in rural areas'
    },
    {
      id: 4,
      src: 'https://via.placeholder.com/400x300/9C27B0/FFFFFF?text=TACS+Committee+1',
      title: 'Mohalla Committee',
      caption: 'Formation of community committees'
    },
    {
      id: 5,
      src: 'https://via.placeholder.com/400x300/F44336/FFFFFF?text=TACS+School+1',
      title: 'School Monitoring',
      caption: 'Monitoring enrolled children attendance'
    },
    {
      id: 6,
      src: 'https://via.placeholder.com/400x300/607D8B/FFFFFF?text=TACS+Training+1',
      title: 'Volunteer Training',
      caption: 'Training session for 160 volunteers'
    },
    {
      id: 7,
      src: 'https://via.placeholder.com/400x300/795548/FFFFFF?text=TACS+Community+1',
      title: 'Community Mobilization',
      caption: 'Engaging parents and community leaders'
    },
    {
      id: 8,
      src: 'https://via.placeholder.com/400x300/3F51B5/FFFFFF?text=TACS+Education+1',
      title: 'Education Advocacy',
      caption: 'Promoting Article 25A awareness'
    },
    {
      id: 9,
      src: 'https://via.placeholder.com/400x300/E91E63/FFFFFF?text=TACS+Workshop+2',
      title: 'Advanced Training',
      caption: 'Advanced capacity building sessions'
    },
    {
      id: 10,
      src: 'https://via.placeholder.com/400x300/00BCD4/FFFFFF?text=TACS+Enrollment+2',
      title: 'Rural Enrollment',
      caption: 'Enrollment drives in remote areas'
    },
    {
      id: 11,
      src: 'https://via.placeholder.com/400x300/8BC34A/FFFFFF?text=TACS+Children+2',
      title: 'Child Assessment',
      caption: 'Comprehensive child evaluation'
    },
    {
      id: 12,
      src: 'https://via.placeholder.com/400x300/FF5722/FFFFFF?text=TACS+Committee+2',
      title: 'Committee Meeting',
      caption: 'Monthly committee coordination'
    }
  ];

  const imagesPerSlide = 4; // 4 columns per slide
  const totalSlides = Math.ceil(galleryImages.length / imagesPerSlide);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };


  return (
    <div className="tacs-page">
      {/* Hero Section */}
      <section className="tacs-hero">
        <div className="hero-background">
          <div className="hero-pattern"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">Education Initiative</div>
            <h1 className="hero-title">Take a Child to School Project</h1>
            <h2 className="hero-subtitle">(TACS)</h2>
            <p className="hero-description">
              Partnering with British Council to ensure every child's right to education in District Malakand, KPK Pakistan
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="tacs-content">
        <div className="container">
          <div className="content-wrapper">
            {/* Introduction */}
            <div className="intro-section">
              <div className="section-header">
                <h3 className="section-title">Project Overview</h3>
                <div className="title-underline"></div>
              </div>
              <p className="intro-text">
                SPADO is working as implementing Partner of British Council in education on Take A Child to School project at District Malakand (KPK) Pakistan.
              </p>
            </div>

            {/* Main Activities */}
            <div className="activities-section">
              <div className="section-header">
                <h3 className="section-title">Main Activities of the TACS Project</h3>
                <div className="title-underline"></div>
              </div>
              <div className="activities-grid">
                <div className="activity-card">
                  <div className="activity-icon">👥</div>
                  <h4>Volunteer Recruitment</h4>
                  <p>Recruitment of 160 volunteers/ILM Bassadors</p>
                </div>
                <div className="activity-card">
                  <div className="activity-icon">🎓</div>
                  <h4>Capacity Building</h4>
                  <p>Capacity building workshops Delivery</p>
                </div>
                <div className="activity-card">
                  <div className="activity-icon">🤝</div>
                  <h4>Community Mobilization</h4>
                  <p>Community Mobilization & participation</p>
                </div>
                <div className="activity-card">
                  <div className="activity-icon">🏛️</div>
                  <h4>Committee Formation</h4>
                  <p>Formation of Mohalla committees (Influential people of the community)</p>
                </div>
                <div className="activity-card">
                  <div className="activity-icon">🚪</div>
                  <h4>Door-to-Door Assessment</h4>
                  <p>Door to door assessment for identification of out of school children</p>
                </div>
                <div className="activity-card">
                  <div className="activity-icon">📝</div>
                  <h4>Enrollment Drives</h4>
                  <p>Enrollment drives</p>
                </div>
                <div className="activity-card">
                  <div className="activity-icon">📊</div>
                  <h4>Attendance Monitoring</h4>
                  <p>Monitoring of enrolled children attendance for maintaining their retention in schools</p>
                </div>
              </div>
            </div>

            {/* Objectives */}
            <div className="objectives-section">
              <div className="section-header">
                <h3 className="section-title">The Main Objectives of the Project</h3>
                <div className="title-underline"></div>
              </div>
              <div className="objectives-list">
                <div className="objective-item">
                  <div className="objective-number">01</div>
                  <div className="objective-content">
                    <p>To significantly reduce the number of children who are missing out on their Right to Education in Malakand District.</p>
                  </div>
                </div>
                <div className="objective-item">
                  <div className="objective-number">02</div>
                  <div className="objective-content">
                    <p>To aware every child, parent and teacher about the child right to education.</p>
                  </div>
                </div>
                <div className="objective-item">
                  <div className="objective-number">03</div>
                  <div className="objective-content">
                    <p>To convey the message of (Article 25A) to aware the Community about the constitution, that in Pakistan every child is entitled to free and essential education.</p>
                  </div>
                </div>
                <div className="objective-item">
                  <div className="objective-number">04</div>
                  <div className="objective-content">
                    <p>Identification of 2600 out of school children in rural and urban areas of District Malakand.</p>
                  </div>
                </div>
                <div className="objective-item">
                  <div className="objective-number">05</div>
                  <div className="objective-content">
                    <p>To convince parents to enrol these children through advocacy and awareness raising.</p>
                  </div>
                </div>
                <div className="objective-item">
                  <div className="objective-number">06</div>
                  <div className="objective-content">
                    <p>Engage and retain them in schools.</p>
                  </div>
                </div>
                <div className="objective-item">
                  <div className="objective-number">07</div>
                  <div className="objective-content">
                    <p>Ensure their learning and progress.</p>
                  </div>
                </div>
                <div className="objective-item">
                  <div className="objective-number">08</div>
                  <div className="objective-content">
                    <p>Formation of 5 Mohalla committees from the concerned community. Who will be responsible for the facilitating access to communities, providing support for enrollments campaigns, Developing relations with schools and government line agencies, working with in communities to resolve issues that Ilm-bassadors faces whilst convincing parents by advocating for education.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-row Image Gallery Slider */}
      <section className="gallery-section">
        <div className="container">
          <div className="section-header">
            <h3 className="section-title">Project Gallery</h3>
            <div className="title-underline"></div>
          </div>
          <div className="gallery-slider-container">
            <button className="slider-btn prev-btn" onClick={prevSlide} disabled={totalSlides <= 1}>
              <span>‹</span>
            </button>
            
            <div className="gallery-slider">
              <div className="slider-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                {Array.from({ length: totalSlides }).map((_, slideIndex) => {
                  const slideImages = galleryImages.slice(
                    slideIndex * imagesPerSlide,
                    (slideIndex + 1) * imagesPerSlide
                  );
                  
                  return (
                    <div key={slideIndex} className="slide">
                      <div className="gallery-columns">
                        {slideImages.map((image) => (
                          <div key={image.id} className="gallery-item">
                            <img src={image.src} alt={image.title} className="gallery-image" />
                            <div className="image-overlay">
                              <h5 className="image-title">{image.title}</h5>
                              <p className="image-caption">{image.caption}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <button className="slider-btn next-btn" onClick={nextSlide} disabled={totalSlides <= 1}>
              <span>›</span>
            </button>
          </div>
          
          {totalSlides > 1 && (
            <div className="slider-dots">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  className={`dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default TakeChildToSchoolPage;
