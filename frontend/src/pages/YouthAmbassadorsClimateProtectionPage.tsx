import React from 'react';
import './YouthAmbassadorsClimateProtectionPage.css';

const YouthAmbassadorsClimateProtectionPage: React.FC = () => {
  return (
    <div className="yacp-page">
      {/* Hero Section */}
      <div className="yacp-hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Youth Ambassadors for Climate Protection</h1>
            <p className="hero-subtitle">
              Empowering young leaders to drive climate action in vulnerable communities
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Section with Gallery */}
      <section className="yacp-main-content">
        <div className="container">
          <div className="content-layout">
            {/* Text Content */}
            <div className="text-content">
              <div className="content-text">
                <p>
                  SPADO with the support of British Council Pakistan implemented the Youth Led Climate Actions project under the Climate Challenge Fund (CCF) in Malakand and Swat districts of Khyber Pakhtunkhwa province of Pakistan. The main purpose of the project was to finance and scale youth led climate action in communities vulnerable to the effects of climate change.
                </p>
                
                <p>
                  SPADO provided a platform and opportunities to the young individuals of Swat and Malakand to drive positive change in their communities. In this connection, SPADO provided resources, mentorship, and support for initiatives aimed to empower young leaders to develop and implement innovative projects that contribute to environmental sustainability and resilience.
                </p>
                
                <p>
                  Through this program, young people got equipped with the skills, knowledge, and networks necessary to become effective agents of change, ensuring a brighter and more sustainable future for generations to come.
                </p>

                <h3 className="achievements-title">Key Achievements</h3>
                <ul className="achievements-list">
                  <li><strong>Initial Selection and Training:</strong> 22 enthusiastic Youth Ambassadors were meticulously chosen and received comprehensive training, equipping them with the necessary knowledge and skills to lead the YLAs</li>
                  <li><strong>Successful Completion of YLAs:</strong> All 10 YLAs were launched and accomplished successfully, surpassing the set goals and objectives, resulting in tangible positive changes within their respective thematic areas</li>
                  <li><strong>Prominent Female Participation:</strong> Active involvement of females was encouraged and achieved across all YLAs, fostering gender diversity and inclusivity in climate action initiatives</li>
                  <li><strong>Diverse Community Engagement:</strong> The YLAs successfully engaged individuals from different age groups within the community, reaching beyond the targeted 500 beneficiaries per YLA</li>
                  <li><strong>Emergence of Youth Groups and Green Societies:</strong> The project's impact extended beyond individual YLAs, as various youth groups and green societies were established and rejuvenated, further strengthening the overall achievements</li>
                  <li><strong>Awareness and Commitment:</strong> Through awareness sessions and various activities, both youth and community members were sensitized about the urgent issue of climate change, instilling a deep commitment to address the challenge</li>
                  <li><strong>Academic Collaboration:</strong> Collaborative partnerships were established with major universities in the project area, providing youth access to expert knowledge and resources to enhance their climate action initiatives</li>
                  <li><strong>Effective Dissemination:</strong> Success stories and project outcomes were effectively disseminated through local radio and social media platforms, enhancing community engagement and commitment to combat climate change</li>
                  <li><strong>Utilizing Religious Networks:</strong> Local mosques and religious scholars were instrumental in disseminating the objectives and activities of the YLAs, leveraging their influence to amplify the climate action message</li>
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
                    alt="Youth Ambassadors training session"
                    className="gallery-image"
                  />
                  <div className="image-overlay">
                    <h4 className="image-title">Youth Ambassador Training</h4>
                    <p className="image-caption">
                      22 Youth Ambassadors receiving comprehensive training on climate action leadership
                    </p>
                  </div>
                </div>
                
                <div className="gallery-item">
                  <img
                    src="/api/placeholder/300/400"
                    alt="Community engagement activities in Swat and Malakand"
                    className="gallery-image"
                  />
                  <div className="image-overlay">
                    <h4 className="image-title">Community Engagement</h4>
                    <p className="image-caption">
                      Youth-led climate action initiatives engaging diverse community members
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

export default YouthAmbassadorsClimateProtectionPage;
