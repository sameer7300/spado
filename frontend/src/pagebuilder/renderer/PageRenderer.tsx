import React from 'react';
import type { PageSchema, Section, Widget } from '../types';
import { widgetRegistry } from '../widgets';

interface PageRendererProps {
  schema: PageSchema;
  isPreview?: boolean;
}

// Section Renderer Component
const SectionRenderer: React.FC<{ section: Section; isPreview?: boolean }> = ({ 
  section, 
  isPreview = false 
}) => {
  // Check if this section contains only hero widgets
  const hasOnlyHeroWidgets = section.columns.every(column => 
    column.widgets.every(widget => widget.type === 'hero')
  );

  return (
    <section
      className={`w-full ${section.props.className || ''}`}
      style={{
        backgroundColor: section.props.backgroundColor,
        backgroundImage: section.props.backgroundImage ? `url(${section.props.backgroundImage})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        padding: hasOnlyHeroWidgets ? '0' : (section.props.padding || '40px 20px'),
        margin: section.props.margin || '0',
      }}
    >
      {hasOnlyHeroWidgets ? (
        // Hero sections take full width without container or grid constraints
        <>
          {section.columns.map((column) => (
            <div key={column.id} className="w-full">
              {column.widgets.map((widget) => (
                <WidgetRenderer
                  key={widget.id}
                  widget={widget}
                  isPreview={isPreview}
                />
              ))}
            </div>
          ))}
        </>
      ) : (
        // Regular sections use container
        <div className="container mx-auto">
          <div className="grid grid-cols-12 gap-4">
            {section.columns.map((column) => (
              <div
                key={column.id}
                className={`col-span-${column.width}`}
              >
                {column.widgets.map((widget) => (
                  <WidgetRenderer
                    key={widget.id}
                    widget={widget}
                    isPreview={isPreview}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

// Widget Renderer Component
const WidgetRenderer: React.FC<{ widget: Widget; isPreview?: boolean }> = ({ 
  widget, 
  isPreview = false 
}) => {
  const WidgetComponent = widgetRegistry[widget.type as keyof typeof widgetRegistry];

  if (!WidgetComponent) {
    if (isPreview) {
      return (
        <div className="p-4 bg-red-100 border border-red-300 rounded">
          <p className="text-red-700">Unknown widget type: {widget.type}</p>
        </div>
      );
    }
    return null;
  }

  return (
    <WidgetComponent
      props={widget.props as any}
      isSelected={false}
      onClick={() => {}} // No interaction in renderer mode
    />
  );
};

// Main Page Renderer Component
export const PageRenderer: React.FC<PageRendererProps> = ({ 
  schema, 
  isPreview = false 
}) => {
  if (!schema || !schema.sections) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-700 mb-2">
            {isPreview ? 'Preview Mode' : 'No Content'}
          </h2>
          <p className="text-gray-500">
            {isPreview 
              ? 'Add sections and widgets to see your page preview'
              : 'This page has no content to display'
            }
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${isPreview ? 'bg-white' : ''}`}>
      {(schema.sections || []).map((section) => (
        <SectionRenderer
          key={section.id}
          section={section}
          isPreview={isPreview}
        />
      ))}
    </div>
  );
};

export default PageRenderer;
