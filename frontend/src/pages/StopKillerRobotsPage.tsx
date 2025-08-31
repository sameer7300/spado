import React, { useState, useEffect } from 'react';
import './StopKillerRobotsPage.css';

interface HeroData {
  title: string;
  background_image: string;
}

const StopKillerRobotsPage: React.FC = () => {
  const [heroData, setHeroData] = useState<HeroData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchHeroData();
  }, []);

  const fetchHeroData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch hero data for stop_killer_robots page
      const response = await fetch('http://127.0.0.1:8000/api/core/page-heroes/?page=stop_killer_robots');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      if (data.results && data.results.length > 0) {
        setHeroData(data.results[0]);
      } else {
        // Fallback hero data
        setHeroData({
          title: 'Stop Killer Robots',
          background_image: '/src/assets/images/stop-killer.jpg'
        });
      }
    } catch (err) {
      console.error('Error fetching hero data:', err);
      setError('Failed to load page content');
      // Fallback hero data
      setHeroData({
        title: 'Stop Killer Robots',
        background_image: '/src/assets/images/stop-killer.jpg'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    fetchHeroData();
  };

  if (loading) {
    return null; // Global loader handles this
  }

  if (error && !heroData) {
    return (
      <div className="stop-killer-robots-page">
        <div className="error-container">
          <div className="error-content">
            <i className="fas fa-exclamation-triangle error-icon"></i>
            <h2>Unable to Load Page</h2>
            <p>{error}</p>
            <button onClick={handleRetry} className="retry-button">
              <i className="fas fa-redo"></i> Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="stop-killer-robots-page">
      {/* Hero Section */}
      <section 
        className="hero-section"
        style={{
          backgroundImage: heroData?.background_image 
            ? `linear-gradient(rgba(5, 77, 47, 0.8), rgba(5, 77, 47, 0.8)), url(${heroData.background_image})`
            : `linear-gradient(rgba(5, 77, 47, 0.8), rgba(5, 77, 47, 0.8)), url('/src/assets/images/stop-killer.jpg')`
        }}
      >
        <div className="hero-content">
          <div className="container">
            <h1 className="hero-title">{heroData?.title || 'Stop Killer Robots'}</h1>
            <p className="hero-subtitle">
              Campaign to Ban Fully Autonomous Weapons
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="main-content">
        <div className="container">
          {/* CEO Message Section */}
          <div className="ceo-message-section">
            <div className="section-header">
              <span className="section-badge">CEO SPADO Message</span>
            </div>
            
            <div className="video-grid">
              <div className="video-container">
                <div className="video-wrapper">
                  <iframe 
                    src="https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2FSPADOPakistan%2Fvideos%2F281593333132234%2F&show_text=false&width=560&t=0" 
                    width="100%" 
                    height="314" 
                    style={{border: 'none', overflow: 'hidden'}} 
                    scrolling="no" 
                    frameBorder="0" 
                    allowFullScreen={true}
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    title="SPADO CEO Message on Facebook"
                  ></iframe>
                </div>
              </div>
              
              <div className="video-container">
                <div className="video-wrapper">
                  <iframe 
                    width="100%" 
                    height="314" 
                    src="https://www.youtube.com/embed/AlRIcZRoLq8" 
                    title="Pull the Plug on Killer Robots" 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    referrerPolicy="strict-origin-when-cross-origin" 
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            </div>
          </div>

          {/* Campaign Content */}
          <div className="campaign-content">
            <div className="content-card">
              <div className="section-header">
                <span className="section-badge">Stop Killer Robots</span>
              </div>
              
              <div className="campaign-description">
                <p>
                  The campaign is all about stopping the development of autonomous weapons. The development of such autonomous weapons would be cataclysmically destabilizing the society, and there is a need to immediately stop such developments. Use of autonomous weapons in warfare is politically unacceptable and morally unethical. The resources being used in the development of killer robots can be effectively used to serve humanity in the sectors of health, education, environment and so on…
                </p>
              </div>

              <div className="calls-to-action">
                <h3 className="cta-title">The campaign calls on states to:</h3>
                <ul className="cta-list">
                  <li>
                    <i className="fas fa-ban"></i>
                    <span>Adopt an international, legally binding instrument that prohibits the development, production, and use of fully autonomous weapons;</span>
                  </li>
                  <li>
                    <i className="fas fa-gavel"></i>
                    <span>Adopt national laws or policies that establish prohibitions on the development, production, and use of fully autonomous weapons.</span>
                  </li>
                  <li>
                    <i className="fas fa-handshake"></i>
                    <span>Companies and individuals working on artificial intelligence and related technologies should support the call for a ban and pledge not to help develop fully autonomous weapons.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* COVID-19 Comparison */}
            <div className="content-card danger-warning">
              <div className="section-header">
                <span className="section-badge danger">It's More Dangerous Than Covid-19 Pandemic</span>
              </div>
              
              <div className="warning-content">
                <div className="warning-icon">
                  <i className="fas fa-exclamation-triangle"></i>
                </div>
                <div className="warning-text">
                  <p>
                    Just like corona virus pandemic has altered the world immeasurably, if the production of killer robots is not stopped, it will be a devastating future pandemic even more than Covid-19 where the global community will be impotent to prevent it before its occurrence.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Content Sections */}
          <div className="additional-content">
            {/* What Are Killer Robots - Enhanced */}
            <div className="content-card killer-robots-definition">
              <div className="section-header">
                <span className="section-badge gradient-badge">What Are Killer Robots?</span>
              </div>
              <div className="definition-content">
                <div className="definition-visual">
                  <div className="robot-icon">
                    <i className="fas fa-robot"></i>
                  </div>
                  <div className="vs-divider">
                    <span>VS</span>
                  </div>
                  <div className="human-icon">
                    <i className="fas fa-user"></i>
                  </div>
                </div>
                <div className="definition-text">
                  <p className="definition-main">
                    Fully autonomous weapons, also known as <strong>"killer robots,"</strong> would select and engage targets without meaningful human control.
                  </p>
                  <div className="comparison-grid">
                    <div className="comparison-item autonomous">
                      <h5><i className="fas fa-robot"></i> Autonomous Weapons</h5>
                      <ul>
                        <li>AI-powered target selection</li>
                        <li>No human oversight required</li>
                        <li>Independent decision making</li>
                      </ul>
                    </div>
                    <div className="comparison-item current">
                      <h5><i className="fas fa-user"></i> Current Systems</h5>
                      <ul>
                        <li>Human operator control</li>
                        <li>Manual target identification</li>
                        <li>Human authorization required</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Why Ban Them - Enhanced */}
            <div className="content-card ban-reasons-card">
              <div className="section-header">
                <span className="section-badge gradient-badge danger">Why Ban Them?</span>
              </div>
              <div className="ban-reasons-enhanced">
                <div className="reason-card ethical">
                  <div className="reason-icon">
                    <i className="fas fa-balance-scale"></i>
                  </div>
                  <div className="reason-content">
                    <h4>Moral & Ethical Concerns</h4>
                    <p>Machines should not have the power to decide who lives and dies. Taking a human life should always involve human judgment and accountability.</p>
                    <div className="reason-stats">
                      <span className="stat-highlight">100% Human Control Required</span>
                    </div>
                  </div>
                </div>
                
                <div className="reason-card security">
                  <div className="reason-icon">
                    <i className="fas fa-shield-alt"></i>
                  </div>
                  <div className="reason-content">
                    <h4>Security Risks</h4>
                    <p>These weapons could be hacked, malfunction, or fall into the wrong hands, posing unprecedented security threats to civilians and military personnel alike.</p>
                    <div className="reason-stats">
                      <span className="stat-highlight">Zero Fail-Safe Guarantee</span>
                    </div>
                  </div>
                </div>
                
                <div className="reason-card humanitarian">
                  <div className="reason-icon">
                    <i className="fas fa-users"></i>
                  </div>
                  <div className="reason-content">
                    <h4>Humanitarian Impact</h4>
                    <p>Autonomous weapons could lower the threshold for armed conflict and make it easier to commit atrocities against civilian populations.</p>
                    <div className="reason-stats">
                      <span className="stat-highlight">Civilian Protection Priority</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Global Support - Enhanced */}
            <div className="content-card global-support-card">
              <div className="section-header">
                <span className="section-badge gradient-badge success">Global Support for a Ban</span>
              </div>
              <div className="support-intro">
                <h3>Unprecedented Global Coalition</h3>
                <p className="support-description">
                  The Campaign to Stop Killer Robots has garnered unprecedented global support from governments, international organizations, Nobel Prize winners, tech leaders, and civil society organizations worldwide.
                </p>
              </div>
              <div className="support-stats-enhanced">
                <div className="stat-card countries">
                  <div className="stat-icon">
                    <i className="fas fa-globe"></i>
                  </div>
                  <div className="stat-content">
                    <div className="stat-number">125+</div>
                    <div className="stat-label">Countries Supporting</div>
                    <div className="stat-progress">
                      <div className="progress-bar" style={{width: '65%'}}></div>
                    </div>
                  </div>
                </div>
                <div className="stat-card laureates">
                  <div className="stat-icon">
                    <i className="fas fa-award"></i>
                  </div>
                  <div className="stat-content">
                    <div className="stat-number">65+</div>
                    <div className="stat-label">Nobel Laureates</div>
                    <div className="stat-progress">
                      <div className="progress-bar" style={{width: '80%'}}></div>
                    </div>
                  </div>
                </div>
                <div className="stat-card organizations">
                  <div className="stat-icon">
                    <i className="fas fa-building"></i>
                  </div>
                  <div className="stat-content">
                    <div className="stat-number">1000+</div>
                    <div className="stat-label">Organizations</div>
                    <div className="stat-progress">
                      <div className="progress-bar" style={{width: '90%'}}></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="support-highlights">
                <div className="highlight-item">
                  <i className="fas fa-check-circle"></i>
                  <span>UN Secretary-General Support</span>
                </div>
                <div className="highlight-item">
                  <i className="fas fa-check-circle"></i>
                  <span>Tech Industry Pledge</span>
                </div>
                <div className="highlight-item">
                  <i className="fas fa-check-circle"></i>
                  <span>Academic Consensus</span>
                </div>
              </div>
            </div>

            {/* Key Stakeholders - Enhanced */}
            <div className="content-card stakeholders-card">
              <div className="section-header">
                <span className="section-badge gradient-badge info">Key Stakeholders & Supporters</span>
              </div>
              <div className="stakeholders-enhanced">
                <div className="stakeholder-card un">
                  <div className="stakeholder-visual">
                    <div className="stakeholder-icon">
                      <i className="fas fa-globe"></i>
                    </div>
                  </div>
                  <div className="stakeholder-content">
                    <h4>United Nations</h4>
                    <p>Multiple UN agencies and representatives have called for urgent action to prevent the development of lethal autonomous weapons systems.</p>
                    <div className="stakeholder-metrics">
                      <span className="metric-item">
                        <i className="fas fa-users"></i>
                        193 Member States
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="stakeholder-card tech">
                  <div className="stakeholder-visual">
                    <div className="stakeholder-icon">
                      <i className="fas fa-microchip"></i>
                    </div>
                  </div>
                  <div className="stakeholder-content">
                    <h4>Technology Leaders</h4>
                    <p>Leading AI researchers and tech companies have pledged not to develop autonomous weapons and support international regulations.</p>
                    <div className="stakeholder-metrics">
                      <span className="metric-item">
                        <i className="fas fa-building"></i>
                        500+ Companies
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="stakeholder-card civil">
                  <div className="stakeholder-visual">
                    <div className="stakeholder-icon">
                      <i className="fas fa-heart"></i>
                    </div>
                  </div>
                  <div className="stakeholder-content">
                    <h4>Civil Society</h4>
                    <p>Human rights organizations, peace groups, and civil society coalitions worldwide advocate for a preemptive ban.</p>
                    <div className="stakeholder-metrics">
                      <span className="metric-item">
                        <i className="fas fa-hands-helping"></i>
                        1000+ NGOs
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Campaign Timeline - Enhanced */}
            <div className="content-card timeline-card">
              <div className="section-header">
                <span className="section-badge gradient-badge timeline">Campaign Timeline</span>
              </div>
              <div className="timeline-enhanced">
                <div className="timeline-item-enhanced active">
                  <div className="timeline-marker">
                    <div className="timeline-year">2012</div>
                    <div className="timeline-dot"></div>
                  </div>
                  <div className="timeline-card-content">
                    <div className="timeline-icon">
                      <i className="fas fa-rocket"></i>
                    </div>
                    <h4>Campaign Launch</h4>
                    <p>The Campaign to Stop Killer Robots was officially launched by a coalition of NGOs.</p>
                    <div className="timeline-progress">
                      <span className="progress-label">Foundation Phase</span>
                    </div>
                  </div>
                </div>
                
                <div className="timeline-item-enhanced">
                  <div className="timeline-marker">
                    <div className="timeline-year">2014</div>
                    <div className="timeline-dot"></div>
                  </div>
                  <div className="timeline-card-content">
                    <div className="timeline-icon">
                      <i className="fas fa-gavel"></i>
                    </div>
                    <h4>UN Discussions Begin</h4>
                    <p>First formal discussions at the UN Convention on Conventional Weapons (CCW).</p>
                    <div className="timeline-progress">
                      <span className="progress-label">International Recognition</span>
                    </div>
                  </div>
                </div>
                
                <div className="timeline-item-enhanced">
                  <div className="timeline-marker">
                    <div className="timeline-year">2018</div>
                    <div className="timeline-dot"></div>
                  </div>
                  <div className="timeline-card-content">
                    <div className="timeline-icon">
                      <i className="fas fa-flag"></i>
                    </div>
                    <h4>Growing Opposition</h4>
                    <p>Over 26 countries called for a ban on fully autonomous weapons systems.</p>
                    <div className="timeline-progress">
                      <span className="progress-label">Government Support</span>
                    </div>
                  </div>
                </div>
                
                <div className="timeline-item-enhanced current">
                  <div className="timeline-marker">
                    <div className="timeline-year">2024</div>
                    <div className="timeline-dot pulsing"></div>
                  </div>
                  <div className="timeline-card-content">
                    <div className="timeline-icon">
                      <i className="fas fa-exclamation-triangle"></i>
                    </div>
                    <h4>Critical Moment</h4>
                    <p>Urgent action needed as AI technology rapidly advances and military applications expand.</p>
                    <div className="timeline-progress">
                      <span className="progress-label current-phase">Action Required Now</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Take Action - Enhanced */}
            <div className="content-card action-card-enhanced">
              <div className="action-hero">
                <div className="action-icon-large">
                  <i className="fas fa-fist-raised"></i>
                </div>
                <h2>Join the Global Movement</h2>
                <p className="action-subtitle">Help us stop killer robots before they become a reality. Every voice matters in this critical campaign for humanity's future.</p>
              </div>
              
              <div className="action-grid">
                <div className="action-item petition">
                  <div className="action-item-icon">
                    <i className="fas fa-pen-nib"></i>
                  </div>
                  <h4>Sign the Petition</h4>
                  <p>Add your voice to millions calling for a ban on autonomous weapons</p>
                  <a href="https://stopkillerrobots.org/take-action/sign-our-petition-now/" target="_blank" rel="noopener noreferrer" className="action-btn-enhanced primary">
                    <span>Sign Up Now</span>
                    <i className="fas fa-arrow-right"></i>
                  </a>
                  <div className="action-stats">
                    <span>2.5M+ Signatures</span>
                  </div>
                </div>
                
                <div className="action-item share">
                  <div className="action-item-icon">
                    <i className="fas fa-share-alt"></i>
                  </div>
                  <h4>Share Campaign</h4>
                  <p>Spread awareness about the dangers of killer robots</p>
                  <button className="action-btn-enhanced secondary" onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: 'Stop Killer Robots - Campaign to Ban Autonomous Weapons',
                        text: 'Join the global movement to ban killer robots before they become reality. Help protect humanity from autonomous weapons.',
                        url: 'https://stopkillerrobots.org'
                      });
                    } else {
                      navigator.clipboard.writeText('https://stopkillerrobots.org');
                      alert('Campaign link copied to clipboard!');
                    }
                  }}>
                    <span>Share Now</span>
                    <i className="fas fa-external-link-alt"></i>
                  </button>
                  <div className="action-stats">
                    <span>500K+ Shares</span>
                  </div>
                </div>
                
              </div>
              
              <div className="urgency-banner">
                <i className="fas fa-clock"></i>
                <span>Time is running out. Act now before it's too late.</span>
              </div>
            </div>
          </div>

          {/* News and Updates Section */}
          <div className="news-updates-section">
            <div className="content-card">
              <div className="section-header">
                <span className="section-badge gradient-badge news">News & Updates</span>
              </div>
              
              <div className="news-item">
                <div className="news-date">
                  <span className="date-badge">Dec 2024</span>
                </div>
                <div className="news-content">
                  <h4>UN Discusses Lethal Autonomous Weapons at CCW Meeting</h4>
                  <p>The UN Convention on Conventional Weapons (CCW) held crucial discussions on regulating lethal autonomous weapons systems, with 125+ countries calling for urgent action and legal frameworks.</p>
                  <a href="https://stopkillerrobots.org/news/" target="_blank" rel="noopener noreferrer" className="news-link">
                    <span>Read More</span>
                    <i className="fas fa-external-link-alt"></i>
                  </a>
                </div>
              </div>

              <div className="news-item">
                <div className="news-date">
                  <span className="date-badge">Nov 2024</span>
                </div>
                <div className="news-content">
                  <h4>AI Researchers Renew Call for Autonomous Weapons Ban</h4>
                  <p>Over 4,500 AI and robotics researchers signed an open letter urging governments to ban lethal autonomous weapons, citing ethical concerns and security risks for civilian populations.</p>
                  <a href="https://stopkillerrobots.org/news/" target="_blank" rel="noopener noreferrer" className="news-link">
                    <span>Read More</span>
                    <i className="fas fa-external-link-alt"></i>
                  </a>
                </div>
              </div>

              <div className="news-item">
                <div className="news-date">
                  <span className="date-badge">Oct 2024</span>
                </div>
                <div className="news-content">
                  <h4>European Parliament Calls for Global Ban on Killer Robots</h4>
                  <p>The European Parliament adopted a resolution calling for an international ban on lethal autonomous weapons systems, emphasizing the need for meaningful human control in life-and-death decisions.</p>
                  <a href="https://stopkillerrobots.org/news/" target="_blank" rel="noopener noreferrer" className="news-link">
                    <span>Read More</span>
                    <i className="fas fa-external-link-alt"></i>
                  </a>
                </div>
              </div>

              <div className="news-item">
                <div className="news-date">
                  <span className="date-badge">Sep 2024</span>
                </div>
                <div className="news-content">
                  <h4>Nobel Laureates Unite Against Autonomous Weapons</h4>
                  <p>65 Nobel Prize winners from various fields signed a joint statement warning about the catastrophic risks of autonomous weapons and calling for immediate international action.</p>
                  <a href="https://stopkillerrobots.org/news/" target="_blank" rel="noopener noreferrer" className="news-link">
                    <span>Read More</span>
                    <i className="fas fa-external-link-alt"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Team Members Section */}
          <div className="team-section">
            <div className="content-card">
              <div className="section-header">
                <span className="section-badge">Advocates</span>
              </div>
              
              <div className="team-grid">
                <div className="team-member">
                  <div className="member-avatar">
                    <img src="/src/assets/images/Antonio-Guterres.jpg" alt="Team Member" />
                  </div>
                  <div className="member-info">
                    <h4>Antonio Guterres</h4>
                    <p className="member-title"> UN Secretary General</p>
                    <p>If killer robots were deployed it’s unclear who if anyone could be held responsible for unlawful acts, would it be the programmer? the manufacturer? the commander? Somehow the machine itself?</p>
                  </div>
                </div>

                <div className="team-member">
                  <div className="member-avatar">
                    <img src="/src/assets/images/isabelle.jpg" alt="Team Member" />
                  </div>
                  <div className="member-info">
                    <h4>Isabelle Jones</h4>
                    <p className="member-title">Campaign Outreach Manager</p>
                    <p>If robotics were allowed to fully develop and they were autonomous (Killer Robots as I Call them); they would be able to be programed, set free, and make the decision about when, where, who and how to attack.</p>
                  </div>
                </div>

                <div className="team-member">
                  <div className="member-avatar">
                    <img src="/src/assets/images/Jody-Williams.jpg" alt="Team Member" />
                  </div>
                  <div className="member-info">
                    <h4>Jody Williams1997 Nobel Peace Price Laureate</h4>
                    <p className="member-title">1997 Nobel Peace Price Laureate</p>
                    <p>There is nothing in Artificial Intelligence or robotics that could discriminate between a combatant and a civilian. It would be impossible to tell the difference between a little girl pointing an ice-cream at a robot or someone pointing a rifle at it.</p>
                  </div>
                </div>

                <div className="team-member">
                  <div className="member-avatar">
                    <img src="/src/assets/images/Noel-Sharkey.jpg" alt="Team Member" />
                  </div>
                  <div className="member-info">
                    <h4>Noel Sharkey</h4>
                    <p className="member-title">Professor of AI & Robotics, University of Sheffield.</p>
                    <p>The best possible option to avoid future human sufferings and unnecessary arms race is to prohibit the LAWs (Lethal Autonomous Weapons) through a legally binding treaty.</p>
                  </div>
                </div>

                <div className="team-member">
                  <div className="member-avatar">
                    <img src="/src/assets/images/ahmer-bilal.jpg" alt="Team Member" />
                  </div>
                  <div className="member-info">
                    <h4>Ahmar Bilal SoofiLegal expert and a former caretaker minister from Pakistan</h4>
                    <p className="member-title">Legal expert and a former caretaker minister from Pakistan</p>
                    <p>Artificial Intelligence could be effectively used to serve humanity in the sectors of health, education, environment and so on rather developing deadly weapons.</p>
                  </div>
                </div>

                <div className="team-member">
                  <div className="member-avatar">
                    <img src="/src/assets/images/raza-shah.jpg" alt="Team Member" />
                  </div>
                  <div className="member-info">
                    <h4>Raza Shah Khan</h4>
                    <p className="member-title">CEO SPADO</p>
                    <p>Unless we secure an international ban treaty now no country will be safe from the threat of fully autonomous weapons.</p>
                  </div>
                </div>

                <div className="team-member">
                  <div className="member-avatar">
                    <img src="/src/assets/images/mary.jpg" alt="Team Member" />
                  </div>
                  <div className="member-info">
                    <h4>Mary Wareham</h4>
                    <p className="member-title">Coordinator, Campaign to Stop Killer Robots</p>
                    <p></p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Find More About Campaign Section */}
          <div className="campaign-info-section">
            <div className="content-card campaign-info-card">
              <div className="section-header">
                <span className="section-badge gradient-badge campaign">Find More About This Campaign</span>
              </div>
              
              <div className="campaign-info-content">
                <div className="campaign-hero">
                  <div className="campaign-icon">
                    <i className="fas fa-globe-americas"></i>
                  </div>
                  <h3>Learn More About the Campaign to Stop Killer Robots</h3>
                  <p className="campaign-description">
                    Discover comprehensive information, research, and resources about the global movement to ban autonomous weapons systems. Stay informed about the latest developments and join the worldwide effort.
                  </p>
                </div>
                
                <div className="campaign-features">
                  <div className="feature-item">
                    <i className="fas fa-book-open"></i>
                    <h5>Research & Reports</h5>
                    <p>Access detailed studies and analysis on autonomous weapons</p>
                  </div>
                  <div className="feature-item">
                    <i className="fas fa-newspaper"></i>
                    <h5>Latest News</h5>
                    <p>Stay updated with campaign developments and global progress</p>
                  </div>
                  <div className="feature-item">
                    <i className="fas fa-users"></i>
                    <h5>Get Involved</h5>
                    <p>Find ways to contribute and make your voice heard</p>
                  </div>
                  <div className="feature-item">
                    <i className="fas fa-calendar-alt"></i>
                    <h5>Events & Actions</h5>
                    <p>Participate in upcoming events and advocacy actions</p>
                  </div>
                </div>
                
                <div className="campaign-cta">
                  <div className="cta-content">
                    <h4>Visit the Official Campaign Website</h4>
                    <p style={{color:'white'}}>Get the complete picture of this critical global movement</p>
                  </div>
                  <a href="https://stopkillerrobots.org" target="_blank" rel="noopener noreferrer" className="campaign-btn">
                    <span >Visit Stop Killer Robots</span>
                    <i className="fas fa-external-link-alt"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default StopKillerRobotsPage;
