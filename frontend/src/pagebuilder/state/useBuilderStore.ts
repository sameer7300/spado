import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import type { BuilderState, PageSchema, Section, Widget, HistoryState, PageData } from '../types';

const initialSchema: PageSchema = {
  sections: []
};

const createHistoryState = (schema: PageSchema): HistoryState => ({
  schema: JSON.parse(JSON.stringify(schema)),
  timestamp: Date.now()
});

export const useBuilderStore = create<BuilderState>()(
  subscribeWithSelector((set, get) => ({
    // Initial state
    pageData: null,
    schema: initialSchema,
    selectedWidget: null,
    selectedSection: null,
    history: [createHistoryState(initialSchema)],
    historyIndex: 0,
    isPreviewMode: false,
    isSaving: false,
    isDirty: false,

    // Basic setters
    setPageData: (data: PageData) => set({ pageData: data, schema: data.schema }),
    
    setSchema: (schema: PageSchema) => {
      set({ schema, isDirty: true });
      get().pushToHistory();
    },

    selectWidget: (widgetId: string | null) => set({ selectedWidget: widgetId, selectedSection: null }),
    
    selectSection: (sectionId: string | null) => set({ selectedSection: sectionId, selectedWidget: null }),

    // Section operations
    addSection: (section: Section) => {
      const { schema } = get();
      const safeSchema = schema || { sections: [] };
      const newSchema = {
        ...safeSchema,
        sections: [...(safeSchema.sections || []), section]
      };
      set({ schema: newSchema, isDirty: true });
      get().pushToHistory();
    },

    updateSection: (sectionId: string, props: Partial<Section['props']>) => {
      const { schema } = get();
      const safeSchema = schema || { sections: [] };
      const newSchema = {
        ...safeSchema,
        sections: (safeSchema.sections || []).map(section =>
          section.id === sectionId
            ? { ...section, props: { ...section.props, ...props } }
            : section
        )
      };
      set({ schema: newSchema, isDirty: true });
    },

    deleteSection: (sectionId: string) => {
      const { schema } = get();
      const safeSchema = schema || { sections: [] };
      const newSchema = {
        ...safeSchema,
        sections: (safeSchema.sections || []).filter(section => section.id !== sectionId)
      };
      set({ schema: newSchema, selectedSection: null, isDirty: true });
      get().pushToHistory();
    },

    moveSection: (fromIndex: number, toIndex: number) => {
      const { schema } = get();
      const safeSchema = schema || { sections: [] };
      const sections = [...(safeSchema.sections || [])];
      const [movedSection] = sections.splice(fromIndex, 1);
      sections.splice(toIndex, 0, movedSection);
      
      const newSchema = { ...safeSchema, sections };
      set({ schema: newSchema, isDirty: true });
      get().pushToHistory();
    },

    // Column operations
    setSectionColumns: (sectionId: string, columnSizes: number[]) => {
      const { schema } = get();
      const safeSchema = schema || { sections: [] };
      
      const newSchema = {
        ...safeSchema,
        sections: (safeSchema.sections || []).map(section => {
          if (section.id === sectionId) {
            // Create new columns with specified sizes
            const newColumns = columnSizes.map((width, index) => ({
              id: generateId('column'),
              width,
              widgets: section.columns[index]?.widgets || []
            }));
            
            return { ...section, columns: newColumns };
          }
          return section;
        })
      };
      
      set({ schema: newSchema, isDirty: true });
      get().pushToHistory();
    },

    // Widget operations
    addWidget: (sectionId: string, columnId: string, widget: Widget) => {
      const { schema } = get();
      const safeSchema = schema || { sections: [] };
      const newSchema = {
        ...safeSchema,
        sections: (safeSchema.sections || []).map(section =>
          section.id === sectionId
            ? {
                ...section,
                columns: section.columns.map(column =>
                  column.id === columnId
                    ? { ...column, widgets: [...column.widgets, widget] }
                    : column
                )
              }
            : section
        )
      };
      set({ schema: newSchema, isDirty: true });
      get().pushToHistory();
    },

    updateWidget: (widgetId: string, props: Partial<any>) => {
      const { schema } = get();
      const safeSchema = schema || { sections: [] };
      const newSchema = {
        ...safeSchema,
        sections: (safeSchema.sections || []).map(section => ({
          ...section,
          columns: section.columns.map(column => ({
            ...column,
            widgets: column.widgets.map(widget =>
              widget.id === widgetId
                ? { ...widget, props: { ...widget.props, ...props } }
                : widget
            )
          }))
        }))
      };
      set({ schema: newSchema, isDirty: true });
    },

    deleteWidget: (widgetId: string) => {
      const { schema } = get();
      const safeSchema = schema || { sections: [] };
      const newSchema = {
        ...safeSchema,
        sections: (safeSchema.sections || []).map(section => ({
          ...section,
          columns: section.columns.map(column => ({
            ...column,
            widgets: column.widgets.filter(widget => widget.id !== widgetId)
          }))
        }))
      };
      set({ schema: newSchema, selectedWidget: null, isDirty: true });
      get().pushToHistory();
    },

    moveWidget: (widgetId: string, toSectionId: string, toColumnId: string, toIndex: number) => {
      const { schema } = get();
      const safeSchema = schema || { sections: [] };
      
      // Find and remove the widget
      let movedWidget: Widget | null = null;
      let newSections = (safeSchema.sections || []).map(section => ({
        ...section,
        columns: section.columns.map(column => ({
          ...column,
          widgets: column.widgets.filter(widget => {
            if (widget.id === widgetId) {
              movedWidget = widget;
              return false;
            }
            return true;
          })
        }))
      }));

      // Add widget to new position
      if (movedWidget) {
        newSections = newSections.map(section =>
          section.id === toSectionId
            ? {
                ...section,
                columns: section.columns.map(column =>
                  column.id === toColumnId
                    ? {
                        ...column,
                        widgets: [
                          ...column.widgets.slice(0, toIndex),
                          movedWidget!,
                          ...column.widgets.slice(toIndex)
                        ]
                      }
                    : column
                )
              }
            : section
        );
      }

      const newSchema = { ...safeSchema, sections: newSections };
      set({ schema: newSchema, isDirty: true });
      get().pushToHistory();
    },

    // History operations
    pushToHistory: () => {
      const { schema, history, historyIndex } = get();
      const safeSchema = schema || { sections: [] };
      const newHistoryState = createHistoryState(safeSchema);
      
      // Remove any future history if we're not at the end
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(newHistoryState);
      
      // Limit history size to 50 states
      if (newHistory.length > 50) {
        newHistory.shift();
      } else {
        set({ historyIndex: historyIndex + 1 });
      }
      
      set({ history: newHistory });
    },

    undo: () => {
      const { history, historyIndex } = get();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        const previousState = history[newIndex];
        set({
          schema: previousState.schema,
          historyIndex: newIndex,
          selectedWidget: null,
          selectedSection: null,
          isDirty: true
        });
      }
    },

    redo: () => {
      const { history, historyIndex } = get();
      if (historyIndex < history.length - 1) {
        const newIndex = historyIndex + 1;
        const nextState = history[newIndex];
        set({
          schema: nextState.schema,
          historyIndex: newIndex,
          selectedWidget: null,
          selectedSection: null,
          isDirty: true
        });
      }
    },

    canUndo: () => {
      const { historyIndex } = get();
      return historyIndex > 0;
    },

    canRedo: () => {
      const { history, historyIndex } = get();
      return historyIndex < history.length - 1;
    },

    // UI actions
    togglePreview: () => set(state => ({ isPreviewMode: !state.isPreviewMode })),
    setSaving: (saving: boolean) => set({ isSaving: saving }),
    setDirty: (dirty: boolean) => set({ isDirty: dirty })
  }))
);

// Helper function to generate unique IDs
export const generateId = (prefix: string = 'id'): string => {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};
