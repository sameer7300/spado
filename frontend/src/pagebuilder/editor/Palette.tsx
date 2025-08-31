import React from 'react';
import { widgetMetadata } from '../widgets';

export const Palette: React.FC = () => {
  const handleDragStart = (e: React.DragEvent, widgetType: string) => {
    e.dataTransfer.setData('application/widget-type', widgetType);
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <div className="w-64 bg-white border-r border-gray-200 p-4 flex flex-col h-full">
      <h3 className="text-lg font-semibold mb-4">Widgets</h3>
      
      <div className="space-y-2 overflow-y-auto flex-1 pr-2">
        {Object.entries(widgetMetadata).map(([type, metadata]) => (
          <div
            key={type}
            draggable
            onDragStart={(e) => handleDragStart(e, type)}
            className="p-3 border border-gray-200 rounded-lg cursor-grab hover:border-blue-300 hover:bg-blue-50 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <span className="text-2xl">{metadata.icon}</span>
              <div>
                <h4 className="font-medium text-sm">{metadata.name}</h4>
                <p className="text-xs text-gray-500">{metadata.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 p-3 bg-gray-50 rounded-lg">
        <p className="text-xs text-gray-600">
          💡 Drag widgets from here to the canvas to add them to your page.
        </p>
      </div>
    </div>
  );
};

export default Palette;
