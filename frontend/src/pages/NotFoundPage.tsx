import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './NotFoundPage.css';

const NotFoundPage = () => {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(10);
  const [autoRedirect, setAutoRedirect] = useState(true);

  useEffect(() => {
    if (autoRedirect && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (autoRedirect && countdown === 0) {
      navigate('/');
    }
  }, [countdown, autoRedirect, navigate]);

  const handleStopRedirect = () => {
    setAutoRedirect(false);
  };

  const popularPages = [
    { path: '/', title: 'Home', icon: 'fa-home' },
    { path: '/about', title: 'About Us', icon: 'fa-info-circle' },
    { path: '/peacebuilding', title: 'Peacebuilding', icon: 'fa-dove' },
    { path: '/education', title: 'Education', icon: 'fa-graduation-cap' },
    { path: '/blog', title: 'Blog', icon: 'fa-blog' },
    { path: '/contact', title: 'Contact', icon: 'fa-envelope' }
  ];

  return (
    <div className="not-found-page404">
      <div className="not-found-container404">
        {/* Animated 404 */}
        <div className="error-animation404">
          <div className="error-number404">
            <span className="four404">4</span>
            <span className="zero404">0</span>
            <span className="four404">4</span>
          </div>
          <div className="floating-elements404">
            <div className="floating-dove404">
              <i className="fas fa-dove"></i>
            </div>
            <div className="floating-leaf404">
              <i className="fas fa-leaf"></i>
            </div>
            <div className="floating-heart404">
              <i className="fas fa-heart"></i>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="error-content404">
          <h1 className="error-title404">Oops! Page Not Found</h1>
          <p className="error-description404">
            The page you're looking for seems to have wandered off on a peace mission. 
            Don't worry, we'll help you find your way back to making a positive impact.
          </p>

          {/* Auto-redirect notice */}
          {autoRedirect && (
            <div className="auto-redirect-notice404">
              <i className="fas fa-clock"></i>
              <span>Redirecting to homepage in {countdown} seconds</span>
              <button onClick={handleStopRedirect} className="stop-redirect-btn404">
                Stay here
              </button>
            </div>
          )}

          {/* Action buttons */}
          <div className="error-actions404">
            <Link to="/" className="btn404 btn-primary404">
              <i className="fas fa-home"></i>
              Go Home
            </Link>
            <button onClick={() => window.history.back()} className="btn404 btn-secondary404">
              <i className="fas fa-arrow-left"></i>
              Go Back
            </button>
          </div>

          {/* Popular pages */}
          <div className="popular-pages404">
            <h3>Popular Pages</h3>
            <div className="pages-grid404">
              {popularPages.map((page) => (
                <Link key={page.path} to={page.path} className="page-card404">
                  <i className={`fas ${page.icon}`}></i>
                  <span>{page.title}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Search suggestion */}
          <div className="search-suggestion404">
            <p>Looking for something specific?</p>
            <div className="search-box404">
              <input 
                type="text" 
                placeholder="Search our site..." 
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    // In a real implementation, this would trigger a search
                    navigate('/');
                  }
                }}
              />
              <button className="search-btn404">
                <i className="fas fa-search"></i>
              </button>
            </div>
          </div>

          {/* Help text */}
          <div className="help-text404">
            <p>
              <i className="fas fa-question-circle"></i>
              Need help? <Link to="/contact">Contact our team</Link> and we'll assist you in finding what you need.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;