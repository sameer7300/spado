import React, { useState } from 'react';
import { HexColorPicker } from 'react-colorful';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Color from '@tiptap/extension-color';
import { useBuilderStore } from '../state/useBuilderStore';
import { pageBuilderAPI } from '../api/client';
import { widgetMetadata } from '../widgets';

// Rich Text Editor Component
const RichTextEditor: React.FC<{
  content: string;
  onChange: (content: string) => void;
}> = ({ content, onChange }) => {
  const editor = useEditor({
    extensions: [StarterKit, Color],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  if (!editor) return null;

  return (
    <div className="border border-gray-300 rounded">
      {/* Toolbar */}
      <div className="border-b border-gray-300 p-2 flex flex-wrap gap-1">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`px-2 py-1 text-sm rounded ${
            editor.isActive('bold') ? 'bg-blue-100' : 'hover:bg-gray-100'
          }`}
        >
          B
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`px-2 py-1 text-sm rounded italic ${
            editor.isActive('italic') ? 'bg-blue-100' : 'hover:bg-gray-100'
          }`}
        >
          I
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={`px-2 py-1 text-sm rounded ${
            editor.isActive('heading', { level: 2 }) ? 'bg-blue-100' : 'hover:bg-gray-100'
          }`}
        >
          H2
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`px-2 py-1 text-sm rounded ${
            editor.isActive('bulletList') ? 'bg-blue-100' : 'hover:bg-gray-100'
          }`}
        >
          •
        </button>
      </div>
      
      {/* Editor */}
      <EditorContent 
        editor={editor} 
        className="p-3 min-h-[100px] prose prose-sm max-w-none"
      />
    </div>
  );
};

// Color Picker Component
const ColorPicker: React.FC<{
  color: string;
  onChange: (color: string) => void;
  label: string;
}> = ({ color, onChange, label }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full h-10 border border-gray-300 rounded flex items-center px-3 space-x-2"
      >
        <div
          className="w-6 h-6 rounded border"
          style={{ backgroundColor: color }}
        />
        <span className="text-sm">{color}</span>
      </button>
      
      {isOpen && (
        <div className="absolute top-full left-0 z-50 mt-1 p-3 bg-white border border-gray-300 rounded shadow-lg">
          <HexColorPicker color={color} onChange={onChange} />
          <button
            onClick={() => setIsOpen(false)}
            className="mt-2 w-full px-3 py-1 bg-blue-600 text-white rounded text-sm"
          >
            Done
          </button>
        </div>
      )}
    </div>
  );
};

// Image Upload Component
const ImageUpload: React.FC<{
  currentSrc?: string;
  onChange: (src: string) => void;
  label: string;
}> = ({ currentSrc, onChange, label }) => {
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      const response = await pageBuilderAPI.uploadMedia(file);
      onChange(response.url);
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      
      {currentSrc && (
        <div className="mb-2">
          <img 
            src={currentSrc} 
            alt="Preview" 
            className="w-full h-32 object-cover rounded border"
          />
        </div>
      )}
      
      <input
        type="file"
        accept="image/*"
        onChange={handleFileUpload}
        disabled={isUploading}
        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
      />
      
      {isUploading && (
        <p className="text-sm text-blue-600 mt-1">Uploading...</p>
      )}
    </div>
  );
};

