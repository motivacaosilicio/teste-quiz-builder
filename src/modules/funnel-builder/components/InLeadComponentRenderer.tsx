import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ComponentInstance } from '../types';
import { ComponentRegistry, registerInLeadComponents } from '../utils/htmlToReactConverter';
import { FunctionalHeightComponent } from './functional/FunctionalHeightComponent';
import { FunctionalWeightComponent } from './functional/FunctionalWeightComponent';

interface InLeadComponentRendererProps {
  component: ComponentInstance;
  onValueChange?: (componentId: string, value: any) => void;
  isPreview?: boolean;
}

// Initialize InLead components registry
registerInLeadComponents();

export const InLeadComponentRenderer: React.FC<InLeadComponentRendererProps> = ({ 
  component, 
  onValueChange,
  isPreview = false 
}) => {
  const componentStyle = {
    ...component.style,
    backgroundColor: component.properties?.backgroundColor,
    color: component.properties?.textColor,
    fontSize: component.properties?.fontSize,
    padding: component.properties?.padding,
    borderRadius: component.properties?.borderRadius,
    textAlign: component.properties?.textAlign as any,
    margin: component.properties?.margin,
    width: component.properties?.width,
    height: component.properties?.height,
    animationDelay: component.properties?.delay ? `${component.properties.delay}ms` : undefined,
  };

  const renderComponent = () => {
    switch (component.type) {
      case 'text':
      case 'texto':
        return (
          <div className="component-text" style={componentStyle}>
            {component.properties?.tag === 'h1' && (
              <h1 className="text-xl font-bold" style={{ textAlign: component.properties?.textAlign }}>
                {component.properties?.title || 'Título'}
              </h1>
            )}
            {component.properties?.tag === 'h2' && (
              <h2 className="text-lg font-semibold" style={{ textAlign: component.properties?.textAlign }}>
                {component.properties?.title || 'Título'}
              </h2>
            )}
            {component.properties?.tag === 'h3' && (
              <h3 className="text-base font-medium" style={{ textAlign: component.properties?.textAlign }}>
                {component.properties?.title || 'Título'}
              </h3>
            )}
            {component.properties?.tag === 'p' && (
              <p className="text-sm" style={{ textAlign: component.properties?.textAlign }}>
                {component.properties?.content || 'Conteúdo do texto'}
              </p>
            )}
          </div>
        );

      case 'button':
      case 'botao':
        return (
          <Button 
            variant={component.properties?.variant || 'default'}
            size={component.properties?.size || 'default'}
            style={componentStyle}
            onClick={() => {
              if (onValueChange) {
                onValueChange(component.id, 'clicked');
              }
              
              // Execute action if configured
              if (component.properties?.action === 'next-step') {
                const event = new CustomEvent('funnel:next-step');
                window.dispatchEvent(event);
              }
            }}
            disabled={component.properties?.disabled}
          >
            {component.properties?.icon && <span className="mr-2">{component.properties.icon}</span>}
            {component.properties?.text || 'Botão'}
          </Button>
        );

      case 'input':
      case 'campo':
      case 'campo-texto':
        return (
          <div className="space-y-2" style={componentStyle}>
            {component.properties?.label && (
              <Label htmlFor={component.id} style={{ color: component.properties?.labelColor }}>
                {component.properties.label}
              </Label>
            )}
            <Input
              id={component.id}
              type={component.properties?.type || 'text'}
              placeholder={component.properties?.placeholder}
              required={component.properties?.required}
              maxLength={component.properties?.maxLength}
              onChange={(e) => onValueChange?.(component.id, e.target.value)}
              style={{
                backgroundColor: component.properties?.inputBackgroundColor,
                borderColor: component.properties?.borderColor,
              }}
            />
          </div>
        );

      case 'email':
      case 'email-input':
        return (
          <div className="space-y-2" style={componentStyle}>
            {component.properties?.label && (
              <Label htmlFor={component.id}>{component.properties.label}</Label>
            )}
            <Input
              id={component.id}
              type="email"
              placeholder={component.properties?.placeholder || 'Digite seu email...'}
              required={component.properties?.required}
              onChange={(e) => onValueChange?.(component.id, e.target.value)}
            />
          </div>
        );

      case 'telefone':
      case 'phone':
      case 'phone-input':
        return (
          <div className="space-y-2" style={componentStyle}>
            {component.properties?.label && (
              <Label htmlFor={component.id}>{component.properties.label}</Label>
            )}
            <Input
              id={component.id}
              type="tel"
              placeholder={component.properties?.placeholder || 'Digite seu telefone...'}
              required={component.properties?.required}
              onChange={(e) => onValueChange?.(component.id, e.target.value)}
            />
          </div>
        );

      case 'altura':
      case 'height':
        return (
          <FunctionalHeightComponent 
            component={component} 
            properties={component.properties}
            onValueChange={onValueChange}
          />
        );

      case 'peso':
      case 'weight':
        return (
          <FunctionalWeightComponent 
            component={component} 
            properties={component.properties}
            onValueChange={onValueChange}
          />
        );

      case 'spacer':
      case 'espaco':
        return (
          <div 
            style={{
              height: component.properties?.height || '20px',
              ...componentStyle
            }}
          />
        );

      case 'image':
      case 'imagem':
        return (
          <div style={componentStyle}>
            <img
              src={component.properties?.src || '/placeholder.svg'}
              alt={component.properties?.alt || 'Imagem'}
              style={{
                width: component.properties?.imageWidth || '100%',
                height: component.properties?.imageHeight || 'auto',
                objectFit: component.properties?.objectFit || 'cover',
                borderRadius: component.properties?.imageBorderRadius,
              }}
            />
          </div>
        );

      case 'video':
        return (
          <div style={componentStyle}>
            <video
              src={component.properties?.src}
              controls={component.properties?.controls !== false}
              autoPlay={component.properties?.autoPlay}
              loop={component.properties?.loop}
              muted={component.properties?.muted}
              style={{
                width: component.properties?.videoWidth || '100%',
                height: component.properties?.videoHeight || 'auto',
                borderRadius: component.properties?.videoBorderRadius,
              }}
            />
          </div>
        );

      default:
        return (
          <div className="p-4 border border-dashed border-gray-300 rounded" style={componentStyle}>
            <p className="text-gray-500">Componente: {component.type}</p>
            <p className="text-xs text-gray-400">ID: {component.id}</p>
          </div>
        );
    }
  };

  const animationClass = component.properties?.animation ? `animate-${component.properties.animation}` : '';

  return (
    <div 
      className={`component-wrapper ${animationClass}`}
      style={{
        animationDelay: component.properties?.delay ? `${component.properties.delay}ms` : undefined,
      }}
    >
      {renderComponent()}
    </div>
  );
};

export default InLeadComponentRenderer;