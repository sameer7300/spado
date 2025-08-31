import React from 'react';
import { EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useEditor } from '@tiptap/react';

interface TextVideoWidgetProps {
  heading?: string;
  headingLevel?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  content?: string;
  videoSrc?: string;
  videoPosition?: 'left' | 'right';
  videoWidth?: string;
  videoHeight?: string;
  autoplay?: boolean;
  muted?: boolean;
  controls?: boolean;
  loop?: boolean;
  poster?: string;
  backgroundColor?: string;
  textColor?: string;
  padding?: string;
  gap?: string;
  button?: {
    text: string;
    url: string;
    style: 'primary' | 'secondary' | 'outline';
    size: 'small' | 'medium' | 'large';
  };
}

const TextVideoWidget: React.FC<{ props: TextVideoWidgetProps }> = ({ props }) => {
  const {
    heading = '',
    headingLevel = 'h2',
    content = '',
    videoSrc = '',
    videoPosition = 'right',
    videoWidth = '500px',
    videoHeight = '300px',
    autoplay = false,
    muted = true,
    controls = true,
    loop = false,
    poster = '',
    backgroundColor = '#ffffff',
    textColor = '#000000',
    padding = '40px 20px',
    gap = '2rem',
    button
  } = props;

  const editor = useEditor({
    extensions: [StarterKit],
    content: content,
    editable: false,
  });

  React.useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);

  const HeadingComponent = heading ? React.createElement(
    headingLevel,
    { 
      className: 'text-2xl font-bold mb-4',
      style: { color: textColor }
    },
    heading
  ) : null;

  const VideoComponent = videoSrc ? (
    <div style={{ width: videoWidth, flexShrink: 0 }}>
      <video
        src={videoSrc}
        poster={poster}
        autoPlay={autoplay}
        muted={muted}
        controls={controls}
        loop={loop}
        style={{
          width: '100%',
          height: videoHeight,
          objectFit: 'cover',
          borderRadius: '8px'
        }}
      >
        Your browser does not support the video tag.
      </video>
    </div>
  ) : (
    <div 
      style={{ 
        width: videoWidth, 
        height: videoHeight,
        flexShrink: 0,
        backgroundColor: '#f3f4f6',
        border: '2px dashed #d1d5db',
        borderRadius: '8px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#6b7280'
      }}
    >
      No video selected
    </div>
  );

  const TextContent = (
    <div style={{ flex: 1, minWidth: 0 }}>
      {HeadingComponent}
      <div style={{ color: textColor, lineHeight: '1.6' }}>
        <EditorContent editor={editor} />
      </div>
      {button && button.text && (
        <div style={{ marginTop: '1.5rem' }}>
          <a
            href={button.url || '#'}
            className={`inline-block px-6 py-3 rounded font-medium text-decoration-none transition-colors ${
              button.style === 'primary' 
                ? 'bg-blue-600 text-white hover:bg-blue-700' 
                : button.style === 'secondary'
                ? 'bg-gray-600 text-white hover:bg-gray-700'
                : 'border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white'
            } ${
              button.size === 'small' 
                ? 'px-4 py-2 text-sm' 
                : button.size === 'large'
                ? 'px-8 py-4 text-lg'
                : 'px-6 py-3'
            }`}
            target={button.url?.startsWith('http') ? '_blank' : '_self'}
            rel={button.url?.startsWith('http') ? 'noopener noreferrer' : undefined}
          >
            {button.text}
          </a>
        </div>
      )}
    </div>
  );

  return (
    <div
      style={{
        backgroundColor,
        padding,
        borderRadius: '8px'
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap,
          flexDirection: videoPosition === 'left' ? 'row' : 'row-reverse'
        }}
      >
        {TextContent}
        {VideoComponent}
      </div>
    </div>
  );
};

export default TextVideoWidget;
