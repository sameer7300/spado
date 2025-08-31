import React from 'react';
import './PrimaryEducationPage.css';

const PrimaryEducationPage: React.FC = () => {
  return (
    <div className="primary-education-page">
      {/* Hero Section */}
      <section className="primary-hero">
        <div className="hero-background">
          <div className="hero-pattern"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">UNICEF Partnership</div>
            <h1 className="hero-title">Primary Education</h1>
            <h2 className="hero-subtitle">Earthquake Relief & Recovery</h2>
            <p className="hero-description">
              Supporting education recovery in earthquake-affected areas of Pakistan through comprehensive school rehabilitation and community engagement
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="primary-content">
        <div className="container">
          <div className="content-wrapper">
            {/* Introduction */}
            <div className="intro-section">
              <div className="section-header">
                <h3 className="section-title">Project Overview</h3>
                <div className="title-underline"></div>
              </div>
              <p className="intro-text">
                SPADO has worked as implementing Partner of UNICEF in education in earthquake affected areas of Pakistan.
              </p>
            </div>

            {/* Main Objectives */}
            <div className="objectives-section">
              <div className="section-header">
                <h3 className="section-title">Main Objectives</h3>
                <div className="title-underline"></div>
              </div>
              <div className="objectives-grid">
                <div className="objective-card">
                  <div className="objective-icon">🏫</div>
                  <div className="objective-content">
                    <h4>School Return Rate</h4>
                    <p>In the targeted 61 government schools 80% of children who were in school before the earth quake return to school.</p>
                  </div>
                </div>
                <div className="objective-card">
                  <div className="objective-icon">👧</div>
                  <div className="objective-content">
                    <h4>New Enrollment Focus</h4>
                    <p>At least 30% of school aged children with special focus on girls who were not enrolled before the earthquake are attending school regularly in the targeted schools.</p>
                  </div>
                </div>
                <div className="objective-card">
                  <div className="objective-icon">🏗️</div>
                  <div className="objective-content">
                    <h4>Functional Facilities</h4>
                    <p>Education facilities in the earthquake affected areas are functional: there is a physical infrastructure, supplies and personnel available, and the staff has appropriate knowledge, skills, attitude and behaviors necessary to provide quality education.</p>
                  </div>
                </div>
                <div className="objective-card">
                  <div className="objective-icon">📚</div>
                  <div className="objective-content">
                    <h4>Quality Enhancement</h4>
                    <p>The quality of teaching is enhanced beyond pre-earthquake levels as reflected in the use of effective learner – centered inclusive teaching strategies through teacher training, the provision of learning materials to all students and the use of relevant teaching and learning activities.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Activities */}
            <div className="activities-section">
              <div className="section-header">
                <h3 className="section-title">Main Activities of the Project</h3>
                <div className="title-underline"></div>
              </div>
              <div className="activities-list">
                <div className="activity-item">
                  <div className="activity-marker">01</div>
                  <h5>Needs Assessment Survey of Schools</h5>
                </div>
                <div className="activity-item">
                  <div className="activity-marker">02</div>
                  <h5>Distribution of school Material in girls' and boys' primary schools</h5>
                </div>
                <div className="activity-item">
                  <div className="activity-marker">03</div>
                  <h5>Enrollment Drives</h5>
                </div>
                <div className="activity-item">
                  <div className="activity-marker">04</div>
                  <h5>Imams/Mosque Campaign</h5>
                </div>
                <div className="activity-item">
                  <div className="activity-marker">05</div>
                  <h5>Children Days</h5>
                </div>
                <div className="activity-item">
                  <div className="activity-marker">06</div>
                  <h5>Community Mobilization & Participation</h5>
                </div>
                <div className="activity-item">
                  <div className="activity-marker">07</div>
                  <h5>School Environment Improvement</h5>
                </div>
                <div className="activity-item">
                  <div className="activity-marker">08</div>
                  <h5>Parents Teachers Council Reactivation</h5>
                </div>
                <div className="activity-item">
                  <div className="activity-marker">09</div>
                  <h5>Development of School Improvement Plans</h5>
                </div>
                <div className="activity-item">
                  <div className="activity-marker">10</div>
                  <h5>Focus Group meetings</h5>
                </div>
                <div className="activity-item">
                  <div className="activity-marker">11</div>
                  <h5>Training Need Assessments (TNAs)</h5>
                </div>
                <div className="activity-item">
                  <div className="activity-marker">12</div>
                  <h5>Sports, Debates etc competitions</h5>
                </div>
                <div className="activity-item">
                  <div className="activity-marker">13</div>
                  <h5>Teachers trainings</h5>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrimaryEducationPage;
