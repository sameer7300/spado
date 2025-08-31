import React from 'react';
import type { ButtonWidgetProps } from '../types';

interface ButtonWidgetComponentProps {
  props: ButtonWidgetProps;
  isSelected?: boolean;
  onClick?: () => void;
}

export const ButtonWidget: React.FC<ButtonWidgetComponentProps> = ({ 
  props, 
  isSelected = false, 
  onClick 
}) => {
  const {
    text = 'Button Text',
    url = '#',
    style = 'primary',
    size = 'medium',
    alignment = 'left',
    backgroundColor,
    textColor
  } = props;

  const alignmentClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  };

  const sizeClasses = {
    small: 'px-4 py-2 text-sm',
    medium: 'px-6 py-3 text-base',
    large: 'px-8 py-4 text-lg'
  };

  const getButtonClasses = () => {
    const baseClasses = 'inline-block font-semibold rounded-lg transition-all duration-200 hover:transform hover:scale-105';
    const sizeClass = sizeClasses[size];
    
    if (backgroundColor && textColor) {
      return `${baseClasses} ${sizeClass}`;
    }
    
    switch (style) {
      case 'primary':
        return `${baseClasses} ${sizeClass} bg-blue-600 text-white hover:bg-blue-700`;
      case 'secondary':
        return `${baseClasses} ${sizeClass} bg-gray-600 text-white hover:bg-gray-700`;
      case 'outline':
        return `${baseClasses} ${sizeClass} border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white`;
      default:
        return `${baseClasses} ${sizeClass} bg-blue-600 text-white hover:bg-blue-700`;
    }
  };

  const buttonStyle: React.CSSProperties = {};
  if (backgroundColor) buttonStyle.backgroundColor = backgroundColor;
  if (textColor) buttonStyle.color = textColor;

  return (
    <div
      className={`p-4 ${alignmentClasses[alignment]} ${
        isSelected ? 'ring-2 ring-blue-500 ring-offset-2' : ''
      } cursor-pointer transition-all duration-200`}
      onClick={onClick}
    >
      <a
        href={url}
        className={getButtonClasses()}
        style={buttonStyle}
      >
        {text}
      </a>
    </div>
  );
};

export default ButtonWidget;
