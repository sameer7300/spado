import React from 'react';
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCenter,
} from '@dnd-kit/core';
import type { DragEndEvent, DragStartEvent } from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useBuilderStore, generateId } from '../state/useBuilderStore';
import { widgetRegistry } from '../widgets';
import type { Section, Widget } from '../types';

// Sortable Section Component
const SortableSection: React.FC<{ section: Section; index: number }> = ({ section }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: section.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes}>
      <SectionComponent section={section} dragHandleProps={listeners} />
    </div>
  );
};

// Section Component
const SectionComponent: React.FC<{ 
  section: Section; 
  dragHandleProps?: any;
}> = ({ section, dragHandleProps }) => {
  const { selectedSection, selectSection, deleteSection } = useBuilderStore();
  const isSelected = selectedSection === section.id;

  const handleSectionClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    selectSection(section.id);
  };

  const handleDeleteSection = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteSection(section.id);
  };

  return (
    <div
      className={`relative border-2 border-dashed border-gray-300 rounded-lg mb-4 ${
        isSelected ? 'border-blue-500 bg-blue-50' : 'hover:border-gray-400'
      }`}
      style={{
        backgroundColor: section.props.backgroundColor,
        backgroundImage: section.props.backgroundImage ? `url(${section.props.backgroundImage})` : undefined,
        padding: section.props.padding || '20px',
        margin: section.props.margin || '0',
      }}
      onClick={handleSectionClick}
    >
      {/* Section Controls */}
      <div className="absolute top-2 right-2 flex space-x-2 opacity-0 hover:opacity-100 transition-opacity">
        <button
          {...dragHandleProps}
          className="p-1 bg-gray-600 text-white rounded hover:bg-gray-700"
          title="Drag to reorder"
        >
          ⋮⋮
        </button>
        <button
          onClick={handleDeleteSection}
          className="p-1 bg-red-600 text-white rounded hover:bg-red-700"
          title="Delete section"
        >
          ×
        </button>
      </div>

      {/* Section Label */}
      {isSelected && (
        <div className="absolute top-2 left-2 bg-blue-600 text-white px-2 py-1 rounded text-xs">
          Section
        </div>
      )}

      {/* Columns */}
      <div className="grid grid-cols-12 gap-4">
        {section.columns.map((column) => (
          <ColumnComponent
            key={column.id}
            column={column}
            sectionId={section.id}
          />
        ))}
      </div>

      {/* Empty section placeholder */}
      {section.columns.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <p>Empty section - add columns and widgets</p>
        </div>
      )}
    </div>
  );
};

// Column Component
const ColumnComponent: React.FC<{ 
  column: { id: string; width: number; widgets: Widget[] }; 
  sectionId: string;
}> = ({ column, sectionId }) => {
  const { addWidget } = useBuilderStore();

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const widgetType = e.dataTransfer.getData('application/widget-type');
    
    if (widgetType) {
      const newWidget: Widget = {
        id: generateId('widget'),
        type: widgetType,
        props: {}
      };
      addWidget(sectionId, column.id, newWidget);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div
      className={`col-span-${column.width} min-h-[100px] border border-gray-200 rounded p-2`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      {column.widgets.map((widget) => (
        <WidgetComponent
          key={widget.id}
          widget={widget}
          sectionId={sectionId}
          columnId={column.id}
        />
      ))}
      
      {column.widgets.length === 0 && (
        <div className="text-center py-8 text-gray-400 border-2 border-dashed border-gray-200 rounded">
          Drop widgets here
        </div>
      )}
    </div>
  );
};

// Widget Component
const WidgetComponent: React.FC<{ 
  widget: Widget; 
  sectionId: string;
  columnId: string;
}> = ({ widget }) => {
  const { selectedWidget, selectWidget, deleteWidget } = useBuilderStore();
  const isSelected = selectedWidget === widget.id;

  const WidgetRenderer = widgetRegistry[widget.type as keyof typeof widgetRegistry];

  const handleWidgetClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    selectWidget(widget.id);
  };

  const handleDeleteWidget = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteWidget(widget.id);
  };

  if (!WidgetRenderer) {
    return (
      <div className="p-4 bg-red-100 border border-red-300 rounded">
        Unknown widget type: {widget.type}
      </div>
    );
  }

  return (
    <div className="relative group mb-4">
      {/* Widget Controls */}
      <div className="absolute top-2 right-2 z-10 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={handleDeleteWidget}
          className="p-1 bg-red-600 text-white rounded hover:bg-red-700 text-xs"
          title="Delete widget"
        >
          ×
        </button>
      </div>

      {/* Widget Label */}
      {isSelected && (
        <div className="absolute top-2 left-2 z-10 bg-green-600 text-white px-2 py-1 rounded text-xs">
          {widget.type}
        </div>
      )}

      <div onClick={handleWidgetClick}>
        <WidgetRenderer
          props={widget.props as any}
          isSelected={isSelected}
          onClick={() => selectWidget(widget.id)}
        />
      </div>
    </div>
  );
};

// Main Canvas Component
export const Canvas: React.FC = () => {
  const { schema, moveSection } = useBuilderStore();
  const [activeId, setActiveId] = React.useState<string | null>(null);

  // Ensure schema has sections array
  const safeSchema = schema || { sections: [] };
  const sections = safeSchema.sections || [];
  
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    
    if (active.id !== over?.id) {
      const oldIndex = schema.sections.findIndex(section => section.id === active.id);
      const newIndex = schema.sections.findIndex(section => section.id === over?.id);
      
      if (oldIndex !== -1 && newIndex !== -1) {
        moveSection(oldIndex, newIndex);
      }
    }
    
    setActiveId(null);
  };

  const handleCanvasClick = () => {
    useBuilderStore.getState().selectWidget(null);
    useBuilderStore.getState().selectSection(null);
  };

  const addNewSection = () => {
    const newSection: Section = {
      id: generateId('section'),
      type: 'section',
      props: {
        backgroundColor: '#ffffff',
        padding: '40px 20px',
      },
      columns: [
        {
          id: generateId('column'),
          width: 12,
          widgets: []
        }
      ]
    };
    
    useBuilderStore.getState().addSection(newSection);
  };

  return (
    <div className="flex-1 bg-gray-50 p-6 overflow-auto" onClick={handleCanvasClick}>
      <div className="max-w-6xl mx-auto">
        <div className="mb-4 flex justify-between items-center">
          <h2 className="text-xl font-semibold">Canvas</h2>
          <button
            onClick={addNewSection}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            + Add Section
          </button>
        </div>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={sections.map(section => section.id)}
            strategy={verticalListSortingStrategy}
          >
            {sections.map((section, index) => (
              <SortableSection
                key={section.id}
                section={section}
                index={index}
              />
            ))}
          </SortableContext>

          <DragOverlay>
            {activeId ? (
              <div className="bg-white border-2 border-blue-500 rounded-lg p-4 shadow-lg">
                Dragging section...
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>

        {sections.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            <p className="text-xl mb-4">Start building your page</p>
            <p>Drag widgets from the palette to add content</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Canvas;
