import React from 'react';
import type { FeatureWidgetProps } from '../types';

interface FeatureWidgetComponentProps {
  props: FeatureWidgetProps;
  isSelected?: boolean;
  onClick?: () => void;
}

export const FeatureWidget: React.FC<FeatureWidgetComponentProps> = ({ 
  props, 
  isSelected = false, 
  onClick 
}) => {
  const {
    title = 'Feature Title',
    description = 'Feature description goes here...',
    icon = '⭐',
    iconColor = '#3B82F6',
    backgroundColor = '#F8FAFC',
    textColor = '#1F2937',
    link
  } = props;

  const content = (
    <div
      className={`p-6 rounded-lg shadow-sm border ${
        isSelected ? 'ring-2 ring-blue-500 ring-offset-2' : ''
      } cursor-pointer transition-all duration-200 hover:shadow-md`}
      style={{ 
        backgroundColor,
        color: textColor 
      }}
      onClick={onClick}
    >
      <div className="flex items-start space-x-4">
        <div 
          className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center text-2xl"
          style={{ color: iconColor }}
        >
          {icon}
        </div>
        
        <div className="flex-1">
          <h3 className="text-xl font-semibold mb-2" style={{ color: textColor }}>
            {title}
          </h3>
          <p className="text-gray-600 leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );

  if (link) {
    return (
      <a href={link} className="block">
        {content}
      </a>
    );
  }

  return content;
};

export default FeatureWidget;
