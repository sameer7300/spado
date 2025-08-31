import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { pageBuilderAPI } from '../api/client';
import type { PageData } from '../types';

export const PageBuilderList: React.FC = () => {
  const [pages, setPages] = useState<PageData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadPages = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Check if user has superuser access
        const hasAccess = await pageBuilderAPI.checkSuperuserAccess();
        if (!hasAccess) {
          setError('Access denied. Superuser privileges required.');
          return;
        }

        const pagesData = await pageBuilderAPI.getPages();
        setPages(pagesData);
      } catch (err) {
        console.error('Failed to load pages:', err);
        setError('Failed to load pages. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    loadPages();
  }, []);

  const handleDeletePage = async (id: number) => {
    if (!confirm('Are you sure you want to delete this page?')) return;

    try {
      await pageBuilderAPI.deletePage(id);
      setPages(pages.filter(page => page.id !== id));
    } catch (err) {
      console.error('Failed to delete page:', err);
      alert('Failed to delete page. Please try again.');
    }
  };

  const handleDuplicatePage = async (id: number) => {
    try {
      const duplicatedPage = await pageBuilderAPI.duplicatePage(id);
      setPages([duplicatedPage, ...pages]);
    } catch (err) {
      console.error('Failed to duplicate page:', err);
      alert('Failed to duplicate page. Please try again.');
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading pages...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="text-red-600 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">Access Error</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => navigate('/')}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Page Builder</h1>
              <p className="mt-2 text-gray-600">Create and manage your custom pages</p>
            </div>
            <Link
              to="/pagebuilder/editor/new"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              + New Page
            </Link>
          </div>
        </div>

        {pages.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📄</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No pages yet</h3>
            <p className="text-gray-500 mb-6">Create your first custom page to get started</p>
            <Link
              to="/pagebuilder/editor/new"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Create Your First Page
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pages.map((page) => (
              <div
                key={page.id}
                className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {page.title}
                      </h3>
                      <p className="text-sm text-gray-500">/{page.slug}</p>
                    </div>
                    <span
                      className={`px-2 py-1 text-xs rounded ${
                        page.status === 'published'
                          ? 'bg-green-100 text-green-800'
                          : page.status === 'draft'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {page.status}
                    </span>
                  </div>

                  <div className="text-sm text-gray-500 mb-4">
                    <p>Created: {new Date(page.created_at || '').toLocaleDateString()}</p>
                    <p>Updated: {new Date(page.updated_at || '').toLocaleDateString()}</p>
                    <p>Sections: {page.schema?.sections?.length || 0}</p>
                  </div>

                  <div className="flex space-x-2">
                    <Link
                      to={`/pagebuilder/editor/${page.id}`}
                      className="flex-1 px-3 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 text-center"
                    >
                      Edit
                    </Link>
                    
                    {page.status === 'published' && (
                      <a
                        href={`/${page.slug}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-2 bg-gray-100 text-gray-700 text-sm rounded hover:bg-gray-200"
                        title="View published page"
                      >
                        👁️
                      </a>
                    )}

                    <button
                      onClick={() => handleDuplicatePage(page.id!)}
                      className="px-3 py-2 bg-gray-100 text-gray-700 text-sm rounded hover:bg-gray-200"
                      title="Duplicate page"
                    >
                      📋
                    </button>

                    <button
                      onClick={() => handleDeletePage(page.id!)}
                      className="px-3 py-2 bg-red-100 text-red-700 text-sm rounded hover:bg-red-200"
                      title="Delete page"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PageBuilderList;
