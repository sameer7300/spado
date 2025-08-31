import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './PageBuilderHeader.css';

interface PageBuilderHeaderProps {
  title?: string;
  showBackButton?: boolean;
  showAdminPanel?: boolean;
}

const PageBuilderHeader: React.FC<PageBuilderHeaderProps> = ({
  title = "Page Builder",
  showBackButton = true,
  showAdminPanel = true
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleGoBack = () => {
    if (location.pathname.includes('/editor/')) {
      navigate('/pagebuilder');
    } else {
      navigate('/admin/dashboard');
    }
  };

  const handleAdminPanel = () => {
    navigate('/admin/dashboard');
  };

  const handlePageBuilder = () => {
    navigate('/pagebuilder');
  };

  const handlePreview = () => {
    // Extract page ID from current path if in editor
    const match = location.pathname.match(/\/editor\/(\d+)/);
    if (match) {
      const pageId = match[1];
      window.open(`/page/preview-${pageId}`, '_blank');
    }
  };

  return (
    <header className="pagebuilder-header">
      <div className="pagebuilder-header-container">
        <div className="pagebuilder-header-left">
          <div className="pagebuilder-logo">
            <span className="logo-icon">📄</span>
            <h1 className="pagebuilder-title">{title}</h1>
          </div>
        </div>

        <div className="pagebuilder-header-center">
          <div className="breadcrumb">
            <span className="breadcrumb-item">SPADO</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-item active">Page Builder</span>
          </div>
        </div>

        <div className="pagebuilder-header-right">
          <div className="header-actions">
            {location.pathname.includes('/editor/') && (
              <button 
                className="header-btn preview-btn"
                onClick={handlePreview}
                title="Preview Page"
              >
                <span className="btn-icon">👁️</span>
                Preview
              </button>
            )}
            
            {showBackButton && (
              <button 
                className="header-btn back-btn"
                onClick={handleGoBack}
                title="Go Back"
              >
                <span className="btn-icon">←</span>
                Back
              </button>
            )}

            <button 
              className="header-btn pagebuilder-btn"
              onClick={handlePageBuilder}
              title="Page Builder Dashboard"
            >
              <span className="btn-icon">🏗️</span>
              Pages
            </button>

            {showAdminPanel && (
              <button 
                className="header-btn admin-btn"
                onClick={handleAdminPanel}
                title="Admin Dashboard"
              >
                <span className="btn-icon">⚙️</span>
                Admin
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default PageBuilderHeader;
