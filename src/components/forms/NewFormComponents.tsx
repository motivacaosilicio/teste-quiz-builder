import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { CtaButton } from "@/components/ui/cta-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Settings, Palette, Eye, Move, Edit, Copy, Trash2, Plus } from "lucide-react";

interface ComponentProps {
  id: string;
  properties: any;
  onUpdate: (properties: any) => void;
  isSelected?: boolean;
  onSelect?: () => void;
  onDuplicate?: () => void;
  onDelete?: () => void;
}

// Campo/Text Input Component
export const TextFieldComponent: React.FC<ComponentProps> = ({ id, properties, onUpdate, isSelected, onSelect, onDuplicate, onDelete }) => {
  return (
    <div className="w-full relative mx-auto max-w-[44rem]">
      <div className="receive-clone-components flex flex-row flex-wrap pb-10" style={{ marginLeft: "-0.2rem", marginRight: "-0.2rem" }}>
        <div 
          className={`group/layer min-h-[1.25rem] min-w-0 relative self-auto cursor-pointer ${isSelected ? 'ring-2 ring-primary' : ''}`}
          style={{ padding: "0.2rem", flexBasis: "100%" }}
          onClick={onSelect}
        >
          <div className="group-field relative mb-[1px]">
            <Label className="text-sm rounded-md z-[5]" htmlFor={id} style={{ backgroundColor: "transparent", color: "inherit" }}>
              {properties.title || "Campo"}
            </Label>
            <Input
              id={id}
              type={properties.type || "text"}
              placeholder={properties.placeholder || "Digite..."}
              name={id}
              className="form-control-theme text-gray-600 appearance-none rounded-md border placeholder:italic text-left placeholder:text-left"
              required={properties.required}
            />
          </div>
          
          {/* Hover Controls */}
          <div className="absolute w-full h-full group-hover/layer:z-10 top-1/2 left-0 -translate-y-1/2">
            <div className="absolute border-primary inset-0 border-2 rounded opacity-0 group-hover/layer:opacity-100">
              <div className="absolute cursor-pointer inset-0"></div>
              <div className="hidden bg-primary text-primary-foreground group-hover/layer:flex items-end absolute rounded overflow-hidden top-0 m-1">
                <div className="hover:bg-primary/80 ease p-2 item-sort cursor-move relative">
                  <Move className="w-3 h-3" />
                </div>
                <Button variant="ghost" size="sm" className="p-2 hover:bg-primary/80" onClick={onSelect}>
                  <Edit className="w-3 h-3" />
                </Button>
                <Button variant="ghost" size="sm" className="p-2 hover:bg-primary/80" onClick={onDuplicate}>
                  <Copy className="w-3 h-3" />
                </Button>
                <Button variant="ghost" size="sm" className="p-2 hover:bg-primary/80" onClick={onDelete}>
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Email Component (extends TextFieldComponent)
export const EmailFieldComponent: React.FC<ComponentProps> = ({ id, properties, onUpdate, isSelected, onSelect, onDuplicate, onDelete }) => {
  const emailProps = { ...properties, type: "email", title: properties.title || "E-mail", placeholder: properties.placeholder || "Digite seu e-mail..." };
  
  return (
    <TextFieldComponent 
      id={id} 
      properties={emailProps} 
      onUpdate={onUpdate}
      isSelected={isSelected}
      onSelect={onSelect}
      onDuplicate={onDuplicate}
      onDelete={onDelete}
    />
  );
};

// Button Component
export const ButtonComponent: React.FC<ComponentProps> = ({ id, properties, onUpdate, isSelected, onSelect, onDuplicate, onDelete }) => {
  return (
    <div className="receive-clone-components flex flex-row flex-wrap pb-10" style={{ marginLeft: "-0.2rem", marginRight: "-0.2rem" }}>
      <div 
        className={`group/layer min-h-[1.25rem] min-w-0 relative self-auto cursor-pointer ${isSelected ? 'ring-2 ring-primary' : ''}`}
        style={{ padding: "0.2rem", flexBasis: "100%" }}
        onClick={onSelect}
      >
        <div className="mx-auto relative max-w-[44rem]">
          <div className="ease group/button grid relative">
            <CtaButton 
              id={id}
              className="btn relative active:scale-[.99] rounded-md btn-theme"
              variant={properties.color || "default"}
              pulse={properties.pulse || false}
              size="lg"
            >
              {properties.text || "Continuar"}
            </CtaButton>
          </div>
        </div>
        
        {/* Hover Controls */}
        <div className="absolute w-full h-full group-hover/layer:z-10 top-1/2 left-0 -translate-y-1/2">
          <div className="absolute border-primary inset-0 border-2 rounded opacity-0 group-hover/layer:opacity-100">
            <div className="absolute cursor-pointer inset-0"></div>
            <div className="hidden bg-primary text-primary-foreground group-hover/layer:flex items-end absolute rounded overflow-hidden top-0 m-1">
              <div className="hover:bg-primary/80 ease p-2 item-sort cursor-move relative">
                <Move className="w-3 h-3" />
              </div>
              <Button variant="ghost" size="sm" className="p-2 hover:bg-primary/80" onClick={onSelect}>
                <Edit className="w-3 h-3" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2 hover:bg-primary/80" onClick={onDuplicate}>
                <Copy className="w-3 h-3" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2 hover:bg-primary/80" onClick={onDelete}>
                <Trash2 className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Height/Weight Ruler Component
export const RulerComponent: React.FC<ComponentProps> = ({ id, properties, onUpdate, isSelected, onSelect, onDuplicate, onDelete }) => {
  const isHeight = properties.type === "height";
  
  // Use properties or fallback to defaults
  const selectedValue = properties.defaultValue || (isHeight ? 180 : 125);
  const unit = properties.unit || (isHeight ? "cm" : "kg");
  const minValue = properties.minValue || (isHeight ? 140 : 0);
  const maxValue = properties.maxValue || (isHeight ? 220 : 220);
  
  const [isDragging, setIsDragging] = useState(false);
  
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    onUpdate({ ...properties, defaultValue: value });
  };

  const handleUnitChange = (newUnit: string) => {
    onUpdate({ ...properties, unit: newUnit });
  };

  const handleRulerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percentage = (e.clientX - rect.left) / rect.width;
    const value = Math.round(minValue + (percentage * (maxValue - minValue)));
    const clampedValue = Math.max(minValue, Math.min(maxValue, value));
    onUpdate({ ...properties, defaultValue: clampedValue });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsDragging(true);
    handleRulerClick(e);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging) {
      handleRulerClick(e);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };
  
  // Calculate percentage for positioning
  const percentage = ((selectedValue - minValue) / (maxValue - minValue)) * 100;
  
  return (
    <div className="receive-clone-components flex flex-row flex-wrap pb-10" style={{ marginLeft: "-0.2rem", marginRight: "-0.2rem" }}>
      <div 
        className={`group/layer min-h-[1.25rem] min-w-0 relative self-auto cursor-pointer ${isSelected ? 'ring-2 ring-primary' : ''}`}
        style={{ padding: "0.2rem", flexBasis: "100%" }}
        onClick={onSelect}
      >
        <div className="text-center max-w-[360px] mx-auto relative">
          {/* Unit Selector */}
          <div className="flex justify-center mb-4 gap-2">
            {isHeight ? (
              <>
                <button 
                  className={`py-2 px-6 font-bold rounded-full text-base border-2 transition-colors ${
                    unit === 'cm' 
                      ? 'bg-primary text-primary-foreground border-primary' 
                      : 'bg-background text-foreground border-muted hover:border-primary'
                  }`}
                  onClick={() => handleUnitChange('cm')}
                >
                  cm
                </button>
                <button 
                  className={`py-2 px-6 font-bold rounded-full text-base border-2 transition-colors ${
                    unit === 'pol' 
                      ? 'bg-primary text-primary-foreground border-primary' 
                      : 'bg-background text-foreground border-muted hover:border-primary'
                  }`}
                  onClick={() => handleUnitChange('pol')}
                >
                  pol
                </button>
              </>
            ) : (
              <>
                <button 
                  className={`py-2 px-6 font-bold rounded-full text-base border-2 transition-colors ${
                    unit === 'kg' 
                      ? 'bg-primary text-primary-foreground border-primary' 
                      : 'bg-background text-foreground border-muted hover:border-primary'
                  }`}
                  onClick={() => handleUnitChange('kg')}
                >
                  kg
                </button>
                <button 
                  className={`py-2 px-6 font-bold rounded-full text-base border-2 transition-colors ${
                    unit === 'lb' 
                      ? 'bg-primary text-primary-foreground border-primary' 
                      : 'bg-background text-foreground border-muted hover:border-primary'
                  }`}
                  onClick={() => handleUnitChange('lb')}
                >
                  lb
                </button>
              </>
            )}
          </div>

          {/* Value Display */}
          <div className="text-4xl font-bold mb-2">
            <span className="text-primary">{selectedValue}</span>
            <span className="text-xl text-primary">{unit}</span>
          </div>

          {/* Visual Ruler */}
          <div 
            className="relative h-[60px] mx-auto mb-4 w-full cursor-grab active:cursor-grabbing select-none"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={(e) => {
              setIsDragging(true);
              const touch = e.touches[0];
              const rect = e.currentTarget.getBoundingClientRect();
              const percentage = (touch.clientX - rect.left) / rect.width;
              const value = Math.round(minValue + (percentage * (maxValue - minValue)));
              const clampedValue = Math.max(minValue, Math.min(maxValue, value));
              onUpdate({ ...properties, defaultValue: clampedValue });
            }}
            onTouchMove={(e) => {
              if (isDragging) {
                const touch = e.touches[0];
                const rect = e.currentTarget.getBoundingClientRect();
                const percentage = (touch.clientX - rect.left) / rect.width;
                const value = Math.round(minValue + (percentage * (maxValue - minValue)));
                const clampedValue = Math.max(minValue, Math.min(maxValue, value));
                onUpdate({ ...properties, defaultValue: clampedValue });
              }
            }}
            onTouchEnd={() => setIsDragging(false)}
          >
            {/* Background Bar */}
            <div className="absolute top-[12px] w-full h-2 bg-muted rounded-full" />
            
            {/* Ruler Marks */}
            <div className="absolute top-0 w-full h-[30px] pointer-events-none">
              {(() => {
                const range = maxValue - minValue;
                const step = range <= 100 ? 20 : range <= 200 ? 50 : 100;
                const marks = [];
                for (let i = minValue; i <= maxValue; i += step) {
                  marks.push(i);
                }
                if (marks[marks.length - 1] !== maxValue) {
                  marks.push(maxValue);
                }
                return marks.map((mark) => (
                  <div 
                    key={mark}
                    className="absolute h-6 w-0.5 bg-muted-foreground"
                    style={{ 
                      left: `calc(${((mark - minValue) / (maxValue - minValue)) * 100}% - 1px)`,
                    }}
                  />
                ));
              })()}
            </div>
            
            {/* Ruler Numbers */}
            <div className="absolute bottom-0 w-full h-5 text-xs text-muted-foreground pointer-events-none">
              {(() => {
                const range = maxValue - minValue;
                const step = range <= 100 ? 20 : range <= 200 ? 50 : 100;
                const marks = [];
                for (let i = minValue; i <= maxValue; i += step) {
                  marks.push(i);
                }
                if (marks[marks.length - 1] !== maxValue) {
                  marks.push(maxValue);
                }
                return marks.map((mark, index) => {
                  const percentage = ((mark - minValue) / (maxValue - minValue)) * 100;
                  let transform = "translateX(-50%)";
                  if (index === 0) transform = "translateX(0%)";
                  if (index === marks.length - 1) transform = "translateX(-100%)";
                  
                  return (
                    <span 
                      key={mark}
                      className="absolute" 
                      style={{ left: `${percentage}%`, transform }}
                    >
                      {mark}
                    </span>
                  );
                });
              })()}
            </div>

            {/* Slider Thumb */}
            <div 
              className="absolute top-[6px] w-5 h-5 bg-primary rounded-full border-2 border-white shadow-lg cursor-grab active:cursor-grabbing z-10"
              style={{ left: `${percentage}%`, transform: "translateX(-50%)" }}
            >
              <div className="w-0.5 h-[30px] bg-primary absolute left-1/2 top-full transform -translate-x-1/2" />
            </div>
          </div>

          {/* Functional Slider */}
          <input
            type="range"
            min={minValue}
            max={maxValue}
            step="1"
            value={selectedValue}
            onChange={handleSliderChange}
            className="w-full -mt-2 accent-primary opacity-0 absolute pointer-events-none"
          />

          <div className="text-xs text-muted-foreground mt-2">Arraste para ajustar</div>
        </div>

        {/* Hover Controls */}
        <div className="absolute w-full h-full group-hover/layer:z-10 top-1/2 left-0 -translate-y-1/2">
          <div className="absolute border-primary inset-0 border-2 rounded opacity-0 group-hover/layer:opacity-100">
            <div className="absolute cursor-pointer inset-0"></div>
            <div className="hidden bg-blue-600 text-white group-hover/layer:flex items-end absolute rounded overflow-hidden top-0 m-1">
              <div className="hover:bg-blue-700 ease p-4 item-sort cursor-move relative">
                <span>
                  <svg aria-hidden="true" width="1em" height="1em" data-prefix="fal" data-icon="equals" role="img" viewBox="0 0 448 512" className="text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <path fill="currentColor" d="M376 304H8c-4.42 0-8 3.58-8 8v32c0 4.42 3.58 8 8 8h368c4.42 0 8-3.58 8-8v-32c0-4.42-3.58-8-8-8zm0-144H8c-4.42 0-8 3.58-8 8v32c0 4.42 3.58 8 8 8h368c4.42 0 8-3.58 8-8v-32c0-4.42-3.58-8-8-8z"></path>
                  </svg>
                </span>
              </div>
              <button type="button" className="hover:bg-blue-700 ease p-4 cursor-pointer relative" onClick={onSelect}>
                <span>
                  <svg aria-hidden="true" width="1em" height="1em" data-prefix="fal" data-icon="pen" role="img" viewBox="0 0 512 512" className="text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <path fill="currentColor" d="M493.25 56.26l-37.51-37.51C443.25 6.25 426.87 0 410.49 0s-32.76 6.25-45.26 18.74L12.85 371.12.15 485.34C-1.45 499.72 9.88 512 23.95 512c.89 0 1.78-.05 2.69-.15l114.14-12.61 352.48-352.48c24.99-24.99 24.99-65.51-.01-90.5zM126.09 468.68l-93.03 10.31 10.36-93.17 263.89-263.89 82.77 82.77-263.99 263.98zm344.54-344.54l-57.93 57.93-82.77-82.77 57.93-57.93c6.04-6.04 14.08-9.37 22.63-9.37 8.55 0 16.58 3.33 22.63 9.37l37.51 37.51c12.47 12.48 12.47 32.78 0 45.26z"></path>
                  </svg>
                </span>
              </button>
              <button type="button" className="hover:bg-blue-700 ease p-4 cursor-pointer relative" onClick={onDuplicate}>
                <span>
                  <svg aria-hidden="true" width="1em" height="1em" data-prefix="fal" data-icon="clone" role="img" viewBox="0 0 512 512" className="text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <path fill="currentColor" d="M464 0H144c-26.51 0-48 21.49-48 48v48H48c-26.51 0-48 21.49-48 48v320c0 26.51 21.49 48 48 48h320c26.51 0 48-21.49 48-48v-48h48c26.51 0 48-21.49 48-48V48c0-26.51-21.49-48-48-48zm-80 464c0 8.82-7.18 16-16 16H48c-8.82 0-16-7.18-16-16V144c0-8.82 7.18-16 16-16h48v240c0 26.51 21.49 48 48 48h240v48zm96-96c0 8.82-7.18 16-16 16H144c-8.82 0-16-7.18-16-16V48c0-8.82 7.18-16 16-16h320c8.82 0 16 7.18 16 16v320z"></path>
                  </svg>
                </span>
              </button>
              <button type="button" className="hover:bg-blue-700 ease p-4 cursor-pointer relative" onClick={onDelete}>
                <span>
                  <svg aria-hidden="true" width="1em" height="1em" data-prefix="fal" data-icon="trash" role="img" viewBox="0 0 512 512" className="text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <path fill="currentColor" d="M368 64l-33.6-44.8C325.3 7.1 311.1 0 296 0h-80c-15.1 0-29.3 7.1-38.4 19.2L144 64H40c-13.3 0-24 10.7-24 24v2c0 3.3 2.7 6 6 6h20.9l33.2 372.3C78.3 493 99 512 123.9 512h264.2c24.9 0 45.6-19 47.8-43.7L469.1 96H490c3.3 0 6-2.7 6-6v-2c0-13.3-10.7-24-24-24H368zM216 32h80c5 0 9.8 2.4 12.8 6.4L328 64H184l19.2-25.6c3-4 7.8-6.4 12.8-6.4zm188 433.4c-.7 8.3-7.6 14.6-15.9 14.6H123.9c-8.3 0-15.2-6.3-15.9-14.6L75 96h362l-33 369.4z"></path>
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Sim/Não Component
export const YesNoComponent: React.FC<ComponentProps> = ({ id, properties, onUpdate, isSelected, onSelect, onDuplicate, onDelete }) => {
  return (
    <div className="receive-clone-components flex flex-row flex-wrap pb-10" style={{ marginLeft: "-0.2rem", marginRight: "-0.2rem" }}>
      <div 
        className={`group/layer min-h-[1.25rem] min-w-0 relative self-auto cursor-pointer ${isSelected ? 'ring-2 ring-primary' : ''}`}
        style={{ padding: "0.2rem", flexBasis: "100%" }}
        onClick={onSelect}
      >
        <div className="max-w-[44rem] mx-auto">
          {/* Introduction Text */}
          <div className="mb-6 text-center">
            <h3 className="text-xl font-semibold mb-2">{properties.title || "Pergunta"}</h3>
            <p className="text-muted-foreground">{properties.description || "Selecione uma opção:"}</p>
          </div>

          {/* Yes/No Options */}
          <div className="grid grid-cols-2 gap-4">
            <button className="p-4 border-2 border-muted rounded-lg hover:border-primary transition-colors text-center">
              <div className="text-2xl mb-2">✅</div>
              <span className="font-medium">{properties.yesText || "Sim"}</span>
            </button>
            <button className="p-4 border-2 border-muted rounded-lg hover:border-primary transition-colors text-center">
              <div className="text-2xl mb-2">🚫</div>
              <span className="font-medium">{properties.noText || "Não"}</span>
            </button>
          </div>
        </div>

        {/* Hover Controls */}
        <div className="absolute w-full h-full group-hover/layer:z-10 top-1/2 left-0 -translate-y-1/2">
          <div className="absolute border-primary inset-0 border-2 rounded opacity-0 group-hover/layer:opacity-100">
            <div className="absolute cursor-pointer inset-0"></div>
            <div className="hidden bg-primary text-primary-foreground group-hover/layer:flex items-end absolute rounded overflow-hidden top-0 m-1">
              <div className="hover:bg-primary/80 ease p-2 item-sort cursor-move relative">
                <Move className="w-3 h-3" />
              </div>
              <Button variant="ghost" size="sm" className="p-2 hover:bg-primary/80" onClick={onSelect}>
                <Edit className="w-3 h-3" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2 hover:bg-primary/80" onClick={onDuplicate}>
                <Copy className="w-3 h-3" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2 hover:bg-primary/80" onClick={onDelete}>
                <Trash2 className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Multiple Choice Options Component
export const OptionsComponent: React.FC<ComponentProps> = ({ id, properties, onUpdate, isSelected, onSelect, onDuplicate, onDelete }) => {
  const [selectedOptions, setSelectedOptions] = useState<number[]>([]);

  const toggleOption = (index: number) => {
    setSelectedOptions(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const options = [
    { id: 1, text: "Opção 1", image: null },
    { id: 2, text: "Opção 2", image: null },
    { id: 3, text: "Opção 3", image: null },
    { id: 4, text: "Opção 4", image: null }
  ];

  const layout = properties?.layout || "grid-cols-2";
  const orientation = properties?.orientation || "vertical";
  const imageAspect = properties?.imageAspect || "aspect-[16/9]";
  const disposition = properties?.disposition || "default";
  const border = properties?.border || "border";
  const shadow = properties?.shadow || "shadow-none";
  const spacing = properties?.spacing || "gap-2";

  return (
    <div className="receive-clone-components flex flex-row flex-wrap pb-10" style={{ marginLeft: "-0.2rem", marginRight: "-0.2rem" }}>
      <div 
        className={`group/layer min-h-[1.25rem] min-w-0 relative self-auto cursor-pointer ${isSelected ? 'ring-2 ring-primary' : ''}`}
        style={{ padding: "0.2rem", flexBasis: "100%" }}
        onClick={onSelect}
      >
        <div>
          <div className="content text leading-tight mt-4 mb-6">
            <h2 className="text-center text-xl font-bold">Qual a questão a ser respondida?</h2>
            <p className="text-center text-muted-foreground">Digite aqui uma descrição de ajuda para introduzir o usuário à questão.</p>
          </div>
          
          <div className={`mb-[2px] ${layout} grid ${spacing}`}>
            {options.map((option, index) => (
              <div key={option.id} className="relative flex gap-2">
                {/* Drag Handle */}
                <div className="item-sort cursor-move relative p-2">
                  <span>
                    <svg aria-hidden="true" width="1em" height="1em" data-prefix="fal" data-icon="equals" role="img" viewBox="0 0 448 512" className="text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <path fill="currentColor" d="M376 304H8c-4.42 0-8 3.58-8 8v32c0 4.42 3.58 8 8 8h368c4.42 0 8-3.58 8-8v-32c0-4.42-3.58-8-8-8zm0-144H8c-4.42 0-8 3.58-8 8v32c0 4.42 3.58 8 8 8h368c4.42 0 8-3.58 8-8v-32c0-4.42-3.58-8-8-8z"></path>
                    </svg>
                  </span>
                </div>

                {/* Content Area */}
                <div className="w-full h-full flex-row flex">
                  {/* Image Area */}
                  {disposition === "default" && (
                    <div className="flex items-center my-3">
                      <div className="mx-auto group w-[3rem] rounded-lg bg-gray-100 relative">
                        <div className="group/image relative bg-gray-100 rounded-lg aspect-square w-full">
                          <div className="w-full min-h-[3rem] relative overflow-hidden rounded-md flex justify-center items-center">
                            <div className={`${imageAspect} w-full rounded-xl bg-gray-100 relative`}>
                              <span>
                                <svg aria-hidden="true" width="1em" height="1em" data-prefix="fal" data-icon="image" role="img" viewBox="0 0 512 512" className="absolute text-gray-300 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl">
                                  <path fill="currentColor" d="M464 64H48C21.49 64 0 85.49 0 112v288c0 26.51 21.49 48 48 48h416c26.51 0 48-21.49 48-48V112c0-26.51-21.49-48-48-48zm16 336c0 8.822-7.178 16-16 16H48c-8.822 0-16-7.178-16-16V112c0-8.822 7.178-16 16-16h416c8.822 0 16 7.178 16 16v288zM112 232c30.928 0 56-25.072 56-56s-25.072-56-56-56-56 25.072-56 56 25.072 56 56 56zm0-80c13.234 0 24 10.766 24 24s-10.766 24-24 24-24-10.766-24-24 10.766-24 24-24zm207.029 23.029L224 270.059l-31.029-31.029c-9.373-9.373-24.569-9.373-33.941 0l-88 88A23.998 23.998 0 0 0 64 344v28c0 6.627 5.373 12 12 12h360c6.627 0 12-5.373 12-12v-92c0-6.365-2.529-12.47-7.029-16.971l-88-88c-9.373-9.372-24.569-9.372-33.942 0zM416 352H96v-4.686l80-80 48 48 112-112 80 80V352z"></path>
                                </svg>
                              </span>
                            </div>
                          </div>
                          <div className="cursor-pointer absolute inset-0"></div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Text Editor Area */}
                  <div className="w-full focus-within:z-10">
                    <button 
                      type="button" 
                      className={`group text-left cursor-pointer w-full ${border} ${shadow} bg-white relative overflow-hidden rounded-md ${
                        selectedOptions.includes(index) ? 'active bg-primary/10 border-primary' : ''
                      }`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleOption(index);
                      }}
                    >
                      <div className="option-wrap flex h-full flex-col">
                        <div className="w-full h-full p-3 gap-3 flex justify-between items-center" style={{ minHeight: "56px" }}>
                          <div className="py-1 self-center">
                            <div className="option-icon-select rounded-full p-[.75rem] relative bg-muted">
                              <svg 
                                aria-hidden="true" 
                                width="1em" 
                                height="1em" 
                                viewBox="0 0 448 512" 
                                className={`${
                                  selectedOptions.includes(index) ? 'opacity-100' : 'opacity-0'
                                } absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xs transition-opacity`}
                              >
                                <path 
                                  fill="currentColor" 
                                  d="M413.505 91.951L133.49 371.966l-98.995-98.995c-4.686-4.686-12.284-4.686-16.971 0L6.211 284.284c-4.686 4.686-4.686 12.284 0 16.971l118.794 118.794c4.686 4.686 12.284 4.686 16.971 0l299.813-299.813c4.686-4.686 4.686-12.284 0-16.971l-11.314-11.314c-4.686-4.686-12.284-4.686-16.97 0z"
                                />
                              </svg>
                            </div>
                          </div>
                          <div className="flex w-full items-start gap-1">
                            <div className="w-full flex flex-col content justify-center text-[1rem] leading-tight">
                              <p>{option.text}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </button>
                  </div>

                  {/* Reverse layout for text | image */}
                  {disposition === "reverse" && (
                    <div className="flex items-center my-3">
                      <div className="mx-auto group w-[3rem] rounded-lg bg-gray-100 relative">
                        <div className="group/image relative bg-gray-100 rounded-lg aspect-square w-full">
                          <div className="w-full min-h-[3rem] relative overflow-hidden rounded-md flex justify-center items-center">
                            <div className={`${imageAspect} w-full rounded-xl bg-gray-100 relative`}>
                              <span>
                                <svg aria-hidden="true" width="1em" height="1em" data-prefix="fal" data-icon="image" role="img" viewBox="0 0 512 512" className="absolute text-gray-300 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl">
                                  <path fill="currentColor" d="M464 64H48C21.49 64 0 85.49 0 112v288c0 26.51 21.49 48 48 48h416c26.51 0 48-21.49 48-48V112c0-26.51-21.49-48-48-48zm16 336c0 8.822-7.178 16-16 16H48c-8.822 0-16-7.178-16-16V112c0-8.822 7.178-16 16-16h416c8.822 0 16 7.178 16 16v288zM112 232c30.928 0 56-25.072 56-56s-25.072-56-56-56-56 25.072-56 56 25.072 56 56 56zm0-80c13.234 0 24 10.766 24 24s-10.766 24-24 24-24-10.766-24-24 10.766-24 24-24zm207.029 23.029L224 270.059l-31.029-31.029c-9.373-9.373-24.569-9.373-33.941 0l-88 88A23.998 23.998 0 0 0 64 344v28c0 6.627 5.373 12 12 12h360c6.627 0 12-5.373 12-12v-92c0-6.365-2.529-12.47-7.029-16.971l-88-88c-9.373-9.372-24.569-9.372-33.942 0zM416 352H96v-4.686l80-80 48 48 112-112 80 80V352z"></path>
                                </svg>
                              </span>
                            </div>
                          </div>
                          <div className="cursor-pointer absolute inset-0"></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Settings Icon */}
                <div className="text-center cursor-pointer flex items-center">
                  <div className="relative p-2">
                    <span>
                      <svg aria-hidden="true" width="1em" height="1em" data-prefix="fal" data-icon="cog" role="img" viewBox="0 0 512 512" className="text-sm text-gray-400 absolute hover:text-gray-800 ease top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <path fill="currentColor" d="M482.696 299.276l-32.61-18.827a195.168 195.168 0 0 0 0-48.899l32.61-18.827c9.576-5.528 14.195-16.902 11.046-27.501-11.214-37.749-31.175-71.728-57.535-99.595-7.634-8.07-19.817-9.836-29.437-4.282l-32.562 18.798a194.125 194.125 0 0 0-42.339-24.48V38.049c0-11.13-7.652-20.804-18.484-23.367-37.644-8.909-77.118-8.91-114.77 0-10.831 2.563-18.484 12.236-18.484 23.367v37.614a194.101 194.101 0 0 0-42.339 24.48L105.23 81.345c-9.621-5.554-21.804-3.788-29.437 4.282-26.36 27.867-46.321 61.847-57.535 99.595-3.149 10.599 1.47 21.972 11.046 27.501l32.61 18.827a195.168 195.168 0 0 0 0 48.899l-32.61 18.827c-9.576 5.528-14.195 16.902-11.046 27.501 11.214 37.748 31.175 71.728 57.535 99.595 7.634 8.07 19.817 9.836 29.437 4.283l32.562-18.798a194.08 194.08 0 0 0 42.339 24.479v37.614c0 11.13 7.652 20.804 18.484 23.367 37.645 8.909 77.118 8.91 114.77 0 10.831-2.563 18.484-12.236 18.484-23.367v-37.614a194.138 194.138 0 0 0 42.339-24.479l32.562 18.798c9.62 5.554 21.803 3.788 29.437-4.283 26.36-27.867 46.321-61.847 57.535-99.595 3.149-10.599-1.47-21.972-11.046-27.501zm-65.479 100.461l-46.309-26.74c-26.988 23.071-36.559 28.876-71.039 41.059v53.479a217.145 217.145 0 0 1-87.738 0v-53.479c-33.621-11.879-43.355-17.395-71.039-41.059l-46.309 26.74c-19.71-22.09-34.689-47.989-43.929-75.958l46.329-26.74c-6.535-35.417-6.538-46.644 0-82.079l-46.329-26.74c9.24-27.969 24.22-53.869 43.929-75.969l46.309 26.76c27.377-23.434 37.063-29.065 71.039-41.069V44.464a216.79 216.79 0 0 1 87.738 0v53.479c33.978 12.005 43.665 17.637 71.039 41.069l46.309-26.76c19.709 22.099 34.689 47.999 43.929 75.969l-46.329 26.74c6.536 35.426 6.538 46.644 0 82.079l46.329 26.74c-9.24 27.968-24.219 53.868-43.929 75.957zM256 160c-52.935 0-96 43.065-96 96s43.065 96 96 96 96-43.065 96-96-43.065-96-96-96zm0 160c-35.29 0-64-28.71-64-64s28.71-64 64-64 64 28.71 64 64-28.71 64-64 64z"></path>
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Hover overlay with blue toolbar */}
        <div className="absolute w-full h-full group-hover/layer:z-10 top-1/2 left-0 -translate-y-1/2">
          <div className="absolute border-blue-600 inset-0 border-2 rounded opacity-0 group-hover/layer:opacity-100">
            <div className="absolute cursor-pointer inset-0"></div>
            <div className="hidden bg-blue-600 text-white group-hover/layer:flex items-end absolute rounded overflow-hidden top-0 m-1">
              <div className="hover:bg-blue-700 ease p-4 item-sort cursor-move relative">
                <span>
                  <svg aria-hidden="true" width="1em" height="1em" data-prefix="fal" data-icon="equals" role="img" viewBox="0 0 448 512" className="text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <path fill="currentColor" d="M376 304H8c-4.42 0-8 3.58-8 8v32c0 4.42 3.58 8 8 8h368c4.42 0 8-3.58 8-8v-32c0-4.42-3.58-8-8-8zm0-144H8c-4.42 0-8 3.58-8 8v32c0 4.42 3.58 8 8 8h368c4.42 0 8-3.58 8-8v-32c0-4.42-3.58-8-8-8z"></path>
                  </svg>
                </span>
              </div>
              <button type="button" className="hover:bg-blue-700 ease p-4 cursor-pointer relative" onClick={onSelect}>
                <span>
                  <svg aria-hidden="true" width="1em" height="1em" data-prefix="fal" data-icon="pen" role="img" viewBox="0 0 512 512" className="text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <path fill="currentColor" d="M493.25 56.26l-37.51-37.51C443.25 6.25 426.87 0 410.49 0s-32.76 6.25-45.26 18.74L12.85 371.12.15 485.34C-1.45 499.72 9.88 512 23.95 512c.89 0 1.78-.05 2.69-.15l114.14-12.61 352.48-352.48c24.99-24.99 24.99-65.51-.01-90.5zM126.09 468.68l-93.03 10.31 10.36-93.17 263.89-263.89 82.77 82.77-263.99 263.98zm344.54-344.54l-57.93 57.93-82.77-82.77 57.93-57.93c6.04-6.04 14.08-9.37 22.63-9.37 8.55 0 16.58 3.33 22.63 9.37l37.51 37.51c12.47 12.48 12.47 32.78 0 45.26z"></path>
                  </svg>
                </span>
              </button>
              <button type="button" className="hover:bg-blue-700 ease p-4 cursor-pointer relative" onClick={onDuplicate}>
                <span>
                  <svg aria-hidden="true" width="1em" height="1em" data-prefix="fal" data-icon="clone" role="img" viewBox="0 0 512 512" className="text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <path fill="currentColor" d="M464 0H144c-26.51 0-48 21.49-48 48v48H48c-26.51 0-48 21.49-48 48v320c0 26.51 21.49 48 48 48h320c26.51 0 48-21.49 48-48v-48h48c26.51 0 48-21.49 48-48V48c0-26.51-21.49-48-48-48zm-80 464c0 8.82-7.18 16-16 16H48c-8.82 0-16-7.18-16-16V144c0-8.82 7.18-16 16-16h48v240c0 26.51 21.49 48 48 48h240v48zm96-96c0 8.82-7.18 16-16 16H144c-8.82 0-16-7.18-16-16V48c0-8.82 7.18-16 16-16h320c8.82 0 16 7.18 16 16v320z"></path>
                  </svg>
                </span>
              </button>
              <button type="button" className="hover:bg-blue-700 ease p-4 cursor-pointer relative" onClick={onDelete}>
                <span>
                  <svg aria-hidden="true" width="1em" height="1em" data-prefix="fal" data-icon="trash" role="img" viewBox="0 0 512 512" className="text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <path fill="currentColor" d="M368 64l-33.6-44.8C325.3 7.1 311.1 0 296 0h-80c-15.1 0-29.3 7.1-38.4 19.2L144 64H40c-13.3 0-24 10.7-24 24v2c0 3.3 2.7 6 6 6h20.9l33.2 372.3C78.3 493 99 512 123.9 512h264.2c24.9 0 45.6-19 47.8-43.7L469.1 96H490c3.3 0 6-2.7 6-6v-2c0-13.3-10.7-24-24-24H368zM216 32h80c5 0 9.8 2.4 12.8 6.4L328 64H184l19.2-25.6c3-4 7.8-6.4 12.8-6.4zm188 433.4c-.7 8.3-7.6 14.6-15.9 14.6H123.9c-8.3 0-15.2-6.3-15.9-14.6L75 96h362l-33 369.4z"></path>
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Properties Panel Component
export const ComponentPropertiesPanel: React.FC<{
  componentType: string;
  properties: any;
  onUpdate: (properties: any) => void;
  steps?: Array<{ id: string; name: string }>;
}> = ({ componentType, properties, onUpdate, steps = [] }) => {
  const [activeTab, setActiveTab] = useState("component");

  const updateProperty = (key: string, value: any) => {
    onUpdate({ ...properties, [key]: value });
  };

  const renderComponentTab = () => {
    switch (componentType) {
      case 'text-field':
      case 'email':
      case 'phone':
      case 'number':
      case 'textarea':
      case 'date':
        return (
          <div className="grid gap-4">
            <div className="form-group">
              <Label className="text-xs font-medium">ID/Name</Label>
              <Input
                type="text"
                placeholder="Ex: nome, idade, email"
                value={properties.id || ''}
                onChange={(e) => updateProperty('id', e.target.value)}
              />
            </div>
            
            <div className="form-group">
              <Label className="text-xs font-medium">Título</Label>
              <Input
                type="text"
                placeholder="Ex: nome, idade, email"
                value={properties.title || ''}
                onChange={(e) => updateProperty('title', e.target.value)}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="required"
                checked={properties.required || false}
                onCheckedChange={(checked) => updateProperty('required', checked)}
              />
              <Label htmlFor="required" className="text-xs">Campo obrigatório</Label>
            </div>

            <div className="form-group">
              <Label className="text-xs font-medium">Tipo</Label>
              <Select value={properties.type || 'text'} onValueChange={(value) => updateProperty('type', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="text">Texto</SelectItem>
                  <SelectItem value="email">E-mail</SelectItem>
                  <SelectItem value="phone">Telefone</SelectItem>
                  <SelectItem value="number">Número</SelectItem>
                  <SelectItem value="textarea">Textarea</SelectItem>
                  <SelectItem value="date">Data</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="form-group">
              <Label className="text-xs font-medium">Placeholder</Label>
              <Input
                type="text"
                placeholder="Ex: Digite seu nome..."
                value={properties.placeholder || ''}
                onChange={(e) => updateProperty('placeholder', e.target.value)}
              />
            </div>
          </div>
        );

      case 'button':
        return (
          <div className="grid gap-4">
            <div className="form-group">
              <Label className="text-xs font-medium">ID/Name</Label>
              <Input
                type="text"
                placeholder="Ex: nome, idade, email"
                value={properties.id || ''}
                onChange={(e) => updateProperty('id', e.target.value)}
              />
            </div>
            
            <div className="form-group">
              <Label className="text-xs font-medium">Texto do botão</Label>
              <Input
                type="text"
                placeholder="Ex: Continuar"
                className="text-center"
                value={properties.text || ''}
                onChange={(e) => updateProperty('text', e.target.value)}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="pulse"
                checked={properties.pulse || false}
                onCheckedChange={(checked) => updateProperty('pulse', checked)}
              />
              <Label htmlFor="pulse" className="text-xs">Efeito pulsante</Label>
            </div>

            <div className="form-group">
              <Label className="text-xs font-medium">Cor do botão</Label>
              <Select value={properties.color || 'primary'} onValueChange={(value) => updateProperty('color', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Laranja (padrão)</SelectItem>
                  <SelectItem value="primary">Azul</SelectItem>
                  <SelectItem value="success">Verde</SelectItem>
                  <SelectItem value="warning">Amarelo</SelectItem>
                  <SelectItem value="destructive">Vermelho</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="form-group">
              <Label className="text-xs font-medium">Tipo de navegação</Label>
              <Select value={properties.navigationType || 'next'} onValueChange={(value) => updateProperty('navigationType', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="next">Navegar entre etapas</SelectItem>
                  <SelectItem value="url">Redirecionar para URL</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {properties.navigationType === 'url' ? (
              <div className="form-group">
                <Label className="text-xs font-medium">URL de redirecionamento</Label>
                <Input
                  type="url"
                  placeholder="https://exemplo.com"
                  value={properties.redirectUrl || ''}
                  onChange={(e) => updateProperty('redirectUrl', e.target.value)}
                />
              </div>
            ) : (
              <div className="form-group">
                <Label className="text-xs font-medium">Destino do redirecionamento</Label>
                <Select value={properties.targetStep || 'next'} onValueChange={(value) => updateProperty('targetStep', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="next">Etapa seguinte</SelectItem>
                    {steps.map((step) => (
                      <SelectItem key={step.id} value={step.id}>
                        {step.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        );

      case 'height':
      case 'weight':
        const isHeight = componentType === 'height';
        return (
          <div className="grid gap-4">
            <div className="form-group">
              <Label className="text-xs font-medium">ID/Name</Label>
              <Input
                type="text"
                placeholder="Ex: altura, peso"
                value={properties.id || ''}
                onChange={(e) => updateProperty('id', e.target.value)}
              />
            </div>
            
            <div className="form-group">
              <Label className="text-xs font-medium">Tipo</Label>
              <Select value={properties.inputType || 'metric'} onValueChange={(value) => updateProperty('inputType', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="metric">Régua</SelectItem>
                  <SelectItem value="input">Input</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="form-group">
              <Label className="text-xs font-medium">Unidade de medida</Label>
              <Select 
                value={properties.unit || (isHeight ? 'cm' : 'kg')} 
                onValueChange={(value) => updateProperty('unit', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {isHeight ? (
                    <>
                      <SelectItem value="cm">Centímetros (cm)</SelectItem>
                      <SelectItem value="pol">Polegadas (pol)</SelectItem>
                    </>
                  ) : (
                    <>
                      <SelectItem value="kg">Quilogramas (kg)</SelectItem>
                      <SelectItem value="lb">Libras (lb)</SelectItem>
                    </>
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="form-group">
                <Label className="text-xs font-medium">Valor mínimo</Label>
                <Input
                  type="number"
                  placeholder={isHeight ? "140" : "0"}
                  value={properties.minValue || ''}
                  onChange={(e) => updateProperty('minValue', parseInt(e.target.value) || (isHeight ? 140 : 0))}
                />
              </div>
              
              <div className="form-group">
                <Label className="text-xs font-medium">Valor máximo</Label>
                <Input
                  type="number"
                  placeholder="220"
                  value={properties.maxValue || ''}
                  onChange={(e) => updateProperty('maxValue', parseInt(e.target.value) || 220)}
                />
              </div>
              
              <div className="form-group">
                <Label className="text-xs font-medium">Valor padrão</Label>
                <Input
                  type="number"
                  placeholder={isHeight ? "180" : "125"}
                  value={properties.defaultValue || ''}
                  onChange={(e) => updateProperty('defaultValue', parseInt(e.target.value) || (isHeight ? 180 : 125))}
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="required"
                checked={properties.required || false}
                onCheckedChange={(checked) => updateProperty('required', checked)}
              />
              <Label htmlFor="required" className="text-xs">Campo obrigatório</Label>
            </div>
          </div>
        );

      case 'sim-nao':
        return (
          <div className="grid gap-4">
            <div className="form-group">
              <Label className="text-xs font-medium">ID/Name</Label>
              <Input
                type="text"
                placeholder="Ex: aceita_termos"
                value={properties.id || ''}
                onChange={(e) => updateProperty('id', e.target.value)}
              />
            </div>
            
            <div className="form-group">
              <Label className="text-xs font-medium">Título da pergunta</Label>
              <Input
                type="text"
                placeholder="Ex: Você aceita os termos?"
                value={properties.title || ''}
                onChange={(e) => updateProperty('title', e.target.value)}
              />
            </div>

            <div className="form-group">
              <Label className="text-xs font-medium">Descrição</Label>
              <Textarea
                placeholder="Descrição opcional da pergunta..."
                value={properties.description || ''}
                onChange={(e) => updateProperty('description', e.target.value)}
              />
            </div>

            <div className="form-group">
              <Label className="text-xs font-medium">Texto "Sim"</Label>
              <Input
                type="text"
                placeholder="Sim"
                value={properties.yesText || ''}
                onChange={(e) => updateProperty('yesText', e.target.value)}
              />
            </div>

            <div className="form-group">
              <Label className="text-xs font-medium">Texto "Não"</Label>
              <Input
                type="text"
                placeholder="Não"
                value={properties.noText || ''}
                onChange={(e) => updateProperty('noText', e.target.value)}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="required"
                checked={properties.required || false}
                onCheckedChange={(checked) => updateProperty('required', checked)}
              />
              <Label htmlFor="required" className="text-xs">Seleção obrigatória</Label>
            </div>
          </div>
        );

      case 'opcoes':
        return (
          <div className="grid gap-4">
            <div className="form-group">
              <Label className="text-xs font-medium">ID/Name</Label>
              <Input
                type="text"
                placeholder="Ex: preferencias"
                value={properties.id || ''}
                onChange={(e) => updateProperty('id', e.target.value)}
              />
            </div>
            
            <div className="form-group">
              <Label className="text-xs font-medium">Introdução</Label>
              <div className="form-control p-0 grid">
                <Select value={properties.introType || 'none'} onValueChange={(value) => updateProperty('introType', value)}>
                  <SelectTrigger className="px-2 py-3 bg-transparent">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">Nenhuma</SelectItem>
                    <SelectItem value="text">Texto</SelectItem>
                    <SelectItem value="video">Vídeo</SelectItem>
                  </SelectContent>
                </Select>
                {properties.introType === 'text' && (
                  <div className="grid min-h-[6rem] border-t">
                    <Textarea
                      placeholder="Digite aqui o texto de introdução..."
                      value={properties.introText || ''}
                      onChange={(e) => updateProperty('introText', e.target.value)}
                      className="min-h-[6rem] border-0 resize-none"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="multiple"
                checked={properties.allowMultiple || false}
                onCheckedChange={(checked) => updateProperty('allowMultiple', checked)}
              />
              <Label htmlFor="multiple" className="text-xs">Permitir múltipla escolha</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="required"
                checked={properties.required || false}
                onCheckedChange={(checked) => updateProperty('required', checked)}
              />
              <Label htmlFor="required" className="text-xs">Seleção obrigatória</Label>
            </div>

            <div className="form-group">
              <Label className="text-xs font-medium">Opções</Label>
              <div className="space-y-2 text-xs text-muted-foreground">
                <p>Configure as opções disponíveis</p>
                <p>• Adicione/remova opções</p>
                <p>• Configure texto e valores</p>
                <p>• Defina destinos para cada opção</p>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="hidden md:block w-full max-w-[24rem] relative overflow-auto border-l z-20 bg-background">
      <div className="flex flex-col h-full">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 p-1 border-b">
            <TabsTrigger value="component" className="text-xs font-semibold">
              Componente
            </TabsTrigger>
            <TabsTrigger value="appearance" className="text-xs font-semibold">
              Aparência
            </TabsTrigger>
            <TabsTrigger value="display" className="text-xs font-semibold">
              Exibição
            </TabsTrigger>
          </TabsList>

          <TabsContent value="component" className="px-4 pb-4 pt-3">
            {renderComponentTab()}
            
            <div className="pt-5 -mx-4">
              <div className="relative">
                <Separator />
                <Button variant="ghost" size="sm" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-background px-2 text-xs font-semibold">
                  <Plus className="w-3 h-3 mr-1" />
                  AVANÇADO
                </Button>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="appearance" className="px-4 pb-4 pt-3">
            {componentType === 'opcoes' ? (
              <div className="grid gap-2">
                <div className="form-group">
                  <Label className="text-xs font-medium">Estilo</Label>
                  <Select value={properties.style || 'default'} onValueChange={(value) => updateProperty('style', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">Simples</SelectItem>
                      <SelectItem value="featured">Destacar</SelectItem>
                      <SelectItem value="bubble">Relevo</SelectItem>
                      <SelectItem value="contrast">Contraste</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="flex items-center space-x-2 mt-1">
                    <Checkbox
                      id="transparentBackground"
                      checked={properties.transparentBackground || false}
                      onCheckedChange={(checked) => updateProperty('transparentBackground', checked)}
                    />
                    <Label htmlFor="transparentBackground" className="text-xs">Imagem com fundo transparente</Label>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="form-group">
                    <Label className="text-xs font-medium">Layout</Label>
                    <Select value={properties.layout || 'grid-cols-2'} onValueChange={(value) => updateProperty('layout', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="grid-cols-1">Itens em lista</SelectItem>
                        <SelectItem value="flex">Itens espalhados</SelectItem>
                        <SelectItem value="grid-cols-2">Grade de 2 colunas</SelectItem>
                        <SelectItem value="grid-cols-3">Grade de 3 colunas</SelectItem>
                        <SelectItem value="grid-cols-4">Grade de 4 colunas</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="form-group">
                    <Label className="text-xs font-medium">Orientação</Label>
                    <Select value={properties.orientation || 'vertical'} onValueChange={(value) => updateProperty('orientation', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="horizontal">Horizontal</SelectItem>
                        <SelectItem value="vertical">Vertical</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="form-group">
                  <Label className="text-xs font-medium">Proporção de imagens</Label>
                  <Select value={properties.imageAspect || 'aspect-[16/9]'} onValueChange={(value) => updateProperty('imageAspect', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="auto">Auto</SelectItem>
                      <SelectItem value="aspect-[16/9]">16:9 (Padrão)</SelectItem>
                      <SelectItem value="aspect-[1/1]">1:1 (Quadrado)</SelectItem>
                      <SelectItem value="aspect-[4/3]">4:3 (Retangular)</SelectItem>
                      <SelectItem value="aspect-[9/16]">9:16 (Mobile)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="form-group">
                  <Label className="text-xs font-medium">Disposição</Label>
                  <Select value={properties.disposition || 'default'} onValueChange={(value) => updateProperty('disposition', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">Imagem | Texto</SelectItem>
                      <SelectItem value="reverse">Texto | Imagem</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-start gap-2">
                  <div className="form-group">
                    <Label className="text-xs font-medium">Detalhe</Label>
                    <Select value={properties.detail || 'none'} onValueChange={(value) => updateProperty('detail', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">Nenhum</SelectItem>
                        <SelectItem value="right">Seta</SelectItem>
                        <SelectItem value="select">Checkbox</SelectItem>
                        <SelectItem value="score">Pontos</SelectItem>
                        <SelectItem value="value">Valor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="form-group">
                    <Label className="text-xs font-medium">Posição do detalhe</Label>
                    <Select value={properties.detailPosition || 'start'} onValueChange={(value) => updateProperty('detailPosition', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="start">Início</SelectItem>
                        <SelectItem value="end">Final</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="form-group">
                  <Label className="text-xs font-medium">Bordas</Label>
                  <Select value={properties.border || 'border'} onValueChange={(value) => updateProperty('border', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="border">Pequeno</SelectItem>
                      <SelectItem value="border-[2px]">Médio</SelectItem>
                      <SelectItem value="border-[4px]">Grande</SelectItem>
                      <SelectItem value="border-[6px]">Extra</SelectItem>
                      <SelectItem value="border-0">Sem borda</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="form-group">
                  <Label className="text-xs font-medium">Sombra</Label>
                  <Select value={properties.shadow || 'shadow-none'} onValueChange={(value) => updateProperty('shadow', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="shadow-none">Sem sombra</SelectItem>
                      <SelectItem value="shadow-sm hover:shadow-md">Pequeno</SelectItem>
                      <SelectItem value="shadow-md hover:shadow-lg">Médio</SelectItem>
                      <SelectItem value="shadow-lg hover:shadow-xl">Grande</SelectItem>
                      <SelectItem value="shadow-xl hover:shadow-2xl">Extra</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="form-group">
                  <Label className="text-xs font-medium">Espaçamento</Label>
                  <Select value={properties.spacing || 'gap-2'} onValueChange={(value) => updateProperty('spacing', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gap-2">Simples</SelectItem>
                      <SelectItem value="gap-4">Médio</SelectItem>
                      <SelectItem value="gap-6">Grande</SelectItem>
                      <SelectItem value="gap-8">Extra</SelectItem>
                      <SelectItem value="gap-0">Sem espaço</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            ) : (
              <div className="text-sm text-muted-foreground">
                Configurações de aparência em desenvolvimento...
              </div>
            )}
          </TabsContent>

          <TabsContent value="display" className="px-4 pb-4 pt-3">
            <div className="grid gap-2">
              <div className="form-group">
                <Label className="text-xs font-medium">Mostrar após:</Label>
                <Input
                  type="number"
                  placeholder="Segundos"
                  value={properties.showAfter || ''}
                  onChange={(e) => updateProperty('showAfter', e.target.value)}
                />
              </div>
              <div className="form-group">
                <Label className="text-xs font-medium">Regras de exibição</Label>
                <div className="border-t border-gray-300 relative py-2">
                  <div className="flex flex-col"></div>
                  <div className="grid">
                    <Button variant="outline" className="bg-gray-100 text-gray-950 border border-transparent hover:bg-gray-200 p-1 pb-[6px]" type="button">
                      + adicionar regra
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};