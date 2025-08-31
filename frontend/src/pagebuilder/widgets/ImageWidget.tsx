import React from 'react';
import type { ImageWidgetProps } from '../types';

interface ImageWidgetComponentProps {
  props: ImageWidgetProps;
  isSelected?: boolean;
  onClick?: () => void;
}

export const ImageWidget: React.FC<ImageWidgetComponentProps> = ({ 
  props, 
  isSelected = false, 
  onClick 
}) => {
  const {
    src = 'https://via.placeholder.com/600x400?text=Image+Placeholder',
    alt = 'Image',
    width = 'auto',
    height = 'auto',
    alignment = 'center',
    caption,
    link
  } = props;

  const alignmentClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  };

  const ImageElement = (
    <img
      src={src}
      alt={alt}
      className="max-w-full h-auto rounded-lg shadow-md transition-transform duration-200 hover:scale-105"
      style={{ width, height }}
    />
  );

  const content = (
    <div
      className={`p-4 ${alignmentClasses[alignment]} ${
        isSelected ? 'ring-2 ring-blue-500 ring-offset-2' : ''
      } cursor-pointer transition-all duration-200`}
      onClick={onClick}
    >
      {link ? (
        <a href={link} className="inline-block">
          {ImageElement}
        </a>
      ) : (
        ImageElement
      )}
      
      {caption && (
        <p className="mt-2 text-sm text-gray-600 italic">
          {caption}
        </p>
      )}
    </div>
  );

  return content;
};

export default ImageWidget;
