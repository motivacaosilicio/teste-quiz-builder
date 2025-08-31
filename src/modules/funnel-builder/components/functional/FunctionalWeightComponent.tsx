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

interface FunctionalWeightComponentProps extends FunctionalComponentProps {
  properties: {
    label?: string;
    inputType?: 'ruler' | 'input';
    unit?: 'kg' | 'lb';
    min?: number;
    max?: number;
    defaultValue?: number;
    required?: boolean;
    id?: string;
    name?: string;
  };
}

export const FunctionalWeightComponent: React.FC<FunctionalWeightComponentProps> = ({
  component,
  properties = {}
}) => {
  const { recordAnswer } = useFunnelSession();
  
  const {
    label = 'Peso',
    inputType = 'ruler',
    unit = 'kg',
    min = 30,
    max = 200,
    defaultValue = 70,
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

  const [weight, setWeight] = useState<number>(defaultValue);
  const [currentUnit, setCurrentUnit] = useState<'kg' | 'lb'>(unit);
  const [inputValue, setInputValue] = useState<string>(defaultValue.toString());

  // Convert between kg and pounds
  const kgToPounds = (kg: number) => Math.round(kg * 2.20462);
  const poundsToKg = (pounds: number) => Math.round(pounds / 2.20462);

  const convertedValue = currentUnit === 'kg' ? weight : kgToPounds(weight);
  const convertedMin = currentUnit === 'kg' ? min : kgToPounds(min);
  const convertedMax = currentUnit === 'kg' ? max : kgToPounds(max);

  useEffect(() => {
    setInputValue(convertedValue.toString());
  }, [convertedValue]);

  useEffect(() => {
    // Record the answer whenever weight changes
    recordAnswer(component.id, {
      value: weight,
      unit: 'kg', // Always store in kg
      displayUnit: currentUnit,
      displayValue: convertedValue
    });
  }, [weight, currentUnit, convertedValue, component.id, recordAnswer]);

  const handleSliderChange = (values: number[]) => {
    const newValue = values[0];
    if (currentUnit === 'lb') {
      setWeight(poundsToKg(newValue));
    } else {
      setWeight(newValue);
    }
  };

  const handleInputChange = (value: string) => {
    setInputValue(value);
    const numValue = parseInt(value);
    if (!isNaN(numValue)) {
      if (currentUnit === 'lb') {
        setWeight(poundsToKg(numValue));
      } else {
        setWeight(numValue);
      }
    }
  };

  const handleUnitToggle = (newUnit: 'kg' | 'lb') => {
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
            variant={currentUnit === 'kg' ? 'default' : 'ghost'}
            size="sm"
            className="rounded-full px-4"
            onClick={() => handleUnitToggle('kg')}
          >
            kg
          </Button>
          <Button
            variant={currentUnit === 'lb' ? 'default' : 'ghost'}
            size="sm"
            className="rounded-full px-4"
            onClick={() => handleUnitToggle('lb')}
          >
            lb
          </Button>
        </div>
      </div>

      {/* Weight Display */}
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
              variant={currentUnit === 'kg' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => handleUnitToggle('kg')}
              className="rounded-r-none"
            >
              kg
            </Button>
            <Button
              variant={currentUnit === 'lb' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => handleUnitToggle('lb')}
              className="rounded-l-none"
            >
              lb
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`functional-weight-component ${animationClass}`} style={containerStyle}>
      {inputType === 'ruler' ? renderRulerInterface() : renderInputInterface()}
    </div>
  );
};

export default FunctionalWeightComponent;