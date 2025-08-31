import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';
import { useFunnelSession } from '../../hooks/useFunnelSession';
import { ComponentInstance } from '../../types';

interface FunctionalComponentProps {
  component: ComponentInstance;
  onValueChange?: (componentId: string, value: any) => void;
}

interface FunctionalHeightComponentProps extends FunctionalComponentProps {
  properties: {
    label?: string;
    inputType?: 'ruler' | 'input';
    unit?: 'cm' | 'pol';
    min?: number;
    max?: number;
    defaultValue?: number;
    required?: boolean;
    id?: string;
    name?: string;
  };
}

export const FunctionalHeightComponent: React.FC<FunctionalHeightComponentProps> = ({
  component,
  properties = {}
}) => {
  const { recordAnswer } = useFunnelSession();
  
  const {
    label = 'Altura',
    inputType = 'ruler',
    unit = 'cm',
    min = 100,
    max = 250,
    defaultValue = 180,
    required = false,
    id,
    name
  } = properties;

  // Get style properties
  const {
    backgroundColor,
    color,
    fontSize,
    fontWeight,
    textAlign = 'center',
    padding,
    borderRadius,
    animationIn,
    animationDelay = 0
  } = component.style || {};

  const [height, setHeight] = useState<number>(defaultValue);
  const [currentUnit, setCurrentUnit] = useState<'cm' | 'pol'>(unit);
  const [inputValue, setInputValue] = useState<string>(defaultValue.toString());

  // Convert between cm and inches
  const cmToInches = (cm: number) => Math.round(cm / 2.54);
  const inchesToCm = (inches: number) => Math.round(inches * 2.54);

  const convertedValue = currentUnit === 'cm' ? height : cmToInches(height);
  const convertedMin = currentUnit === 'cm' ? min : cmToInches(min);
  const convertedMax = currentUnit === 'cm' ? max : cmToInches(max);

  useEffect(() => {
    setInputValue(convertedValue.toString());
  }, [convertedValue]);

  useEffect(() => {
    // Record the answer whenever height changes
    recordAnswer(component.id, {
      value: height,
      unit: 'cm', // Always store in cm
      displayUnit: currentUnit,
      displayValue: convertedValue
    });
  }, [height, currentUnit, convertedValue, component.id, recordAnswer]);

  const handleSliderChange = (values: number[]) => {
    const newValue = values[0];
    if (currentUnit === 'pol') {
      setHeight(inchesToCm(newValue));
    } else {
      setHeight(newValue);
    }
  };

  const handleInputChange = (value: string) => {
    setInputValue(value);
    const numValue = parseInt(value);
    if (!isNaN(numValue)) {
      if (currentUnit === 'pol') {
        setHeight(inchesToCm(numValue));
      } else {
        setHeight(numValue);
      }
    }
  };

  const handleUnitToggle = (newUnit: 'cm' | 'pol') => {
    setCurrentUnit(newUnit);
  };

  // Apply styles
  const containerStyle = {
    backgroundColor,
    color,
    fontSize: fontSize ? `${fontSize}px` : undefined,
    fontWeight,
    textAlign,
    padding: padding ? `${padding}px` : undefined,
    borderRadius: borderRadius ? `${borderRadius}px` : undefined,
    animationDelay: `${animationDelay}ms`
  };

  const animationClass = animationIn ? `animate-${animationIn}` : '';

  const renderRulerInterface = () => (
    <div 
      className={`w-full max-w-md mx-auto p-6 border-2 border-primary rounded-lg bg-background ${animationClass}`}
      style={containerStyle}
    >
      {/* Unit Toggle */}
      <div className="flex justify-center mb-4">
        <div className="flex bg-muted rounded-full p-1">
          <Button
            variant={currentUnit === 'cm' ? 'default' : 'ghost'}
            size="sm"
            className="rounded-full px-4"
            onClick={() => handleUnitToggle('cm')}
          >
            cm
          </Button>
          <Button
            variant={currentUnit === 'pol' ? 'default' : 'ghost'}
            size="sm"
            className="rounded-full px-4"
            onClick={() => handleUnitToggle('pol')}
          >
            pol
          </Button>
        </div>
      </div>

      {/* Height Display */}
      <div className="text-center mb-6">
        <div className="text-4xl font-bold text-foreground">
          {convertedValue}
          <span className="text-lg text-muted-foreground ml-1">{currentUnit}</span>
        </div>
      </div>

      {/* Ruler Visual */}
      <div className="relative mb-6">
        {/* Scale marks */}
        <div className="flex justify-between text-xs text-muted-foreground mb-2">
          {[...Array(11)].map((_, i) => {
            const value = convertedMin + (convertedMax - convertedMin) * (i / 10);
            return (
              <span key={i} className={i % 2 === 0 ? 'font-medium' : 'opacity-60'}>
                {Math.round(value)}
              </span>
            );
          })}
        </div>
        
        {/* Slider */}
        <Slider
          value={[convertedValue]}
          min={convertedMin}
          max={convertedMax}
          step={1}
          onValueChange={handleSliderChange}
          className="w-full"
        />
        
        {/* Bottom helper text */}
        <div className="text-center text-sm text-muted-foreground mt-2">
          Arraste para ajustar
        </div>
      </div>
    </div>
  );

  const renderInputInterface = () => (
    <div 
      className={`w-full max-w-md mx-auto p-4 ${animationClass}`}
      style={containerStyle}
    >
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">
          {label} {required && <span className="text-destructive">*</span>}
        </label>
        <div className="flex gap-2">
          <Input
            type="number"
            value={inputValue}
            onChange={(e) => handleInputChange(e.target.value)}
            min={convertedMin}
            max={convertedMax}
            className="flex-1"
            placeholder={`${convertedValue}`}
          />
          <div className="flex bg-muted rounded-md">
            <Button
              variant={currentUnit === 'cm' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => handleUnitToggle('cm')}
              className="rounded-r-none"
            >
              cm
            </Button>
            <Button
              variant={currentUnit === 'pol' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => handleUnitToggle('pol')}
              className="rounded-l-none"
            >
              pol
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`functional-height-component ${animationClass}`} style={containerStyle}>
      {inputType === 'ruler' ? renderRulerInterface() : renderInputInterface()}
    </div>
  );
};

export default FunctionalHeightComponent;