import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useBuilderStore } from '../state/useBuilderStore';
import { pageBuilderAPI } from '../api/client';
import Toolbar from '../editor/Toolbar';
import Canvas from '../editor/Canvas';
import Sidebar from '../editor/Sidebar';
import Palette from '../editor/Palette';
import PageRenderer from '../renderer/PageRenderer';

export const PageBuilderEditor: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const { 
    schema, 
    isPreviewMode, 
    setPageData
  } = useBuilderStore();

  useEffect(() => {
    const loadPage = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Check if user has superuser access
        const hasAccess = await pageBuilderAPI.checkSuperuserAccess();
        if (!hasAccess) {
          setError('Access denied. Superuser privileges required.');
          return;
        }

        if (id && id !== 'new' && !isNaN(parseInt(id))) {
          // Load existing page
          const page = await pageBuilderAPI.getPage(parseInt(id));
          setPageData(page);
        } else {
          // Create new page
          const newPage = await pageBuilderAPI.createPage({
            title: 'New Page',
            slug: `new-page-${Date.now()}`,
            schema: { sections: [] },
            status: 'draft'
          });
          setPageData(newPage);
          
          // Only navigate if we have a valid ID
          if (newPage.id && Number.isInteger(newPage.id) && newPage.id > 0) {
            navigate(`/pagebuilder/editor/${newPage.id}`, { replace: true });
          } else {
            console.error('Created page has invalid ID:', newPage.id);
            setError('Failed to create page with valid ID');
          }
        }
      } catch (err) {
        console.error('Failed to load page:', err);
        setError('Failed to load page. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    loadPage();
  }, [id, navigate, setPageData]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case 'z':
            e.preventDefault();
            if (e.shiftKey) {
              useBuilderStore.getState().redo();
            } else {
              useBuilderStore.getState().undo();
            }
            break;
          case 'y':
            e.preventDefault();
            useBuilderStore.getState().redo();
            break;
          case 's':
            e.preventDefault();
            // Save draft
            const { pageData, schema, setSaving, setDirty } = useBuilderStore.getState();
            if (pageData?.id) {
              setSaving(true);
              pageBuilderAPI.saveDraft(pageData.id, schema)
                .then(() => setDirty(false))
                .finally(() => setSaving(false));
            }
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading page builder...</p>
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

  if (isPreviewMode) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Toolbar />
        <PageRenderer schema={schema} isPreview={true} />
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <Toolbar />
      
      <div className="flex flex-1 overflow-hidden">
        <Palette />
        <Canvas />
        <Sidebar />
      </div>
    </div>
  );
};

export default PageBuilderEditor;
