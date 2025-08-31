"use client";

import React, { useState, useEffect } from 'react';
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable";
import ComponentToolbar from './toolbar/ComponentToolbar';
import EnhancedFunnelCanvas from './canvas/EnhancedFunnelCanvas';
import PropertiesPanel from './properties/PropertiesPanel';
import BuilderHeader from './header/BuilderHeader';
import StepManager from './steps/StepManager';
import useFunnelBuilder from '../hooks/useFunnelBuilder';
import ComponentRenderer from '@/components/forms/AllComponents';
import { useNavigate, useParams } from 'react-router-dom';
import { publishFunnelApi } from '../api/funnelApi';
import { componentCategories } from './componentCategories';

const FunnelBuilderMain: React.FC = () => {
  const navigate = useNavigate();
  const { id: funnelId } = useParams();
  
  const {
    currentStep,
    setCurrentStep,
    selectedComponent,
    setSelectedComponent,
    steps,
    addComponent,
    updateComponent,
    duplicateComponent,
    removeComponent,
    reorderComponents,
    addStep,
    getCurrentStepData,
    saveFunnel,
    isDirty,
    funnel
  } = useFunnelBuilder(funnelId);

  // Auto-save as draft when components change
  useEffect(() => {
    if (isDirty && steps.length > 0) {
      const autoSaveTimer = setTimeout(() => {
        saveFunnel(true); // Save as draft
      }, 2000); // Auto-save after 2 seconds of inactivity

      return () => clearTimeout(autoSaveTimer);
    }
  }, [isDirty, steps, saveFunnel]);

  const handleSave = async () => {
    await saveFunnel(false); // Save as final version
  };

  const handlePreview = async () => {
    await saveFunnel(true); // Save as draft first
    if (funnel?.id) {
      window.open(`/preview/${funnel.id}`, '_blank');
    } else {
      window.open('/funnel-preview', '_blank');
    }
  };

  const handlePublish = async () => {
    await saveFunnel(false); // Save final version
    if (funnel?.id) {
      const response = await publishFunnelApi({
        funnelId: funnel.id,
        domain: funnel.settings?.domain
      });
      
      if (response.success) {
        // Copy URL to clipboard and show success message
        navigator.clipboard.writeText(response.url);
      }
    }
  };

  const renderSidebar = () => {
    return (
      <div className="h-full flex flex-col">
        <div className="flex-shrink-0 p-4 border-b">
          <StepManager 
            steps={steps}
            currentStep={currentStep}
            onAddStep={() => addStep()}
            onSetCurrentStep={setCurrentStep}
          />
        </div>
        <div className="flex-1 overflow-hidden">
          <ComponentToolbar categories={componentCategories} />
        </div>
      </div>
    );
  };

  const currentStepData = getCurrentStepData();

  return (
    <div className="min-h-screen h-full flex flex-col bg-background">
      <BuilderHeader
        onSave={handleSave}
        onPreview={handlePreview}
        onPublish={handlePublish}
        isDirty={isDirty}
      />
      
      <div className="flex-1 min-h-[calc(100vh-64px)]">
        <ResizablePanelGroup direction="horizontal" className="h-full min-h-[calc(100vh-64px)]">
          {/* Left Sidebar */}
          <ResizablePanel defaultSize={20} minSize={15} maxSize={30}>
            <div className="h-full bg-muted/50 border-r overflow-hidden flex flex-col">
              {renderSidebar()}
            </div>
          </ResizablePanel>

          <ResizableHandle />

          {/* Main Canvas Area */}
          <ResizablePanel defaultSize={60} minSize={40}>
            <div className="h-full bg-background relative">
              {currentStepData && (
                <EnhancedFunnelCanvas
                  step={currentStepData}
                  selectedComponent={selectedComponent}
                  onSelectComponent={(component) => setSelectedComponent(component)}
                  onAddComponent={(type, name) => {
                    const componentId = addComponent(type as any);
                    return componentId;
                  }}
                  onDuplicateComponent={duplicateComponent}
                  onRemoveComponent={removeComponent}
                  onReorderComponents={reorderComponents}
                />
              )}
            </div>
          </ResizablePanel>

          <ResizableHandle />

          {/* Right Properties Panel */}
          <ResizablePanel defaultSize={20} minSize={15} maxSize={30}>
            <div className="h-full bg-muted/50 border-l">
              <PropertiesPanel
                selectedComponent={selectedComponent}
                onUpdateComponent={updateComponent}
              />
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
};

export default FunnelBuilderMain;