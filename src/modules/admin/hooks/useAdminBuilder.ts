import { useState, useCallback, useEffect } from 'react';
import { supabase } from "@/integrations/supabase/client";
import { AdminBuilderState, AdminComponentInstance, ComponentTemplate, PropertyEditorConfig } from '../types';

export const useAdminBuilder = () => {
  const [state, setState] = useState<AdminBuilderState>({
    components: [],
    templates: [],
    selectedComponent: null,
    activeTemplate: null,
    isDirty: false,
    isLoading: true,
    error: null
  });

  // Load initial data
  useEffect(() => {
    loadComponents();
    loadTemplates();
  }, []);

  const loadComponents = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }));
      
      // Load component templates from Supabase
      const { data: templates, error } = await supabase
        .from('component_templates')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Convert templates to component instances
      const components: AdminComponentInstance[] = (templates || []).map(template => ({
        id: template.id,
        type: template.type as any,
        name: template.name,
        category: template.category as any,
        properties: (template.default_properties as Record<string, any>) || {},
        style: (template.style_properties as Record<string, any>) || {},
        validation: (template.validation_rules as any[]) || [],
        template: template.id,
        isActive: template.is_active,
        createdAt: new Date(template.created_at),
        updatedAt: new Date(template.updated_at)
      }));

      setState(prev => ({
        ...prev,
        components,
        isLoading: false
      }));
    } catch (error) {
      console.error('Error loading components:', error);
      setState(prev => ({
        ...prev,
        error: 'Erro ao carregar componentes',
        isLoading: false
      }));
    }
  }, []);

  const loadTemplates = useCallback(async () => {
    try {
      const { data: templates, error } = await supabase
        .from('component_templates')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const componentTemplates: ComponentTemplate[] = (templates || []).map(template => ({
        id: template.id,
        name: template.name,
        description: template.description || '',
        category: template.category as any,
        defaultProperties: (template.default_properties as Record<string, any>) || {},
        previewImage: template.preview_image,
        components: [] // Will be populated as needed
      }));

      setState(prev => ({
        ...prev,
        templates: componentTemplates
      }));
    } catch (error) {
      console.error('Error loading templates:', error);
    }
  }, []);

  const createComponent = useCallback(async (componentData: Partial<AdminComponentInstance>) => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }));

      const { data, error } = await supabase
        .from('component_templates')
        .insert({
          name: componentData.name || 'Novo Componente',
          description: 'Componente criado pelo admin',
          category: componentData.category || 'content',
          type: componentData.type || 'text',
          default_properties: (componentData.properties || {}) as any,
          style_properties: (componentData.style || {}) as any,
          validation_rules: (componentData.validation || []) as any,
          is_active: true
        })
        .select()
        .single();

      if (error) throw error;

      const newComponent: AdminComponentInstance = {
        id: data.id,
        type: data.type as any,
        name: data.name,
        category: data.category as any,
        properties: (data.default_properties as Record<string, any>) || {},
        style: (data.style_properties as Record<string, any>) || {},
        validation: (data.validation_rules as any[]) || [],
        template: data.id,
        isActive: data.is_active,
        createdAt: new Date(data.created_at),
        updatedAt: new Date(data.updated_at)
      };

      setState(prev => ({
        ...prev,
        components: [...prev.components, newComponent],
        selectedComponent: newComponent,
        isDirty: true,
        isLoading: false
      }));

      return newComponent;
    } catch (error) {
      console.error('Error creating component:', error);
      setState(prev => ({
        ...prev,
        error: 'Erro ao criar componente',
        isLoading: false
      }));
      return null;
    }
  }, []);

  const updateComponent = useCallback(async (componentId: string, updates: Partial<AdminComponentInstance>) => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }));

      const { data, error } = await supabase
        .from('component_templates')
        .update({
          name: updates.name,
          description: updates.name, // Using name as description for now
          category: updates.category,
          type: updates.type,
          default_properties: (updates.properties || {}) as any,
          style_properties: (updates.style || {}) as any,
          validation_rules: (updates.validation || []) as any,
          is_active: updates.isActive
        })
        .eq('id', componentId)
        .select()
        .single();

      if (error) throw error;

      setState(prev => ({
        ...prev,
        components: prev.components.map(comp =>
          comp.id === componentId
            ? { ...comp, ...updates, updatedAt: new Date() }
            : comp
        ),
        selectedComponent: prev.selectedComponent?.id === componentId
          ? { ...prev.selectedComponent, ...updates, updatedAt: new Date() }
          : prev.selectedComponent,
        isDirty: true,
        isLoading: false
      }));
    } catch (error) {
      console.error('Error updating component:', error);
      setState(prev => ({
        ...prev,
        error: 'Erro ao atualizar componente',
        isLoading: false
      }));
    }
  }, []);

  const deleteComponent = useCallback(async (componentId: string) => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }));

      const { error } = await supabase
        .from('component_templates')
        .delete()
        .eq('id', componentId);

      if (error) throw error;

      setState(prev => ({
        ...prev,
        components: prev.components.filter(comp => comp.id !== componentId),
        selectedComponent: prev.selectedComponent?.id === componentId ? null : prev.selectedComponent,
        isDirty: true,
        isLoading: false
      }));
    } catch (error) {
      console.error('Error deleting component:', error);
      setState(prev => ({
        ...prev,
        error: 'Erro ao deletar componente',
        isLoading: false
      }));
    }
  }, []);

  const selectComponent = useCallback((component: AdminComponentInstance | null) => {
    setState(prev => ({
      ...prev,
      selectedComponent: component
    }));
  }, []);

  const createTemplate = useCallback(async (templateData: Partial<ComponentTemplate>) => {
    try {
      // Implementation for creating templates
      const newTemplate: ComponentTemplate = {
        id: `template_${Date.now()}`,
        name: templateData.name || 'Novo Template',
        description: templateData.description || '',
        category: templateData.category || 'content',
        defaultProperties: templateData.defaultProperties || {},
        components: []
      };

      setState(prev => ({
        ...prev,
        templates: [...prev.templates, newTemplate],
        activeTemplate: newTemplate,
        isDirty: true
      }));

      return newTemplate;
    } catch (error) {
      console.error('Error creating template:', error);
      return null;
    }
  }, []);

  const saveChanges = useCallback(async () => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }));
      
      // Here you would save changes to the database
      // For now, just simulate a save
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setState(prev => ({
        ...prev,
        isDirty: false,
        isLoading: false
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        error: 'Erro ao salvar alterações',
        isLoading: false
      }));
    }
  }, []);

  return {
    ...state,
    createComponent,
    updateComponent,
    deleteComponent,
    selectComponent,
    createTemplate,
    loadComponents,
    loadTemplates,
    saveChanges
  };
};