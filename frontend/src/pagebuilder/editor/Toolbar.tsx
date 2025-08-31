import React from 'react';
import { useBuilderStore } from '../state/useBuilderStore';
import { pageBuilderAPI } from '../api/client';

export const Toolbar: React.FC = () => {
  const {
    pageData,
    isDirty,
    isSaving,
    isPreviewMode,
    canUndo,
    canRedo,
    undo,
    redo,
    togglePreview,
    setSaving,
    setDirty,
    schema
  } = useBuilderStore();

  const handleUndo = () => {
    if (canUndo()) {
      undo();
    }
  };

  const handleRedo = () => {
    if (canRedo()) {
      redo();
    }
  };

  const handleSaveDraft = async () => {
    if (!pageData?.id || isSaving) return;

    try {
      setSaving(true);
      await pageBuilderAPI.saveDraft(pageData.id, schema);
      setDirty(false);
      // Show success toast
      console.log('Draft saved successfully');
    } catch (error) {
      console.error('Failed to save draft:', error);
      // Show error toast
    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async () => {
    if (!pageData?.id || isSaving) return;

    try {
      setSaving(true);
      // First save the current schema
      await pageBuilderAPI.saveDraft(pageData.id, schema);
      // Then publish
      await pageBuilderAPI.publishPage(pageData.id);
      setDirty(false);
      // Show success toast
      console.log('Page published successfully');
    } catch (error) {
      console.error('Failed to publish page:', error);
      // Show error toast
    } finally {
      setSaving(false);
    }
  };

  const handlePreview = () => {
    togglePreview();
  };

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {/* Page Title */}
          <h1 className="text-xl font-semibold">
            {pageData?.title || 'New Page'}
          </h1>
          
          {/* Status Indicator */}
          {isDirty && (
            <span className="text-sm text-orange-600 bg-orange-100 px-2 py-1 rounded">
              Unsaved changes
            </span>
          )}
          
          {pageData?.status && (
            <span className={`text-sm px-2 py-1 rounded ${
              pageData.status === 'published' 
                ? 'text-green-600 bg-green-100'
                : pageData.status === 'draft'
                ? 'text-blue-600 bg-blue-100'
                : 'text-gray-600 bg-gray-100'
            }`}>
              {pageData.status}
            </span>
          )}
        </div>

        <div className="flex items-center space-x-2">
          {/* Undo/Redo */}
          <div className="flex items-center space-x-1 border-r border-gray-200 pr-3 mr-3">
            <button
              onClick={handleUndo}
              disabled={!canUndo()}
              className={`p-2 rounded ${
                canUndo()
                  ? 'text-gray-700 hover:bg-gray-100'
                  : 'text-gray-400 cursor-not-allowed'
              }`}
              title="Undo (Ctrl+Z)"
            >
              ↶
            </button>
            <button
              onClick={handleRedo}
              disabled={!canRedo()}
              className={`p-2 rounded ${
                canRedo()
                  ? 'text-gray-700 hover:bg-gray-100'
                  : 'text-gray-400 cursor-not-allowed'
              }`}
              title="Redo (Ctrl+Y)"
            >
              ↷
            </button>
          </div>

          {/* Preview Toggle */}
          <button
            onClick={handlePreview}
            className={`px-4 py-2 rounded ${
              isPreviewMode
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {isPreviewMode ? 'Exit Preview' : 'Preview'}
          </button>

          {/* Save Draft */}
          <button
            onClick={handleSaveDraft}
            disabled={!isDirty || isSaving || !pageData?.id}
            className={`px-4 py-2 rounded ${
              !isDirty || isSaving || !pageData?.id
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gray-600 text-white hover:bg-gray-700'
            }`}
          >
            {isSaving ? 'Saving...' : 'Save Draft'}
          </button>

          {/* Publish */}
          <button
            onClick={handlePublish}
            disabled={isSaving || !pageData?.id}
            className={`px-4 py-2 rounded ${
              isSaving || !pageData?.id
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-green-600 text-white hover:bg-green-700'
            }`}
          >
            {isSaving ? 'Publishing...' : 'Publish'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Toolbar;
