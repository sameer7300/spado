import React from 'react';
import type { TextWidgetProps } from '../types';

interface TextWidgetComponentProps {
  props: TextWidgetProps;
  isSelected?: boolean;
  onClick?: () => void;
}

export const TextWidget: React.FC<TextWidgetComponentProps> = ({ 
  props, 
  isSelected = false, 
  onClick 
}) => {
  const {
    content = '<p>Your text content goes here...</p>',
    fontSize = '16px',
    textColor = '#000000',
    textAlign = 'left',
    fontWeight = 'normal'
  } = props;

  const alignmentClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
    justify: 'text-justify'
  };

  const fontWeightClasses = {
    normal: 'font-normal',
    bold: 'font-bold',
    light: 'font-light'
  };

  return (
    <div
      className={`p-4 ${alignmentClasses[textAlign]} ${fontWeightClasses[fontWeight]} ${
        isSelected ? 'ring-2 ring-blue-500 ring-offset-2' : ''
      } cursor-pointer transition-all duration-200`}
      style={{ 
        color: textColor,
        fontSize 
      }}
      onClick={onClick}
    >
      <div 
        className="prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  );
};

export default TextWidget;