// Property Editor Components
const HeroPropertyEditor: React.FC<{ props: any; onChange: (props: any) => void }> = ({
  props,
  onChange,
}) => {
  const updateProp = (key: string, value: any) => {
    onChange({ ...props, [key]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Heading
        </label>
        <input
          type="text"
          value={props.heading || ''}
          onChange={(e) => updateProp('heading', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Subheading
        </label>
        <textarea
          value={props.subheading || ''}
          onChange={(e) => updateProp('subheading', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
          rows={3}
        />
      </div>

      <ImageUpload
        currentSrc={props.backgroundImage}
        onChange={(src) => updateProp('backgroundImage', src)}
        label="Background Image"
      />

      <ColorPicker
        color={props.backgroundColor || '#1E3A8A'}
        onChange={(color) => updateProp('backgroundColor', color)}
        label="Background Color"
      />

      <ColorPicker
        color={props.textColor || '#FFFFFF'}
        onChange={(color) => updateProp('textColor', color)}
        label="Text Color"
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Alignment
        </label>
        <select
          value={props.alignment || 'center'}
          onChange={(e) => updateProp('alignment', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        >
          <option value="left">Left</option>
          <option value="center">Center</option>
          <option value="right">Right</option>
        </select>
      </div>

      {/* Button Settings */}
      <div className="border-t pt-4">
        <h4 className="font-medium mb-2">Button Settings</h4>
        <div className="space-y-2">
          <input
            type="text"
            placeholder="Button text"
            value={props.button?.text || ''}
            onChange={(e) => updateProp('button', { ...props.button, text: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded"
          />
          <input
            type="text"
            placeholder="Button URL"
            value={props.button?.url || ''}
            onChange={(e) => updateProp('button', { ...props.button, url: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded"
          />
          <select
            value={props.button?.style || 'primary'}
            onChange={(e) => updateProp('button', { ...props.button, style: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded"
          >
            <option value="primary">Primary</option>
            <option value="secondary">Secondary</option>
            <option value="outline">Outline</option>
          </select>
        </div>
      </div>
    </div>
  );
};

const TextPropertyEditor: React.FC<{ props: any; onChange: (props: any) => void }> = ({
  props,
  onChange,
}) => {
  const updateProp = (key: string, value: any) => {
    onChange({ ...props, [key]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Content
        </label>
        <RichTextEditor
          content={props.content || '<p>Your text content goes here...</p>'}
          onChange={(content) => updateProp('content', content)}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Font Size
        </label>
        <input
          type="text"
          value={props.fontSize || '16px'}
          onChange={(e) => updateProp('fontSize', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
          placeholder="16px"
        />
      </div>

      <ColorPicker
        color={props.textColor || '#000000'}
        onChange={(color) => updateProp('textColor', color)}
        label="Text Color"
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Text Alignment
        </label>
        <select
          value={props.textAlign || 'left'}
          onChange={(e) => updateProp('textAlign', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        >
          <option value="left">Left</option>
          <option value="center">Center</option>
          <option value="right">Right</option>
          <option value="justify">Justify</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Font Weight
        </label>
        <select
          value={props.fontWeight || 'normal'}
          onChange={(e) => updateProp('fontWeight', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        >
          <option value="light">Light</option>
          <option value="normal">Normal</option>
          <option value="bold">Bold</option>
        </select>
      </div>
    </div>
  );
};

const ImagePropertyEditor: React.FC<{ props: any; onChange: (props: any) => void }> = ({
  props,
  onChange,
}) => {
  const updateProp = (key: string, value: any) => {
    onChange({ ...props, [key]: value });
  };

  return (
    <div className="space-y-4">
      <ImageUpload
        currentSrc={props.src}
        onChange={(src) => updateProp('src', src)}
        label="Image"
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Alt Text
        </label>
        <input
          type="text"
          value={props.alt || ''}
          onChange={(e) => updateProp('alt', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Caption
        </label>
        <input
          type="text"
          value={props.caption || ''}
          onChange={(e) => updateProp('caption', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Link URL
        </label>
        <input
          type="text"
          value={props.link || ''}
          onChange={(e) => updateProp('link', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
          placeholder="https://..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Alignment
        </label>
        <select
          value={props.alignment || 'center'}
          onChange={(e) => updateProp('alignment', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        >
          <option value="left">Left</option>
          <option value="center">Center</option>
          <option value="right">Right</option>
        </select>
      </div>
    </div>
  );
};

const FeaturePropertyEditor: React.FC<{ props: any; onChange: (props: any) => void }> = ({
  props,
  onChange,
}) => {
  const updateProp = (key: string, value: any) => {
    onChange({ ...props, [key]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Title
        </label>
        <input
          type="text"
          value={props.title || ''}
          onChange={(e) => updateProp('title', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Description
        </label>
        <textarea
          value={props.description || ''}
          onChange={(e) => updateProp('description', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
          rows={3}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Icon (Emoji or Text)
        </label>
        <input
          type="text"
          value={props.icon || ''}
          onChange={(e) => updateProp('icon', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
          placeholder="⭐"
        />
      </div>

      <ColorPicker
        color={props.iconColor || '#3B82F6'}
        onChange={(color) => updateProp('iconColor', color)}
        label="Icon Color"
      />

      <ColorPicker
        color={props.backgroundColor || '#F8FAFC'}
        onChange={(color) => updateProp('backgroundColor', color)}
        label="Background Color"
      />

      <ColorPicker
        color={props.textColor || '#1F2937'}
        onChange={(color) => updateProp('textColor', color)}
        label="Text Color"
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Link URL
        </label>
        <input
          type="text"
          value={props.link || ''}
          onChange={(e) => updateProp('link', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
          placeholder="https://..."
        />
      </div>
    </div>
  );
};

const ButtonPropertyEditor: React.FC<{ props: any; onChange: (props: any) => void }> = ({
  props,
  onChange,
}) => {
  const updateProp = (key: string, value: any) => {
    onChange({ ...props, [key]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Button Text
        </label>
        <input
          type="text"
          value={props.text || ''}
          onChange={(e) => updateProp('text', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          URL
        </label>
        <input
          type="text"
          value={props.url || ''}
          onChange={(e) => updateProp('url', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
          placeholder="https://..."
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Style
        </label>
        <select
          value={props.style || 'primary'}
          onChange={(e) => updateProp('style', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        >
          <option value="primary">Primary</option>
          <option value="secondary">Secondary</option>
          <option value="outline">Outline</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Size
        </label>
        <select
          value={props.size || 'medium'}
          onChange={(e) => updateProp('size', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        >
          <option value="small">Small</option>
          <option value="medium">Medium</option>
          <option value="large">Large</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Alignment
        </label>
        <select
          value={props.alignment || 'left'}
          onChange={(e) => updateProp('alignment', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        >
          <option value="left">Left</option>
          <option value="center">Center</option>
          <option value="right">Right</option>
        </select>
      </div>

      <ColorPicker
        color={props.backgroundColor || '#3B82F6'}
        onChange={(color) => updateProp('backgroundColor', color)}
        label="Background Color"
      />

      <ColorPicker
        color={props.textColor || '#FFFFFF'}
        onChange={(color) => updateProp('textColor', color)}
        label="Text Color"
      />
    </div>
  );
};

const TextImagePropertyEditor: React.FC<{ props: any; onChange: (props: any) => void }> = ({
  props,
  onChange,
}) => {
  const updateProp = (key: string, value: any) => {
    onChange({ ...props, [key]: value });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Heading
        </label>
        <input
          type="text"
          value={props.heading || ''}
          onChange={(e) => updateProp('heading', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Content
        </label>
        <RichTextEditor
          content={props.content || '<p>Your text content goes here...</p>'}
          onChange={(content) => updateProp('content', content)}
        />
      </div>

      <ImageUpload
        currentSrc={props.imageSrc}
        onChange={(src) => updateProp('imageSrc', src)}
        label="Image"
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Image Alt Text
        </label>
        <input
          type="text"
          value={props.imageAlt || ''}
          onChange={(e) => updateProp('imageAlt', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Image Position
        </label>
        <select
          value={props.imagePosition || 'left'}
          onChange={(e) => updateProp('imagePosition', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        >
          <option value="left">Left</option>
          <option value="right">Right</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Image Width
        </label>
        <select
          value={props.imageWidth || '40%'}
          onChange={(e) => updateProp('imageWidth', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        >
          <option value="30%">30%</option>
          <option value="40%">40%</option>
          <option value="50%">50%</option>
          <option value="60%">60%</option>
        </select>
      </div>

      <ColorPicker
        color={props.headingColor || '#1F2937'}
        onChange={(color) => updateProp('headingColor', color)}
        label="Heading Color"
      />

      <ColorPicker
        color={props.textColor || '#374151'}
        onChange={(color) => updateProp('textColor', color)}
        label="Text Color"
      />

      <ColorPicker
        color={props.backgroundColor || '#FFFFFF'}
        onChange={(color) => updateProp('backgroundColor', color)}
        label="Background Color"
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Padding
        </label>
        <input
          type="text"
          value={props.padding || '20px'}
          onChange={(e) => updateProp('padding', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
          placeholder="20px"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Gap Between Image and Text
        </label>
        <input
          type="text"
          value={props.gap || '20px'}
          onChange={(e) => updateProp('gap', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
          placeholder="20px"
        />
      </div>

      {/* Button Settings */}
      <div className="border-t pt-4">
        <h4 className="font-medium mb-2">Button Settings</h4>
        <div className="space-y-2">
          <input
            type="text"
            placeholder="Button text"
            value={props.button?.text || ''}
            onChange={(e) => updateProp('button', { ...props.button, text: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded"
          />
          <input
            type="text"
            placeholder="Button URL"
            value={props.button?.url || ''}
            onChange={(e) => updateProp('button', { ...props.button, url: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded"
          />
          <select
            value={props.button?.style || 'primary'}
            onChange={(e) => updateProp('button', { ...props.button, style: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded"
          >
            <option value="primary">Primary</option>
            <option value="secondary">Secondary</option>
            <option value="outline">Outline</option>
          </select>
          <select
            value={props.button?.size || 'medium'}
            onChange={(e) => updateProp('button', { ...props.button, size: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded"
          >
            <option value="small">Small</option>
            <option value="medium">Medium</option>
            <option value="large">Large</option>
          </select>
        </div>
      </div>
    </div>
  );
};

const TextVideoPropertyEditor: React.FC<{ props: any; onChange: (props: any) => void }> = ({ props, onChange }) => {
  const [isUploading, setIsUploading] = React.useState(false);

  const updateProp = (key: string, value: any) => {
    onChange({ ...props, [key]: value });
  };

  const handleVideoUpload = async (file: File) => {
    setIsUploading(true);
    try {
      const uploadedUrl = await pageBuilderAPI.uploadMedia(file);
      updateProp('videoSrc', uploadedUrl);
    } catch (error) {
      console.error('Video upload failed:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleVideoUrlChange = (url: string) => {
    updateProp('videoSrc', url);
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Text + Video Settings</h3>
      
      {/* Heading */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Heading
        </label>
        <input
          type="text"
          value={props.heading || ''}
          onChange={(e) => updateProp('heading', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
          placeholder="Enter heading..."
        />
      </div>

      {/* Heading Level */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Heading Level
        </label>
        <select
          value={props.headingLevel || 'h2'}
          onChange={(e) => updateProp('headingLevel', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        >
          <option value="h1">H1</option>
          <option value="h2">H2</option>
          <option value="h3">H3</option>
          <option value="h4">H4</option>
          <option value="h5">H5</option>
          <option value="h6">H6</option>
        </select>
      </div>

      {/* Content */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Content
        </label>
        <RichTextEditor
          content={props.content || ''}
          onChange={(content) => updateProp('content', content)}
        />
      </div>

      {/* Video Upload/URL */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Video
        </label>
        
        {/* Video URL Input */}
        <div className="mb-2">
          <input
            type="url"
            value={props.videoSrc || ''}
            onChange={(e) => handleVideoUrlChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded"
            placeholder="Enter video URL or upload file below..."
          />
        </div>

        {/* Video Upload */}
        <div className="border-2 border-dashed border-gray-300 rounded p-4">
          <input
            type="file"
            accept="video/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                handleVideoUpload(file);
              }
            }}
            className="w-full"
            disabled={isUploading}
          />
          {isUploading && (
            <div className="mt-2 text-sm text-blue-600">Uploading video...</div>
          )}
        </div>

        {/* Video Preview */}
        {props.videoSrc && (
          <div className="mt-2">
            <video
              src={props.videoSrc}
              controls
              style={{ width: '100%', maxHeight: '200px', borderRadius: '4px' }}
            >
              Your browser does not support the video tag.
            </video>
          </div>
        )}
      </div>

      {/* Video Position */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Video Position
        </label>
        <select
          value={props.videoPosition || 'right'}
          onChange={(e) => updateProp('videoPosition', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        >
          <option value="left">Left</option>
          <option value="right">Right</option>
        </select>
      </div>

      {/* Video Dimensions */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Video Width
          </label>
          <input
            type="text"
            value={props.videoWidth || '500px'}
            onChange={(e) => updateProp('videoWidth', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded"
            placeholder="500px"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Video Height
          </label>
          <input
            type="text"
            value={props.videoHeight || '300px'}
            onChange={(e) => updateProp('videoHeight', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded"
            placeholder="300px"
          />
        </div>
      </div>

      {/* Video Controls */}
      <div className="space-y-2">
        <h4 className="font-medium">Video Settings</h4>
        
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={props.autoplay || false}
            onChange={(e) => updateProp('autoplay', e.target.checked)}
            className="mr-2"
          />
          Autoplay
        </label>
        
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={props.muted !== false}
            onChange={(e) => updateProp('muted', e.target.checked)}
            className="mr-2"
          />
          Muted
        </label>
        
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={props.controls !== false}
            onChange={(e) => updateProp('controls', e.target.checked)}
            className="mr-2"
          />
          Show Controls
        </label>
        
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={props.loop || false}
            onChange={(e) => updateProp('loop', e.target.checked)}
            className="mr-2"
          />
          Loop
        </label>
      </div>

      {/* Poster Image */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Poster Image URL
        </label>
        <input
          type="url"
          value={props.poster || ''}
          onChange={(e) => updateProp('poster', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
          placeholder="Video thumbnail URL..."
        />
      </div>

      {/* Colors */}
      <ColorPicker
        color={props.backgroundColor || '#ffffff'}
        onChange={(color) => updateProp('backgroundColor', color)}
        label="Background Color"
      />

      <ColorPicker
        color={props.textColor || '#000000'}
        onChange={(color) => updateProp('textColor', color)}
        label="Text Color"
      />

      {/* Layout */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Padding
          </label>
          <input
            type="text"
            value={props.padding || '40px 20px'}
            onChange={(e) => updateProp('padding', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded"
            placeholder="40px 20px"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Gap
          </label>
          <input
            type="text"
            value={props.gap || '2rem'}
            onChange={(e) => updateProp('gap', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded"
            placeholder="2rem"
          />
        </div>
      </div>

      {/* Button */}
      <div className="border-t pt-4">
        <h4 className="font-medium mb-2">Button (Optional)</h4>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Button Text
          </label>
          <input
            type="text"
            value={props.button?.text || ''}
            onChange={(e) => updateProp('button', { ...props.button, text: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded"
            placeholder="Button text..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Button URL
          </label>
          <input
            type="url"
            value={props.button?.url || ''}
            onChange={(e) => updateProp('button', { ...props.button, url: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded"
            placeholder="https://..."
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Style
            </label>
            <select
              value={props.button?.style || 'primary'}
              onChange={(e) => updateProp('button', { ...props.button, style: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded"
            >
              <option value="primary">Primary</option>
              <option value="secondary">Secondary</option>
              <option value="outline">Outline</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Size
            </label>
            <select
              value={props.button?.size || 'medium'}
              onChange={(e) => updateProp('button', { ...props.button, size: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded"
            >
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

const TextSliderPropertyEditor: React.FC<{ props: any; onChange: (props: any) => void }> = ({ props, onChange }) => {
  const updateProp = (key: string, value: any) => {
    onChange({ ...props, [key]: value });
  };

  const addImage = () => {
    const newImage = { src: 'https://via.placeholder.com/400x300?text=New+Image', alt: 'New Image' };
    const currentImages = props.images || [];
    updateProp('images', [...currentImages, newImage]);
  };

  const updateImage = (index: number, field: string, value: string) => {
    const currentImages = [...(props.images || [])];
    currentImages[index] = { ...currentImages[index], [field]: value };
    updateProp('images', currentImages);
  };

  const removeImage = (index: number) => {
    const currentImages = [...(props.images || [])];
    currentImages.splice(index, 1);
    updateProp('images', currentImages);
  };

  const uploadImageForSlider = async (index: number, file: File) => {
    try {
      const response = await pageBuilderAPI.uploadMedia(file);
      updateImage(index, 'src', response.url);
    } catch (error) {
      console.error('Upload failed:', error);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Heading
        </label>
        <input
          type="text"
          value={props.heading || ''}
          onChange={(e) => updateProp('heading', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Content
        </label>
        <RichTextEditor
          content={props.content || '<p>Your text content goes here...</p>'}
          onChange={(content) => updateProp('content', content)}
        />
      </div>

      {/* Image Slider Management */}
      <div className="border-t pt-4">
        <div className="flex justify-between items-center mb-2">
          <h4 className="font-medium">Slider Images</h4>
          <button
            onClick={addImage}
            className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
          >
            Add Image
          </button>
        </div>
        
        <div className="space-y-3 max-h-60 overflow-y-auto">
          {(props.images || []).map((image: any, index: number) => (
            <div key={index} className="border border-gray-200 rounded p-3">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Image {index + 1}</span>
                <button
                  onClick={() => removeImage(index)}
                  className="text-red-600 hover:text-red-800 text-sm"
                >
                  Remove
                </button>
              </div>
              
              {/* Image Preview */}
              {image.src && (
                <div className="mb-2">
                  <img 
                    src={image.src} 
                    alt={image.alt || `Slide ${index + 1}`}
                    className="w-full h-20 object-cover rounded border"
                  />
                </div>
              )}
              
              <div className="space-y-2">
                {/* File Upload */}
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Upload from device:</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) uploadImageForSlider(index, file);
                    }}
                    className="block w-full text-xs text-gray-500 file:mr-2 file:py-1 file:px-2 file:rounded file:border-0 file:text-xs file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  />
                </div>
                
                {/* URL Input */}
                <div>
                  <label className="block text-xs text-gray-600 mb-1">Or enter URL:</label>
                  <input
                    type="text"
                    placeholder="https://example.com/image.jpg"
                    value={image.src || ''}
                    onChange={(e) => updateImage(index, 'src', e.target.value)}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                  />
                </div>
                
                <input
                  type="text"
                  placeholder="Alt text"
                  value={image.alt || ''}
                  onChange={(e) => updateImage(index, 'alt', e.target.value)}
                  className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Slider Position
        </label>
        <select
          value={props.sliderPosition || 'left'}
          onChange={(e) => updateProp('sliderPosition', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        >
          <option value="left">Left</option>
          <option value="right">Right</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Slider Width
        </label>
        <select
          value={props.sliderWidth || '50%'}
          onChange={(e) => updateProp('sliderWidth', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
        >
          <option value="30%">30%</option>
          <option value="40%">40%</option>
          <option value="50%">50%</option>
          <option value="60%">60%</option>
        </select>
      </div>

      {/* Slider Settings */}
      <div className="border-t pt-4">
        <h4 className="font-medium mb-2">Slider Settings</h4>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={props.autoPlay !== false}
              onChange={(e) => updateProp('autoPlay', e.target.checked)}
              className="mr-2"
            />
            <span className="text-sm">Auto Play</span>
          </label>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Auto Play Interval (ms)
            </label>
            <input
              type="number"
              value={props.autoPlayInterval || 3000}
              onChange={(e) => updateProp('autoPlayInterval', parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded"
              min="1000"
              step="500"
            />
          </div>

          <label className="flex items-center">
            <input
              type="checkbox"
              checked={props.showDots !== false}
              onChange={(e) => updateProp('showDots', e.target.checked)}
              className="mr-2"
            />
            <span className="text-sm">Show Dots</span>
          </label>

          <label className="flex items-center">
            <input
              type="checkbox"
              checked={props.showArrows !== false}
              onChange={(e) => updateProp('showArrows', e.target.checked)}
              className="mr-2"
            />
            <span className="text-sm">Show Arrows</span>
          </label>
        </div>
      </div>

      <ColorPicker
        color={props.headingColor || '#1F2937'}
        onChange={(color) => updateProp('headingColor', color)}
        label="Heading Color"
      />

      <ColorPicker
        color={props.textColor || '#374151'}
        onChange={(color) => updateProp('textColor', color)}
        label="Text Color"
      />

      <ColorPicker
        color={props.backgroundColor || '#FFFFFF'}
        onChange={(color) => updateProp('backgroundColor', color)}
        label="Background Color"
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Padding
        </label>
        <input
          type="text"
          value={props.padding || '20px'}
          onChange={(e) => updateProp('padding', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
          placeholder="20px"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Gap Between Slider and Text
        </label>
        <input
          type="text"
          value={props.gap || '20px'}
          onChange={(e) => updateProp('gap', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded"
          placeholder="20px"
        />
      </div>

      {/* Button Settings */}
      <div className="border-t pt-4">
        <h4 className="font-medium mb-2">Button Settings</h4>
        <div className="space-y-2">
          <input
            type="text"
            placeholder="Button text"
            value={props.button?.text || ''}
            onChange={(e) => updateProp('button', { ...props.button, text: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded"
          />
          <input
            type="text"
            placeholder="Button URL"
            value={props.button?.url || ''}
            onChange={(e) => updateProp('button', { ...props.button, url: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded"
          />
          <select
            value={props.button?.style || 'primary'}
            onChange={(e) => updateProp('button', { ...props.button, style: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded"
          >
            <option value="primary">Primary</option>
            <option value="secondary">Secondary</option>
            <option value="outline">Outline</option>
          </select>
          <select
            value={props.button?.size || 'medium'}
            onChange={(e) => updateProp('button', { ...props.button, size: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded"
          >
            <option value="small">Small</option>
            <option value="medium">Medium</option>
            <option value="large">Large</option>
          </select>
        </div>
      </div>
    </div>
  );
};

// Main Sidebar Component
export const Sidebar: React.FC = () => {
  const { selectedWidget, selectedSection, schema, updateWidget, updateSection, setSectionColumns } = useBuilderStore();

  // Ensure schema has sections array
  const safeSchema = schema || { sections: [] };
  const sections = safeSchema.sections || [];

  // Find selected widget
  const selectedWidgetData = selectedWidget
    ? sections
        .flatMap(section => section.columns)
        .flatMap(column => column.widgets)
        .find(widget => widget.id === selectedWidget)
    : null;

  // Find selected section
  const selectedSectionData = selectedSection
    ? sections.find(section => section.id === selectedSection)
    : null;

  const handleWidgetPropsChange = (newProps: any) => {
    if (selectedWidget) {
      updateWidget(selectedWidget, newProps);
    }
  };

  const handleSectionPropsChange = (newProps: any) => {
    if (selectedSection) {
      updateSection(selectedSection, newProps);
    }
  };

  const renderPropertyEditor = () => {
    if (selectedWidgetData) {
      const { type, props } = selectedWidgetData;
      
      switch (type) {
        case 'hero':
          return <HeroPropertyEditor props={props} onChange={handleWidgetPropsChange} />;
        case 'text':
          return <TextPropertyEditor props={props} onChange={handleWidgetPropsChange} />;
        case 'image':
          return <ImagePropertyEditor props={props} onChange={handleWidgetPropsChange} />;
        case 'feature':
          return <FeaturePropertyEditor props={props} onChange={handleWidgetPropsChange} />;
        case 'button':
          return <ButtonPropertyEditor props={props} onChange={handleWidgetPropsChange} />;
        case 'textimage':
          return <TextImagePropertyEditor props={props} onChange={handleWidgetPropsChange} />;
        case 'textslider':
          return <TextSliderPropertyEditor props={props} onChange={handleWidgetPropsChange} />;
        case 'textvideo':
          return <TextVideoPropertyEditor props={props} onChange={handleWidgetPropsChange} />;
        default:
          return <div>Unknown widget type: {type}</div>;
      }
    }

    if (selectedSectionData) {
      const currentColumnCount = selectedSectionData.columns.length;
      const currentColumnSizes = selectedSectionData.columns.map(col => col.width);

      const handleColumnLayoutChange = (layout: string) => {
        let columnSizes: number[] = [];
        
        switch (layout) {
          case '1':
            columnSizes = [12];
            break;
          case '2-equal':
            columnSizes = [6, 6];
            break;
          case '2-left':
            columnSizes = [8, 4];
            break;
          case '2-right':
            columnSizes = [4, 8];
            break;
          case '3-equal':
            columnSizes = [4, 4, 4];
            break;
          case '3-left':
            columnSizes = [6, 3, 3];
            break;
          case '3-center':
            columnSizes = [3, 6, 3];
            break;
          case '3-right':
            columnSizes = [3, 3, 6];
            break;
          default:
            columnSizes = [12];
        }
        
        setSectionColumns(selectedSectionData.id, columnSizes);
      };

      const getCurrentLayout = () => {
        if (currentColumnCount === 1) return '1';
        if (currentColumnCount === 2) {
          if (currentColumnSizes[0] === 6 && currentColumnSizes[1] === 6) return '2-equal';
          if (currentColumnSizes[0] === 8 && currentColumnSizes[1] === 4) return '2-left';
          if (currentColumnSizes[0] === 4 && currentColumnSizes[1] === 8) return '2-right';
        }
        if (currentColumnCount === 3) {
          if (currentColumnSizes[0] === 4 && currentColumnSizes[1] === 4 && currentColumnSizes[2] === 4) return '3-equal';
          if (currentColumnSizes[0] === 6 && currentColumnSizes[1] === 3 && currentColumnSizes[2] === 3) return '3-left';
          if (currentColumnSizes[0] === 3 && currentColumnSizes[1] === 6 && currentColumnSizes[2] === 3) return '3-center';
          if (currentColumnSizes[0] === 3 && currentColumnSizes[1] === 3 && currentColumnSizes[2] === 6) return '3-right';
        }
        return 'custom';
      };

      return (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Section Settings</h3>
          
          {/* Column Layout Controls */}
          <div className="border-t pt-4">
            <h4 className="font-medium mb-2">Column Layout</h4>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Layout Preset
              </label>
              <select
                value={getCurrentLayout()}
                onChange={(e) => handleColumnLayoutChange(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded"
              >
                <option value="1">Single Column (100%)</option>
                <option value="2-equal">Two Equal (50% | 50%)</option>
                <option value="2-left">Two Left Heavy (67% | 33%)</option>
                <option value="2-right">Two Right Heavy (33% | 67%)</option>
                <option value="3-equal">Three Equal (33% | 33% | 33%)</option>
                <option value="3-left">Three Left Heavy (50% | 25% | 25%)</option>
                <option value="3-center">Three Center Heavy (25% | 50% | 25%)</option>
                <option value="3-right">Three Right Heavy (25% | 25% | 50%)</option>
              </select>
            </div>
            
            {/* Current Column Info */}
            <div className="mt-3 p-2 bg-gray-50 rounded text-sm">
              <div className="font-medium mb-1">Current Layout:</div>
              <div className="text-gray-600">
                {currentColumnCount} column{currentColumnCount > 1 ? 's' : ''}: {currentColumnSizes.map(size => `${Math.round(size/12*100)}%`).join(' | ')}
              </div>
            </div>
          </div>
          
          <ColorPicker
            color={selectedSectionData.props.backgroundColor || '#ffffff'}
            onChange={(color) => handleSectionPropsChange({ backgroundColor: color })}
            label="Background Color"
          />

          <ImageUpload
            currentSrc={selectedSectionData.props.backgroundImage}
            onChange={(src) => handleSectionPropsChange({ backgroundImage: src })}
            label="Background Image"
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Padding
            </label>
            <input
              type="text"
              value={selectedSectionData.props.padding || '40px 20px'}
              onChange={(e) => handleSectionPropsChange({ padding: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded"
              placeholder="40px 20px"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Margin
            </label>
            <input
              type="text"
              value={selectedSectionData.props.margin || '0'}
              onChange={(e) => handleSectionPropsChange({ margin: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded"
              placeholder="0"
            />
          </div>
        </div>
      );
    }

    return (
      <div className="text-center py-8 text-gray-500">
        <p>Select a widget or section to edit its properties</p>
      </div>
    );
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 p-4 overflow-y-auto">
      <div className="mb-4">
        <h2 className="text-lg font-semibold">Properties</h2>
        
        {selectedWidgetData && (
          <div className="mt-2">
            <span className="inline-block px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
              {widgetMetadata[selectedWidgetData.type as keyof typeof widgetMetadata]?.name || selectedWidgetData.type}
            </span>
          </div>
        )}
        
        {selectedSectionData && (
          <div className="mt-2">
            <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
              Section
            </span>
          </div>
        )}
      </div>

      {renderPropertyEditor()}
    </div>
  );
};

export default Sidebar;
