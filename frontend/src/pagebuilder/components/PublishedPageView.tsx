import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { pageBuilderAPI } from '../api/client';
import PageRenderer from '../renderer/PageRenderer';
import PageLoader from '../../components/PageLoader';
import type { PageData } from '../types';

export const PublishedPageView: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [pageData, setPageData] = useState<PageData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadPage = async () => {
      if (!slug) return;

      try {
        setIsLoading(true);
        setError(null);
        
        // Try to get page by slug from backend
        const pages = await pageBuilderAPI.getPages();
        const page = pages.find(p => p.slug === slug);
        
        // For development, allow viewing draft pages
        // In production, you'd only show published pages
        
        if (!page) {
          setError('Page not found');
          return;
        }
        
        setPageData(page);
      } catch (err) {
        console.error('Failed to load page:', err);
        setError('Failed to load page');
      } finally {
        setIsLoading(false);
      }
    };

    loadPage();
  }, [slug]);

  if (isLoading) {
    return <PageLoader isLoading={true} />;
  }

  if (error || !pageData) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="text-gray-400 text-6xl mb-4">📄</div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">Page Not Found</h2>
          <p className="text-gray-600">The page you're looking for doesn't exist or isn't published.</p>
        </div>
      </div>
    );
  }

  return <PageRenderer schema={pageData.schema} isPreview={false} />;
};

export default PublishedPageView;
