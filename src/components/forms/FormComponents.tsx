import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

interface FormFieldProps {
  label: string;
  placeholder: string;
  required?: boolean;
  type?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  placeholder,
  required = false,
  type = "text",
  value = "",
  onChange
}) => {
  return (
    <div className="group-field relative mb-4">
      <Label htmlFor={`field_${label}`} className="text-sm rounded-md z-[5]">
        {label}
      </Label>
      <Input
        id={`field_${label}`}
        type={type}
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="form-control-theme text-gray-600 appearance-none rounded-md border placeholder:italic"
      />
    </div>
  );
};

interface FormTextareaProps {
  label: string;
  placeholder: string;
  required?: boolean;
  rows?: number;
  maxLength?: number;
  value?: string;
  onChange?: (value: string) => void;
}

export const FormTextarea: React.FC<FormTextareaProps> = ({
  label,
  placeholder,
  required = false,
  rows = 4,
  maxLength = 200,
  value = "",
  onChange
}) => {
  const [currentLength, setCurrentLength] = useState(value.length);

  const handleChange = (newValue: string) => {
    if (newValue.length <= maxLength) {
      setCurrentLength(newValue.length);
      onChange?.(newValue);
    }
  };

  return (
    <div className="group-field relative mb-4">
      <Label htmlFor={`textarea_${label}`} className="text-sm rounded-md z-[5]">
        {label}
      </Label>
      <div>
        <Textarea
          id={`textarea_${label}`}
          placeholder={placeholder}
          required={required}
          rows={rows}
          value={value}
          onChange={(e) => handleChange(e.target.value)}
          className="form-control-theme resize-none text-gray-600 appearance-none rounded-md py-3 border placeholder:italic"
        />
        <div className="text-right text-[.7rem] -mt-1">
          {currentLength}/{maxLength}
        </div>
      </div>
    </div>
  );
};

interface HeightWeightSelectorProps {
  unit: string;
  value: number;
  min: number;
  max: number;
  onChange?: (value: number) => void;
  alternativeUnit?: string;
  onUnitChange?: (unit: string) => void;
}

export const HeightWeightSelector: React.FC<HeightWeightSelectorProps> = ({
  unit,
  value,
  min,
  max,
  onChange,
  alternativeUnit,
  onUnitChange
}) => {
  const [currentUnit, setCurrentUnit] = useState(unit);
  const [currentValue, setCurrentValue] = useState(value);

  const handleUnitChange = (newUnit: string) => {
    setCurrentUnit(newUnit);
    onUnitChange?.(newUnit);
  };

  const handleValueChange = (newValue: number) => {
    if (newValue >= min && newValue <= max) {
      setCurrentValue(newValue);
      onChange?.(newValue);
    }
  };

  return (
    <div className="">
      {alternativeUnit && (
        <div className="flex p-1 w-fit bg-gray-100 gap-1 mx-auto rounded-[.5rem] justify-center text-center font-medium mb-4">
          <Button
            variant={currentUnit === unit ? "default" : "ghost"}
            size="sm"
            onClick={() => handleUnitChange(unit)}
            className="py-1 px-5 rounded-md transition"
          >
            {unit}
          </Button>
          <Button
            variant={currentUnit === alternativeUnit ? "default" : "ghost"}
            size="sm"
            onClick={() => handleUnitChange(alternativeUnit)}
            className="py-1 px-5 rounded-md transition"
          >
            {alternativeUnit}
          </Button>
        </div>
      )}
      
      <div className="pb-2 pt-4">
        <div className="relative border-b border-gray-300 mx-auto h-20 overflow-hidden">
          {/* Simplified ruler visualization */}
          <div className="flex justify-center items-end h-full space-x-2">
            {Array.from({ length: 11 }, (_, i) => {
              const val = min + (i * (max - min) / 10);
              const isSelected = Math.abs(val - currentValue) < (max - min) / 20;
              return (
                <div
                  key={i}
                  className={`flex flex-col items-center cursor-pointer ${
                    isSelected ? 'text-blue-600 font-bold' : 'text-gray-500'
                  }`}
                  onClick={() => handleValueChange(Math.round(val))}
                >
                  <div className={`w-[1px] ${i % 5 === 0 ? 'h-10 bg-gray-600' : 'h-4 bg-gray-400'}`}></div>
                  {i % 5 === 0 && <span className="mt-2 text-xs">{Math.round(val)}</span>}
                </div>
              );
            })}
          </div>
          
          {/* Current value display */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 text-center">
            <span className="text-4xl font-semibold text-blue-600">
              {currentValue}
              <small className="text-xl">{currentUnit}</small>
            </span>
          </div>
        </div>
        <small className="block text-center mt-2 opacity-50">Arraste para ajustar</small>
      </div>
    </div>
  );
};