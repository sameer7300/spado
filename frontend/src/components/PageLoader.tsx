import React from 'react';
import './PageLoader.css';

interface PageLoaderProps {
  isLoading: boolean;
}

const PageLoader: React.FC<PageLoaderProps> = ({ isLoading }) => {
  if (!isLoading) return null;

  return (
    <div className="page-loader-overlay">
      <div className="page-loader-container">
        <div className="spado-logo-loader">
          <div className="logo-circle">
            <i className="fas fa-dove"></i>
          </div>
          <div className="loading-text">
            <span>SPADO</span>
            <div className="loading-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </div>
        <div className="loading-bar">
          <div className="loading-progress"></div>
        </div>
      </div>
    </div>
  );
};

export default PageLoader;
