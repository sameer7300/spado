import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getNavigation } from '../services/api';
import type { NavigationItem, SubNavigationItem } from '../types';
import logoImg from '../assets/images/logo.png';
import './Header.css';

const Header = () => {
  const [navItems, setNavItems] = useState<NavigationItem[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    getNavigation()
      .then(response => {
        setNavItems(response.data);
      })
      .catch(error => {
        console.error('Error fetching navigation:', error);
      });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleDropdown = (itemTitle: string) => {
    setActiveDropdown(activeDropdown === itemTitle ? null : itemTitle);
  };

  const renderNavLink = (item: NavigationItem | SubNavigationItem) => {
    const linkProps = {
      to: item.url || '#',
      className: `nav-link ${item.css_class || ''}`,
      ...(item.is_external && item.open_in_new_tab ? {
        target: '_blank',
        rel: 'noopener noreferrer'
      } : {})
    };

    if (item.is_external) {
      return (
        <a 
          href={item.url} 
          className={linkProps.className}
          {...(item.open_in_new_tab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {item.title}
        </a>
      );
    }

    return <Link {...linkProps}>{item.title}</Link>;
  };

  const isActiveLink = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <div className="logo">
            <Link to="/" className="logo-link">
              <img src={logoImg} alt="SPADO" className="logo-img" />
            
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <ul className="nav-list">
              {navItems.map((item: NavigationItem) => (
                <li 
                  key={item.title} 
                  className={`nav-item ${item.sub_navigation && item.sub_navigation.length > 0 ? 'has-dropdown' : ''}`}
                  onMouseEnter={() => item.sub_navigation && item.sub_navigation.length > 0 && setActiveDropdown(item.title)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link 
                    to={item.url || '#'} 
                    className={`nav-link ${isActiveLink(item.url || '#') ? 'active' : ''}`}
                    {...(item.open_in_new_tab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {item.title}
                  </Link>
                  
                  {/* Dropdown Menu */}
                  {item.sub_navigation && item.sub_navigation.length > 0 && (
                    <ul className={`dropdown-menu ${activeDropdown === item.title ? 'active' : ''}`}>
                      {item.sub_navigation.map((subItem: SubNavigationItem) => (
                        <li key={subItem.title} className="dropdown-item">
                          {renderNavLink(subItem)}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className={`mobile-menu-btn ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav className={`mobile-nav ${isMobileMenuOpen ? 'active' : ''}`}>
          <ul className="mobile-nav-list">
            {navItems.map((item: NavigationItem) => (
              <li key={item.title} className="mobile-nav-item">
                <div className="mobile-nav-link-wrapper">
                  {renderNavLink(item)}
                  {item.sub_navigation && item.sub_navigation.length > 0 && (
                    <button 
                      className="mobile-dropdown-btn"
                      onClick={() => toggleDropdown(item.title)}
                      aria-label={`Toggle ${item.title} submenu`}
                    >
                      <svg 
                        className={`dropdown-icon ${activeDropdown === item.title ? 'rotated' : ''}`}
                        width="12" 
                        height="12" 
                        viewBox="0 0 12 12"
                      >
                        <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="2" fill="none"/>
                      </svg>
                    </button>
                  )}
                </div>
                
                {/* Mobile Dropdown */}
                {item.sub_navigation && item.sub_navigation.length > 0 && (
                  <ul className={`mobile-dropdown ${activeDropdown === item.title ? 'active' : ''}`}>
                    {item.sub_navigation.map((subItem: SubNavigationItem) => (
                      <li key={subItem.title} className="mobile-dropdown-item">
                        {renderNavLink(subItem)}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
